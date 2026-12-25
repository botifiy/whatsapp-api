// Receive Botifiy API webhooks: verify the signature, drop duplicates, acknowledge fast.
// Node.js 20+, no dependencies.
//
//   BOTIFIY_WEBHOOK_SECRET=... PORT=3000 node webhook-server.mjs
//
// Then create a webhook pointing at https://your-domain/botifiy/webhook with the same secret.
import crypto from 'node:crypto'
import { createServer } from 'node:http'

const secret = process.env.BOTIFIY_WEBHOOK_SECRET
const port = Number(process.env.PORT || 3000)
if (!secret) {
  console.error('Set BOTIFIY_WEBHOOK_SECRET (the secret you gave the webhook).')
  process.exit(1)
}

// x-botifiy-signature = HMAC-SHA256(raw body bytes, secret), lowercase hex.
export function isValidBotifiySignature(rawBody, signature, webhookSecret) {
  if (!signature || !/^[0-9a-f]{64}$/i.test(signature)) return false
  const expected = crypto.createHmac('sha256', webhookSecret).update(rawBody).digest('hex')
  return crypto.timingSafeEqual(Buffer.from(signature.toLowerCase(), 'utf8'), Buffer.from(expected, 'utf8'))
}

// Delivery is at least once: remember event ids. Use your database in production, not memory.
const seen = new Set()

async function handleEvent(event) {
  // Your business logic. Runs after the 2xx response, so slow work never makes Botifiy retry.
  if (event.event === 'message.received') {
    console.log(`message from ${event.data?.remoteJid}: ${event.data?.text ?? '(non-text)'}`)
  } else if (event.event === 'message.status') {
    console.log(`message ${event.data?.messageId} is now ${event.data?.status}`)
  } else {
    console.log(`event ${event.event}`)
  }
}

createServer((req, res) => {
  if (req.method !== 'POST' || req.url !== '/botifiy/webhook') {
    res.writeHead(404).end()
    return
  }
  const chunks = []
  req.on('data', (chunk) => chunks.push(chunk))
  req.on('end', () => {
    const rawBody = Buffer.concat(chunks) // verify the raw bytes, before any JSON parsing
    if (!isValidBotifiySignature(rawBody, req.headers['x-botifiy-signature'], secret)) {
      res.writeHead(401).end()
      return
    }
    const event = JSON.parse(rawBody.toString('utf8'))
    res.writeHead(200).end() // acknowledge first
    if (seen.has(event.id)) return
    seen.add(event.id)
    handleEvent(event).catch((error) => console.error('handler failed', event.id, error))
  })
}).listen(port, () => console.log(`Listening on http://localhost:${port}/botifiy/webhook`))
