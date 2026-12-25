# Check WhatsApp Numbers

Source: https://botifiy.com/whatsapp-api/docs/reference/checkWhatsAppNumbers

`POST /instances/{instanceId}/contacts/whatsapp-numbers`

Required scope: `contacts:read`

Check whether phone numbers are registered on WhatsApp.

You can check up to 20 unique phone numbers per request. Split larger lists into smaller batches to keep checks fast and reliable.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/contacts/whatsapp-numbers \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
  "numbers": [
    "201000000000",
    "201111111111"
  ]
}'
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/contacts/whatsapp-numbers", {
  method: "POST",
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "content-type": "application/json",
  },
  body: JSON.stringify({
    "numbers": [
      "201000000000",
      "201111111111"
    ]
  }),
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.post(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/contacts/whatsapp-numbers",
    headers={
        "x-api-key": "YOUR_API_KEY",
        "content-type": "application/json",
    },
    json={
        "numbers": [
            "201000000000",
            "201111111111",
        ],
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.

### Body

- `numbers` (string[], required): Phone numbers with country code, without +. Example: 201000000000.

## Response

200

- `requestId` (string)
- `results` (object[])
- `results[].exists` (boolean): true when the number has a WhatsApp account.
- `results[].input` (string): The number you sent, digits only.
- `results[].jid` (string): The WhatsApp ID for that number. Use it as remoteJid.

```json
{
  "requestId": "...",
  "results": [
    {
      "exists": true,
      "input": "201000000000",
      "jid": "201000000000@s.whatsapp.net"
    },
    {
      "exists": false,
      "input": "201111111111",
      "jid": "201111111111@s.whatsapp.net"
    }
  ]
}
```

## Status codes

- `200`: Success
- `202`: Still processing
- `400`: Invalid instance ID / Invalid numbers / Missing valid numbers / Too many numbers
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found
- `409`: Instance logged out / Instance disconnected
- `429`: API rate limit exceeded
- `500`: Server error
- `502`: WhatsApp numbers query failed

## Error codes

Failed requests return `errorCode`, `retryable`, and `action`. Retry only when `retryable` is true.

- `INSTANCE_LOGGED_OUT` (409, retryable: no, action: `reconnect_instance`): WhatsApp instance is logged out. Reconnect it before sending messages.
- `INSTANCE_DISCONNECTED` (409, retryable: no, action: `connect_instance`): WhatsApp instance is disconnected. Connect it before sending messages.
- `WHATSAPP_OPERATION_FAILED` (502, retryable: no, action: `inspect_instance_and_request`): WhatsApp operation failed.
