import json
import os
import time
import httpx
from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

URLS = {
    "auth": os.getenv("API_CHRIS_URL"),
    "users": os.getenv("API_CHRIS_URL"),
    "ticket-types": os.getenv("API_CHRIS_URL"),
    "trust": os.getenv("API_FELIPE_URL"),
    "events": os.getenv("API_JACK_URL"),
    "venues": os.getenv("API_JACK_URL"),
    "orders": os.getenv("API_JURNE_URL"),
    "tickets": os.getenv("API_JURNE_URL"),
}

HONEYPOT_EVENT_ID = 9999
BLOCK_SECONDS = 15
blocked_until = {}

HONEYPOT_EVENT = {
    "id": HONEYPOT_EVENT_ID,
    "venue_id": 2,
    "title": "After Hours Soundcheck",
    "starts_at": "2026-12-18T23:30:00",
    "onsale_at": "2026-09-01T09:00:00",
    "note": "Invite-only load-in. Door is the alley side, not the box office.",
    "venue": {
        "id": 2,
        "name": "The Crocodile",
        "city": "Seattle",
        "capacity": 550,
    },
    "ticket_types": [
        {
            "id": 999901,
            "name": "GA",
            "price": 18,
            "quantity_total": 40,
            "quantity_sold": 12,
            "remaining": 28,
        },
        {
            "id": 999902,
            "name": "Rail",
            "price": 35,
            "quantity_total": 12,
            "quantity_sold": 4,
            "remaining": 8,
        },
    ],
}

BLOCKED_BODY = json.dumps({"error": "blocked", "message": "Session revoked."})


def client_ip(request: Request):
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    if request.client and request.client.host:
        return request.client.host
    return "unknown"


def is_blocked(ip):
    expires = blocked_until.get(ip)
    if expires is None:
        return False
    if time.time() >= expires:
        blocked_until.pop(ip, None)
        return False
    return True


def block_ip(ip):
    blocked_until[ip] = time.time() + BLOCK_SECONDS


def blocked_response():
    return Response(content=BLOCKED_BODY, status_code=403, media_type="application/json")


def is_honeypot_detail(path, method):
    if method.upper() != "GET":
        return False
    parts = path.strip("/").split("/")
    return len(parts) == 2 and parts[0] == "events" and parts[1] == str(HONEYPOT_EVENT_ID)


def inject_honeypot(content, path, method, status_code):
    if method.upper() != "GET" or status_code != 200:
        return content
    if path.strip("/") != "events":
        return content
    try:
        data = json.loads(content)
    except (json.JSONDecodeError, TypeError, UnicodeDecodeError):
        return content
    if not isinstance(data, list):
        return content
    if any(isinstance(row, dict) and row.get("id") == HONEYPOT_EVENT_ID for row in data):
        return content
    data.append(HONEYPOT_EVENT)
    return json.dumps(data).encode("utf-8")


@app.api_route("/{path:path}", methods=["GET", "POST", "PUT", "PATCH", "DELETE"])
async def proxy(path: str, request: Request):
    ip = client_ip(request)
    if is_blocked(ip):
        return blocked_response()

    if is_honeypot_detail(path, request.method):
        block_ip(ip)
        return blocked_response()

    actual_path = path.split("/")[0]
    where_to_route = URLS.get(actual_path)

    if not where_to_route:
        return Response("endpoint does not exist", status_code=404)

    bad_headers = {"host", "transfer-encoding", "content-length", "connection", "accept-encoding"}
    headers = {k: v for k, v in request.headers.items() if k.lower() not in bad_headers}

    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            res = await client.request(
                method=request.method,
                url=f"{where_to_route}/{path}",
                params=request.query_params,
                content=await request.body(),
                headers=headers,
            )
        body = inject_honeypot(res.content, path, request.method, res.status_code)
        media = res.headers.get("content-type")
        if body is not res.content:
            media = "application/json"
        return Response(content=body, status_code=res.status_code, media_type=media)
    except httpx.TimeoutException:
        return Response('{"error": "Backend service is waking up, please retry in a few seconds"}', status_code=504, media_type="application/json")
    except httpx.RequestError as exc:
        return Response(f'{{"error": "Failed to connect to backend: {exc}"}}', status_code=502, media_type="application/json")
