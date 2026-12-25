# Current API Key

Source: https://botifiy.com/whatsapp-api/docs/reference/getCurrentApiKey

`GET /auth/me`

Required scope: `API key`

Read the current API key role, tenant, scopes, and UI permissions.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/auth/me \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/auth/me", {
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
    "https://panel.botifiy.com/api/auth/me",
    headers={
        "x-api-key": "YOUR_API_KEY",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

## Response

200

- `apiKey` (object)
- `apiKey.id` (string)
- `apiKey.name` (string): Human-readable resource name.
- `apiKey.role` (string)
- `apiKey.scopes` (string[])
- `permissions` (object)
- `permissions.canManageCustomers` (boolean)
- `permissions.canViewAdminDocs` (boolean)
- `permissions.canViewLimits` (boolean)
- `permissions.canViewSupport` (boolean)
- `tenant` (object)
- `tenant.id` (string)
- `tenant.name` (string): Human-readable resource name.
- `tenant.subscription_effective_status` (string)
- `tenant.subscription_expires_at` (string)
- `tenant.subscription_is_lifetime` (boolean)
- `tenant.subscription_status` (string)
- `tenant.subscription_updated_at` (string)

```json
{
  "apiKey": {
    "id": "...",
    "name": "production-backend",
    "role": "customer_admin",
    "scopes": [
      "webhooks:read",
      "quotas:read",
      "chats:read",
      "groups:write",
      "instances:read",
      "webhooks:write",
      "messages:read",
      "contacts:read",
      "instances:write",
      "webhooks:replay",
      "messages:send",
      "groups:read"
    ]
  },
  "permissions": {
    "canManageCustomers": false,
    "canViewAdminDocs": false,
    "canViewLimits": true,
    "canViewSupport": false
  },
  "tenant": {
    "id": "...",
    "name": "Acme Store",
    "subscription_effective_status": "active",
    "subscription_expires_at": "2027-06-20T00:00:00.000Z",
    "subscription_is_lifetime": false,
    "subscription_status": "active",
    "subscription_updated_at": "2026-06-20T10:00:00.000Z"
  }
}
```

## Status codes

- `200`: Success
