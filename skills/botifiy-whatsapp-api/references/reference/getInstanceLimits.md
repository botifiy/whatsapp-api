# Instance Limits

Source: https://botifiy.com/whatsapp-api/docs/reference/getInstanceLimits

`GET /instances/{instanceId}/limits`

Required scope: `quotas:read`

Read the limits that apply to one instance.

Values vary per account. Read them from this endpoint instead of hard-coding them.

`limits.effective` is what applies to this instance: the instance override when set, otherwise the account value.

`limits.tenant` holds your account-wide limits and `limits.instance` the override for this instance (null when there is none).

Field names in this response are snake_case.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID/limits \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/limits", {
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
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/limits",
    headers={
        "x-api-key": "YOUR_API_KEY",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.

## Response

200

Values depend on your plan, so this page lists the field names and types only.

- `instanceId` (string (uuid), required)
- `limits` (object, required)
- `limits.effective` (object, required)
- `limits.effective.message_sends_per_minute` (integer, required)
- `limits.effective.instance_connects_per_hour` (integer, required)
- `limits.instance` (any, required)
- `limits.tenant` (object, required)
- `limits.tenant.api_requests_per_minute` (integer, required)
- `limits.tenant.message_sends_per_minute` (integer, required)
- `limits.tenant.instance_connects_per_hour` (integer, required)
- `limits.tenant.webhook_replays_per_hour` (integer, required)
- `limits.tenant.max_instances` (integer, required)

## Status codes

- `200`: Success
- `400`: Invalid instance ID
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found
- `429`: API rate limit exceeded
- `500`: Server error
