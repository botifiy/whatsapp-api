# Get Group

Source: https://botifiy.com/whatsapp-api/docs/reference/getGroup

`GET /instances/{instanceId}/groups/{groupJid}`

Required scope: `groups:read`

Fetch one group live by JID or numeric group id.

Group IDs can be sent as a full @g.us JID or numeric group id where supported.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID/groups/GROUP_JID \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/groups/GROUP_JID", {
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
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/groups/GROUP_JID",
    headers={
        "x-api-key": "YOUR_API_KEY",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.
- `groupJid` (string, required): WhatsApp group JID.

## Response

200

- `group` (object)
- `group.addressingMode` (string)
- `group.groupJid` (string)
- `group.isCommunity` (boolean)
- `group.participantsReturned` (integer)
- `group.size` (integer)
- `source` (string)

```json
{
  "group": {
    "addressingMode": "lid",
    "groupJid": "120363000000000000@g.us",
    "isCommunity": false,
    "participantsReturned": 50,
    "size": 50
  },
  "source": "whatsapp-live"
}
```

## Status codes

- `200`: Success
- `202`: Still processing
- `400`: Invalid instance ID / Missing groupJid
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found
- `409`: Instance logged out / Instance disconnected
- `429`: API rate limit exceeded
- `500`: Server error
- `502`: Live fetch failed

## Error codes

Failed requests return `errorCode`, `retryable`, and `action`. Retry only when `retryable` is true.

- `INSTANCE_LOGGED_OUT` (409, retryable: no, action: `reconnect_instance`): WhatsApp instance is logged out. Reconnect it before sending messages.
- `INSTANCE_DISCONNECTED` (409, retryable: no, action: `connect_instance`): WhatsApp instance is disconnected. Connect it before sending messages.
- `WHATSAPP_OPERATION_FAILED` (502, retryable: no, action: `inspect_instance_and_request`): WhatsApp operation failed.
