from flask import Flask
from flask_cors import CORS

from routes.auth import auth_bp
from routes.todos import todo_bp
from database import close_db

app = Flask(__name__)

CORS(app, supports_credentials=True)

app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(todo_bp, url_prefix="/api/todos")

@app.teardown_appcontext
def teardown_db(exception):
    close_db(exception)

@app.route("/")
def home():
    return "Ritual Backend Running"

if __name__ == "__main__":
    app.run(debug=True)
