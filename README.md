# Botifiy WhatsApp API: agent skill and code examples

Everything you need to send and receive WhatsApp messages with [Botifiy API](https://botifiy.com/whatsapp-api) from your code, or from an AI coding assistant that writes the code for you.

- **[Agent skill](skills/botifiy-whatsapp-api/SKILL.md)** that teaches Claude Code, Cursor, Codex and other agents how to use Botifiy API correctly: idempotent sends, retries, webhook signatures, error codes, and responsible use. It includes the full API reference, so it works offline.
- **[Code examples](examples)** in Node.js and Python, with no dependencies: send a message with safe retries, and receive webhooks with signature checks and deduplication.

> Botifiy API is unofficial and is not affiliated with Meta or WhatsApp. It costs $10 per WhatsApp number per month, with no per-message fees. There is no official SDK: you call the REST API directly, as the examples show.

## Install the agent skill

```bash
npx skills add botifiy/whatsapp-api
```

Or copy [`skills/botifiy-whatsapp-api`](skills/botifiy-whatsapp-api) into your agent's skills folder, for example `~/.claude/skills/` for Claude Code.

Then ask your assistant things like "add WhatsApp order notifications with Botifiy" or "verify Botifiy webhook signatures in my Express app".

## Prefer to act from the chat?

The [Botifiy MCP server](https://github.com/botifiy/mcp) lets Claude, Cursor and VS Code link numbers, send messages and manage webhooks for you: `npx -y @botifiy/mcp`, or the hosted server at `https://panel.botifiy.com/mcp`. See [the MCP docs](https://botifiy.com/whatsapp-api/docs/mcp).

## Run the examples

You need a Botifiy API key and a linked WhatsApp number (an instance). There is no self-serve sign-up: [message us on WhatsApp](https://wa.me/201098169094?text=Hi%2C%20I%27d%20like%20to%20try%20Botifiy%20API%20free%20for%203%20days%20%28from%20page%3A%20github%20whatsapp-api%29) to start the free 3-day trial.

```bash
# Send a message (Node.js 20+)
BOTIFIY_API_KEY=YOUR_API_KEY INSTANCE_ID=YOUR_INSTANCE_ID TO=201000000000 node examples/node/send-message.mjs "Your order has shipped"

# Receive webhooks (Python 3.9+)
BOTIFIY_WEBHOOK_SECRET=YOUR_WEBHOOK_SECRET PORT=3000 python3 examples/python/webhook_server.py
```

| Example | Node.js | Python |
|---|---|---|
| Send a text message with an idempotency key, retries and 202 handling | [send-message.mjs](examples/node/send-message.mjs) | [send_message.py](examples/python/send_message.py) |
| Webhook receiver: HMAC signature check, dedup by event id, fast 2xx | [webhook-server.mjs](examples/node/webhook-server.mjs) | [webhook_server.py](examples/python/webhook_server.py) |

## Docs

- [Botifiy API docs](https://botifiy.com/whatsapp-api/docs) and [quickstart](https://botifiy.com/whatsapp-api/docs/quickstart)
- [OpenAPI 3.1 file](https://botifiy.com/whatsapp-api/openapi.json)
- [llms.txt](https://botifiy.com/llms.txt) for AI tools

## Keeping the skill up to date

The skill's `references/` folder is a copy of the public docs at botifiy.com, never edited by hand:

```bash
node scripts/sync.mjs          # refresh from the live docs
node scripts/sync.mjs --check  # fail if they differ (runs weekly in CI)
```

## License

[MIT](LICENSE)
