# Location Message

Source: https://botifiy.com/whatsapp-api/docs/reference/sendLocationMessage

`POST /instances/{instanceId}/messages/location`

Required scope: `messages:send`

Send a static WhatsApp location pin.

For safe message retries, send an optional `idempotency-key: <UNIQUE_REQUEST_KEY>` header.

The request waits up to 20 seconds for WhatsApp to confirm the message, then answers 202 with the messageId if it is still processing. Set your HTTP client timeout to at least 35 seconds, or send `wait=false` (or `Prefer: respond-async`) to get 202 immediately and follow the `message.status` webhook.

Send either latitude and longitude together, or send locationUrl and let Botifiy extract the coordinates. Explicit coordinates take precedence when both forms are present.

locationUrl supports Google Maps, Apple Maps, and OpenStreetMap links that contain coordinates. Google Maps short links from maps.app.goo.gl and goo.gl/maps are resolved securely by the API.

In Try it, pasting a map link that contains coordinates fills latitude and longitude immediately. Short Google Maps links are resolved when the request is sent.

name and address are optional labels shown with the location where supported.

This endpoint sends a static location pin, not live location tracking.

The resulting message.sent event uses messageType location and includes a location object with latitude, longitude, and the optional name and address.

Add optional replyToMessageId (the Botifiy messageId, not whatsappMessageId) to send a real WhatsApp quoted reply. JSON and multipart requests accept it. The target must exist for the same customer, instance and chat, with usable WhatsApp content.

A successful response confirms that WhatsApp accepted the message for sending and provides a message ID. Delivery, read, and failure updates are reported asynchronously through message status webhooks or the Message Status endpoint.

If the number has been unable to send for a while, new messages are refused right away with 503 INSTANCE_NOT_READY and a Retry-After header. Wait at least that many seconds, then retry with the same idempotency-key.

For message sends, success:true means WhatsApp accepted the outbound operation and returned a WhatsApp message ID. Delivery and read confirmation remain asynchronous.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/location \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -H "idempotency-key: UNIQUE_REQUEST_KEY" \
  -d '{
  "remoteJid": "201000000000",
  "name": "Example Office",
  "address": "Example Street, Cairo",
  "locationUrl": "https://www.google.com/maps/search/?api=1&query=30.0444%2C31.2357"
}'
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/location", {
  method: "POST",
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "content-type": "application/json",
    "idempotency-key": "UNIQUE_REQUEST_KEY",
  },
  body: JSON.stringify({
    "remoteJid": "201000000000",
    "name": "Example Office",
    "address": "Example Street, Cairo",
    "locationUrl": "https://www.google.com/maps/search/?api=1&query=30.0444%2C31.2357"
  }),
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.post(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/location",
    headers={
        "x-api-key": "YOUR_API_KEY",
        "content-type": "application/json",
        "idempotency-key": "UNIQUE_REQUEST_KEY",
    },
    json={
        "remoteJid": "201000000000",
        "name": "Example Office",
        "address": "Example Street, Cairo",
        "locationUrl": "https://www.google.com/maps/search/?api=1&query=30.0444%2C31.2357",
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
- `locationUrl` (string (uri)): Supported map URL used to extract location coordinates when latitude and longitude are omitted. Limits: Optional supported Google Maps, Apple Maps, or OpenStreetMap URL; required when coordinates are omitted.
- `latitude` (number): Location latitude in decimal degrees from -90 through 90. Limits: Finite decimal number from -90 through 90; required with longitude when locationUrl is omitted.
- `longitude` (number): Location longitude in decimal degrees from -180 through 180. Limits: Finite decimal number from -180 through 180; required with latitude when locationUrl is omitted.
- `name` (string): Human-readable resource name. Limits: Optional place name; at most 100 characters.
- `address` (string): Optional human-readable address for a location message. Limits: Optional address; at most 500 characters.
- `replyToMessageId` (string (uuid)): Optional Botifiy messageId to quote. Must belong to the current customer, instance, and conversation.
- `expiresInSeconds` (integer): Optional delivery deadline in seconds (60–86,400). If WhatsApp cannot send the message in time it fails with MESSAGE_EXPIRED instead of being sent late. Default: 15 minutes.
- `wait` (boolean): Optional. false returns 202 right after the message is queued instead of waiting for WhatsApp; follow the message.status webhook for sent, delivered, read, or failed. Same as the Prefer: respond-async header.

## Response

200

- `success` (boolean)
- `status` (string)
- `messageId` (string)
- `whatsappMessageId` (string)
- `deliveryConfirmed` (boolean)
- `terminal` (boolean)
- `sentAt` (string)

```json
{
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
- `400`: Invalid instance ID / Invalid recipient / Missing location / Incomplete coordinates / Invalid latitude / Invalid longitude / Invalid map link / Map coordinates unavailable / Invalid location name type / Location name too long / Invalid location address type / Location address too long / Invalid expiresInSeconds / Invalid reply identifier
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found / Quoted message not found in this conversation
- `409`: Instance logged out / Instance disconnected / Instance not authenticated / Instance suspended / Instance failed / WhatsApp session invalid
- `410`: Message expired before it could be sent
- `422`: Recipient not registered / Unsafe new WhatsApp conversation blocked / WhatsApp account restricted / WhatsApp rejected message / Quoted message unavailable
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
