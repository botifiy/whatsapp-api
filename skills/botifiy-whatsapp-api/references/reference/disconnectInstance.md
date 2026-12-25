# Disconnect Instance

Source: https://botifiy.com/whatsapp-api/docs/reference/disconnectInstance

`POST /instances/{instanceId}/disconnect`

Required scope: `instances:write`

Request an instance disconnect.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/disconnect \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/disconnect", {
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
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/disconnect",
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

202

- `queued` (boolean)
- `action` (string)

```json
{
  "queued": true,
  "action": "disconnect"
}
```

## Status codes

- `202`: Success
- `400`: Invalid instance ID
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found
- `409`: Action not allowed
- `429`: API rate limit exceeded
- `500`: Server error
