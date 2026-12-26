import test from 'node:test'
import assert from 'node:assert/strict'
import { loadResume } from '../src/lib/resume.js'

const reply = (status, type) => async () => new Response('%PDF-1.5', { status, headers: { 'Content-Type': type } })

test('a real PDF is kept in memory for downloading', async () => {
  const result = await loadResume('/r.pdf', reply(200, 'application/pdf'))
  assert.equal(result.missing, false)
  assert.equal(await result.blob.text(), '%PDF-1.5')
})

test('a missing file is reported, including the single page app fallback', async () => {
  assert.equal((await loadResume('/r.pdf', reply(404, 'text/plain'))).missing, true)
  assert.equal((await loadResume('/r.pdf', reply(200, 'text/html'))).missing, true)
})

test('a network failure leaves the normal link in charge', async () => {
  const result = await loadResume('/r.pdf', async () => { throw new TypeError('Failed to fetch') })
  assert.deepEqual(result, { missing: false, blob: null })
})
