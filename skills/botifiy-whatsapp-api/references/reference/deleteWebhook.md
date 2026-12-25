# Delete Webhook

Source: https://botifiy.com/whatsapp-api/docs/reference/deleteWebhook

`DELETE /instances/{instanceId}/webhooks/{webhookId}`

Required scope: `webhooks:write`

Delete a webhook endpoint.

Webhook receivers should be backend endpoints. Verify signatures, respond quickly, and process heavy chatbot work asynchronously when possible.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X DELETE https://panel.botifiy.com/api/instances/INSTANCE_ID/webhooks/WEBHOOK_ID \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/webhooks/WEBHOOK_ID", {
  method: "DELETE",
  headers: {
    "x-api-key": "YOUR_API_KEY",
  },
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.delete(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/webhooks/WEBHOOK_ID",
    headers={
        "x-api-key": "YOUR_API_KEY",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.
- `webhookId` (string, required): Webhook endpoint ID.

## Response

200

- `deleted` (boolean)
- `webhook` (object)
- `webhook.id` (string)
- `webhook.secretsIncluded` (boolean)

```json
{
  "deleted": true,
  "webhook": {
    "id": "...",
    "secretsIncluded": false
  }
}
```

## Status codes

- `200`: Success
- `400`: Invalid instance ID / Invalid webhook ID
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found / Webhook not found
- `429`: API rate limit exceeded
- `500`: Server error
