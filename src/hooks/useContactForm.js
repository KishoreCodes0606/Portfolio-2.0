import { useRef, useState } from 'react'
import { profile } from '../data/portfolio.js'
import { buildMailto, buildPayload, cooldownLeft, describeError, FIELDS, sendMessage, validate } from '../lib/contact.js'

const LAST_SENT_KEY = 'contact-last-sent'
const empty = Object.fromEntries(FIELDS.map((field) => [field, '']))

const readLastSent = () => {
  try { return Number(localStorage.getItem(LAST_SENT_KEY)) } catch { return 0 }
}

export function useContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  // State updates lag a fast double click, so the in-flight flag lives in a ref.
  const sending = useRef(false)
  const lastSent = useRef(readLastSent())

  const change = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setStatus((current) => (current.type === 'sending' ? current : { type: 'idle', message: '' }))
  }

  const fail = (message) => setStatus({ type: 'error', message })

  const submit = async (event) => {
    event.preventDefault()
    if (sending.current) return
    const form = event.currentTarget

    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      setStatus({ type: 'idle', message: '' })
      form.elements[firstInvalid].focus()
      return
    }
    // Honeypot: people never see this field, so a value means an automated filler.
    if (form.elements.website.value) return fail('Your message was not sent. Please email me directly.')
    if (!profile.web3formsKey) {
      // Nothing is sent from here, so the typed text stays in case no email app opens.
      const link = document.createElement('a')
      link.href = buildMailto(profile.email, values)
      link.click()
      return setStatus({ type: 'info', message: `Your email app should open with the message ready. Press Send there to deliver it. If nothing opened, write to ${profile.email}.` })
    }
    const wait = cooldownLeft(lastSent.current)
    if (wait) return fail(`Please wait ${wait} seconds before sending another message.`)

    sending.current = true
    setStatus({ type: 'sending', message: 'Sending your message…' })
    try {
      await sendMessage(buildPayload(values, profile.web3formsKey))
      lastSent.current = Date.now()
      try { localStorage.setItem(LAST_SENT_KEY, String(lastSent.current)) } catch { /* cooldown lasts for this visit only */ }
      setValues(empty)
      setStatus({ type: 'success', message: 'Message sent. Thank you, I will reply by email.' })
    } catch (error) {
      console.error('Contact form send failed', error?.status, error?.detail ?? error?.message)
      fail(describeError(error))
    } finally {
      sending.current = false
    }
  }

  return { values, errors, status, change, submit }
}
