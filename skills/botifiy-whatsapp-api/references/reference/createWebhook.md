# Create Webhook

Source: https://botifiy.com/whatsapp-api/docs/reference/createWebhook

`POST /instances/{instanceId}/webhooks`

Required scope: `webhooks:write`

Create a webhook endpoint.

Webhook receivers should be backend endpoints. Verify signatures, respond quickly, and process heavy chatbot work asynchronously when possible.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/webhooks \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
  "url": "https://bot.example.com/botifiy/webhook",
  "enabled": true,
  "events": [
    "message.received"
  ],
  "webhookByEvents": false,
  "headers": {
    "x-source": "botifiy"
  },
  "secret": "YOUR_WEBHOOK_SECRET"
}'
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/webhooks", {
  method: "POST",
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "content-type": "application/json",
  },
  body: JSON.stringify({
    "url": "https://bot.example.com/botifiy/webhook",
    "enabled": true,
    "events": [
      "message.received"
    ],
    "webhookByEvents": false,
    "headers": {
      "x-source": "botifiy"
    },
    "secret": "YOUR_WEBHOOK_SECRET"
  }),
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.post(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/webhooks",
    headers={
        "x-api-key": "YOUR_API_KEY",
        "content-type": "application/json",
    },
    json={
        "url": "https://bot.example.com/botifiy/webhook",
        "enabled": True,
        "events": [
            "message.received",
        ],
        "webhookByEvents": False,
        "headers": {
            "x-source": "botifiy",
        },
        "secret": "YOUR_WEBHOOK_SECRET",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.

### Body

- `url` (string, required): Webhook delivery URL. Must use http or https and should be a backend endpoint you control.
- `enabled` (boolean): Whether this webhook endpoint is active.
- `events` (string[]): Optional webhook event types to subscribe to. Omit it or use an empty array for all enabled events; use message.received for chatbot auto-replies.
- `webhookByEvents` (boolean): When true, webhook delivery can append event-specific paths according to the webhook policy.
- `headers` (object): Optional custom headers for webhook delivery. Do not use reserved headers.
- `headers.x-source` (string): Value for x-source.
- `secret` (string): Webhook signing secret. Store it securely and verify inbound webhook signatures on the raw request body.

## Response

201

- `webhook` (object)
- `webhook.id` (string)
- `webhook.secretsIncluded` (boolean)

```json
{
  "webhook": {
    "id": "...",
    "secretsIncluded": false
  }
}
```

## Status codes

- `201`: Success
- `400`: Invalid instance ID / Invalid URL / Unsupported URL protocol / URL credentials not allowed / Missing URL host / URL not allowed / Invalid enabled / Invalid webhookByEvents / Invalid events / Invalid event value / Unknown event type / Invalid headers / Empty header name / Invalid header value / Reserved header / Invalid secret
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found
- `429`: API rate limit exceeded
- `500`: Server error
