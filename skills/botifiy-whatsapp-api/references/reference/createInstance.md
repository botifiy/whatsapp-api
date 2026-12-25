# Create Instance

Source: https://botifiy.com/whatsapp-api/docs/reference/createInstance

`POST /instances`

Required scope: `instances:write`

Create a new WhatsApp instance.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl -X POST https://panel.botifiy.com/api/instances \
  -H "x-api-key: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
  "name": "sales-number"
}'
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances", {
  method: "POST",
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "content-type": "application/json",
  },
  body: JSON.stringify({
    "name": "sales-number"
  }),
});
const data = await response.json();
console.log(response.status, data);
```

```python
import requests

response = requests.post(
    "https://panel.botifiy.com/api/instances",
    headers={
        "x-api-key": "YOUR_API_KEY",
        "content-type": "application/json",
    },
    json={
        "name": "sales-number",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Body

- `name` (string, required): Human-readable resource name.

## Response

201

- `instance` (object)
- `instance.id` (string)
- `instance.name` (string): Human-readable resource name.
- `instance.state` (string)

```json
{
  "instance": {
    "id": "...",
    "name": "sales-number",
    "state": "created"
  }
}
```

## Status codes

- `201`: Success
- `400`: Missing name
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `409`: Duplicate name
- `429`: API rate limit exceeded / Instance limit reached
- `500`: Server error
