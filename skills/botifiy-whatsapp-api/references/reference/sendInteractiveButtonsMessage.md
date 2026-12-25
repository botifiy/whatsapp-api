# Interactive Buttons

Source: https://botifiy.com/whatsapp-api/docs/reference/sendInteractiveButtonsMessage

`POST /instances/{instanceId}/messages/interactive-buttons`

Required scope: `messages:send`

Send a WhatsApp interactive quick-reply buttons message.

For safe message retries, send an optional `idempotency-key: <UNIQUE_REQUEST_KEY>` header.

The request waits up to 20 seconds for WhatsApp to confirm the message, then answers 202 with the messageId if it is still processing. Set your HTTP client timeout to at least 35 seconds, or send `wait=false` (or `Prefer: respond-async`) to get 202 immediately and follow the `message.status` webhook.

Attach an image or video using a URL, Base64 payload, or direct file upload.

Image MIME types: image/jpeg, image/png, image/webp. Maximum image size: 10 MB.

Video MIME types: video/mp4, video/3gpp, video/quicktime. Maximum video size: 25 MB.

Use Advanced mode only when your message includes Website, Call, or Copy buttons. On WhatsApp Web, users may be asked to open the message on their phone.

Add optional replyToMessageId (the Botifiy messageId, not whatsappMessageId) to send a real WhatsApp quoted reply. JSON and multipart requests accept it. The target must exist for the same customer, instance and chat, with usable WhatsApp content.

A successful response confirms that WhatsApp accepted the message for sending and provides a message ID. Delivery, read, and failure updates are reported asynchronously through message status webhooks or the Message Status endpoint.

If the number has been unable to send for a while, new messages are refused right away with 503 INSTANCE_NOT_READY and a Retry-After header. Wait at least that many seconds, then retry with the same idempotency-key.

For message sends, success:true means WhatsApp accepted the outbound operation and returned a WhatsApp message ID. Delivery and read confirmation remain asynchronous.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/interactive-buttons \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -H "idempotency-key: UNIQUE_REQUEST_KEY" \
  -d '{
  "remoteJid": "201000000000",
  "title": "Botifiy",
  "bodyText": "Choose one action.",
  "footerText": "Sent by Botifiy",
  "compatibilityMode": "web_safe",
  "buttons": [
    {
      "type": "reply",
      "id": "sales",
      "displayText": "Sales"
    },
    {
      "type": "reply",
      "id": "support",
      "displayText": "Support"
    }
  ],
  "fileName": "header.jpg",
  "media": "https://example.com/header.jpg",
  "mediaType": "image",
  "mimetype": "image/jpeg"
}'
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/interactive-buttons", {
  method: "POST",
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "content-type": "application/json",
    "idempotency-key": "UNIQUE_REQUEST_KEY",
  },
  body: JSON.stringify({
    "remoteJid": "201000000000",
    "title": "Botifiy",
    "bodyText": "Choose one action.",
    "footerText": "Sent by Botifiy",
    "compatibilityMode": "web_safe",
    "buttons": [
      {
        "type": "reply",
        "id": "sales",
        "displayText": "Sales"
      },
      {
        "type": "reply",
        "id": "support",
        "displayText": "Support"
      }
    ],
    "fileName": "header.jpg",
    "media": "https://example.com/header.jpg",
    "mediaType": "image",
    "mimetype": "image/jpeg"
  }),
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.post(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/interactive-buttons",
    headers={
        "x-api-key": "YOUR_API_KEY",
        "content-type": "application/json",
        "idempotency-key": "UNIQUE_REQUEST_KEY",
    },
    json={
        "remoteJid": "201000000000",
        "title": "Botifiy",
        "bodyText": "Choose one action.",
        "footerText": "Sent by Botifiy",
        "compatibilityMode": "web_safe",
        "buttons": [
            {
                "type": "reply",
                "id": "sales",
                "displayText": "Sales",
            },
            {
                "type": "reply",
                "id": "support",
                "displayText": "Support",
            },
        ],
        "fileName": "header.jpg",
        "media": "https://example.com/header.jpg",
        "mediaType": "image",
        "mimetype": "image/jpeg",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.

### Headers

- `idempotency-key` (string): Optional idempotency key for safe retries of message-send requests.
- `Prefer` (string): Optional. respond-async returns 202 right after the message is queued (same as wait=false). Values: respond-async.

### Body

- `remoteJid` (string, required): WhatsApp recipient. Use a phone number with country code and no +, for example 201000000000, or a full WhatsApp JID.
- `title` (string): Display title shown in WhatsApp messages where supported. Limits: Optional; up to 60 characters.
- `bodyText` (string, required): Main body text shown in an interactive buttons message. Limits: 1–1,024 characters.
- `footerText` (string): Optional; up to 60 characters.
- `compatibilityMode` (string): Use web_safe for reliable WhatsApp Web quick replies. Use native_flow_advanced only for URL, call, copy, or mixed CTA buttons. Limits: web_safe or native_flow_advanced. Values: web_safe, native_flow_advanced.
- `mediaType` (string): Media type. Supported values are image and video. Limits: Optional: image or video. Values: image, video.
- `media` (string): HTTP(S) URL or base64 media payload. For direct upload endpoints, use multipart/form-data instead. Limits: Optional HTTP(S) URL or Base64 payload; alternatively upload a file.
- `mimetype` (string): MIME type of the media payload, such as image/png, video/mp4, or application/pdf. Limits: Optional image or video MIME type; inferred when possible.
- `fileName` (string): Display filename for media, document, audio, voice, or sticker messages when applicable. Limits: Optional media filename.
- `buttons` (object[], required): Interactive button definitions. Use stable IDs for reply buttons so bot logic can route by ID. Limits: 1–3 buttons.
- `buttons[].type` (string, required): reply, url, call, or copy. Values: reply, url, call, copy.
- `buttons[].id` (string): Reply only: 1–200 characters; unique.
- `buttons[].displayText` (string, required): 1–20 characters.
- `buttons[].url` (string (uri)): Webhook delivery URL. Must use http or https and should be a backend endpoint you control. Limits: URL only: HTTP(S), up to 2,048 characters.
- `buttons[].phoneNumber` (string): Contact phone number including country code. Formatting characters are accepted and normalized. Limits: Call only: up to 32 characters and 6–20 digits.
- `buttons[].copyCode` (string): Copy only: 1–120 characters.
- `replyToMessageId` (string (uuid)): Optional Botifiy messageId to quote. Must belong to the current customer, instance, and conversation.
- `expiresInSeconds` (integer): Optional delivery deadline in seconds (60–86,400). If WhatsApp cannot send the message in time it fails with MESSAGE_EXPIRED instead of being sent late. Default: 15 minutes.
- `wait` (boolean): Optional. false returns 202 right after the message is queued instead of waiting for WhatsApp; follow the message.status webhook for sent, delivered, read, or failed. Same as the Prefer: respond-async header.

## Response

200

- `interactiveButtons` (object)
- `interactiveButtons.buttons` (array): Interactive button definitions. Use stable IDs for reply buttons so bot logic can route by ID.
- `success` (boolean)
- `status` (string)
- `messageId` (string)
- `whatsappMessageId` (string)
- `deliveryConfirmed` (boolean)
- `terminal` (boolean)
- `sentAt` (string)

```json
{
  "interactiveButtons": {
    "buttons": []
  },
  "success": true,
  "status": "sent",
  "messageId": "...",
  "whatsappMessageId": "...",
  "deliveryConfirmed": false,
  "terminal": true,
  "sentAt": "2026-07-02T13:15:00.000Z"
}
```

## Status codes

- `200`: Success
- `202`: Message still processing / Accepted without waiting (wait=false)
- `400`: Invalid instance ID / Invalid recipient / Missing bodyText / bodyText too long / Invalid buttons / Invalid button count / Invalid button / Invalid button type / Invalid compatibilityMode / Missing button text / Button text too long / Missing reply id / Duplicate reply ids / Invalid URL button / Invalid call button / Missing copy code / Mixed button types / Missing media / Invalid media payload / Empty base64 media / Missing mimetype / Invalid media URL / Unsupported media URL protocol / Media URL credentials not allowed / Missing media URL host / Media URL not allowed / Media URL inspect failed / Missing content length / Invalid content length / Invalid media type / Unsupported image mimetype / Unsupported video mimetype / Image too large / Video too large / Ambiguous media source / Uploaded media type mismatch / Invalid expiresInSeconds / Invalid reply identifier
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found / Media disabled / Quoted message not found in this conversation
- `409`: Instance logged out / Instance disconnected / Instance not authenticated / Instance suspended / Instance failed / WhatsApp session invalid
- `410`: Message expired before it could be sent
- `422`: Media not ready / Recipient not registered / Unsafe new WhatsApp conversation blocked / WhatsApp account restricted / WhatsApp rejected message / Quoted message unavailable
- `429`: API rate limit exceeded
- `500`: Server error / Message queue failed / Message state unavailable / Internal send failure
- `502`: Unclassified delivery failure
- `503`: Instance not ready / Recipient verification unavailable / WhatsApp new-chat safety unavailable / Message queue unavailable / Required service unavailable

## Error codes

Failed requests return `errorCode`, `retryable`, and `action`. Retry only when `retryable` is true.

- `MESSAGE_STILL_PROCESSING` (202, retryable: no, action: `query_message_status`): The message is still being processed. Do not resend it; query its status using messageId.
- `INVALID_REPLY_REFERENCE` (400, retryable: no, action: `correct_reply_reference`): replyToMessageId must be an internal Botifiy message UUID.
- `REPLY_MESSAGE_NOT_FOUND` (404, retryable: no, action: `correct_reply_reference`): Quoted message was not found in this instance and conversation.
- `INSTANCE_LOGGED_OUT` (409, retryable: no, action: `reconnect_instance`): WhatsApp instance is logged out. Reconnect it before sending messages.
- `INSTANCE_DISCONNECTED` (409, retryable: no, action: `connect_instance`): WhatsApp instance is disconnected. Connect it before sending messages.
- `INSTANCE_NOT_AUTHENTICATED` (409, retryable: no, action: `complete_instance_authentication`): WhatsApp instance is not authenticated. Complete the connection before sending messages.
- `INSTANCE_SUSPENDED` (409, retryable: no, action: `activate_instance`): WhatsApp instance is suspended and cannot send messages.
- `INSTANCE_FAILED` (409, retryable: no, action: `recover_instance`): WhatsApp instance is in a failed state. Recover or reconnect it before sending messages.
- `INSTANCE_SESSION_INVALID` (409, retryable: no, action: `reconnect_instance`): WhatsApp rejected the message because the device session or addressing data is no longer valid.
- `MESSAGE_EXPIRED` (410, retryable: yes, action: `retry_later_with_new_idempotency_key`): WhatsApp could not send the message before its delivery deadline, so it was cancelled and will not be sent.
- `MEDIA_NOT_READY` (422, retryable: no, action: `verify_media_and_send_again`): The message media is missing or is not ready to be sent.
- `RECIPIENT_NOT_ON_WHATSAPP` (422, retryable: no, action: `correct_recipient`): Recipient is not registered on WhatsApp.
- `WHATSAPP_NEW_CHAT_BLOCKED` (422, retryable: no, action: `wait_for_whatsapp_reachout_access`): Botifiy blocked this new WhatsApp conversation because WhatsApp reported a reach-out restriction, warning, or nearly exhausted new-chat quota.
- `WHATSAPP_ACCOUNT_RESTRICTED` (422, retryable: no, action: `resolve_whatsapp_account_restriction`): WhatsApp rejected the message because the account is restricted or the contact privacy token is unavailable.
- `WHATSAPP_MESSAGE_REJECTED` (422, retryable: no, action: `inspect_recipient_and_account`): WhatsApp rejected the message.
- `REPLY_MESSAGE_UNAVAILABLE` (422, retryable: no, action: `choose_another_message`): Quoted message is unavailable, deleted, unsent, or has no usable WhatsApp content.
- `MESSAGE_STATE_INCONSISTENT` (500, retryable: no, action: `contact_support`): Message state could not be retrieved.
- `INTERNAL_ERROR` (500, retryable: no, action: `contact_support_if_persistent`): An internal error prevented the message from being sent.
- `MESSAGE_DELIVERY_FAILED` (502, retryable: no, action: `inspect_message_and_instance`): Message delivery failed.
- `INSTANCE_NOT_READY` (503, retryable: yes, action: `wait_until_connected`): WhatsApp instance is temporarily not ready to send messages.
- `RECIPIENT_CHECK_UNAVAILABLE` (503, retryable: yes, action: `retry_later`): WhatsApp recipient verification is temporarily unavailable.
- `WHATSAPP_PROTECTION_STATUS_UNAVAILABLE` (503, retryable: yes, action: `retry_later`): Botifiy could not verify WhatsApp new-chat safety, so it did not send this new conversation.
- `QUEUE_UNAVAILABLE` (503, retryable: yes, action: `retry_later_with_new_idempotency_key`): Message queue is temporarily unavailable.
- `DEPENDENCY_UNAVAILABLE` (503, retryable: yes, action: `retry_later_with_new_idempotency_key`): A service required to send the message is temporarily unavailable.
