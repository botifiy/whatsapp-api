# Update Webhook

Source: https://botifiy.com/whatsapp-api/docs/reference/updateWebhook

`PATCH /instances/{instanceId}/webhooks/{webhookId}`

Required scope: `webhooks:write`

Update webhook URL, events, secret, headers, or enabled state.

Webhook receivers should be backend endpoints. Verify signatures, respond quickly, and process heavy chatbot work asynchronously when possible.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X PATCH https://panel.botifiy.com/api/instances/INSTANCE_ID/webhooks/WEBHOOK_ID \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
  "enabled": true,
  "events": [
    "message.received"
  ],
  "webhookByEvents": false
}'
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/webhooks/WEBHOOK_ID", {
  method: "PATCH",
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "content-type": "application/json",
  },
  body: JSON.stringify({
    "enabled": true,
    "events": [
      "message.received"
    ],
    "webhookByEvents": false
  }),
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.patch(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/webhooks/WEBHOOK_ID",
    headers={
        "x-api-key": "YOUR_API_KEY",
        "content-type": "application/json",
    },
    json={
        "enabled": True,
        "events": [
            "message.received",
        ],
        "webhookByEvents": False,
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.
- `webhookId` (string, required): Webhook endpoint ID.

### Body

- `enabled` (boolean): Whether this webhook endpoint is active.
- `events` (string[]): Optional webhook event types to subscribe to. Omit it or use an empty array for all enabled events; use message.received for chatbot auto-replies.
- `webhookByEvents` (boolean): When true, webhook delivery can append event-specific paths according to the webhook policy.

## Response

200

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

- `200`: Success
- `400`: Invalid instance ID / Invalid webhook ID / No update fields / Invalid URL / Unsupported URL protocol / URL credentials not allowed / Missing URL host / URL not allowed / Invalid enabled / Invalid webhookByEvents / Invalid events / Invalid event value / Unknown event type / Invalid headers / Empty header name / Invalid header value / Reserved header / Invalid secret
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found / Webhook not found
- `429`: API rate limit exceeded
- `500`: Server error
