"""Send one WhatsApp text message with Botifiy API, safely retried.

Python 3.9+, standard library only.

    BOTIFIY_API_KEY=... INSTANCE_ID=... TO=201000000000 python3 send_message.py "Your order has shipped"

- The key comes from the environment, never from code.
- One idempotency-key per logical message, reused on every retry, so it is never sent twice.
- A 202 MESSAGE_STILL_PROCESSING is not a failure: the message is on its way.
- Retries only when the API says retryable, after the wait it asks for.
"""
import json
import os
import sys
import time
import urllib.error
import urllib.request
import uuid

API = "https://panel.botifiy.com/api"
API_KEY = os.environ.get("BOTIFIY_API_KEY")
INSTANCE_ID = os.environ.get("INSTANCE_ID")
TO = os.environ.get("TO")
TEXT = sys.argv[1] if len(sys.argv) > 1 else "Hello from Botifiy API"


class NotSent(Exception):
    def __init__(self, body):
        super().__init__(body.get("error", "Not sent"))
        self.body = body


def send_text(idempotency_key, max_attempts=3):
    for attempt in range(1, max_attempts + 1):
        request = urllib.request.Request(
            f"{API}/instances/{INSTANCE_ID}/messages/text",
            data=json.dumps({"remoteJid": TO, "text": TEXT}).encode("utf-8"),
            method="POST",
            headers={
                "x-api-key": API_KEY,
                "content-type": "application/json",
                "idempotency-key": idempotency_key,  # same key on every retry of this message
            },
        )
        try:
            # A send waits up to 20 seconds for WhatsApp.
            with urllib.request.urlopen(request, timeout=35) as response:
                body = json.loads(response.read() or b"{}")
                if response.status == 202:
                    # MESSAGE_STILL_PROCESSING: accepted, WhatsApp hasn't confirmed yet. Do not resend.
                    return {"state": "processing", **body}
                return {"state": "sent", **body}
        except urllib.error.HTTPError as error:
            body = json.loads(error.read() or b"{}")
            if body.get("action") == "retry_later_with_new_idempotency_key":
                # This attempt is finished (for example MESSAGE_EXPIRED). A later retry needs a new key.
                raise NotSent(body)
            if body.get("retryable") and attempt < max_attempts:
                wait = body.get("retryAfterSeconds") or error.headers.get("retry-after") or 2**attempt
                time.sleep(float(wait))
                continue
            raise NotSent(body)
        except (urllib.error.URLError, TimeoutError):
            # Network error or timeout: retrying with the same key is safe.
            if attempt == max_attempts:
                raise
            time.sleep(2**attempt)
    raise RuntimeError("unreachable")


if __name__ == "__main__":
    if not (API_KEY and INSTANCE_ID and TO):
        sys.exit("Set BOTIFIY_API_KEY, INSTANCE_ID and TO (country code, no +).")
    try:
        # In a real app, derive the key from your own data (for example "order-1234-shipped") and store it.
        result = send_text(f"example-{uuid.uuid4()}")
        print(result["state"], result.get("messageId"))
    except NotSent as error:
        print("Not sent:", error, {k: error.body.get(k) for k in ("errorCode", "retryable", "action")}, file=sys.stderr)
        sys.exit(1)
