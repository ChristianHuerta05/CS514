import os

from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    raise RuntimeError(
        "DATABASE_URL is not set; copy .env.example to .env and fill it in"
    )

# Neon suspends idle connections, so test each one before use.
engine = create_engine(DATABASE_URL, pool_pre_ping=True)


def query(sql, **params):
    """Run one statement in its own transaction; return rows as dicts."""
    with engine.begin() as conn:
        result = conn.execute(text(sql), params)
        return [dict(r._mapping) for r in result] if result.returns_rows else []
