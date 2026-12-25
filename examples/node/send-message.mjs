// Send one WhatsApp text message with Botifiy API, safely retried.
// Node.js 20+, no dependencies.
//
//   BOTIFIY_API_KEY=... INSTANCE_ID=... TO=201000000000 node send-message.mjs "Your order has shipped"
//
// - The key comes from the environment, never from code.
// - One idempotency-key per logical message, reused on every retry, so it is never sent twice.
// - A 202 MESSAGE_STILL_PROCESSING is not a failure: the message is on its way.
// - Retries only when the API says retryable, after the wait it asks for.
import { randomUUID } from 'node:crypto'

const API = 'https://panel.botifiy.com/api'
const apiKey = process.env.BOTIFIY_API_KEY
const instanceId = process.env.INSTANCE_ID
const to = process.env.TO
const text = process.argv[2] ?? 'Hello from Botifiy API'

if (!apiKey || !instanceId || !to) {
  console.error('Set BOTIFIY_API_KEY, INSTANCE_ID and TO (country code, no +).')
  process.exit(1)
}

const sleep = (seconds) => new Promise((resolve) => setTimeout(resolve, seconds * 1000))

async function sendText({ idempotencyKey, maxAttempts = 3 }) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    let response
    try {
      response = await fetch(`${API}/instances/${instanceId}/messages/text`, {
        method: 'POST',
        headers: {
          'x-api-key': apiKey,
          'content-type': 'application/json',
          'idempotency-key': idempotencyKey, // same key on every retry of this message
        },
        body: JSON.stringify({ remoteJid: to, text }),
        signal: AbortSignal.timeout(35_000), // a send waits up to 20 seconds for WhatsApp
      })
    } catch (error) {
      // Network error or timeout: the message may or may not have gone out. Retrying with the same key is safe.
      if (attempt === maxAttempts) throw error
      await sleep(2 ** attempt)
      continue
    }

    const body = await response.json().catch(() => ({}))

    if (response.status === 200) return { state: 'sent', ...body }
    if (response.status === 202) {
      // MESSAGE_STILL_PROCESSING: accepted, WhatsApp hasn't confirmed yet. Do not resend.
      return { state: 'processing', ...body }
    }

    // Errors: let retryable decide. 429 and 503 tell you how long to wait.
    const retryAfter = Number(body.retryAfterSeconds ?? response.headers.get('retry-after')) || 2 ** attempt
    if (body.action === 'retry_later_with_new_idempotency_key') {
      // This attempt is finished (for example MESSAGE_EXPIRED). A later retry needs a new key.
      throw Object.assign(new Error(body.error), { body })
    }
    if (body.retryable && attempt < maxAttempts) {
      await sleep(retryAfter)
      continue
    }
    throw Object.assign(new Error(body.error ?? `HTTP ${response.status}`), { body })
  }
}

try {
  // In a real app, derive the key from your own data (for example `order-1234-shipped`) and store it.
  const result = await sendText({ idempotencyKey: `example-${randomUUID()}` })
  console.log(result.state, result.messageId)
  // Follow delivery: GET /instances/{instanceId}/messages/{messageId}, or the message.status webhook.
} catch (error) {
  const { errorCode, retryable, action } = error.body ?? {}
  console.error('Not sent:', error.message, { errorCode, retryable, action })
  process.exit(1)
}
