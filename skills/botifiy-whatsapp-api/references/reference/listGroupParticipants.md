# Group Participants

Source: https://botifiy.com/whatsapp-api/docs/reference/listGroupParticipants

`GET /instances/{instanceId}/groups/{groupJid}/participants`

Required scope: `groups:read`

Fetch participants live for the exact WhatsApp group JID, with diagnostics for communities, LID identifiers, and admin-only results.

Group IDs can be sent as a full @g.us JID or numeric group id where supported.

## Request

Base URL `https://panel.botifiy.com/api`. Send your API key in the `x-api-key` header.

```bash
curl https://panel.botifiy.com/api/instances/INSTANCE_ID/groups/GROUP_JID/participants \
  -H "x-api-key: YOUR_API_KEY"
```

```js
const response = await fetch("https://panel.botifiy.com/api/instances/INSTANCE_ID/groups/GROUP_JID/participants", {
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
    "https://panel.botifiy.com/api/instances/INSTANCE_ID/groups/GROUP_JID/participants",
    headers={
        "x-api-key": "YOUR_API_KEY",
    },
    timeout=35,
)
print(response.status_code, response.json())
```

### Path parameters

- `instanceId` (string, required): Botifiy WhatsApp instance ID.
- `groupJid` (string, required): WhatsApp group JID.

### Query parameters

- `limit` (string)
- `offset` (string)

## Response

200

- `diagnostics` (object)
- `diagnostics.adminCount` (integer)
- `diagnostics.nonAdminCount` (integer)
- `diagnostics.participantIdentifierCounts` (object)
- `diagnostics.participantIdentifierCounts.lid` (integer)
- `diagnostics.participantIdentifierCounts.phone` (integer)
- `diagnostics.participantIdentifierCounts.unknown` (integer)
- `diagnostics.participantsReturned` (integer)
- `diagnostics.resultCompleteness` (string)
- `diagnostics.size` (integer)
- `diagnostics.warnings` (string[])
- `group` (object)
- `group.addressingMode` (string)
- `group.groupJid` (string)
- `group.participantsReturned` (integer)
- `group.size` (integer)
- `group.subject` (string): WhatsApp group subject.
- `groupJid` (string)
- `participants` (object[]): Phone numbers or WhatsApp JIDs for group participant actions.
- `participants[].identifierType` (string)
- `participants[].isAdmin` (boolean)
- `participants[].isSuperAdmin` (boolean)
- `participants[].participantJid` (string)
- `source` (string)

```json
{
  "diagnostics": {
    "adminCount": 4,
    "nonAdminCount": 46,
    "participantIdentifierCounts": {
      "lid": 50,
      "phone": 0,
      "unknown": 0
    },
    "participantsReturned": 50,
    "resultCompleteness": "complete",
    "size": 50,
    "warnings": [
      "Participants are identified by WhatsApp LID values. Phone-number JIDs may be unavailable because of WhatsApp privacy changes."
    ]
  },
  "group": {
    "addressingMode": "lid",
    "groupJid": "120363000000000000@g.us",
    "participantsReturned": 50,
    "size": 50,
    "subject": "Botifiy Updates"
  },
  "groupJid": "120363000000000000@g.us",
  "participants": [
    {
      "identifierType": "lid",
      "isAdmin": false,
      "isSuperAdmin": false,
      "participantJid": "123456789@lid"
    }
  ],
  "source": "whatsapp-live"
}
```

## Status codes

- `200`: Success
- `202`: Still processing
- `400`: Invalid instance ID / Missing groupJid
- `401`: Authentication required / Invalid credentials
- `403`: Missing scope / Subscription suspended / Subscription expired
- `404`: Instance not found
- `409`: Instance logged out / Instance disconnected
- `429`: API rate limit exceeded
- `500`: Server error
- `502`: Live fetch failed

## Error codes

Failed requests return `errorCode`, `retryable`, and `action`. Retry only when `retryable` is true.

- `INSTANCE_LOGGED_OUT` (409, retryable: no, action: `reconnect_instance`): WhatsApp instance is logged out. Reconnect it before sending messages.
- `INSTANCE_DISCONNECTED` (409, retryable: no, action: `connect_instance`): WhatsApp instance is disconnected. Connect it before sending messages.
- `WHATSAPP_OPERATION_FAILED` (502, retryable: no, action: `inspect_instance_and_request`): WhatsApp operation failed.
