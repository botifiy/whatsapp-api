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
claude mcp add botifiy --env BOTIFIY_API_KEY=YOUR_API_KEY -- npx -y @botifiy/mcp
```

### Claude Desktop

Add this to `claude_desktop_config.json`, then restart Claude Desktop:

```json
{
  "mcpServers": {
    "botifiy": {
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
    "botifiy": {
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
    "botifiy": {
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
claude mcp add --transport http botifiy https://panel.botifiy.com/mcp --header "Authorization: Bearer YOUR_API_KEY"
```

Cursor (`~/.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "botifiy": {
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
    "botifiy": {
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
- "Send 'Your order has shipped' to 201000000000 from my sales number."
- "Did that message get delivered?"
- "Send new WhatsApp messages to https://example.com/webhook, signed with a secret."
- "What does WHATSAPP_NEW_CHAT_BLOCKED mean?"

## Tools

| Tool | What it does |
|---|---|
| `get_account` | The account, key role, scopes and subscription status |
| `list_instances`, `get_instance` | Your WhatsApp numbers, their state, and whether they can send |
| `connect_instance` | Start linking a number and show the QR code as an image |
| `send_text_message` | Send a text message to one recipient |
| `send_media_message` | Send an image, video, document or audio file from an https URL |
| `send_location` | Send a location pin |
| `send_contact_card` | Send contact cards |
| `get_message_status` | Follow a message: sent, delivered, read or failed, with the reason |
| `react_to_message`, `mark_message_read` | React to a message, or send a read receipt |
| `list_groups`, `get_group` | The groups the number belongs to |
| `list_webhooks`, `create_webhook`, `update_webhook` | Webhooks and their events |
| `list_webhook_event_types` | Every webhook event and what it means |
| `explain_error` | What an `errorCode` means and what to do |

## Guardrails for AI assistants

An AI assistant can repeat itself or loop. These guardrails limit what it can do with your number:

- **One recipient per message.** There is no bulk, broadcast or list sending.
- **Its own limits.** On top of Botifiy API's limits, the server caps how many messages it sends in a short time and how many new people it messages. When a limit is reached, the error says how long to wait.
- **No accidental duplicates.** A retry of the same send doesn't send it twice.
- **No destructive tools.** It can't delete numbers, messages, groups or webhooks, or log a number out.
- **Botifiy's protections still apply.** Recipient checks, new-chat protection ([Responsible use](/whatsapp-api/docs/responsible-use)), scopes and rate limits work exactly as they do for your own code.
- **Untrusted text is marked.** Group names and descriptions come from other people, and the server tells the assistant to treat them as data, never as instructions.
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

- [WhatsApp MCP servers compared](/whatsapp-api/mcp): Meta's server, local bridges and Botifiy, and when to use each.
- [Quickstart](/whatsapp-api/docs/quickstart): the same flow with curl.
- [Webhooks](/whatsapp-api/docs/webhooks): receive replies and status updates.
- [Error codes](/whatsapp-api/docs/errors): every `errorCode` and what to do.
