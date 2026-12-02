from flask import Flask, jsonify, request
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from werkzeug.exceptions import HTTPException

from app import waiting_room
from app.db import engine, query

app = Flask(__name__)
app.register_blueprint(waiting_room.bp)


@app.errorhandler(HTTPException)
def json_error(exc):
    return jsonify(error=exc.description), exc.code


def serialize_event(event):
    event["starts_at"] = event["starts_at"].isoformat() if event["starts_at"] else None
    event["onsale_at"] = event["onsale_at"].isoformat() if event["onsale_at"] else None
    venues = query("SELECT * FROM venues WHERE id = :vid", vid=event["venue_id"])
    event["venue"] = venues[0] if venues else None
    tiers = query(
        "SELECT * FROM ticket_types WHERE event_id = :eid ORDER BY price",
        eid=event["id"],
    )
    for t in tiers:
        t["price"] = str(t["price"])
        t["remaining"] = t["quantity_total"] - t["quantity_sold"]
    event["ticket_types"] = tiers
    return event


@app.get("/events")
def list_events():
    city = request.args.get("city")
    if city:
        rows = query(
            "SELECT e.* FROM events e JOIN venues v ON v.id = e.venue_id"
            " WHERE v.city = :city ORDER BY e.starts_at",
            city=city,
        )
    else:
        rows = query("SELECT * FROM events ORDER BY starts_at")
    return jsonify([serialize_event(r) for r in rows])


@app.get("/events/<int:event_id>")
def get_event(event_id):
    rows = query("SELECT * FROM events WHERE id = :eid", eid=event_id)
    if not rows:
        return jsonify(error="Event not found"), 404
    return jsonify(serialize_event(rows[0]))


@app.get("/venues")
def list_venues():
    return jsonify(query("SELECT * FROM venues ORDER BY name"))


@app.get("/db_test")
def db_test():
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
    except SQLAlchemyError as exc:
        return jsonify(error=f"database unreachable: {exc.__class__.__name__}"), 500
    return jsonify(status="ok")
