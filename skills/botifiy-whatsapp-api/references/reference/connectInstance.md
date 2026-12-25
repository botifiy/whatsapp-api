# Connect Instance

Source: https://botifiy.com/whatsapp-api/docs/reference/connectInstance

`POST /instances/{instanceId}/connect`

Required scope: `instances:write`

Start pairing and return the QR directly when it becomes ready quickly.

When waitForQr is true, the API waits up to 15 seconds. If the QR is not ready yet, the response stays pending and realtime updates continue.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/connect \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
  "waitForQr": true,
  "timeoutMs": 12000
}'
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/connect", {
  method: "POST",
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "content-type": "application/json",
  },
  body: JSON.stringify({
    "waitForQr": true,
    "timeoutMs": 12000
  }),
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.post(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/connect",
    headers={
        "x-api-key": "YOUR_API_KEY",
        "content-type": "application/json",
    },
    json={
        "waitForQr": True,
        "timeoutMs": 12000,
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.

### Body

- `waitForQr` (boolean): Whether the API should wait briefly and return a QR code when starting pairing.
- `timeoutMs` (integer)

## Response

200

- `queued` (boolean)
- `action` (string)
- `status` (string)
- `qr` (object)
- `qr.format` (string)
- `qr.image` (string)
- `instance` (object)
- `instance.id` (string)
- `instance.state` (string)
- `instance.has_qr_code` (boolean)

```json
{
  "queued": true,
  "action": "connect",
  "status": "qr_ready",
  "qr": {
    "format": "data_url",
    "image": "data:image/png;base64,..."
  },
  "instance": {
    "id": "...",
    "state": "qr",
    "has_qr_code": true
  }
}
```

## Status codes

- `200`: Success
- `400`: Invalid waitForQr / Invalid timeoutMs type / Invalid timeoutMs / Invalid instance ID
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found
- `409`: Action not allowed
- `429`: API rate limit exceeded
- `500`: Server error
