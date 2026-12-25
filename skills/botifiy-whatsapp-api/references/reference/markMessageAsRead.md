# Mark Message as Read

Source: https://botifiy.com/whatsapp-api/docs/reference/markMessageAsRead

`POST /instances/{instanceId}/messages/{messageId}/read`

Required scope: `messages:send`

Send a read receipt for one inbound WhatsApp message.

Use the Botifiy messageId from a message.received event or Message Status response. Do not send a WhatsApp message ID or provider-specific message key.

Only inbound messages sent by another WhatsApp participant can be marked as read.

Calling this endpoint again for the same message is safe. After the first successful read receipt, Botifiy returns the existing read result without sending another one.

A successful response means the read receipt was sent through the connected WhatsApp session. No separate recipient-device confirmation is provided.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID/read \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID/read", {
  method: "POST",
  headers: {
    "x-api-key": "YOUR_API_KEY",
  },
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.post(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID/read",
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

- `success` (boolean)
- `status` (string)
- `messageId` (string)
- `requestId` (string)
- `readAt` (string)
- `alreadyRead` (boolean)
- `duplicate` (boolean)

```json
{
  "success": true,
  "status": "read",
  "messageId": "...",
  "requestId": "...",
  "readAt": "2026-09-24T10:00:00.000Z",
  "alreadyRead": false,
  "duplicate": false
}
```

## Status codes

- `200`: Success
- `202`: Read receipt still processing
- `400`: Invalid instance ID / Invalid message ID
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found / Message not found
- `409`: Instance logged out / Instance disconnected / Instance not authenticated / Instance suspended / Instance failed / Stored message information unavailable
- `422`: Message cannot be marked as read
- `429`: API rate limit exceeded
- `500`: Server error / Stored message state unavailable
- `502`: WhatsApp operation failed
- `503`: Instance not ready / Read receipt queue unavailable / Required service unavailable

## Error codes

Failed requests return `errorCode`, `retryable`, and `action`. Retry only when `retryable` is true.

- `INVALID_MESSAGE_ID` (400, retryable: no, action: `correct_message_id`): Message ID is invalid
- `MESSAGE_NOT_FOUND` (404, retryable: no, action: `correct_message_id`): Message not found
- `INSTANCE_LOGGED_OUT` (409, retryable: no, action: `reconnect_instance`): WhatsApp instance is logged out. Reconnect it before sending messages.
- `INSTANCE_DISCONNECTED` (409, retryable: no, action: `connect_instance`): WhatsApp instance is disconnected. Connect it before sending messages.
- `INSTANCE_NOT_AUTHENTICATED` (409, retryable: no, action: `complete_instance_authentication`): WhatsApp instance is not authenticated. Complete the connection before sending messages.
- `INSTANCE_SUSPENDED` (409, retryable: no, action: `activate_instance`): WhatsApp instance is suspended and cannot send messages.
- `INSTANCE_FAILED` (409, retryable: no, action: `recover_instance`): WhatsApp instance is in a failed state. Recover or reconnect it before sending messages.
- `MESSAGE_READ_KEY_MISSING` (409, retryable: no, action: `choose_another_message`): The stored WhatsApp message information required to mark this message as read is unavailable.
- `MESSAGE_READ_NOT_ALLOWED` (422, retryable: no, action: `choose_an_inbound_message`): Only an inbound WhatsApp message from another participant can be marked as read.
- `MESSAGE_STATE_INCONSISTENT` (500, retryable: no, action: `contact_support`): Message state could not be retrieved.
- `WHATSAPP_OPERATION_FAILED` (502, retryable: no, action: `inspect_instance_and_request`): WhatsApp operation failed.
- `INSTANCE_NOT_READY` (503, retryable: yes, action: `wait_until_connected`): WhatsApp instance is temporarily not ready to send messages.
- `QUEUE_UNAVAILABLE` (503, retryable: yes, action: `retry_mark_read`): Message queue is temporarily unavailable.
- `DEPENDENCY_UNAVAILABLE` (503, retryable: yes, action: `retry_mark_read`): A service required to send the message is temporarily unavailable.
