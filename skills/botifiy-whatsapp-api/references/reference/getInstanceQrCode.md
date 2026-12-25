# Get QR Code

Source: https://botifiy.com/whatsapp-api/docs/reference/getInstanceQrCode

`GET /instances/{instanceId}/qr`

Required scope: `instances:read`

Download the current pairing QR code as a PNG image.

Returns the raw PNG bytes with Content-Type image/png, not JSON.

A QR code exists only while the instance is waiting to be paired. Call Connect Instance first, then scan the QR code with WhatsApp on the phone.

Returns 404 when no QR code is available, for example when the instance is already connected or pairing has not started.

Connect Instance can also return the same QR code as a data URL in its response.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID/qr \
  -H "x-api-key: YOUR_API_KEY" \
  -o qr.png
```

```js
import { writeFile } from "node:fs/promises";

const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/qr", {
  method: "GET",
  headers: {
    "x-api-key": "YOUR_API_KEY",
  },
});
await writeFile("qr.png", Buffer.from(await response.arrayBuffer()));
console.log(response.status);
```

```python
import requests

response = requests.get(
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/qr",
    headers={
        "x-api-key": "YOUR_API_KEY",
    },
    timeout=35,
)
with open("qr.png", "wb") as f:
    f.write(response.content)
print(response.status_code)
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.

## Response

200 with `image/png`

## Status codes

- `200`: Success
- `400`: Invalid instance ID
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found / QR code not available
- `429`: API rate limit exceeded
- `500`: Server error
