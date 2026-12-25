# List Webhook Events

Source: https://botifiy.com/whatsapp-api/docs/reference/listWebhookEvents

`GET /instances/{instanceId}/webhook-events`

Required scope: `webhooks:read`

List recent webhook deliveries for an instance, newest first.

Returns up to the 100 most recent webhook events for the instance, newest first.

Events skipped because no webhook subscribed to them have status `filtered` and are hidden unless `includeFiltered=true`.

Use an event `id` with Replay Webhook Event to deliver a `dead_letter` event again.

Field names in this response are snake_case.

Webhook receivers should be backend endpoints. Verify signatures, respond quickly, and process heavy chatbot work asynchronously when possible.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID/webhook-events \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/webhook-events", {
  method: "GET",
  headers: {
    "x-api-key": "YOUR_API_KEY",
  },
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.get(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/webhook-events",
    headers={
        "x-api-key": "YOUR_API_KEY",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.

### Query parameters

- `includeFiltered` (string)

## Response

200

- `events` (object[]): Optional webhook event types to subscribe to. Omit it or use an empty array for all enabled events; use message.received for chatbot auto-replies.
- `events[].id` (string (uuid)): Webhook event ID. Use it with Replay Webhook Event.
- `events[].event_type` (string): Event type, for example message.received.
- `events[].status` (string): Delivery status. Values: queued, retrying, delivered, failed, dead_letter, filtered.
- `events[].attempt_count` (integer): Delivery attempts so far.
- `events[].next_attempt_at` (string (date-time) | null): When the next retry is scheduled, if any.
- `events[].last_error` (string | null): Last delivery error from your webhook endpoint, if any.
- `events[].dead_lettered_at` (string (date-time) | null): When delivery stopped retrying, if it did.
- `events[].created_at` (string (date-time)): When the event was created.

```json
{
  "events": [
    {
      "id": "55555555-5555-4555-8555-555555555555",
      "event_type": "message.received",
      "status": "delivered",
      "attempt_count": 1,
      "next_attempt_at": null,
      "last_error": null,
      "dead_lettered_at": null,
      "created_at": "2026-06-20T10:00:00.000Z"
    },
    {
      "id": "66666666-6666-4666-8666-666666666666",
      "event_type": "message.status",
      "status": "dead_letter",
      "attempt_count": 5,
      "next_attempt_at": null,
      "last_error": "Webhook endpoint returned HTTP 500",
      "dead_lettered_at": "2026-06-20T11:30:00.000Z",
      "created_at": "2026-06-20T10:05:00.000Z"
    }
  ]
}
```

## Status codes

- `200`: Success
- `400`: Invalid instance ID
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found
- `429`: API rate limit exceeded
- `500`: Server error
