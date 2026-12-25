# Webhooks

Source: https://botifiy.com/whatsapp-api/docs/webhooks

Botifiy sends WhatsApp events to your server as JSON `POST` requests: incoming messages, delivery and read updates, reactions, poll votes, connection changes, and more. You choose which events each webhook receives.

Your receiver has four jobs: verify the `x-botifiy-signature` header against the raw body, skip events whose `id` you've already processed, return a `2xx` quickly, and do the slow work after that.

## Create a webhook

Webhooks belong to an instance (one WhatsApp number). Create one with `POST /instances/{instanceId}/webhooks`:

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/webhooks \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
    "url": "https://bot.example.com/botifiy/webhook",
    "secret": "YOUR_WEBHOOK_SECRET",
    "enabled": true,
    "events": ["message.received", "message.status"]
  }'
```

| Field | Required | Meaning |
|---|---|---|
| `url` | Yes | Where Botifiy delivers events. It must use `http` or `https`, and it should be a backend endpoint you control. Use HTTPS in production. |
| `secret` | No | Signing secret. When it's set, every delivery carries an `x-botifiy-signature` header you can verify. Store it securely. |
| `enabled` | No | Whether the webhook is active. |
| `events` | No | Event types to receive. Omit it or send an empty array to receive every default-enabled event (marked below). |
| `webhookByEvents` | No | When `true`, delivery can append event-specific paths to the URL, according to the webhook policy. |
| `headers` | No | Custom headers to add to each delivery, such as `{"x-source": "botifiy"}`. Reserved headers aren't allowed. |

Other webhook endpoints:

- `GET /instances/{instanceId}/webhooks` lists the instance's webhooks. Secrets are never returned (`"secretsIncluded": false`).
- `PATCH /instances/{instanceId}/webhooks/{webhookId}` changes the URL, events, secret, headers, or enabled state.
- `DELETE /instances/{instanceId}/webhooks/{webhookId}` removes a webhook.
- `GET /webhook-event-types` lists every event type you can subscribe to. `defaultEnabled` marks the events a webhook gets when `events` is empty. `enabledGlobally: false` means the event type is turned off for every account right now, and no webhook receives it.

## The event envelope

Every event has the same outer shape. The event-specific fields are inside `data`.

```json
{
  "id": "11111111-1111-4111-8111-111111111111",
  "event": "message.received",
  "tenantId": "22222222-2222-4222-8222-222222222222",
  "instanceId": "33333333-3333-4333-8333-333333333333",
  "instanceName": "support-number",
  "data": { "...": "..." },
  "createdAt": "2026-06-20T10:30:00.250Z"
}
```

| Field | Type | Meaning |
|---|---|---|
| `id` | UUID | Unique event ID. Use it to deduplicate deliveries. |
| `event` | string | The event type, for example `message.received`. |
| `tenantId` | UUID | Your account ID. |
| `instanceId` | UUID | The instance (WhatsApp number) the event came from. |
| `instanceName` | string or null | The instance's name. |
| `data` | object | Event-specific payload. |
| `createdAt` | date-time | When Botifiy created the event. |

## All 18 events

| Event | What it means | Default |
|---|---|---|
| `message.received` | Inbound WhatsApp message received by the instance. | ✓ |
| `message.sent` | Outbound message accepted for sending, or sent from the connected account. | ✓ |
| `message.status` | Status update for a message: `sent`, `delivered`, `read`, or `failed`. | ✓ |
| `message.edited` | A sent or received message was edited. | ✓ |
| `message.deleted` | A sent or received message was deleted (revoked). | ✓ |
| `message.reaction` | A reaction was added, changed, or removed. | ✓ |
| `poll.vote` | A vote on a poll you sent through Botifiy. | ✓ |
| `call` | Incoming WhatsApp call update. | ✓ |
| `reachout.protection.update` | New-chat availability, quota, warning, or temporary restriction update. | ✓ |
| `connection.update` | The number's WhatsApp connection changed state. | |
| `chat.upsert` | A chat was created or discovered. | |
| `chat.update` | A chat's metadata changed. | |
| `contact.upsert` | A contact was created or discovered. | |
| `contact.update` | A contact's metadata changed. | |
| `group.upsert` | A group was created or discovered. | |
| `group.update` | A group's metadata changed. | |
| `group.participants.update` | Group members were added, removed, or changed. | |
| `history.set` | A WhatsApp history sync batch reached the instance. | |

"Default" marks the events a webhook receives when you leave `events` empty. To get the others, list them in `events`.

### Which event should I use?

| Goal | Event |
|---|---|
| Auto-reply to customers | `message.received` |
| Buttons or list choices | `message.received` + `data.interaction.id` |
| Delivery, read, and failure tracking | `message.status` |
| React to emoji reactions as they happen | `message.reaction` |
| Log of outbound messages | `message.sent` |
| Poll voting flow | `poll.vote` |
| Pause new-chat automation while WhatsApp restricts the number | `reachout.protection.update` |

## Verify the signature

If the webhook has a `secret`, each delivery has an `x-botifiy-signature` header: an HMAC-SHA256 of **the exact raw request body bytes**, keyed with your secret, as lowercase hex.

Compute it over the raw body before any JSON parser touches it. If you parse the JSON and serialize it again, the bytes change and the check fails.

Node.js:

```js
import crypto from "node:crypto";

function isValidBotifiySignature(rawBody, signature, webhookSecret) {
  if (!signature || !/^[0-9a-f]{64}$/i.test(signature)) return false;

  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(rawBody)
    .digest("hex");

  return crypto.timingSafeEqual(
    Buffer.from(signature.toLowerCase(), "utf8"),
    Buffer.from(expected, "utf8")
  );
}
```

Python:

```python
import hashlib
import hmac
import re

def is_valid_botifiy_signature(raw_body: bytes, signature: str, webhook_secret: str) -> bool:
    if not signature or not re.fullmatch(r"[0-9a-fA-F]{64}", signature):
        return False

    expected = hmac.new(webhook_secret.encode("utf-8"), raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(signature.lower(), expected)
```

Reject the request if the check fails.

## Delivery: at least once

- **Deduplicate by `id`.** Delivery is at least once, so the same event can arrive more than once. If you've already processed an `id`, return success and don't repeat the business action.
- **Acknowledge fast.** Return any `2xx` as soon as you've accepted the event. Save or queue it first, then run your logic.
- **Don't rely on order.** Events don't always arrive in the order they were created. A retried older event can arrive after a newer one.
- **Keep secrets out of logs.** That includes your API key and webhook secret.

## Failed deliveries and replay

Botifiy makes up to 5 delivery attempts per event, with exponential backoff. When delivery stops retrying, the event is marked `dead_letter`. A `dead_letter` event is kept for up to 7 days from its last attempt so you can replay it, then it's deleted. Replay it within those 7 days.

List the instance's recent webhook events, newest first (up to the 100 most recent):

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID/webhook-events \
  -H "x-api-key: YOUR_API_KEY"
```

Each event has a `status`: `queued`, `retrying`, `delivered`, `failed`, `dead_letter`, or `filtered`. `filtered` means no webhook subscribed to that event type. Those are hidden unless you add `?includeFiltered=true`. The fields in this response are snake_case (`event_type`, `attempt_count`, `next_attempt_at`, `last_error`, `dead_lettered_at`, `created_at`).

Fix your endpoint, then replay a `dead_letter` event by its `id`:

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/webhook-events/EVENT_ID/replay \
  -H "x-api-key: YOUR_API_KEY"
```

Response (`202`):

```json
{ "replayed": true, "event": { "id": "...", "status": "retrying" } }
```

Replay needs the `webhooks:replay` scope.

## `message.received` in detail

```json
{
  "id": "11111111-1111-4111-8111-111111111111",
  "event": "message.received",
  "tenantId": "22222222-2222-4222-8222-222222222222",
  "instanceId": "33333333-3333-4333-8333-333333333333",
  "instanceName": "support-number",
  "data": {
    "messageId": "44444444-4444-4444-8444-444444444444",
    "whatsappMessageId": "FAKE_WA_MESSAGE_ID_CURRENT",
    "messageType": "extendedTextMessage",
    "remoteJid": "201000000000@s.whatsapp.net",
    "fromMe": false,
    "text": "Is this price still available?",
    "replyTo": {
      "whatsappMessageId": "FAKE_WA_MESSAGE_ID_QUOTED",
      "sender": "201000000000@s.whatsapp.net",
      "type": "conversation",
      "text": "The product costs 1500 EGP"
    },
    "timestamp": "2026-06-20T10:30:00.000Z"
  },
  "createdAt": "2026-06-20T10:30:00.250Z"
}
```

- `data.text` is what the customer just sent.
- `data.messageId` is the Botifiy message ID. Use it to mark the message as read, react to it, or quote it in your reply.
- **Groups:** reply to `remoteJid`. Use `participantJid` only to identify which member wrote.

### Replies to older messages (`data.replyTo`)

When the customer replies to an earlier message, `data.replyTo` describes the quoted message:

| Field | Meaning | When it's there |
|---|---|---|
| `whatsappMessageId` | WhatsApp ID of the quoted message. | Whenever the message is a reply. |
| `messageId` | Botifiy ID of the quoted message. | Only when the original message can still be found. Its absence doesn't make the reply invalid. |
| `sender` | Who sent the quoted message. | When WhatsApp supplies it. |
| `type` | Quoted message type. | When it can be identified. |
| `text` | Quoted text or media caption. | When WhatsApp supplies text. |
| `fileName` | Quoted document's filename. | For documents. |
| `media` | The quoted attachment and a temporary download URL. | Check its `status`. A missing file doesn't invalidate the reply. |

Botifiy doesn't transcribe audio or voice notes, and it doesn't read text inside images. A quoted voice note has text only if WhatsApp supplied some.

### Button and list choices (`data.interaction`)

When the customer taps a button or picks a list row, `data.interaction` is set:

```json
{
  "text": "Track order",
  "interaction": {
    "type": "button_reply",
    "id": "track_order",
    "label": "Track order",
    "sourceWhatsappMessageId": "FAKE_WA_MESSAGE_ID_BUTTONS",
    "sourceMessageType": "interactive_button"
  }
}
```

Route on `data.interaction.id`. Labels and titles are display text and can change. `interaction` and `replyTo` are independent: don't infer a button click from `replyTo`, and don't treat `interaction` as quoted content.

### Incoming media (`data.media`)

Images, video, documents, audio, voice notes, and stickers can include a temporary download URL when media processing succeeds.

| Field | What to do |
|---|---|
| `media.status = ready` | Download `media.mediaUrl` before `urlExpiresAt`. |
| `media.caption` | Use it as context when it's there. Captions are optional. |
| `media.fileName` / `media.mimeType` | Use them to name and validate the file. |
| `media.status = failed` or `skipped` | Ask the customer to send the file again, or to send text instead. |

`data.media` describes the new message. `data.replyTo.media` describes the quoted one.

## `message.status` in detail

```json
{
  "id": "66666666-6666-4666-8666-666666666666",
  "event": "message.status",
  "tenantId": "22222222-2222-4222-8222-222222222222",
  "instanceId": "33333333-3333-4333-8333-333333333333",
  "instanceName": "support-number",
  "data": {
    "messageId": "77777777-7777-4777-8777-777777777777",
    "whatsappMessageId": null,
    "remoteJid": "201000000000@s.whatsapp.net",
    "status": "failed",
    "statusCode": 0,
    "statusName": "error",
    "statusAt": "2026-06-20T10:45:00.000Z",
    "errorCode": "MESSAGE_EXPIRED",
    "error": "WhatsApp could not send the message before its delivery deadline, so it was cancelled and will not be sent.",
    "retryable": true,
    "action": "retry_later_with_new_idempotency_key"
  },
  "createdAt": "2026-06-20T10:45:00.250Z"
}
```

`data.status` is `sent`, `delivered`, `read`, or `failed`. A failed message has an `errorCode`, a `retryable` flag, and an `action`. `whatsappMessageId` is `null` when the message never reached WhatsApp.

## Messages aren't a permanent archive

Message content is deleted automatically about a day after processing. Don't use Botifiy's message retrieval as long-term storage. If your app needs conversation history, store the webhook data you need when it arrives, under your own privacy and retention policy.

## Next steps

- [Quickstart](/whatsapp-api/docs/quickstart): connect a number and receive your first event.
- [Authentication](/whatsapp-api/docs/authentication): the `webhooks:read`, `webhooks:write`, and `webhooks:replay` scopes.
- [Responsible use](/whatsapp-api/docs/responsible-use): what `reachout.protection.update` means for your number.

**[Start your free 3-day trial on WhatsApp](https://wa.me/201098169094?text=Hi%2C%20I%27d%20like%20to%20try%20Botifiy%20API%20free%20for%203%20days%20%28from%20page%3A%20whatsapp-api%2Fdocs%2Fwebhooks%29)**
