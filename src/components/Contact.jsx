import { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, MapPin, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null) // 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong.')
      }

      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Failed to send. Please try again.')
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <motion.span
          className="section-label centered"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Let's Connect
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Get In <span>Touch</span>
        </motion.h2>

        <div className="contact-content">
          {/* Contact Info */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Let's Build Something Together</h3>
            <p>
              I'm open to full-time roles, freelance projects, and consulting.
              If you have an idea or a problem to solve — I'd love to hear about it.
            </p>

            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-method-icon">
                  <Mail size={20} />
                </div>
                <div className="contact-method-text">
                  <span>Email</span>
                  <p>
                    <a href="mailto:khalid@example.com">khalid@example.com</a>
                  </p>
                </div>
              </div>
              <div className="contact-method">
                <div className="contact-method-icon">
                  <MapPin size={20} />
                </div>
                <div className="contact-method-text">
                  <span>Location</span>
                  <p>Available Remotely — Worldwide</p>
                </div>
              </div>
            </div>

            <div className="availability-badge">
              <span className="badge-dot pulse"></span>
              Currently available for new projects
            </div>

            <div className="social-links">
              <a href="#" className="social-link" aria-label="GitHub"><Github size={20} /></a>
              <a href="#" className="social-link" aria-label="LinkedIn"><Linkedin size={20} /></a>
              <a href="#" className="social-link" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="mailto:khalid@example.com" className="social-link" aria-label="Email"><Mail size={20} /></a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {status === 'success' ? (
              <div className="form-success">
                <CheckCircle size={56} className="success-icon" />
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out, <strong>{form.name || 'there'}</strong>. Khalid will get back to you shortly.</p>
                <button className="btn btn-primary" onClick={() => setStatus(null)}>
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="John Smith"
                      value={form.name}
                      onChange={handleChange}
                      required
                      disabled={status === 'loading'}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                      disabled={status === 'loading'}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="Project inquiry, collaboration, etc."
                    value={form.subject}
                    onChange={handleChange}
                    disabled={status === 'loading'}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project or idea..."
                    value={form.message}
                    onChange={handleChange}
                    required
                    disabled={status === 'loading'}
                  ></textarea>
                </div>

                {status === 'error' && (
                  <div className="form-error-msg">
                    <AlertCircle size={16} />
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary submit-btn"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <><Loader size={18} className="spin" /> Sending...</>
                  ) : (
                    <><Send size={18} /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
