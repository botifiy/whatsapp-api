# Authentication

Source: https://botifiy.com/whatsapp-api/docs/authentication

Send your API key in the `x-api-key` header of every Botifiy API request. All requests go to `https://panel.botifiy.com/api`.

```bash
curl https://panel.botifiy.com/api/instances \
  -H "x-api-key: YOUR_API_KEY"
```

For requests with a JSON body, also send `Content-Type: application/json`.

## Get an API key

Botifiy API has no self-serve sign-up. Message us on WhatsApp to start your 3-day free trial, and we set up your account and API key from there.

**[Start your free 3-day trial on WhatsApp](https://wa.me/201098169094?text=Hi%2C%20I%27d%20like%20to%20try%20Botifiy%20API%20free%20for%203%20days%20%28from%20page%3A%20whatsapp-api%2Fdocs%2Fauthentication%29)**

## Keep the key on your server

Call Botifiy from your backend, a serverless function, or trusted automation code. Never put the API key in browser code or a mobile app, where anyone can read it.

- Store the key and your webhook signing secrets as secrets, not in source code.
- Keep both out of your logs.
- Webhook endpoints should also live on your backend. See [Webhooks](/whatsapp-api/docs/webhooks).

## Check which key you're using

`GET /auth/me` works with any valid key, whatever its scopes. It returns the key's role, its account, its scopes, and the permissions it has in the dashboard.

```bash
curl https://panel.botifiy.com/api/auth/me \
  -H "x-api-key: YOUR_API_KEY"
```

## Scopes

Each endpoint requires one scope. If your key doesn't have it, the request fails with `403`.

| Scope | Endpoints that require it |
|---|---|
| `instances:read` | List instances, get an instance, get the QR code, get call settings |
| `instances:write` | Create, delete, connect, disconnect, log out, and recover instances; update call settings |
| `messages:send` | Send every message type, update presence ("typing…"), edit, delete, react to, and mark messages as read |
| `messages:read` | Get a message's status, get poll results |
| `contacts:read` | Check whether numbers are on WhatsApp |
| `groups:read` | List groups, get a group, list its participants |
| `groups:write` | Create a group, change its subject or description, add or remove participants, get the invite code, leave a group |
| `webhooks:read` | List webhooks, list webhook event types, list recent webhook events |
| `webhooks:write` | Create, update, and delete webhooks |
| `webhooks:replay` | Replay a failed webhook event |
| `quotas:read` | Read your account and instance limits |

Each endpoint's [reference page](/whatsapp-api/docs/reference/sendTextMessage) shows the scope it needs.

## Authentication errors

| Status | Body | What to do |
|---|---|---|
| `401` | `{"error": "Authentication is required"}` | Send the `x-api-key` header. |
| `401` | `{"error": "Authentication credentials are invalid"}` | Check the key. Don't retry with the same value. |
| `403` | `{"error": "API key is missing required scope: messages:send"}` | Use a key that has the scope named in the message. |
| `403` | `{"error": "Customer subscription is suspended"}` | The account is suspended. Contact support on WhatsApp. |
| `403` | `{"error": "Customer subscription has expired"}` | Renew the subscription, then retry. |
| `429` | `{"error": "Rate limit exceeded", "retryAfterSeconds": ...}` | Wait `retryAfterSeconds`, then retry. |

Don't retry `401` or `403` responses as they are. Fix the key, the scope, or the subscription first. For `429` and `5xx` responses, retry with backoff, respect `Retry-After` when it's returned, and reuse the same `idempotency-key` when you retry a send.

## Next steps

- [Quickstart](/whatsapp-api/docs/quickstart): connect a number and send your first message.
- [Webhooks](/whatsapp-api/docs/webhooks): verify signed events from Botifiy.
- [Responsible use](/whatsapp-api/docs/responsible-use): retries, recipient checks, and new-chat protection.

**[Start your free 3-day trial on WhatsApp](https://wa.me/201098169094?text=Hi%2C%20I%27d%20like%20to%20try%20Botifiy%20API%20free%20for%203%20days%20%28from%20page%3A%20whatsapp-api%2Fdocs%2Fauthentication%29)**
