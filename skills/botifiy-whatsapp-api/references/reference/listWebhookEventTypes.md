# List Webhook Event Types

Source: https://botifiy.com/whatsapp-api/docs/reference/listWebhookEventTypes

`GET /webhook-event-types`

Required scope: `webhooks:read`

List every webhook event type you can subscribe to.

Use the returned `type` values in the `events` array when you create or update a webhook.

`defaultEnabled` marks the events a webhook receives when it is created with an empty `events` list.

`enabledGlobally` is false for event types that are currently turned off for every account; webhooks do not receive them.

Webhook receivers should be backend endpoints. Verify signatures, respond quickly, and process heavy chatbot work asynchronously when possible.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/webhook-event-types \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/webhook-event-types", {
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
    "https://panel.botifiy.com/api/webhook-event-types",
    headers={
        "x-api-key": "YOUR_API_KEY",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

## Response

200

- `globalEnabled` (boolean): Whether webhook delivery is enabled on the platform.
- `webhookByEvents` (boolean): When true, webhook delivery can append event-specific paths according to the webhook policy. Limits: Platform default for sending each event type to its own URL path.
- `events` (object[]): Optional webhook event types to subscribe to. Omit it or use an empty array for all enabled events; use message.received for chatbot auto-replies.
- `events[].defaultEnabled` (boolean): Included when a webhook subscribes with an empty events list.
- `events[].description` (string): Human-readable description text. Limits: What the event means.
- `events[].enabledGlobally` (boolean): Whether this event type is delivered at all right now.
- `events[].type` (string): Event type name, for example message.received.

```json
{
  "globalEnabled": true,
  "webhookByEvents": false,
  "events": [
    {
      "defaultEnabled": true,
      "description": "Inbound WhatsApp message received by the instance.",
      "enabledGlobally": true,
      "type": "message.received"
    },
    {
      "defaultEnabled": true,
      "description": "WhatsApp sent, delivered, read, or failed status update.",
      "enabledGlobally": true,
      "type": "message.status"
    }
  ]
}
```

## Status codes

- `200`: Success
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `429`: API rate limit exceeded
- `500`: Server error
