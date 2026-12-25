# Update Presence

Source: https://botifiy.com/whatsapp-api/docs/reference/updatePresence

`POST /instances/{instanceId}/presence`

Required scope: `messages:send`

Show typing or voice-recording state in a WhatsApp chat for a controlled duration.

Use either durationSeconds or durationMs, never both. If neither is sent, the duration defaults to 10 seconds.

composing and recording are stopped automatically with paused after the requested duration. Send paused without a duration to stop an active state immediately.

Presence indicators are temporary and their display can vary between WhatsApp clients or network conditions.

Presence updates are rate limited. If you get 429, wait `retryAfterSeconds` before you retry.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/presence \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
  "remoteJid": "201000000000",
  "presence": "composing",
  "durationSeconds": 3
}'
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/presence", {
  method: "POST",
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "content-type": "application/json",
  },
  body: JSON.stringify({
    "remoteJid": "201000000000",
    "presence": "composing",
    "durationSeconds": 3
  }),
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.post(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/presence",
    headers={
        "x-api-key": "YOUR_API_KEY",
        "content-type": "application/json",
    },
    json={
        "remoteJid": "201000000000",
        "presence": "composing",
        "durationSeconds": 3,
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.

### Body

- `remoteJid` (string, required): WhatsApp recipient. Use a phone number with country code and no +, for example 201000000000, or a full WhatsApp JID. Limits: WhatsApp JID or phone number including country code.
- `presence` (string, required): composing, recording, or paused. Values: composing, recording, paused.
- `durationSeconds` (integer): Optional; 1–10 seconds, including decimal values.
- `durationMs` (integer): Optional alternative; 1,000–10,000 ms.

## Response

202

- `accepted` (boolean)
- `autoPause` (boolean)
- `durationMs` (integer)
- `presence` (string)
- `remoteJid` (string): WhatsApp recipient. Use a phone number with country code and no +, for example 201000000000, or a full WhatsApp JID.
- `requestId` (string)

```json
{
  "accepted": true,
  "autoPause": true,
  "durationMs": 3000,
  "presence": "composing",
  "remoteJid": "201000000000@s.whatsapp.net",
  "requestId": "..."
}
```

## Status codes

- `202`: Success
- `400`: Invalid instance ID / Invalid recipient / Invalid presence / Conflicting duration fields / Invalid durationMs / Invalid durationSeconds / Paused duration not allowed
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found
- `409`: Instance logged out / Instance disconnected / Instance not authenticated / Instance suspended / Instance failed
- `429`: API rate limit exceeded
- `500`: Server error
- `503`: Instance not ready / Presence queue unavailable

## Error codes

Failed requests return `errorCode`, `retryable`, and `action`. Retry only when `retryable` is true.

- `INSTANCE_LOGGED_OUT` (409, retryable: no, action: `reconnect_instance`): WhatsApp instance is logged out. Reconnect it before sending messages.
- `INSTANCE_DISCONNECTED` (409, retryable: no, action: `connect_instance`): WhatsApp instance is disconnected. Connect it before sending messages.
- `INSTANCE_NOT_AUTHENTICATED` (409, retryable: no, action: `complete_instance_authentication`): WhatsApp instance is not authenticated. Complete the connection before sending messages.
- `INSTANCE_SUSPENDED` (409, retryable: no, action: `activate_instance`): WhatsApp instance is suspended and cannot send messages.
- `INSTANCE_FAILED` (409, retryable: no, action: `recover_instance`): WhatsApp instance is in a failed state. Recover or reconnect it before sending messages.
- `INSTANCE_NOT_READY` (503, retryable: yes, action: `wait_until_connected`): WhatsApp instance is temporarily not ready to send messages.
- `QUEUE_UNAVAILABLE` (503, retryable: yes): Presence queue is temporarily unavailable
