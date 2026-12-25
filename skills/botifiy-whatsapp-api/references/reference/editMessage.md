# Edit Sent Message

Source: https://botifiy.com/whatsapp-api/docs/reference/editMessage

`PATCH /instances/{instanceId}/messages/{messageId}`

Required scope: `messages:send`

Request a text-only edit for a recently sent outbound message.

Use the Botifiy messageId returned for the original message. Do not send a WhatsApp message ID or provider-specific message key.

Only successfully sent, non-deleted outbound API text messages from the same customer and instance can be edited. Media and poll edits are not supported.

WhatsApp allows editing for 15 minutes after the original send time. Repeated edits are supported while the message remains eligible and inside that window.

A successful requested response means the edit request was sent through the connected WhatsApp session; it is not a guarantee that WhatsApp applied the edit.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X PATCH https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
  "text": "Updated text"
}'
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID", {
  method: "PATCH",
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "content-type": "application/json",
  },
  body: JSON.stringify({
    "text": "Updated text"
  }),
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.patch(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID",
    headers={
        "x-api-key": "YOUR_API_KEY",
        "content-type": "application/json",
    },
    json={
        "text": "Updated text",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.
- `messageId` (string, required): Botifiy message ID.

### Body

- `text` (string, required): WhatsApp message text to send, or replacement text for a sent-message edit. Limits: Non-empty replacement text.

## Response

200

- `success` (boolean)
- `status` (string)
- `messageId` (string)
- `requestId` (string)
- `text` (string): WhatsApp message text to send, or replacement text for a sent-message edit.
- `editGuaranteed` (boolean)

```json
{
  "success": true,
  "status": "requested",
  "messageId": "...",
  "requestId": "...",
  "text": "Updated text",
  "editGuaranteed": false
}
```

## Status codes

- `200`: Success
- `202`: Edit still processing
- `400`: Invalid instance ID / Invalid message ID / Invalid replacement text
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found / Message not found
- `409`: Instance logged out / Instance disconnected / Instance not authenticated / Instance suspended / Instance failed / Edit window expired / Stored message information unavailable / WhatsApp session invalid
- `422`: Message cannot be edited / WhatsApp account restricted / WhatsApp rejected edit
- `429`: API rate limit exceeded
- `500`: Server error / Stored message state unavailable
- `502`: WhatsApp operation failed
- `503`: Instance not ready / Edit queue unavailable / Required service unavailable

## Error codes

Failed requests return `errorCode`, `retryable`, and `action`. Retry only when `retryable` is true.

- `INVALID_MESSAGE_ID` (400, retryable: no, action: `correct_message_id`): Message ID is invalid
- `MESSAGE_EDIT_TEXT_INVALID` (400, retryable: no, action: `correct_text`): text must be a non-empty string.
- `MESSAGE_NOT_FOUND` (404, retryable: no, action: `correct_message_id`): Message not found
- `INSTANCE_LOGGED_OUT` (409, retryable: no, action: `reconnect_instance`): WhatsApp instance is logged out. Reconnect it before sending messages.
- `INSTANCE_DISCONNECTED` (409, retryable: no, action: `connect_instance`): WhatsApp instance is disconnected. Connect it before sending messages.
- `INSTANCE_NOT_AUTHENTICATED` (409, retryable: no, action: `complete_instance_authentication`): WhatsApp instance is not authenticated. Complete the connection before sending messages.
- `INSTANCE_SUSPENDED` (409, retryable: no, action: `activate_instance`): WhatsApp instance is suspended and cannot send messages.
- `INSTANCE_FAILED` (409, retryable: no, action: `recover_instance`): WhatsApp instance is in a failed state. Recover or reconnect it before sending messages.
- `MESSAGE_EDIT_WINDOW_EXPIRED` (409, retryable: no, action: `send_a_new_message`): WhatsApp no longer allows this message to be edited because the 15-minute window has expired.
- `MESSAGE_EDIT_KEY_MISSING` (409, retryable: no, action: `choose_another_message`): The stored WhatsApp message information required to edit this message is unavailable.
- `INSTANCE_SESSION_INVALID` (409, retryable: no, action: `reconnect_instance`): WhatsApp rejected the message because the device session or addressing data is no longer valid.
- `MESSAGE_EDIT_NOT_ALLOWED` (422, retryable: no, action: `choose_an_editable_outbound_text_message`): Only successfully sent, non-deleted outbound API text messages can be edited.
- `WHATSAPP_ACCOUNT_RESTRICTED` (422, retryable: no, action: `resolve_whatsapp_account_restriction`): WhatsApp rejected the message because the account is restricted or the contact privacy token is unavailable.
- `WHATSAPP_MESSAGE_REJECTED` (422, retryable: no, action: `inspect_recipient_and_account`): WhatsApp rejected the message.
- `MESSAGE_STATE_INCONSISTENT` (500, retryable: no, action: `contact_support`): Message state could not be retrieved.
- `WHATSAPP_OPERATION_FAILED` (502, retryable: no, action: `inspect_instance_and_request`): WhatsApp operation failed.
- `INSTANCE_NOT_READY` (503, retryable: yes, action: `wait_until_connected`): WhatsApp instance is temporarily not ready to send messages.
- `QUEUE_UNAVAILABLE` (503, retryable: yes, action: `retry_edit`): Message queue is temporarily unavailable.
- `DEPENDENCY_UNAVAILABLE` (503, retryable: yes, action: `retry_edit`): A service required to send the message is temporarily unavailable.
