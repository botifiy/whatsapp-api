# Account Limits

Source: https://botifiy.com/whatsapp-api/docs/reference/getLimits

`GET /limits`

Required scope: `quotas:read`

Read your account limits and any per-instance overrides.

Values vary per account. Read them from this endpoint instead of hard-coding them.

When a limit is exceeded the API returns 429 with `retryAfterSeconds`.

An instance override replaces the account value for that instance; `null` means the account value applies.

Field names in this response are snake_case.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/limits \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/limits", {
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
    "https://panel.botifiy.com/api/limits",
    headers={
        "x-api-key": "YOUR_API_KEY",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

## Response

200

Values depend on your plan, so this page lists the field names and types only.

- `limits` (object, required)
- `limits.api_requests_per_minute` (integer, required)
- `limits.message_sends_per_minute` (integer, required)
- `limits.instance_connects_per_hour` (integer, required)
- `limits.webhook_replays_per_hour` (integer, required)
- `limits.max_instances` (integer, required)
- `instanceOverrides` (object[], required)
- `instanceOverrides[].instance_id` (string (uuid), required)
- `instanceOverrides[].message_sends_per_minute` (integer | null, required)
- `instanceOverrides[].instance_connects_per_hour` (integer | null, required)
- `instanceOverrides[].created_at` (string (date-time), required)
- `instanceOverrides[].updated_at` (string (date-time), required)

## Status codes

- `200`: Success
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `429`: API rate limit exceeded
- `500`: Server error
