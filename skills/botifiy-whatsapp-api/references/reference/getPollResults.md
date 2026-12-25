# Poll Results

Source: https://botifiy.com/whatsapp-api/docs/reference/getPollResults

`GET /instances/{instanceId}/messages/{messageId}/poll/results`

Required scope: `messages:read`

Read saved poll vote results.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID/poll/results \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID/poll/results", {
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
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID/poll/results",
    headers={
        "x-api-key": "YOUR_API_KEY",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.
- `messageId` (string, required): Botifiy message ID.

## Response

200

- `poll` (object)
- `poll.messageId` (string)
- `poll.options` (array)

```json
{
  "poll": {
    "messageId": "...",
    "options": []
  }
}
```

## Status codes

- `200`: Success
- `400`: Invalid instance ID / Invalid message ID
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found / Poll not found
- `429`: API rate limit exceeded
- `500`: Server error
