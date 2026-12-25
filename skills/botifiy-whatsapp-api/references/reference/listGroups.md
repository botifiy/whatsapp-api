# List Groups

Source: https://botifiy.com/whatsapp-api/docs/reference/listGroups

`GET /instances/{instanceId}/groups`

Required scope: `groups:read`

Fetch groups live from WhatsApp for this instance.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID/groups \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/groups", {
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
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/groups",
    headers={
        "x-api-key": "YOUR_API_KEY",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.

### Query parameters

- `limit` (string)
- `offset` (string)
- `includeParticipants` (string)

## Response

202

- `groups` (array)
- `pagination` (object)
- `pagination.limit` (integer)
- `pagination.offset` (integer)
- `source` (string)

```json
{
  "groups": [],
  "pagination": {
    "limit": 50,
    "offset": 0
  },
  "source": "whatsapp-live"
}
```

## Status codes

- `202`: Success
- `400`: Invalid instance ID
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
