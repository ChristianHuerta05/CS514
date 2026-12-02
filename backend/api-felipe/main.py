import os 
import random 
import jwt 

from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel
from sqlalchemy import create_engine, text 



engine = create_engine(os.environ["DATABASE_URL"], pool_pre_ping = True)
SECRET = os.getenv("JWT_SECRET", "secret" )
MAX_TICKETS = {0:2 , 1:4} 
codes = {}

app = FastAPI()


def query(sql, **params):
    with engine.begin() as conn:
        result = conn.execute(text(sql), params)
        return[dict(row._mapping) for row in result] if result.returns_rows else []



# Trust levels and phone column to tables  
query("ALTER TABLE users ADD COLUMN IF NOT EXISTS trust_level INT DEFAULT 0 ")
query("ALTER TABLE users ADD COLUMN IF NOT EXISTS phone VARCHAR(20) UNIQUE")


# Queue priority triggers whenever someones is added to the waiting room 
try:
    query("""
    CREATE OR REPLACE FUNCTION verified_first() RETURNS trigger AS $$ 
    BEGIN 
        IF (SELECT trust_level FROM users WHERE id = new.user_id) = 1 THEN 
            NEW.sort_key = NEW.sort_key - CASE WHEN NEW.sort_key < 1 THEN 1 ELSE 60 END;
        END IF;
        RETURN NEW;
    END $$ LANGUAGE plpgsql
    """
     )
    query("""
    CREATE OR REPLACE TRIGGER queue_priority BEFORE INSERT ON queue_entries 
    FOR EACH ROW EXECUTE FUNCTION verified_first()
    """
    )
except Exception:
    print("queue_entries dont exist yet")


def get_user_id(authorization):
    try: 
        return jwt.decode(authorization.replace("Bearer ", ""), SECRET, algorithms=["HS256"])["user_id"]
    except Exception:
        raise HTTPException(401, "Log in first")

class Phone(BaseModel):
    phone: str

class Code(BaseModel):
    code: str

@app.get("/trust/me")
def me(authorization: str = Header("")):
    level = query("SELECT trust_level FROM users WHERE id= :u", u = get_user_id(authorization))[0]["trust_level"]
    return {"trust_level": level, "max_tickets": MAX_TICKETS[level]}



@app.post("/trust/send")
def send(body: Phone, authorization: str = Header("")):
    user_id = get_user_id(authorization)
    phone = "".join(ch for ch in body.phone if ch.isdigit())
    if query("SELECT id FROM users WHERE phone = :p AND id != :u", p = phone , u = user_id):
        raise HTTPException(409, "That phone number is already verified with another account ")
    code = f"{random.randint(0, 999999):06d}"
    codes[user_id] = (phone, code)
    return {"demo_code": code}


@app.post("/trust/confirm")
def confirm(body: Code, authorization: str = Header("")):
    user_id =get_user_id(authorization)
    phone, code = codes.get(user_id, (None, None))
    if body.code.strip() != code:
        raise HTTPException(400, "Wrong Code Entered")
    query("UPDATE users SET phone = :p , trust_level = 1 WHERE id = :u", p  = phone, u = user_id)
    del codes[user_id]
    return me(authorization)
