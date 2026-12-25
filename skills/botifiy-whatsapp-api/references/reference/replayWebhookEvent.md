# Replay Webhook Event

Source: https://botifiy.com/whatsapp-api/docs/reference/replayWebhookEvent

`POST /instances/{instanceId}/webhook-events/{eventId}/replay`

Required scope: `webhooks:replay`

Replay a dead-letter webhook event.

Webhook receivers should be backend endpoints. Verify signatures, respond quickly, and process heavy chatbot work asynchronously when possible.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/webhook-events/EVENT_ID/replay \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/webhook-events/EVENT_ID/replay", {
  method: "POST",
  headers: {
    "x-api-key": "YOUR_API_KEY",
  },
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.post(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/webhook-events/EVENT_ID/replay",
    headers={
        "x-api-key": "YOUR_API_KEY",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.
- `eventId` (string, required): Dead-letter webhook event ID.

## Response

202

- `replayed` (boolean)
- `event` (object)
- `event.id` (string)
- `event.status` (string)
- `event.next_attempt_at` (string)

```json
{
  "replayed": true,
  "event": {
    "id": "...",
    "status": "retrying",
    "next_attempt_at": "2026-06-20T10:00:00.000Z"
  }
}
```

## Status codes

- `202`: Success
- `400`: Invalid instance ID / Invalid webhook event ID
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found / Webhook event not found
- `429`: API rate limit exceeded
- `500`: Server error
