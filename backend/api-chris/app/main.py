import os
import hashlib
import bcrypt
import jwt
from fastapi import FastAPI, HTTPException, Header, Request
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from sqlalchemy import text
from app.db import engine

app = FastAPI()
SECRET = os.getenv("JWT_SECRET", "secret")



def query(sql, params={}):
    with engine.begin() as conn:
        result = conn.execute(text(sql), params)
        if result.returns_rows:
            return [dict(row._mapping) for row in result]
        return []


def get_user_id(authorization):
    try:
        token = authorization.replace("Bearer ", "")
        return jwt.decode(token, SECRET, algorithms=["HS256"])["user_id"]
    except Exception:
        raise HTTPException(401, "Invalid token")


HOUSEHOLD_LIMIT = 4

query("""
CREATE TABLE IF NOT EXISTS user_signals (
  id      SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  kind    VARCHAR(20),
  value   VARCHAR(255),
  UNIQUE (user_id, kind, value)
)
""")


def save_signals(user_id, signals):
    for kind, value in signals.items():
        if value:
            query(
                "INSERT INTO user_signals (user_id, kind, value) VALUES (:u, :k, :v) ON CONFLICT DO NOTHING",
                {"u": user_id, "k": kind, "v": value},
            )


def request_signals(request):
    ip = request.headers.get("x-forwarded-for", "").split(",")[0].strip()
    return {
        "ip": ip.rsplit(".", 1)[0] + ".x" if ip else None,
        "device": request.headers.get("x-device-id"),
    }


class Signup(BaseModel):
    name: str
    email: str
    password: str

class Login(BaseModel):
    email: str
    password: str

class UpdateUser(BaseModel):
    name: str | None = None
    email: str | None = None

class Billing(BaseModel):
    card_number: str
    billing_address: str

class UpdateTicketType(BaseModel):
    price: float | None = None
    quantity_total: int | None = None


@app.post("/auth/signup")
def signup(body: Signup, request: Request):
    if query("SELECT id FROM users WHERE email = :email", {"email": body.email}):
        raise HTTPException(409, "Email already in use")

    hashed = bcrypt.hashpw(body.password.encode(), bcrypt.gensalt()).decode()
    user = query(
        "INSERT INTO users (name, email, password_hash) VALUES (:name, :email, :hash) "
        "RETURNING id, name, email, created_at",
        {"name": body.name, "email": body.email, "hash": hashed},
    )[0]
    save_signals(user["id"], request_signals(request))
    user["created_at"] = str(user["created_at"])
    return JSONResponse(status_code=201, content=user)


@app.post("/auth/login")
def login(body: Login, request: Request):
    rows = query("SELECT id, password_hash FROM users WHERE email = :email", {"email": body.email})
    if not rows or not bcrypt.checkpw(body.password.encode(), rows[0]["password_hash"].encode()):
        raise HTTPException(401, "Invalid credentials")
    save_signals(rows[0]["id"], request_signals(request))
    return {"token": jwt.encode({"user_id": rows[0]["id"]}, SECRET, algorithm="HS256")}


@app.get("/users/me")
def get_me(authorization: str = Header("")):
    rows = query("SELECT id, name, email, created_at FROM users WHERE id = :id", {"id": get_user_id(authorization)})
    if not rows:
        raise HTTPException(404, "User not found")
    rows[0]["created_at"] = str(rows[0]["created_at"])
    return rows[0]


@app.patch("/users/me")
def update_me(body: UpdateUser, authorization: str = Header("")):
    user_id = get_user_id(authorization)
    if body.email and query("SELECT id FROM users WHERE email = :email AND id != :id", {"email": body.email, "id": user_id}):
        raise HTTPException(409, "Email already in use")
    rows = query(
        "UPDATE users SET name = COALESCE(:name, name), email = COALESCE(:email, email) "
        "WHERE id = :id RETURNING id, name, email, created_at",
        {"name": body.name, "email": body.email, "id": user_id},
    )
    rows[0]["created_at"] = str(rows[0]["created_at"])
    return rows[0]


@app.get("/users/me/tickets")
def my_tickets(authorization: str = Header("")):
    return query(
        "SELECT id, order_id, ticket_type_id, status, qr_code FROM tickets WHERE owner_id = :id",
        {"id": get_user_id(authorization)},
    )


@app.get("/users/me/orders")
def my_orders(authorization: str = Header("")):
    rows = query(
        "SELECT id, event_id, status, total, created_at FROM orders WHERE user_id = :id",
        {"id": get_user_id(authorization)},
    )
    for r in rows:
        r["total"] = str(r["total"])
        r["created_at"] = str(r["created_at"])
    return rows


@app.patch("/ticket-types/{id}")
def update_ticket_type(id: int, body: UpdateTicketType, authorization: str = Header("")):
    get_user_id(authorization)
    rows = query(
        "UPDATE ticket_types SET price = COALESCE(:price, price), quantity_total = COALESCE(:qty, quantity_total) "
        "WHERE id = :id RETURNING id, event_id, name, price, quantity_total, quantity_sold",
        {"price": body.price, "qty": body.quantity_total, "id": id},
    )
    if not rows:
        raise HTTPException(404, "Ticket type not found")
    rows[0]["price"] = str(rows[0]["price"])
    return rows[0]


@app.post("/users/me/billing")
def save_billing(body: Billing, authorization: str = Header("")):
    card = hashlib.sha256(body.card_number.replace(" ", "").encode()).hexdigest()
    address = " ".join(body.billing_address.lower().replace(",", " ").split())
    save_signals(get_user_id(authorization), {"card": card, "address": address})
    return {"saved": True}


@app.get("/users/clusters")
def clusters():
    return query("""
        SELECT kind, value, COUNT(DISTINCT user_id) AS accounts, ARRAY_AGG(DISTINCT user_id) AS user_ids
        FROM user_signals
        GROUP BY kind, value
        HAVING COUNT(DISTINCT user_id) > 1
    """)


@app.get("/users/me/household-limit")
def household_limit(event_id: int, authorization: str = Header("")):
    me = get_user_id(authorization)
    linked = query("""
        SELECT DISTINCT b.user_id FROM user_signals a
        JOIN user_signals b ON a.kind = b.kind AND a.value = b.value
        WHERE a.user_id = :me
    """, {"me": me})
    household = sorted({me} | {r["user_id"] for r in linked})

    owned = query("""
        SELECT COUNT(*) AS n FROM tickets t
        JOIN ticket_types tt ON t.ticket_type_id = tt.id
        WHERE tt.event_id = :event AND t.owner_id = ANY(:ids)
    """, {"event": event_id, "ids": household})[0]["n"]

    return {"household_user_ids": household, "owned": owned, "remaining": max(0, HOUSEHOLD_LIMIT - owned), "allowed": owned < HOUSEHOLD_LIMIT}


@app.get("/auth/db_test")
def db_test():
    query("SELECT 1")
    return {"status": "healthy"}
