# Remove Participants

Source: https://botifiy.com/whatsapp-api/docs/reference/removeGroupParticipants

`POST /instances/{instanceId}/groups/{groupJid}/participants/remove`

Required scope: `groups:write`

Remove participants from a group.

Group IDs can be sent as a full @g.us JID or numeric group id where supported.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/groups/GROUP_JID/participants/remove \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
  "participants": [
    "201000000000"
  ]
}'
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/groups/GROUP_JID/participants/remove", {
  method: "POST",
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "content-type": "application/json",
  },
  body: JSON.stringify({
    "participants": [
      "201000000000"
    ]
  }),
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.post(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/groups/GROUP_JID/participants/remove",
    headers={
        "x-api-key": "YOUR_API_KEY",
        "content-type": "application/json",
    },
    json={
        "participants": [
            "201000000000",
        ],
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.
- `groupJid` (string, required): WhatsApp group JID.

### Body

- `participants` (string[], required): Phone numbers or WhatsApp JIDs for group participant actions.

## Response

202

- `requestId` (string)
- `status` (string)

```json
{
  "requestId": "...",
  "status": "queued"
}
```

## Status codes

- `202`: Success
- `400`: Invalid instance ID / Missing groupJid / Invalid participants / Missing participants / Too many participants
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found
- `409`: Instance logged out / Instance disconnected
- `429`: API rate limit exceeded
- `500`: Server error
- `502`: Group participants update failed

## Error codes

Failed requests return `errorCode`, `retryable`, and `action`. Retry only when `retryable` is true.

- `INSTANCE_LOGGED_OUT` (409, retryable: no, action: `reconnect_instance`): WhatsApp instance is logged out. Reconnect it before sending messages.
- `INSTANCE_DISCONNECTED` (409, retryable: no, action: `connect_instance`): WhatsApp instance is disconnected. Connect it before sending messages.
- `WHATSAPP_OPERATION_FAILED` (502, retryable: no, action: `inspect_instance_and_request`): WhatsApp operation failed.
