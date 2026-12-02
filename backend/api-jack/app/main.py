from flask import Flask, jsonify
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from werkzeug.exceptions import HTTPException

from app import waiting_room
from app.db import engine

app = Flask(__name__)
app.register_blueprint(waiting_room.bp)


@app.errorhandler(HTTPException)
def json_error(exc):
    return jsonify(error=exc.description), exc.code


@app.get("/db_test")
def db_test():
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
    except SQLAlchemyError as exc:
        return jsonify(error=f"database unreachable: {exc.__class__.__name__}"), 500
    return jsonify(status="ok")
