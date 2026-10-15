import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Send, AlertCircle } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import '../styles/Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.email.trim()) e.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.'
    if (!form.subject.trim()) e.subject = 'Subject is required.'
    if (!form.message.trim()) e.message = 'Message is required.'
    else if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters.'
    return e
  }

  const handleChange = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
  }

  return (
    <PageTransition>
      <main className="contact-page page-wrapper">
        <div className="contact-container">
          <motion.div
            className="section-header"
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5}}
          >
            <h1>Get In <span className="accent">Touch</span></h1>
            <p>Have a project in mind or want to connect? I'd love to hear from you.</p>
          </motion.div>

          <div className="contact-layout">
            <motion.div
              className="contact-info"
              initial={{opacity: 0, x: -30}}
              animate={{opacity: 1, x: 0}}
              transition={{duration: 0.5, delay: 0.15}}
            >
              <h2>Contact Information</h2>
              <p>Feel free to reach out through any of these channels.</p>
              <div className="contact-items">
                <a href="mailto:leyet@example.com" className="contact-item">
                  <div className="contact-icon"><Mail size={20} /></div>
                  <div>
                    <span className="contact-item-label">Email</span>
                    <span className="contact-item-value">leyet@example.com</span>
                  </div>
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-item">
                  <div className="contact-icon"><Github size={20} /></div>
                  <div>
                    <span className="contact-item-label">GitHub</span>
                    <span className="contact-item-value">github.com/leyetyale</span>
                  </div>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-item">
                  <div className="contact-icon"><Linkedin size={20} /></div>
                  <div>
                    <span className="contact-item-label">LinkedIn</span>
                    <span className="contact-item-value">linkedin.com/in/leyetyale</span>
                  </div>
                </a>
              </div>
            </motion.div>

            <motion.div
              className="contact-form-wrapper"
              initial={{opacity: 0, x: 30}}
              animate={{opacity: 1, x: 0}}
              transition={{duration: 0.5, delay: 0.2}}
            >
              <div className="demo-notice">
                <AlertCircle size={16} />
                <span>This form is a frontend demo. No messages are sent until a backend service is connected.</span>
              </div>

              {submitted ? (
                <motion.div
                  className="success-message"
                  initial={{opacity: 0, scale: 0.9}}
                  animate={{opacity: 1, scale: 1}}
                  transition={{duration: 0.4}}
                >
                  <div className="success-icon">✓</div>
                  <h3>Message Received!</h3>
                  <p>Thanks for reaching out, {form.name}. (This is a demo — no actual email was sent.)</p>
                  <button className="btn btn-primary" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}>
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Name</label>
                      <input id="name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="Your name" className={errors.name ? 'error' : ''} />
                      {errors.name && <span className="field-error">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className={errors.email ? 'error' : ''} />
                      {errors.email && <span className="field-error">{errors.email}</span>}
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input id="subject" name="subject" type="text" value={form.subject} onChange={handleChange} placeholder="What's it about?" className={errors.subject ? 'error' : ''} />
                    {errors.subject && <span className="field-error">{errors.subject}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" value={form.message} onChange={handleChange} placeholder="Your message..." rows={5} className={errors.message ? 'error' : ''} />
                    {errors.message && <span className="field-error">{errors.message}</span>}
                  </div>
                  <button type="submit" className="btn btn-primary submit-btn">
                    <Send size={16} /> Send Message
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </main>
    </PageTransition>
  )
}
