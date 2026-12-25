---
name: botifiy-whatsapp-api
description: Use when writing or debugging code that sends or receives WhatsApp messages through Botifiy API (panel.botifiy.com/api) - linking a number with a QR code, sending text, media, location or contact messages, handling message status, verifying webhook signatures, handling Botifiy errorCodes, or choosing between Botifiy endpoints. Also use when the user mentions Botifiy, botifiy.com, or an x-api-key that starts with btf_.
---

# Botifiy WhatsApp API

Botifiy API is managed, unofficial WhatsApp API infrastructure built on Baileys. A customer links a WhatsApp number to an **instance** with a QR code, then sends and receives messages through a REST API and signed webhooks. It is not affiliated with Meta or WhatsApp.

- Base URL: `https://panel.botifiy.com/api`
- Auth: header `x-api-key: YOUR_API_KEY` on every request
- JSON in, JSON out. OpenAPI 3.1: https://botifiy.com/whatsapp-api/openapi.json
- Full docs, offline in this skill: [references/index.md](references/index.md)

## Rules that prevent real bugs

1. **Keep the key on the server.** Never put the API key in browser, mobile or frontend code. Read it from an environment variable such as `BOTIFIY_API_KEY`. Never log it.
2. **Send an `idempotency-key` header with every send**, unique per logical message (for example `order-1234-shipped`). Retrying with the same key never sends twice. Reuse the same key on every retry of the same message.
3. **Set the HTTP client timeout to at least 35 seconds** for send requests. A send waits up to 20 seconds for WhatsApp.
4. **`202` with `errorCode: "MESSAGE_STILL_PROCESSING"` is not a failure.** The message has a `messageId` and is still on its way. Do not resend. Follow it with `GET /instances/{instanceId}/messages/{messageId}` or the `message.status` webhook.
5. **For reminders and other jobs that don't need an instant answer**, send `"wait": false` (or header `Prefer: respond-async`) to get `202` immediately, then rely on `message.status`.
6. **Let `retryable` and `action` decide.** Every send error has `errorCode`, `retryable` and `action`. Retry only when `retryable` is true. `429` and `503 INSTANCE_NOT_READY` carry `retryAfterSeconds` / `Retry-After`: wait that long, then retry with the same `idempotency-key`. When `action` is `retry_later_with_new_idempotency_key` (for example `MESSAGE_EXPIRED`), the old attempt is finished: retry later with a **new** key. Never retry `400`, `401`, `403`, `404` or `422` without fixing the cause.
7. **Use the Botifiy `messageId` (a UUID)** for replies (`replyToMessageId`), reactions, read receipts, edits and status checks. Not the WhatsApp message ID.
8. **Verify every webhook** with the `x-botifiy-signature` header: HMAC-SHA256 of the **raw request body bytes** with your webhook secret, lowercase hex, compared in constant time. Compute it before any JSON parsing.
9. **Webhooks are at least once.** Deduplicate by the envelope `id`, return `2xx` fast (queue the work), and don't assume order.
10. **Botifiy is not an archive.** Message content is deleted about a day after processing. Store what your app needs from webhooks when they arrive.

## Responsible use (enforced by the API)

- Only message people who expect it. Do not build bulk or broadcast sending to people who did not ask for it.
- Botifiy checks that a recipient is on WhatsApp before sending (`RECIPIENT_NOT_ON_WHATSAPP`).
- When WhatsApp restricts a number, Botifiy pauses new chats: `WHATSAPP_NEW_CHAT_BLOCKED` is not retryable. Tell the user; don't work around it.
- For time-sensitive messages, set `expiresInSeconds` (60–86,400) so a late message fails with `MESSAGE_EXPIRED` instead of arriving late.

Details: [references/responsible-use.md](references/responsible-use.md).

## The usual flow

1. `GET /auth/me`: check the key, its role and scopes. [reference](references/reference/getCurrentApiKey.md)
2. `POST /instances` with `{"name": "..."}`: create an instance (one per WhatsApp number). [reference](references/reference/createInstance.md)
3. `POST /instances/{instanceId}/connect` with `{"waitForQr": true}`: get a QR code (`qr.image`, a PNG data URL), or `GET /instances/{instanceId}/qr` for the PNG. The user scans it in WhatsApp > Linked devices. [reference](references/reference/connectInstance.md)
4. `GET /instances/{instanceId}` until `state` is `"connected"`; `send_readiness` says whether it can send now. [reference](references/reference/getInstance.md)
5. `POST /instances/{instanceId}/messages/text` with `{"remoteJid": "201000000000", "text": "..."}`. [reference](references/reference/sendTextMessage.md)
6. `POST /instances/{instanceId}/webhooks` with `{"url": "https://...", "secret": "...", "events": ["message.received", "message.status"]}`. [reference](references/reference/createWebhook.md)

Step by step with responses: [references/quickstart.md](references/quickstart.md).

## Recipients

`remoteJid` is one recipient: a phone number with country code and no `+` (for example `201000000000`), or a full JID (`...@s.whatsapp.net`, or `...@g.us` for a group). To check numbers first: `POST /instances/{instanceId}/contacts/whatsapp-numbers` with up to 20 numbers. [reference](references/reference/checkWhatsAppNumbers.md)

## Which endpoint?

| Task | Endpoint |
|---|---|
| Text | `POST /instances/{instanceId}/messages/text` |
| Image / video / document / audio / voice note / sticker (URL or multipart upload) | `.../messages/image`, `/video`, `/document`, `/audio`, `/voice`, `/sticker` |
| Location pin | `.../messages/location` |
| Contact cards | `.../messages/contact` |
| Poll / list / buttons | `.../messages/poll`, `/list`, `/interactive-buttons` |
| Message status | `GET .../messages/{messageId}` |
| Reply (quote) | any send with `replyToMessageId` |
| React / read receipt / edit / delete | `POST .../messages/{messageId}/reaction`, `/read`, `PATCH` or `DELETE .../messages/{messageId}` |
| Typing / recording indicator | `POST /instances/{instanceId}/presence` |
| Groups | `GET .../groups`, `POST .../groups`, participants, subject, description, invite code |
| Webhook delivery log and replay | `GET .../webhook-events`, `POST .../webhook-events/{eventId}/replay` |

Every endpoint, with fields, errors and curl, Node.js and Python examples: [references/index.md](references/index.md).

## Errors

The full `errorCode` list with HTTP status, `retryable` and `action`: [references/errors.md](references/errors.md). Common ones:

| errorCode | Meaning | Do this |
|---|---|---|
| `MESSAGE_STILL_PROCESSING` (202) | Accepted, WhatsApp hasn't confirmed yet | Don't resend; follow the status |
| `INSTANCE_NOT_READY` (503) | Number temporarily can't send | Wait `Retry-After`, retry with the same key |
| `INSTANCE_DISCONNECTED` / `INSTANCE_LOGGED_OUT` (409) | Number not linked | Reconnect with a new QR code |
| `RECIPIENT_NOT_ON_WHATSAPP` (422) | The number has no WhatsApp | Fix the number; don't retry |
| `WHATSAPP_NEW_CHAT_BLOCKED` (422) | New chats paused to protect the number | Don't retry; message existing contacts only |
| `MESSAGE_EXPIRED` (410) | Missed its `expiresInSeconds` deadline | If a late message still makes sense, send it again with a new `idempotency-key` |

## Webhooks

18 events, including `message.received`, `message.status`, `message.sent` and `connection.update`. Envelope fields: `id`, `event`, `tenantId`, `instanceId`, `instanceName`, `data`, `createdAt`. Failed deliveries are retried with backoff, then marked `dead_letter`, which you can replay. Details and signature code in Node.js and Python: [references/webhooks.md](references/webhooks.md).

## Code examples

Complete, runnable examples (send with retries, webhook receiver with signature check and dedup) in Node.js and Python: https://github.com/botifiy/whatsapp-api/tree/main/examples

## Let the assistant call the API directly

If the user wants to act on WhatsApp from the chat (link a number, send a message, check a status) rather than write code, suggest the Botifiy MCP server: `npx -y @botifiy/mcp` with `BOTIFIY_API_KEY`, or the hosted server at `https://panel.botifiy.com/mcp` with the header `Authorization: Bearer YOUR_API_KEY`. Details: https://botifiy.com/whatsapp-api/docs/mcp

## Getting a key

There is no self-serve sign-up. The free 3-day trial starts with a WhatsApp message to the Botifiy team: https://wa.me/201098169094. Pricing: $10 per WhatsApp number per month, no per-message fees.
