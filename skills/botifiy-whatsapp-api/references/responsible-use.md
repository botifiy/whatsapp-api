# Responsible use

Source: https://botifiy.com/whatsapp-api/docs/responsible-use

Botifiy runs a few checks before it sends a message. When a check stops a message you get a specific error, and your code should react to each one differently.

## Who you message

Botifiy API is unofficial. It isn't affiliated with Meta or WhatsApp, and like any unofficial WhatsApp API, a number connected to it can be banned by WhatsApp. The checks on this page lower that risk, but they don't remove it. The biggest factor is how you use the number: message people who know you and expect your message, keep a natural sending pace, and don't send bulk messages to cold numbers. Following WhatsApp's policies is the number owner's responsibility.

## Botifiy checks the recipient before sending

Before a message goes out, Botifiy checks that the recipient is on WhatsApp. If they aren't, the send fails without reaching WhatsApp:

```json
{
  "success": false,
  "status": "failed",
  "messageId": "...",
  "whatsappMessageId": null,
  "error": "Recipient is not registered on WhatsApp.",
  "errorCode": "RECIPIENT_NOT_ON_WHATSAPP",
  "retryable": false,
  "action": "correct_recipient",
  "deliveryConfirmed": false,
  "terminal": true
}
```

Don't retry it. Fix the number or drop it. If the check itself can't run right now, you get `503` with `RECIPIENT_CHECK_UNAVAILABLE`, which is safe to retry later.

To check numbers ahead of time, for example when a customer types their number into a form, use `POST /instances/{instanceId}/contacts/whatsapp-numbers` with up to 20 numbers per request:

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/contacts/whatsapp-numbers \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{"numbers": ["201000000000"]}'
```

## New-chat protection

WhatsApp can restrict how many new conversations a number may start, warn the number, or block new chats for a while. When WhatsApp reports a reach-out restriction, a warning, or a nearly exhausted new-chat quota, Botifiy stops your number from starting new conversations:

```json
{
  "success": false,
  "status": "failed",
  "messageId": "...",
  "whatsappMessageId": null,
  "error": "Botifiy blocked this new WhatsApp conversation because WhatsApp reported a reach-out restriction, warning, or nearly exhausted new-chat quota.",
  "errorCode": "WHATSAPP_NEW_CHAT_BLOCKED",
  "retryable": false,
  "action": "wait_for_whatsapp_reachout_access",
  "deliveryConfirmed": false,
  "terminal": true
}
```

What to do:

- **Don't retry it.** Wait until WhatsApp gives the number back its reach-out access.
- **Subscribe to `reachout.protection.update`.** It reports new-chat availability, quota, warnings, and temporary restrictions, so you can pause automations that start new chats and resume them later.
- If Botifiy can't confirm that a new chat is safe, it doesn't send, and you get `503` with `WHATSAPP_PROTECTION_STATUS_UNAVAILABLE`. You can retry that one later.

If WhatsApp itself rejects a message because the account is restricted, the error is `WHATSAPP_ACCOUNT_RESTRICTED` with `action: "resolve_whatsapp_account_restriction"`. Retrying won't help until the restriction is resolved.

## Set a deadline for time-sensitive messages

Some messages are useless after a deadline, such as an appointment reminder. Add `expiresInSeconds` (60 to 86,400) to a send request. If WhatsApp can't send the message in time, it fails with `MESSAGE_EXPIRED` and is never sent late. Without it, the deadline is 15 minutes.

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/text \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -H "idempotency-key: reminder-booking-1234" \
  -d '{"remoteJid": "201000000000", "text": "Reminder: your appointment is at 4 PM today.", "expiresInSeconds": 3600}'
```

## Retry without sending twice

- **Send an `idempotency-key` with every send.** If you retry the same request with the same key, the message isn't sent twice.
- **`202 MESSAGE_STILL_PROCESSING` is not a failure.** The message is still on its way. Don't resend it. Check it with `GET /instances/{instanceId}/messages/{messageId}`, or wait for the `message.status` webhook.
- **For reminders and other jobs that don't need an instant answer,** send `"wait": false` to get `202` right away, and follow `message.status`.
- **`503 INSTANCE_NOT_READY` is retryable.** The number has been unable to send for a while. Wait the seconds in the `Retry-After` header, then retry with the same `idempotency-key`.
- **`429` means slow down.** Wait the `retryAfterSeconds` in the response (or `Retry-After`), then retry.
- **`400`, `401`, `403`, `404`, `422`: don't retry blindly.** Fix the request, key, scope, or recipient first.

Every send error has an `errorCode`, a `retryable` flag, and an `action`. Let `retryable` decide whether you retry, and log `action` so a person knows what to fix.

## Watch the number's state

`GET /instances/{instanceId}` returns `send_readiness`, which shows whether the number can send right now. Use it for dashboards and alerts. The response to each send request is still the final answer for that message.

If the number is logged out, disconnected, or needs a new QR scan, sends fail with `409` and an `action` such as `reconnect_instance` or `connect_instance`. Subscribe to `connection.update` to hear about connection changes as they happen.

## Keep your keys safe

Call Botifiy only from your backend. Never ship the API key in browser or mobile app code, and keep the key and your webhook secrets out of logs. See [Authentication](/whatsapp-api/docs/authentication).

## Store what you need

Message content is deleted automatically about a day after processing. Don't use Botifiy's message retrieval as a permanent archive. If your app needs conversation history, store the webhook data you need when it arrives, under your own privacy and retention policy.

## Next steps

- [Webhooks](/whatsapp-api/docs/webhooks): subscribe to `reachout.protection.update`, `connection.update`, and `message.status`.
- [Send a text message](/whatsapp-api/docs/reference/sendTextMessage): every error the send endpoint can return.
- [Quickstart](/whatsapp-api/docs/quickstart): connect a number and send your first message.

**[Start your free 3-day trial on WhatsApp](https://wa.me/201098169094?text=Hi%2C%20I%27d%20like%20to%20try%20Botifiy%20API%20free%20for%203%20days%20%28from%20page%3A%20whatsapp-api%2Fdocs%2Fresponsible-use%29)**
