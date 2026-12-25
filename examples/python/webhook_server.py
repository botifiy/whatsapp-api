"""Receive Botifiy API webhooks: verify the signature, drop duplicates, acknowledge fast.

Python 3.9+, standard library only.

    BOTIFIY_WEBHOOK_SECRET=... PORT=3000 python3 webhook_server.py

Then create a webhook pointing at https://your-domain/botifiy/webhook with the same secret.
"""
import hashlib
import hmac
import json
import os
import re
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

SECRET = os.environ.get("BOTIFIY_WEBHOOK_SECRET")
PORT = int(os.environ.get("PORT", "3000"))

# Delivery is at least once: remember event ids. Use your database in production, not memory.
seen = set()
seen_lock = threading.Lock()


def is_valid_botifiy_signature(raw_body: bytes, signature: str, webhook_secret: str) -> bool:
    """x-botifiy-signature = HMAC-SHA256(raw body bytes, secret), lowercase hex."""
    if not signature or not re.fullmatch(r"[0-9a-fA-F]{64}", signature):
        return False
    expected = hmac.new(webhook_secret.encode("utf-8"), raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(signature.lower(), expected)


def handle_event(event: dict) -> None:
    # Your business logic. Runs after the 2xx response, so slow work never makes Botifiy retry.
    data = event.get("data") or {}
    if event.get("event") == "message.received":
        print(f"message from {data.get('remoteJid')}: {data.get('text', '(non-text)')}", flush=True)
    elif event.get("event") == "message.status":
        print(f"message {data.get('messageId')} is now {data.get('status')}", flush=True)
    else:
        print(f"event {event.get('event')}", flush=True)


class Handler(BaseHTTPRequestHandler):
    def do_POST(self):
        if self.path != "/botifiy/webhook":
            self.send_response(404)
            self.end_headers()
            return
        raw_body = self.rfile.read(int(self.headers.get("content-length", 0)))  # raw bytes, before JSON parsing
        if not is_valid_botifiy_signature(raw_body, self.headers.get("x-botifiy-signature", ""), SECRET):
            self.send_response(401)
            self.end_headers()
            return
        event = json.loads(raw_body)
        self.send_response(200)  # acknowledge first
        self.end_headers()
        with seen_lock:
            if event.get("id") in seen:
                return
            seen.add(event.get("id"))
        threading.Thread(target=handle_event, args=(event,), daemon=True).start()

    def log_message(self, *args):
        pass  # keep request logs (and anything sensitive in them) out of stdout


if __name__ == "__main__":
    if not SECRET:
        sys.exit("Set BOTIFIY_WEBHOOK_SECRET (the secret you gave the webhook).")
    print(f"Listening on http://localhost:{PORT}/botifiy/webhook", flush=True)
    ThreadingHTTPServer(("", PORT), Handler).serve_forever()
