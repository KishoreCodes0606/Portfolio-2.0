import { isBlank } from './validation.js'

export const COOLDOWN_SECONDS = 30
export const FIELDS = ['from_name', 'from_email', 'subject', 'message']

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MISSING = { from_name: 'Enter your full name.', from_email: 'Enter your email address.', subject: 'Enter a subject.', message: 'Enter a message.' }

export function validate(values) {
  const errors = {}
  for (const field of FIELDS) if (isBlank(values[field])) errors[field] = MISSING[field]
  if (!errors.from_email && !EMAIL.test(values.from_email.trim())) errors.from_email = 'Enter a valid email address, like name@example.com.'
  return errors
}

export function buildPayload(values, accessKey) {
  const [name, email, subject, message] = FIELDS.map((field) => values[field].trim())
  // Web3Forms uses `email` as the Reply-To address.
  return { access_key: accessKey, name, email, subject: `Portfolio message: ${subject}`, message }
}

export function buildMailto(recipient, values) {
  const [name, email, subject, message] = FIELDS.map((field) => values[field].trim())
  const body = `${message}\n\nFrom: ${name} <${email}>`
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

// The reply body carries the real outcome, so a 200 on its own is not enough.
export async function sendMessage(payload, fetchImpl = fetch) {
  const response = await fetchImpl('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000),
  })
  const result = await response.json().catch(() => ({}))
  if (response.ok && result.success === true) return
  throw Object.assign(new Error('Submission failed'), { status: response.status, detail: result.message ?? result.body?.message })
}

export function cooldownLeft(lastSent, now = Date.now()) {
  if (!lastSent) return 0
  return Math.max(0, Math.ceil(COOLDOWN_SECONDS - (now - lastSent) / 1000))
}

export function describeError(error) {
  if (error?.status === 429) return 'Too many messages right now. Please wait a minute and try again.'
  if (error?.status) return 'Your message was not sent because the email service rejected it. Please email me directly.'
  return 'Your message was not sent. Check your connection and try again, or email me directly.'
}
