from flask import Blueprint, request, jsonify, make_response
from database import get_db
from datetime import datetime, timedelta

todo_bp = Blueprint("todos", __name__)

# ==================================================
# ✅ GLOBAL CORS + OPTIONS HANDLER (FIXES 405 ERRORS)
# ==================================================
@todo_bp.before_request
def handle_preflight():
    if request.method == "OPTIONS":
        response = make_response()
        response.headers["Access-Control-Allow-Origin"] = "*"
        response.headers["Access-Control-Allow-Headers"] = "Content-Type"
        response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
        return response

# --------------------------------------------------
# DAILY RESET (remove yesterday completed tasks)
# --------------------------------------------------
@todo_bp.route("/reset/<int:user_id>", methods=["POST"])
def reset_daily_tasks(user_id):
    db = get_db()
    cursor = db.cursor()

    today = datetime.now().date()

    cursor.execute("""
        DELETE FROM todos
        WHERE user_id=?
        AND is_done=1
        AND DATE(created_at) < ?
    """, (user_id, today))

    db.commit()
    return jsonify({"message": "Daily reset complete"})

# --------------------------------------------------
# Get todos
# --------------------------------------------------
@todo_bp.route("/<int:user_id>", methods=["GET"])
def get_todos(user_id):
    db = get_db()
    cursor = db.cursor()

    rows = cursor.execute("""
        SELECT *
        FROM todos
        WHERE user_id=?
        ORDER BY
          is_done ASC,
          CASE priority
            WHEN 'high' THEN 1
            WHEN 'medium' THEN 2
            WHEN 'low' THEN 3
            ELSE 4
          END,
          due_date ASC,
          created_at DESC
    """, (user_id,)).fetchall()

    return jsonify([dict(r) for r in rows])

# --------------------------------------------------
# Add todo
# --------------------------------------------------
@todo_bp.route("/", methods=["POST"])
def add_todo():
    data = request.get_json()
    if not data:
        return jsonify({"error": "No data received"}), 400

    db = get_db()
    cursor = db.cursor()

    cursor.execute("""
        INSERT INTO todos (
            user_id, category, text, priority,
            due_date, is_done, created_at
        )
        VALUES (?, ?, ?, ?, ?, 0, CURRENT_TIMESTAMP)
    """, (
        data["user_id"],
        data["category"],
        data["text"],
        data.get("priority", "medium"),
        data.get("due_date"),
    ))

    db.commit()
    return jsonify({"message": "Todo added"}), 201

# --------------------------------------------------
# Update todo
# --------------------------------------------------
@todo_bp.route("/<int:todo_id>", methods=["PUT"])
def update_todo(todo_id):
    data = request.get_json()
    db = get_db()
    cursor = db.cursor()

    if "text" in data:
        cursor.execute("UPDATE todos SET text=? WHERE id=?", (data["text"], todo_id))
    if "is_done" in data:
        cursor.execute("UPDATE todos SET is_done=? WHERE id=?", (data["is_done"], todo_id))
    if "priority" in data:
        cursor.execute("UPDATE todos SET priority=? WHERE id=?", (data["priority"], todo_id))
    if "due_date" in data:
        cursor.execute("UPDATE todos SET due_date=? WHERE id=?", (data["due_date"], todo_id))

    db.commit()
    return jsonify({"message": "Todo updated"})

# --------------------------------------------------
# Delete todo
# --------------------------------------------------
@todo_bp.route("/<int:todo_id>", methods=["DELETE"])
def delete_todo(todo_id):
    db = get_db()
    cursor = db.cursor()
    cursor.execute("DELETE FROM todos WHERE id=?", (todo_id,))
    db.commit()
    return jsonify({"message": "Todo deleted"})

# --------------------------------------------------
# Category stats
# --------------------------------------------------
@todo_bp.route("/stats/category/<int:user_id>", methods=["GET"])
def category_stats(user_id):
    db = get_db()
    cursor = db.cursor()

    rows = cursor.execute("""
        SELECT category,
               COUNT(*) AS total,
               SUM(CASE WHEN is_done=1 THEN 1 ELSE 0 END) AS completed
        FROM todos
        WHERE user_id=?
        GROUP BY category
    """, (user_id,)).fetchall()

    result = {}
    for r in rows:
        result[r["category"]] = {
            "total": r["total"],
            "completed": r["completed"] or 0
        }

    return jsonify(result)

# --------------------------------------------------
# Weekly stats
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

    data = { (start_date + timedelta(days=i)).strftime("%a"): 0 for i in range(7) }

    for r in rows:
        day_name = datetime.strptime(r["day"], "%Y-%m-%d").strftime("%a")
        data[day_name] = r["completed"]

    return jsonify(data)

# --------------------------------------------------
# Today stats (Daily Goal)
# --------------------------------------------------
@todo_bp.route("/stats/today/<int:user_id>", methods=["GET"])
def today_stats(user_id):
    db = get_db()
    cursor = db.cursor()
    today = datetime.now().strftime("%Y-%m-%d")

    total = cursor.execute("""
        SELECT COUNT(*) FROM todos
        WHERE user_id=? AND DATE(created_at)=?
    """, (user_id, today)).fetchone()[0]

    completed = cursor.execute("""
        SELECT COUNT(*) FROM todos
        WHERE user_id=? AND DATE(created_at)=?
        AND is_done=1
    """, (user_id, today)).fetchone()[0]

    percent = round((completed / total) * 100, 2) if total > 0 else 0

    return jsonify({
        "total": total,
        "completed": completed,
        "percent": percent
    })

# --------------------------------------------------
# COUNT TODOS
# --------------------------------------------------
@todo_bp.route("/count/<int:user_id>", methods=["GET"])
def get_todo_count(user_id):
    db = get_db()
    cursor = db.cursor()
    count = cursor.execute(
        "SELECT COUNT(*) FROM todos WHERE user_id=?",
        (user_id,)
    ).fetchone()[0]

    return jsonify({"count": count})

# --------------------------------------------------
# SAVE FOCUS TIME
# --------------------------------------------------
@todo_bp.route("/focus", methods=["POST"])
def save_focus_time():
    data = request.get_json()
    db = get_db()
    cursor = db.cursor()

    cursor.execute("""
        INSERT INTO focus_time (user_id, schedule, seconds)
        VALUES (?, ?, ?)
    """, (
        data["user_id"],
        data["schedule"],
        data["seconds"]
    ))

    db.commit()
    return jsonify({"message": "Focus saved"}), 201
