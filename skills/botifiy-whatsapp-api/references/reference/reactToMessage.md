# React to Message

Source: https://botifiy.com/whatsapp-api/docs/reference/reactToMessage

`POST /instances/{instanceId}/messages/{messageId}/reaction`

Required scope: `messages:send`

Add, change, or remove your reaction on an existing WhatsApp message.

Use the Botifiy messageId from a message.received event, message.sent event, or Message Status response. Do not send a WhatsApp message ID or provider-specific message key.

Set emoji to exactly one emoji to add or change the connected account reaction. Set emoji to an empty string to remove that reaction.

Inbound and successfully sent outbound messages are supported in direct PN/LID chats and groups when Botifiy has a complete stored message record. Deleted, unsent, reaction-only, protocol-only, status/broadcast, and incomplete historical records are not supported.

A successful response means the reaction operation was sent through the connected WhatsApp session. WhatsApp does not provide a separate recipient-device confirmation.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID/reaction \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
  "emoji": "👍"
}'
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID/reaction", {
  method: "POST",
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "content-type": "application/json",
  },
  body: JSON.stringify({
    "emoji": "👍"
  }),
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.post(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID/reaction",
    headers={
        "x-api-key": "YOUR_API_KEY",
        "content-type": "application/json",
    },
    json={
        "emoji": "👍",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.
- `messageId` (string, required): Botifiy message ID.

### Body

- `emoji` (string, required): Exactly one emoji to add or change a reaction. Use an empty string to remove the connected account reaction. Limits: Exactly one emoji to add or replace; use an empty string to remove your reaction.

## Response

200

- `success` (boolean)
- `status` (string)
- `action` (string)
- `emoji` (string): Exactly one emoji to add or change a reaction. Use an empty string to remove the connected account reaction.
- `messageId` (string)
- `requestId` (string)
- `reactedAt` (string)

```json
{
  "success": true,
  "status": "sent",
  "action": "set",
  "emoji": "👍",
  "messageId": "...",
  "requestId": "...",
  "reactedAt": "2026-09-24T10:00:00.000Z"
}
```

## Status codes

- `200`: Success
- `202`: Reaction still processing
- `400`: Invalid instance ID / Invalid message ID / Invalid reaction
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found / Message not found
- `409`: Instance logged out / Instance disconnected / Instance not authenticated / Instance suspended / Instance failed / Stored message information unavailable / WhatsApp session invalid
- `422`: Message cannot receive a reaction / WhatsApp account restricted / WhatsApp rejected reaction
- `429`: API rate limit exceeded
- `500`: Server error / Stored message state unavailable
- `502`: WhatsApp operation failed
- `503`: Instance not ready / Reaction queue unavailable / Required service unavailable

## Error codes

Failed requests return `errorCode`, `retryable`, and `action`. Retry only when `retryable` is true.

- `INVALID_MESSAGE_ID` (400, retryable: no, action: `correct_message_id`): Message ID is invalid
- `INVALID_REACTION` (400, retryable: no, action: `correct_reaction`): emoji must contain exactly one emoji, or be an empty string to remove the reaction
- `MESSAGE_NOT_FOUND` (404, retryable: no, action: `correct_message_id`): Message not found
- `INSTANCE_LOGGED_OUT` (409, retryable: no, action: `reconnect_instance`): WhatsApp instance is logged out. Reconnect it before sending messages.
- `INSTANCE_DISCONNECTED` (409, retryable: no, action: `connect_instance`): WhatsApp instance is disconnected. Connect it before sending messages.
- `INSTANCE_NOT_AUTHENTICATED` (409, retryable: no, action: `complete_instance_authentication`): WhatsApp instance is not authenticated. Complete the connection before sending messages.
- `INSTANCE_SUSPENDED` (409, retryable: no, action: `activate_instance`): WhatsApp instance is suspended and cannot send messages.
- `INSTANCE_FAILED` (409, retryable: no, action: `recover_instance`): WhatsApp instance is in a failed state. Recover or reconnect it before sending messages.
- `MESSAGE_REACTION_KEY_MISSING` (409, retryable: no, action: `choose_another_message`): The stored WhatsApp message information required to send a reaction is unavailable.
- `INSTANCE_SESSION_INVALID` (409, retryable: no, action: `reconnect_instance`): WhatsApp rejected the message because the device session or addressing data is no longer valid.
- `MESSAGE_REACTION_NOT_ALLOWED` (422, retryable: no, action: `choose_another_message`): This WhatsApp message cannot receive a reaction.
- `WHATSAPP_ACCOUNT_RESTRICTED` (422, retryable: no, action: `resolve_whatsapp_account_restriction`): WhatsApp rejected the message because the account is restricted or the contact privacy token is unavailable.
- `WHATSAPP_MESSAGE_REJECTED` (422, retryable: no, action: `inspect_recipient_and_account`): WhatsApp rejected the message.
- `MESSAGE_STATE_INCONSISTENT` (500, retryable: no, action: `contact_support`): Message state could not be retrieved.
- `WHATSAPP_OPERATION_FAILED` (502, retryable: no, action: `inspect_instance_and_request`): WhatsApp operation failed.
- `INSTANCE_NOT_READY` (503, retryable: yes, action: `wait_until_connected`): WhatsApp instance is temporarily not ready to send messages.
- `QUEUE_UNAVAILABLE` (503, retryable: yes, action: `retry_reaction`): Message queue is temporarily unavailable.
- `DEPENDENCY_UNAVAILABLE` (503, retryable: yes, action: `retry_reaction`): A service required to send the message is temporarily unavailable.
