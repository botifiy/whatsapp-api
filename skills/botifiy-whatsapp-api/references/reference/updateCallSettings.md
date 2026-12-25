# Update Call Settings

Source: https://botifiy.com/whatsapp-api/docs/reference/updateCallSettings

`PATCH /instances/{instanceId}/call-settings`

Required scope: `instances:write`

Update incoming call rejection behavior.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X PATCH https://panel.botifiy.com/api/instances/INSTANCE_ID/call-settings \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
  "rejectCall": true,
  "callRejectMessage": "This number receives messages only."
}'
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/call-settings", {
  method: "PATCH",
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "content-type": "application/json",
  },
  body: JSON.stringify({
    "rejectCall": true,
    "callRejectMessage": "This number receives messages only."
  }),
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.patch(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/call-settings",
    headers={
        "x-api-key": "YOUR_API_KEY",
        "content-type": "application/json",
    },
    json={
        "rejectCall": True,
        "callRejectMessage": "This number receives messages only.",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.

### Body

- `rejectCall` (boolean): Whether Botifiy should reject incoming WhatsApp calls for this instance.
- `callRejectMessage` (string): Optional message sent when incoming calls are rejected.

## Response

200

- `settings` (object)
- `settings.rejectCall` (boolean): Whether Botifiy should reject incoming WhatsApp calls for this instance.
- `settings.callRejectMessage` (string): Optional message sent when incoming calls are rejected.

```json
{
  "settings": {
    "rejectCall": true,
    "callRejectMessage": "This number receives messages only."
  }
}
```

## Status codes

- `200`: Success
- `400`: Invalid rejectCall / Invalid callRejectMessage type / Invalid callRejectMessage / Invalid instance ID
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found
- `429`: API rate limit exceeded
- `500`: Server error
