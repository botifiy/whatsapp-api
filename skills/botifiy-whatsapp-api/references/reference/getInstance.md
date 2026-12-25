# Get Instance

Source: https://botifiy.com/whatsapp-api/docs/reference/getInstance

`GET /instances/{instanceId}`

Required scope: `instances:read`

Read one instance and pairing state.

send_readiness shows whether the connected number can send messages right now. Use it for display and monitoring only; the message-send response is always the final answer for each message.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID", {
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
    "https://panel.botifiy.com/api/instances/INSTANCE_ID",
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

- `instance` (object)
- `instance.id` (string)
- `instance.state` (string)
- `instance.send_readiness` (object)
- `instance.send_readiness.mode` (string, required): full: ready to send. degraded: sending works, but some messages may be refused for a short time with a retryable error. not_ready: cannot send right now; if this lasts more than a few minutes, check the instance connection. unknown: status is temporarily unavailable; messages are still accepted. Values: full, degraded, not_ready, unknown.
- `instance.send_readiness.since` (string (date-time) | null): When the current mode started. null when mode is unknown.

```json
{
  "instance": {
    "id": "...",
    "state": "connected",
    "send_readiness": {
      "mode": "full",
      "since": "2026-06-20T10:00:00.000Z"
    }
  }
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
