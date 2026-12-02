"""Virtual waiting room: random before onsale lottery, paced admission, signed purchase passes."""

import os
import random
import time

import jwt
from flask import Blueprint, abort, jsonify, request

from app.db import query

bp = Blueprint("waiting_room", __name__)
SECRET = os.getenv("JWT_SECRET", "secret")

# Configured settings for waiting room prefereneces
ADMIT_PER_MINUTE = 10
PASS_MINUTES = 10
SUBNET_CAP = 3
POLL_SECONDS = 2
last_poll = {}  # (event_id, user_id) -> time of last status check, for poll_seconds check.

query("""
CREATE TABLE IF NOT EXISTS queue_entries (
  id        SERIAL PRIMARY KEY,
  event_id  INT REFERENCES events(id),
  user_id   INT REFERENCES users(id),
  ip_subnet VARCHAR(64),
  sort_key  DOUBLE PRECISION,
  joined_at TIMESTAMP DEFAULT LOCALTIMESTAMP,
  UNIQUE (event_id, user_id)
)
""")

# Adapted from api-chris
def get_user_id():
    try:
        token = request.headers.get("Authorization", "").replace("Bearer ", "")
        claims = jwt.decode(token, SECRET, algorithms=["HS256"])
    except jwt.InvalidTokenError:
        abort(401, "Invalid token")
    if (
        "user_id" not in claims or "kind" in claims
    ):  # block purchase passes from being used as login tokens 
        abort(401, "Invalid token")
    return claims["user_id"]

# Adapted from api-chris
def ip_subnet():
    ip = (
        request.headers.get("x-forwarded-for", request.remote_addr or "")
        .split(",")[0]
        .strip()
    )
    return ip.rsplit(".", 1)[0] + ".x" if ip else None


def position(event_id, sort_key):
    return query(
        "SELECT COUNT(*) AS n FROM queue_entries WHERE event_id = :e AND sort_key <= :k",
        e=event_id,
        k=sort_key,
    )[0]["n"]


@bp.post("/events/<int:event_id>/queue/join")
def join(event_id):
    user_id, subnet = get_user_id(), ip_subnet()
    event = query(
        "SELECT LOCALTIMESTAMP < onsale_at AS early FROM events WHERE id = :e",
        e=event_id,
    )
    if not event:
        abort(404, "Event not found")
    others = query(
        "SELECT COUNT(*) AS n FROM queue_entries WHERE event_id = :e AND ip_subnet = :s AND user_id != :u",
        e=event_id,
        s=subnet,
        u=user_id,
    )[0]["n"]
    if others >= SUBNET_CAP:
        abort(429, "Too many queue entries from this network")
    # Before onsale: random key in [0,1). After: arrival time. Rejoins keep their key.
    key = random.random() if event[0]["early"] else time.time()
    row = query(
        "INSERT INTO queue_entries (event_id, user_id, ip_subnet, sort_key) VALUES (:e, :u, :s, :k) "
        "ON CONFLICT (event_id, user_id) DO UPDATE SET sort_key = queue_entries.sort_key RETURNING sort_key",
        e=event_id,
        u=user_id,
        s=subnet,
        k=key,
    )[0]
    return jsonify(position=position(event_id, row["sort_key"]))


@bp.get("/events/<int:event_id>/queue/status")
def status(event_id):
    user_id = get_user_id()
    if time.time() - last_poll.get((event_id, user_id), 0) < POLL_SECONDS:
        return (
            jsonify(error="Polling too fast"),
            429,
            {"Retry-After": str(POLL_SECONDS)},
        )
    last_poll[(event_id, user_id)] = time.time()

    rows = query(
        "SELECT q.sort_key, EXTRACT(EPOCH FROM LOCALTIMESTAMP - e.onsale_at) AS since "
        "FROM queue_entries q JOIN events e ON e.id = q.event_id WHERE q.event_id = :e AND q.user_id = :u",
        e=event_id,
        u=user_id,
    )
    if not rows:
        abort(404, "Not in queue for this event")
    pos = position(event_id, rows[0]["sort_key"])
    if pos > float(rows[0]["since"] or 0) * ADMIT_PER_MINUTE / 60:
        return jsonify(position=pos, admitted=False)

    issued_at = int(time.time())    
    purchase_pass = jwt.encode(
        {
            "user_id": user_id,
            "event_id": event_id,
            "kind": "queue_pass",
            "iat": issued_at,
            "exp": issued_at + PASS_MINUTES * 60,
        },
        SECRET,
        algorithm="HS256",
    )
    return jsonify(position=pos, admitted=True, purchase_pass=purchase_pass)
