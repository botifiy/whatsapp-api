# Delete Message

Source: https://botifiy.com/whatsapp-api/docs/reference/deleteMessage

`DELETE /instances/{instanceId}/messages/{messageId}`

Required scope: `messages:send`

Request WhatsApp delete for everyone for a sent outbound message.

Only outbound messages that were successfully sent by this WhatsApp instance can be deleted.

WhatsApp allows delete for everyone for up to two days after sending. Delivery or read status does not prevent deletion.

A successful response means the revoke request was sent to WhatsApp. WhatsApp does not guarantee confirmation from every recipient device.

Calling this endpoint again is safe; an existing queued, requested, or observed deletion is reused.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X DELETE https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID", {
  method: "DELETE",
  headers: {
    "x-api-key": "YOUR_API_KEY",
  },
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.delete(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID",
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
- `whatsappMessageId` (string)
- `requestId` (string)
- `deleteForEveryone` (boolean)
- `deletionGuaranteed` (boolean)
- `deletionSentAt` (string)
- `deletedAt` (string | null)
- `revokeWhatsappMessageId` (string)

```json
{
  "success": true,
  "status": "requested",
  "messageId": "...",
  "whatsappMessageId": "...",
  "requestId": "...",
  "deleteForEveryone": true,
  "deletionGuaranteed": false,
  "deletionSentAt": "2026-09-21T12:00:00.000Z",
  "deletedAt": null,
  "revokeWhatsappMessageId": "..."
}
```

## Status codes

- `200`: Success
- `400`: Invalid instance ID / Invalid message ID
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found / Message not found
- `409`: Instance logged out / Instance disconnected / Instance not authenticated / Instance suspended / Instance failed / Message cannot be deleted / Delete window expired / Message key unavailable
- `429`: API rate limit exceeded
- `500`: Server error / Stored message state unavailable
- `502`: WhatsApp operation failed
- `503`: Instance not ready / Deletion queue unavailable / Required service unavailable

## Error codes

Failed requests return `errorCode`, `retryable`, and `action`. Retry only when `retryable` is true.

- `INSTANCE_LOGGED_OUT` (409, retryable: no, action: `reconnect_instance`): WhatsApp instance is logged out. Reconnect it before sending messages.
- `INSTANCE_DISCONNECTED` (409, retryable: no, action: `connect_instance`): WhatsApp instance is disconnected. Connect it before sending messages.
- `INSTANCE_NOT_AUTHENTICATED` (409, retryable: no, action: `complete_instance_authentication`): WhatsApp instance is not authenticated. Complete the connection before sending messages.
- `INSTANCE_SUSPENDED` (409, retryable: no, action: `activate_instance`): WhatsApp instance is suspended and cannot send messages.
- `INSTANCE_FAILED` (409, retryable: no, action: `recover_instance`): WhatsApp instance is in a failed state. Recover or reconnect it before sending messages.
- `MESSAGE_DELETE_NOT_ALLOWED` (409, retryable: no, action: `choose_an_outbound_sent_message`): Only successfully sent outbound WhatsApp messages can be deleted for everyone.
- `MESSAGE_DELETE_WINDOW_EXPIRED` (409, retryable: no, action: `delete_locally_if_needed`): WhatsApp no longer allows this message to be deleted for everyone because the two-day window has expired.
- `MESSAGE_DELETE_KEY_MISSING` (409, retryable: no, action: `contact_support`): The WhatsApp message key required to delete this message is unavailable.
- `MESSAGE_STATE_INCONSISTENT` (500, retryable: no, action: `contact_support`): Message state could not be retrieved.
- `WHATSAPP_OPERATION_FAILED` (502, retryable: no, action: `inspect_instance_and_request`): WhatsApp operation failed.
- `INSTANCE_NOT_READY` (503, retryable: yes, action: `wait_until_connected`): WhatsApp instance is temporarily not ready to send messages.
- `QUEUE_UNAVAILABLE` (503, retryable: yes, action: `retry_delete`): Message queue is temporarily unavailable.
- `DEPENDENCY_UNAVAILABLE` (503, retryable: yes, action: `retry_delete`): A service required to send the message is temporarily unavailable.
