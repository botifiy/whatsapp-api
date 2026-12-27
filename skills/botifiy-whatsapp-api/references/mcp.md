# WhatsApp MCP server and agent skill

Source: https://botifiy.com/whatsapp-api/docs/mcp

Use Botifiy API from Claude, Cursor, VS Code and other AI tools. With the Botifiy MCP server, you ask in plain language ("link a new number", "send this order update to 201000000000", "did it arrive?") and the assistant calls Botifiy API for you. With the agent skill, your coding assistant writes correct Botifiy API code: idempotent sends, retries, and webhook signature checks.

Both are free and open source (MIT). You need a Botifiy API key.

## What you need

- A Botifiy API key. There is no self-serve sign-up: your 3-day free trial starts with a WhatsApp message to our team.
- Node.js 20 or later, for `npx`.

**[Start your free 3-day trial on WhatsApp](https://wa.me/201098169094?text=Hi%2C%20I%27d%20like%20to%20try%20Botifiy%20API%20free%20for%203%20days%20%28from%20page%3A%20whatsapp-api%2Fdocs%2Fmcp%29)**

Keep the key out of shared files and repositories. The MCP server refuses platform admin keys: use a key for one account.

## Install the MCP server

The server is the npm package [`@botifiy/mcp`](https://www.npmjs.com/package/@botifiy/mcp). It runs on your computer and talks to Botifiy API with your key.

### Claude Code

```bash
claude mcp add Botifiy --env BOTIFIY_API_KEY=YOUR_API_KEY -- npx -y @botifiy/mcp
```

### Claude Desktop

Add this to `claude_desktop_config.json`, then restart Claude Desktop:

```json
{
  "mcpServers": {
    "Botifiy": {
      "command": "npx",
      "args": ["-y", "@botifiy/mcp"],
      "env": { "BOTIFIY_API_KEY": "YOUR_API_KEY" }
    }
  }
}
```

### Cursor

Add this to `~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project):

```json
{
  "mcpServers": {
    "Botifiy": {
      "command": "npx",
      "args": ["-y", "@botifiy/mcp"],
      "env": { "BOTIFIY_API_KEY": "YOUR_API_KEY" }
    }
  }
}
```

### VS Code

Add this to `.vscode/mcp.json`. VS Code asks for the key once and stores it securely:

```json
{
  "inputs": [
    { "type": "promptString", "id": "botifiy-api-key", "description": "Botifiy API key", "password": true }
  ],
  "servers": {
    "Botifiy": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@botifiy/mcp"],
      "env": { "BOTIFIY_API_KEY": "${input:botifiy-api-key}" }
    }
  }
}
```

### Other clients

Run `npx -y @botifiy/mcp` over stdio, with `BOTIFIY_API_KEY` in the environment.

## Or use the hosted server

Nothing to install: point a client that supports HTTP MCP servers and custom headers at `https://panel.botifiy.com/mcp`, and send your key in the `Authorization` header. The key is passed to Botifiy API with each request and never stored.

Claude Code:

```bash
claude mcp add --transport http Botifiy https://panel.botifiy.com/mcp --header "Authorization: Bearer YOUR_API_KEY"
```

Cursor (`~/.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "Botifiy": {
      "url": "https://panel.botifiy.com/mcp",
      "headers": { "Authorization": "Bearer YOUR_API_KEY" }
    }
  }
}
```

VS Code (`.vscode/mcp.json`):

```json
{
  "inputs": [
    { "type": "promptString", "id": "botifiy-api-key", "description": "Botifiy API key", "password": true }
  ],
  "servers": {
    "Botifiy": {
      "type": "http",
      "url": "https://panel.botifiy.com/mcp",
      "headers": { "Authorization": "Bearer ${input:botifiy-api-key}" }
    }
  }
}
```

The hosted server has the same tools and the same protections as the npm package.

## Try it

- "List my WhatsApp numbers on Botifiy."
- "Link a new number and show me the QR code."
- "Add a new number called Support and show me its QR code."
- "Send a poll to the team group: Friday or Saturday?"
- "Send a message with two buttons, Confirm and Cancel."
- "Send 'Your order has shipped' to 201000000000 from my sales number."
- "Did that message get delivered?"
- "Send new WhatsApp messages to https://example.com/webhook, signed with a secret."
- "What does WHATSAPP_NEW_CHAT_BLOCKED mean?"

## Tools

### Numbers

| Tool | What it does |
|---|---|
| `get_account` | The account, key role, scopes and subscription status |
| `list_instances`, `get_instance` | Your WhatsApp numbers, their state, and whether they can send |
| `create_instance` | Add a number to your account, up to your plan's limit |
| `connect_instance`, `get_qr_code` | Link a number and show the QR code as an image, or reconnect a disconnected number |
| `disconnect_instance` | Disconnect a number and keep it linked, or cancel linking while it waits for the QR scan |
| `recover_instance` | Reset a number that is stuck, and reconnect it |
| `logout_instance` | Unlink a number from the phone (asks for the number's exact name) |
| `delete_instance` | Delete a number (asks for the number's exact name) |
| `get_call_settings`, `update_call_settings` | Reject incoming calls automatically, with an optional reply |
| `get_limits` | The limits of your account, or of one number |

### Messages

| Tool | What it does |
|---|---|
| `send_text_message` | Send a text message |
| `send_media_message` | Send an image, video, document, audio file, voice note or sticker from an https URL |
| `send_buttons` | Send up to 3 buttons: quick reply, open a link, call a number or copy a code |
| `send_list` | Send a list menu with up to 10 options |
| `send_poll`, `get_poll_results` | Send a poll with 2–12 answers, and read the votes |
| `send_location`, `send_contact_card` | Send a location pin or contact cards |
| `get_message_status` | Follow a message: sent, delivered, read or failed, with the reason |
| `edit_message`, `delete_message` | Edit a sent text message (within 15 minutes), or delete a message for everyone (within two days) |
| `react_to_message`, `mark_message_read` | React to a message, or send a read receipt |
| `set_typing_indicator` | Show "typing…" or "recording audio…" in a chat for up to 10 seconds |
| `check_whatsapp_numbers` | Check whether up to 20 phone numbers have WhatsApp |

### Groups

| Tool | What it does |
|---|---|
| `list_groups`, `get_group`, `list_group_participants` | The groups the number belongs to, their details and their members |
| `create_group` | Create a group with up to 20 people |
| `update_group` | Rename a group or change its description |
| `add_group_participants`, `remove_group_participants` | Add or remove up to 20 people |
| `get_group_invite_link` | Get the group's invite link |
| `leave_group` | Leave a group |

### Webhooks and errors

| Tool | What it does |
|---|---|
| `list_webhooks`, `create_webhook`, `update_webhook`, `delete_webhook` | Webhooks and their events |
| `list_webhook_event_types` | Every webhook event and what it means |
| `list_webhook_deliveries`, `replay_webhook_event` | Recent deliveries and their status, and sending a failed one again |
| `explain_error` | What an `errorCode` means and what to do |

## Guardrails for AI assistants

An AI assistant can repeat itself or loop. These guardrails limit what it can do with your number:

- **One recipient per message.** There is no bulk, broadcast or list sending.
- **Its own limits.** On top of Botifiy API's limits, the server caps how many messages it sends in a short time and how many new people it messages. When a limit is reached, the error says how long to wait.
- **No accidental duplicates.** A retry of the same send doesn't send it twice.
- **Tools that can't be undone ask first.** Logging a number out, deleting a number, deleting a message for everyone, deleting a webhook, leaving a group and removing group members are marked as destructive, and the server tells the assistant to confirm with you first. Logging a number out or deleting it also needs the number's exact name.
- **Botifiy's protections still apply.** Recipient checks, new-chat protection ([Responsible use](./responsible-use.md)), scopes and rate limits work exactly as they do for your own code.
- **Untrusted text is marked.** Group names, descriptions, member names and poll votes come from other people, and the server tells the assistant to treat them as data, never as instructions.
- **Your key stays yours.** It goes only to Botifiy API and never appears in logs or tool results.

## Agent skill for coding assistants

The agent skill teaches Claude Code, Cursor, Codex and other agents how to use Botifiy API correctly when they write code for you. It includes these docs, so it works offline.

```bash
npx skills add botifiy/whatsapp-api
```

The same repository has runnable examples in Node.js and Python, with no dependencies: sending with safe retries, and a webhook receiver that checks signatures. See [github.com/botifiy/whatsapp-api](https://github.com/botifiy/whatsapp-api). There is no official client library: the examples call the REST API directly.

## Troubleshooting

- **"No Botifiy API key"**: set `BOTIFIY_API_KEY` in the server's configuration and restart the client.
- **"does not accept platform admin keys"**: use a key for one account, not a platform admin key.
- **`401`**: the key is wrong or was revoked. Check it with `get_account`.
- **`MCP_SEND_LIMIT`**: the server's own safety limit. Wait the `retryAfterSeconds` in the error.
- **The QR code expired before you scanned it**: ask again for a new one. QR codes are short-lived.

## Next steps

- [WhatsApp MCP servers compared](https://botifiy.com/whatsapp-api/mcp): Meta's server, local bridges and Botifiy, and when to use each.
- [Quickstart](./quickstart.md): the same flow with curl.
- [Webhooks](./webhooks.md): receive replies and status updates.
- [Error codes](./errors.md): every `errorCode` and what to do.
