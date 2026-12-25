# Get Call Settings

Source: https://botifiy.com/whatsapp-api/docs/reference/getCallSettings

`GET /instances/{instanceId}/call-settings`

Required scope: `instances:read`

Read incoming call rejection settings.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID/call-settings \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/call-settings", {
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
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/call-settings",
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

- `settings` (object)
- `settings.rejectCall` (boolean): Whether Botifiy should reject incoming WhatsApp calls for this instance.
- `settings.callRejectMessage` (string): Optional message sent when incoming calls are rejected.

```json
{
  "settings": {
    "rejectCall": true,
    "callRejectMessage": "Please send a message."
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
