import test from 'node:test'
import assert from 'node:assert/strict'
import { buildMailto, buildPayload, cooldownLeft, describeError, sendMessage, validate } from '../src/lib/contact.js'

const good = { from_name: 'Ada', from_email: 'ada@example.com', subject: 'Hi', message: 'Hello there' }

test('all four fields are required and blank text does not count', () => {
  assert.deepEqual(Object.keys(validate({ from_name: '', from_email: '  ', subject: '', message: '\n' })),
    ['from_name', 'from_email', 'subject', 'message'])
  assert.deepEqual(validate(good), {})
})

test('email format is checked', () => {
  for (const bad of ['abc', 'a@b', 'a b@c.com', '@c.com']) assert.ok(validate({ ...good, from_email: bad }).from_email, bad)
})

test('the payload is trimmed and carries the access key', () => {
  assert.deepEqual(buildPayload({ ...good, from_name: '  Ada ' }, 'key-1'),
    { access_key: 'key-1', name: 'Ada', email: 'ada@example.com', subject: 'Portfolio message: Hi', message: 'Hello there' })
})

test('the email app link keeps special characters inside the message', () => {
  const url = new URL(buildMailto('me@x.co', { ...good, subject: 'A & B?', message: 'one\ntwo & three' }))
  assert.equal(url.pathname, 'me@x.co')
  assert.equal(url.searchParams.get('subject'), 'A & B?')
  assert.equal(url.searchParams.get('body'), 'one\ntwo & three\n\nFrom: Ada <ada@example.com>')
})

const reply = (status, body) => async () => new Response(JSON.stringify(body), { status })

test('delivery counts only when the service says success', async () => {
  await sendMessage({}, reply(200, { success: true }))
  await assert.rejects(sendMessage({}, reply(200, { success: false })), { status: 200 })
  await assert.rejects(sendMessage({}, reply(400, { success: false, message: 'Bad key' })), { detail: 'Bad key' })
  await assert.rejects(sendMessage({}, async () => { throw new TypeError('Failed to fetch') }), TypeError)
})

test('a second message is held back for thirty seconds', () => {
  assert.equal(cooldownLeft(1000, 11000), 20)
  assert.equal(cooldownLeft(1000, 31000), 0)
  assert.equal(cooldownLeft(0, 5000000), 0)
})

test('failures are explained without leaking service details', () => {
  assert.match(describeError({ status: 429 }), /too many/i)
  assert.match(describeError(Object.assign(new Error('internal detail'), { status: 500 })), /not sent/i)
  assert.doesNotMatch(describeError(Object.assign(new Error('internal detail'), { status: 500 })), /internal detail/)
  assert.match(describeError(new TypeError('Failed to fetch')), /connection/i)
})
