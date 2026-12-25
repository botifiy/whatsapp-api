# Quickstart: send your first WhatsApp message

Source: https://botifiy.com/whatsapp-api/docs/quickstart

In this guide you connect a WhatsApp number with a QR code, send a text message, and receive the reply on your webhook. Every request goes to `https://panel.botifiy.com/api` with your API key in the `x-api-key` header.

## 0. Start your free trial on WhatsApp

Botifiy API has no self-serve sign-up. Your 3-day free trial starts with a WhatsApp message to our team. After that conversation your account is set up and you get an API key.

**[Start your free 3-day trial on WhatsApp](https://wa.me/201098169094?text=Hi%2C%20I%27d%20like%20to%20try%20Botifiy%20API%20free%20for%203%20days%20%28from%20page%3A%20whatsapp-api%2Fdocs%2Fquickstart%29)**

Keep the key on your server. Don't put it in browser or mobile app code. [Authentication](/whatsapp-api/docs/authentication) explains why and lists the scopes.

## 1. Check your API key

`GET /auth/me` returns the role, account, and scopes of the key you send. Run it first to confirm the key works.

```bash
curl https://panel.botifiy.com/api/auth/me \
  -H "x-api-key: YOUR_API_KEY"
```

A `401` means the key is missing or wrong. A `403` with `Customer subscription has expired` means the trial or subscription has ended.

## 2. Create an instance

An instance is one WhatsApp number in Botifiy. Create it with a name you'll recognize.

```bash
curl -X POST https://panel.botifiy.com/api/instances \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{"name": "sales-number"}'
```

Response (`201`):

```json
{ "instance": { "id": "...", "name": "sales-number", "state": "created" } }
```

Save `instance.id`. The rest of this guide calls it `INSTANCE_ID`. A `409` means you already have an instance with that name.

## 3. Connect the number with a QR code

Start pairing and ask the API to wait for the QR code:

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/connect \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{"waitForQr": true}'
```

With `waitForQr: true` the API waits up to 15 seconds. When the QR code is ready, the response has `"status": "qr_ready"` and the QR as a PNG data URL:

```json
{
  "queued": true,
  "action": "connect",
  "status": "qr_ready",
  "qr": { "format": "data_url", "image": "data:image/png;base64,..." },
  "instance": { "id": "...", "state": "qr", "has_qr_code": true }
}
```

If the QR isn't ready within 15 seconds, the response stays pending. You can then download the current QR code as a PNG image:

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID/qr \
  -H "x-api-key: YOUR_API_KEY" \
  -o qr.png
```

This endpoint returns raw PNG bytes, not JSON. It returns `404` when there's no QR code to show, for example when the number is already connected or pairing hasn't started.

Open the QR code and scan it with WhatsApp on the phone that owns the number.

## 4. Confirm the number is connected

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID \
  -H "x-api-key: YOUR_API_KEY"
```

```json
{
  "instance": {
    "id": "...",
    "state": "connected",
    "send_readiness": { "mode": "full", "since": "2026-06-20T10:00:00.000Z" }
  }
}
```

`send_readiness` shows whether the number can send right now. Use it for display and monitoring. The response to each send request is always the final answer for that message.

## 5. Send a text message

Send the recipient's number with the country code and no `+`, like `201000000000`, or a full WhatsApp JID. Add an `idempotency-key` so a retried request never sends the message twice.

```bash
curl -X POST https://panel.botifiy.com/api/instances/INSTANCE_ID/messages/text \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -H "idempotency-key: welcome-201000000000-001" \
  --max-time 35 \
  -d '{"remoteJid": "201000000000", "text": "Hello from Botifiy"}'
```

The request waits up to 20 seconds for WhatsApp to accept the message. You get one of two answers:

- **`200`**: WhatsApp accepted the message.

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

- **`202`** with `errorCode: "MESSAGE_STILL_PROCESSING"`: the message is still being processed. **Don't resend it.** Check it with `GET /instances/INSTANCE_ID/messages/{messageId}` or wait for the `message.status` webhook.

Set your HTTP client timeout to at least 35 seconds. If you don't want to wait at all, send `"wait": false` in the body (or the `Prefer: respond-async` header) and you get `202` right away.

Delivered, read, and failed updates arrive later through the `message.status` webhook. If a send fails, the response has an `errorCode`, a `retryable` flag, and an `action` that tells you what to do next. [Responsible use](/whatsapp-api/docs/responsible-use) covers the ones you'll see most.

## 6. Receive messages on a webhook

Point a webhook at an HTTPS endpoint on your backend, set a signing secret, and subscribe to the events your app handles:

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

When someone writes to the number, your endpoint receives a `message.received` event:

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
    "timestamp": "2026-06-20T10:30:00.000Z"
  },
  "createdAt": "2026-06-20T10:30:00.250Z"
}
```

Before you act on an event:

1. Verify the `x-botifiy-signature` header against the raw request body.
2. Skip the event if you already processed its `id`, because delivery is at least once.
3. Return a `2xx` quickly, then do the slow work.

[Webhooks](/whatsapp-api/docs/webhooks) has the signature check in Node and Python, the full list of 18 events, and how to replay a failed delivery.

To answer the customer, send a message to the `remoteJid` from the event, as in step 5.

## Next steps

- [Authentication](/whatsapp-api/docs/authentication): API keys, scopes, and auth errors.
- [Webhooks](/whatsapp-api/docs/webhooks): events, signatures, delivery, and replay.
- [Responsible use](/whatsapp-api/docs/responsible-use): recipient checks, new-chat protection, and retries.
- [Send a text message](/whatsapp-api/docs/reference/sendTextMessage): every field, response, and error for the endpoint in step 5.

**[Start your free 3-day trial on WhatsApp](https://wa.me/201098169094?text=Hi%2C%20I%27d%20like%20to%20try%20Botifiy%20API%20free%20for%203%20days%20%28from%20page%3A%20whatsapp-api%2Fdocs%2Fquickstart%29)**
