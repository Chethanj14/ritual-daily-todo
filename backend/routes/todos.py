from flask import Blueprint, request, jsonify, make_response
from database import get_db
from datetime import datetime, timedelta

todo_bp = Blueprint("todos", __name__)

# --------------------------------------------------
# Global OPTIONS handler (CORS)
# --------------------------------------------------
@todo_bp.route("/", methods=["OPTIONS"])
@todo_bp.route("/<path:any>", methods=["OPTIONS"])
def options_handler(any=None):
    response = make_response()
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
    return response


# --------------------------------------------------
# Get all todos for a user
# --------------------------------------------------
@todo_bp.route("/<int:user_id>", methods=["GET"])
def get_todos(user_id):
    db = get_db()
    cursor = db.cursor()

    rows = cursor.execute(
        "SELECT * FROM todos WHERE user_id=? ORDER BY created_at DESC",
        (user_id,)
    ).fetchall()

    return jsonify([dict(r) for r in rows])


# --------------------------------------------------
# Add new todo
# --------------------------------------------------
@todo_bp.route("/", methods=["POST"])
def add_todo():
    data = request.get_json()

    if not data:
        return jsonify({"error": "No data received"}), 400

    required = ["user_id", "category", "text"]
    for key in required:
        if key not in data:
            return jsonify({"error": f"Missing {key}"}), 400

    db = get_db()
    cursor = db.cursor()

    cursor.execute(
        """
        INSERT INTO todos (user_id, category, text, is_done, created_at)
        VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
        """,
        (
            data["user_id"],
            data["category"],
            data["text"],
            0
        )
    )

    db.commit()
    return jsonify({"message": "Todo added successfully"}), 201


# --------------------------------------------------
# Update todo (EDIT TEXT or TOGGLE DONE)
# --------------------------------------------------
@todo_bp.route("/<int:todo_id>", methods=["PUT"])
def update_todo(todo_id):
    data = request.get_json()

    if not data:
        return jsonify({"error": "No data received"}), 400

    db = get_db()
    cursor = db.cursor()

    # ✏️ Edit task text
    if "text" in data:
        cursor.execute(
            "UPDATE todos SET text=? WHERE id=?",
            (data["text"], todo_id)
        )

    # ✅ Toggle done
    if "is_done" in data:
        cursor.execute(
            "UPDATE todos SET is_done=? WHERE id=?",
            (data["is_done"], todo_id)
        )

    db.commit()
    return jsonify({"message": "Todo updated"}), 200


# --------------------------------------------------
# Delete todo
# --------------------------------------------------
@todo_bp.route("/<int:todo_id>", methods=["DELETE"])
def delete_todo(todo_id):
    db = get_db()
    cursor = db.cursor()

    cursor.execute(
        "DELETE FROM todos WHERE id=?",
        (todo_id,)
    )

    db.commit()
    return jsonify({"message": "Todo deleted"}), 200


# --------------------------------------------------
# Dashboard overall stats
# --------------------------------------------------
@todo_bp.route("/stats/<int:user_id>", methods=["GET"])
def get_stats(user_id):
    db = get_db()
    cursor = db.cursor()

    total = cursor.execute(
        "SELECT COUNT(*) FROM todos WHERE user_id=?",
        (user_id,)
    ).fetchone()[0]

    completed = cursor.execute(
        "SELECT COUNT(*) FROM todos WHERE user_id=? AND is_done=1",
        (user_id,)
    ).fetchone()[0]

    percent = round((completed / total) * 100, 2) if total > 0 else 0

    return jsonify({
        "total": total,
        "completed": completed,
        "percent": percent
    })


# --------------------------------------------------
# Category-wise stats
# --------------------------------------------------
@todo_bp.route("/stats/category/<int:user_id>", methods=["GET"])
def category_stats(user_id):
    db = get_db()
    cursor = db.cursor()

    rows = cursor.execute("""
        SELECT category,
               COUNT(*) AS total,
               SUM(CASE WHEN is_done = 1 THEN 1 ELSE 0 END) AS completed
        FROM todos
        WHERE user_id=?
        GROUP BY category
    """, (user_id,)).fetchall()

    result = {}
    for r in rows:
        result[r["category"]] = {
            "total": r["total"],
            "completed": r["completed"]
        }

    return jsonify(result)


# --------------------------------------------------
# Weekly progress (last 7 days)
# --------------------------------------------------
@todo_bp.route("/stats/weekly/<int:user_id>", methods=["GET"])
def weekly_stats(user_id):
    db = get_db()
    cursor = db.cursor()

    today = datetime.now().date()
    start_date = today - timedelta(days=6)

    rows = cursor.execute("""
        SELECT DATE(created_at) AS day,
               COUNT(*) AS completed
        FROM todos
        WHERE user_id=?
          AND is_done=1
          AND DATE(created_at) BETWEEN ? AND ?
        GROUP BY DATE(created_at)
    """, (user_id, start_date, today)).fetchall()

    data = {}
    for i in range(7):
        day = start_date + timedelta(days=i)
        data[day.strftime("%a")] = 0

    for r in rows:
        day_name = datetime.strptime(r["day"], "%Y-%m-%d").strftime("%a")
        data[day_name] = r["completed"]

    return jsonify(data)
