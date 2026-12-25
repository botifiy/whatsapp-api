# List Webhooks

Source: https://botifiy.com/whatsapp-api/docs/reference/listWebhooks

`GET /instances/{instanceId}/webhooks`

Required scope: `webhooks:read`

List non-system webhooks for an instance.

Webhook receivers should be backend endpoints. Verify signatures, respond quickly, and process heavy chatbot work asynchronously when possible.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID/webhooks \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/webhooks", {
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
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/webhooks",
    headers={
        "x-api-key": "YOUR_API_KEY",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.

## Response

200

- `secretsIncluded` (boolean)
- `webhooks` (array)

```json
{
  "secretsIncluded": false,
  "webhooks": []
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
