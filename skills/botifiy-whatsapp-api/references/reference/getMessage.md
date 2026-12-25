# Message Status

Source: https://botifiy.com/whatsapp-api/docs/reference/getMessage

`GET /instances/{instanceId}/messages/{messageId}`

Required scope: `messages:read`

Read the latest stored state for one message.

Use this endpoint after MESSAGE_STILL_PROCESSING. Do not submit a second send request while the original message remains queued.

Messages with a stored reply relationship also include optional reply_to metadata: whatsappMessageId and, when resolvable, messageId, sender and type. Incoming message.received webhooks expose the same optional metadata as data.replyTo.

Incoming data.replyTo may also include text supplied with the quoted WhatsApp message and fileName for documents. Quoted text can still be present when the original message is no longer retrievable; only the optional Botifiy messageId depends on finding it locally. Audio and voice quotes do not generate a transcript.

Failed outbound messages include safe error, error_code, error_retryable, error_action, and provider_error_code fields when available.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/MESSAGE_ID", {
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

- `message` (object)
- `message.id` (string)
- `message.direction` (string)
- `message.status` (string)
- `message.remote_jid` (string)
- `message.whatsapp_message_id` (string | null)
- `message.error` (string)
- `message.error_code` (string)
- `message.error_retryable` (boolean)
- `message.error_action` (string)
- `message.provider_error_code` (string | null)
- `message.deletion_status` (string | null)
- `message.deletion_requested_at` (string | null)
- `message.deletion_sent_at` (string | null)
- `message.deleted_at` (string | null)
- `message.queued_at` (string)
- `message.sent_at` (string | null)
- `message.delivered_at` (string | null)
- `message.read_at` (string | null)
- `message.failed_at` (string)
- `message.reply_to` (object): Optional reply context stored with the message.
- `message.reply_to.whatsappMessageId` (string, required): WhatsApp ID of the quoted message.
- `message.reply_to.messageId` (string (uuid)): Optional Botifiy message ID when the quoted message is still resolvable.
- `message.reply_to.sender` (string): Quoted sender identifier when supplied by WhatsApp.
- `message.reply_to.type` (string): Quoted WhatsApp message type when available.
- `message.reply_to.text` (string): Quoted text or caption when supplied by WhatsApp.
- `message.reply_to.fileName` (string): Quoted document filename when available.
- `message.reply_to.media` (object): Additive original attachment metadata; never replaces data.media or existing reply fields. No transcription or OCR is performed.

```json
{
  "message": {
    "id": "...",
    "direction": "outbound",
    "status": "failed",
    "remote_jid": "201000000000@s.whatsapp.net",
    "whatsapp_message_id": null,
    "error": "WhatsApp instance is logged out. Reconnect it before sending messages.",
    "error_code": "INSTANCE_LOGGED_OUT",
    "error_retryable": false,
    "error_action": "reconnect_instance",
    "provider_error_code": null,
    "deletion_status": null,
    "deletion_requested_at": null,
    "deletion_sent_at": null,
    "deleted_at": null,
    "queued_at": "2026-07-02T13:14:59.000Z",
    "sent_at": null,
    "delivered_at": null,
    "read_at": null,
    "failed_at": "2026-07-02T13:15:00.000Z"
  }
}
```

## Status codes

- `200`: Success
- `400`: Invalid instance ID / Invalid message ID
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found / Message not found
- `429`: API rate limit exceeded
- `500`: Server error
