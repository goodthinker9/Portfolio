import { useState } from 'react'
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle } from 'lucide-react'

const apiBaseUrl =
  import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '') ||
  (import.meta.env.DEV ? 'http://localhost:5000' : '')

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function ContactWindow() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [serverError, setServerError] = useState('')

  const update = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please add your name.'
    if (!form.email.trim()) next.email = 'Please add your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'This email looks wrong.'
    if (!form.message.trim()) next.message = 'Please write a message.'
    else if (form.message.trim().length < 10) next.message = 'Use at least 10 characters.'
    return next
  }

  const submit = async (event) => {
    event.preventDefault()
    const found = validate()
    if (Object.keys(found).length) {
      setErrors(found)
      return
    }
    if (!apiBaseUrl) {
      setServerError('The form is not connected here. Email me at kalid.m.dev@gmail.com')
      return
    }

    setLoading(true)
    setServerError('')
    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await response.json()
      if (!response.ok) {
        setServerError(data.error || 'Something went wrong. Please try again.')
        return
      }
      setSent(true)
    } catch {
      setServerError('Could not reach the server. Email me at kalid.m.dev@gmail.com')
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setForm(initialForm)
    setErrors({})
    setSent(false)
  }

  return (
    <div className="contact-win">
      <div className="win-intro">
        <div>
          <h2>Say hello</h2>
          <p>
            Have a project, a question, or just want to connect? I reply to every message within
            two working days.
          </p>
        </div>
        <span className="status-badge">
          <span className="status-dot" /> Available
        </span>
      </div>

      <div className="contact-links">
        <a className="contact-link" href="mailto:kalid.m.dev@gmail.com">
          <Mail size={16} />
          <span>
            <strong>Email</strong>
            kalid.m.dev@gmail.com
          </span>
        </a>
        <a
          className="contact-link"
          href="https://github.com/goodthinker9"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={16} />
          <span>
            <strong>GitHub</strong>
            goodthinker9
          </span>
        </a>
        <a
          className="contact-link"
          href="https://www.linkedin.com/in/kalidmohammeddev"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin size={16} />
          <span>
            <strong>LinkedIn</strong>
            kalidmohammeddev
          </span>
        </a>
      </div>

      {sent ? (
        <div className="contact-sent">
          <CheckCircle2 size={30} />
          <h3>Message sent</h3>
          <p>
            Thanks, {form.name}. I will get back to you at {form.email}.
          </p>
          <button type="button" className="btn btn-ghost" onClick={reset}>
            Send another
          </button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={submit} noValidate>
          <div className="field-row">
            <label className={errors.name ? 'field has-error' : 'field'}>
              <span>Your name</span>
              <input
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Khalid Mohammed"
                autoComplete="name"
              />
              {errors.name && <small>{errors.name}</small>}
            </label>
            <label className={errors.email ? 'field has-error' : 'field'}>
              <span>Email</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                placeholder="you@example.com"
                autoComplete="email"
              />
              {errors.email && <small>{errors.email}</small>}
            </label>
          </div>

          <label className="field">
            <span>Subject</span>
            <input
              name="subject"
              value={form.subject}
              onChange={update}
              placeholder="What is this about?"
            />
          </label>

          <label className={errors.message ? 'field has-error' : 'field'}>
            <span>Message</span>
            <textarea
              name="message"
              rows={5}
              value={form.message}
              onChange={update}
              placeholder="Tell me about your project or idea..."
            />
            {errors.message && <small>{errors.message}</small>}
          </label>

          {serverError && (
            <p className="form-error" role="alert">
              <AlertCircle size={15} /> {serverError}
            </p>
          )}

          <div className="win-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Sending...' : 'Send message'} <Send size={14} />
            </button>
            <a className="btn btn-ghost" href="mailto:kalid.m.dev@gmail.com">
              Or email directly
            </a>
          </div>
        </form>
      )}
    </div>
  )
}
