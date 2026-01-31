from flask import Blueprint, request, jsonify
from database import get_db

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.json
    db = get_db()
    cursor = db.cursor()

    try:
        cursor.execute(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            (data["name"], data["email"], data["password"])
        )
        db.commit()
        return jsonify({"message": "User created"})
    except:
        return jsonify({"error": "User already exists"}), 400


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json
    db = get_db()
    cursor = db.cursor()

    user = cursor.execute(
        "SELECT * FROM users WHERE email=? AND password=?",
        (data["email"], data["password"])
    ).fetchone()

    if user:
        return jsonify(dict(user))
    return jsonify({"error": "Invalid credentials"}), 401
