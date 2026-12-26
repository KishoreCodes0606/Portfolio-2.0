import { Loader2 } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import { useContactForm } from '../hooks/useContactForm.js'

function Field({ name, label, error, as: Control = 'input', ...props }) {
  return (
    <div className="field">
      <label htmlFor={`contact-${name}`}>{label}</label>
      <Control id={`contact-${name}`} name={name} required aria-invalid={Boolean(error)}
               aria-describedby={error ? `contact-${name}-error` : undefined} {...props} />
      {error && <p className="field-error" id={`contact-${name}-error`}>{error}</p>}
    </div>
  )
}

export default function ContactForm() {
  const { values, errors, status, change, submit } = useContactForm()
  const busy = status.type === 'sending'
  const bind = (name) => ({ name, value: values[name], onChange: change, error: errors[name], readOnly: busy })

  return (
    <form className="form" onSubmit={submit} noValidate aria-busy={busy}>
      <div className="form-pair">
        <Field {...bind('from_name')} label="Full name" type="text" autoComplete="name" placeholder="Your name" maxLength={100} />
        <Field {...bind('from_email')} label="Email address" type="email" autoComplete="email" placeholder="you@example.com" maxLength={200} />
      </div>
      <Field {...bind('subject')} label="Subject" type="text" placeholder="What is this about?" maxLength={150} />
      <Field {...bind('message')} label="Message" as="textarea" rows="5" placeholder="Tell me about the role or project" maxLength={5000} />
      <div className="honeypot" aria-hidden="true">
        <label>Leave this field empty<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" className="btn btn-ink" disabled={busy}>
        {busy ? <><Loader2 className="spinner" size={18} aria-hidden="true" /> Sending…</> : profile.web3formsKey ? 'Send message' : 'Open in email app'}
      </button>
      <p className={`form-notice is-${status.type}`} role="status">{status.message}</p>
    </form>
  )
}
