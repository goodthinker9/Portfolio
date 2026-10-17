import { useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import { Mail, Github, Linkedin, Send, AlertCircle, CheckCircle2, ArrowRight,
         MessageSquare, MapPin, User, AtSign, Tag, MessageCircle } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import '../styles/Contact.css'

const apiBaseUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '')
  || (import.meta.env.DEV ? 'http://localhost:5000' : '')

/* ─── floating background particles ─── */
const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: 3 + Math.random() * 8,
  x: Math.random() * 100,
  y: Math.random() * 100,
  dur: 7 + Math.random() * 9,
  delay: Math.random() * 6,
}))

/* ─── contact channels ─── */
const contactChannels = [
  {
    icon: Mail,
    label: 'Email',
    value: 'kalid.m.dev@gmail.com',
    href: 'mailto:kalid.m.dev@gmail.com',
    color: '#FF6538',
    bg: 'rgba(255,101,56,0.1)',
    desc: 'Best for project inquiries',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/goodthinker9',
    href: 'https://github.com/goodthinker9',
    color: '#ffffff',
    bg: 'rgba(255,255,255,0.08)',
    desc: 'Browse my code & projects',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'in/kalidmohammeddev',
    href: 'https://www.linkedin.com/in/kalidmohammeddev',
    color: '#0A66C2',
    bg: 'rgba(10,102,194,0.1)',
    desc: 'Let\'s connect professionally',
  },
]

/* ─── 3-D tilt card wrapper ─── */
function TiltCard({ children, className = '', style = {} }) {
  const ref = useRef(null)
  const rotX = useMotionValue(0)
  const rotY = useMotionValue(0)
  const sX = useSpring(rotX, { stiffness: 200, damping: 22 })
  const sY = useSpring(rotY, { stiffness: 200, damping: 22 })

  function onMove(e) {
    const r = ref.current.getBoundingClientRect()
    rotY.set(((e.clientX - r.left) / r.width  - 0.5) * 16)
    rotX.set(((e.clientY - r.top)  / r.height - 0.5) * -16)
  }
  function onLeave() { rotX.set(0); rotY.set(0) }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: sX, rotateY: sY, transformPerspective: 900, ...style }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ scale: 1.03 }}
      transition={{ scale: { duration: 0.2 } }}
    >
      {children}
    </motion.div>
  )
}

/* ─── section title ─── */
function SectionTitle({ children }) {
  return (
    <motion.div
      className="ct-section-title"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <span className="ct-title-line" />
      <h2>{children}</h2>
      <span className="ct-title-line ct-title-line--right" />
    </motion.div>
  )
}

/* ════════════════════════════════ */
export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors]   = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(null)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required.'
    if (!form.email.trim())   e.email   = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address.'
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

  const handleSubmit = async e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    if (!apiBaseUrl) {
      setServerError('The contact form is not configured yet. Please email me directly at kalid.m.dev@gmail.com')
      return
    }

    setLoading(true)
    setServerError('')

    try {
      const res = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok) {
        setServerError(data.error || 'Something went wrong. Please try again.')
        return
      }
      setSubmitted(true)
    } catch (err) {
      setServerError('Could not reach the server. Please email me directly at kalid.m.dev@gmail.com')
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setSubmitted(false)
    setForm({ name: '', email: '', subject: '', message: '' })
    setErrors({})
  }

  return (
    <PageTransition>
      <main className="contact-page page-wrapper">

        {/* floating particles */}
        <div className="ct-particles" aria-hidden="true">
          {particles.map(p => (
            <motion.div
              key={p.id}
              className="ct-particle"
              style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%` }}
              animate={{ y: [0, -28, 0], opacity: [0.1, 0.38, 0.1] }}
              transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>

        <div className="contact-container">

          {/* ══ HERO ══ */}
          <div className="ct-hero">
            <motion.div
              className="ct-hero-left"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="ct-hero-label">
                <MessageSquare size={14} /> Let's talk
              </p>
              <h1>Get In <span className="accent">Touch</span></h1>
              <p className="ct-hero-sub">
                Have a project in mind, a question, or just want to connect?
                I'm always open to meaningful conversations and new opportunities.
              </p>

              {/* availability badge */}
              <motion.div
                className="ct-available"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <span className="ct-available-dot" />
                Available for freelance & full-time opportunities
              </motion.div>
            </motion.div>

            {/* 3-D floating envelope illustration */}
            <motion.div
              className="ct-hero-right"
              initial={{ opacity: 0, y: 30, rotateX: -20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
              style={{ transformPerspective: 800 }}
            >
              <motion.div
                className="ct-envelope"
                animate={{ y: [0, -12, 0], rotateZ: [-2, 2, -2] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="ct-env-body">
                  <div className="ct-env-flap" />
                  <div className="ct-env-lines">
                    <span /><span /><span />
                  </div>
                </div>
                <div className="ct-env-glow" />
              </motion.div>
              {/* orbiting dots */}
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="ct-orbit-dot"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6 + i * 2, repeat: Infinity, ease: 'linear', delay: i * 0.8 }}
                  style={{
                    width: 80 + i * 40,
                    height: 80 + i * 40,
                    position: 'absolute',
                    border: '1px dashed rgba(255,101,56,0.2)',
                    borderRadius: '50%',
                    top: '50%', left: '50%',
                    marginLeft: -(40 + i * 20),
                    marginTop:  -(40 + i * 20),
                  }}
                >
                  <motion.span
                    className="ct-orbit-bead"
                    style={{ top: -4, left: '50%', marginLeft: -4 }}
                    animate={{ rotate: -360 }}
                    transition={{ duration: 6 + i * 2, repeat: Infinity, ease: 'linear', delay: i * 0.8 }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ══ CONTACT CHANNEL CARDS ══ */}
          <div className="ct-channels-section">
            <SectionTitle>Ways to Reach Me</SectionTitle>
            <div className="ct-channels">
              {contactChannels.map((ch, i) => (
                <TiltCard key={ch.label} className="ct-channel-card">
                  <a
                    href={ch.href}
                    target={ch.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="ct-channel-link"
                    aria-label={`${ch.label}: ${ch.value}`}
                  >
                    <motion.div
                      className="ct-channel-icon"
                      style={{ color: ch.color, background: ch.bg }}
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.4 }}
                    >
                      <ch.icon size={26} />
                    </motion.div>
                    <div className="ct-channel-info">
                      <span className="ct-channel-label">{ch.label}</span>
                      <span className="ct-channel-value">{ch.value}</span>
                      <span className="ct-channel-desc">{ch.desc}</span>
                    </div>
                    <ArrowRight size={18} className="ct-channel-arrow" />
                    <div className="ct-channel-shine" />
                  </a>
                </TiltCard>
              ))}
            </div>
          </div>

          {/* ══ FORM SECTION ══ */}
          <div className="ct-form-section">
            <SectionTitle>Send a Message</SectionTitle>

            <div className="ct-form-layout">
              {/* left: info panel */}
              <motion.div
                className="ct-form-info"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3>I'll get back to you</h3>
                <p>
                  Fill in the form and I'll respond as soon as possible — usually within 24 hours.
                  Whether it's a collaboration, question, or opportunity, I'm all ears.
                </p>
                <div className="ct-info-items">
                  <div className="ct-info-item">
                    <Mail size={16} />
                    <span>kalid.m.dev@gmail.com</span>
                  </div>
                  <div className="ct-info-item">
                    <MapPin size={16} />
                    <span>Available Remotely · Worldwide</span>
                  </div>
                </div>

                {/* decorative 3-D box */}
                <motion.div
                  className="ct-deco-box"
                  animate={{ rotateY: [0, 20, 0, -20, 0], rotateX: [0, 10, 0, -10, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformPerspective: 600 }}
                >
                  <div className="ct-deco-face ct-deco-front"  />
                  <div className="ct-deco-face ct-deco-back"   />
                  <div className="ct-deco-face ct-deco-left"   />
                  <div className="ct-deco-face ct-deco-right"  />
                  <div className="ct-deco-face ct-deco-top"    />
                  <div className="ct-deco-face ct-deco-bottom" />
                </motion.div>

                {/* demo notice */}
                <div className="ct-demo-notice">
                  <CheckCircle2 size={14} />
                  <span>Messages are saved to <strong>Supabase</strong> and sent to my email. Your message will reach me.</span>
                </div>
              </motion.div>

              {/* right: form card */}
              <motion.div
                className="ct-form-card"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <AnimatePresence mode="wait">
                  {submitted ? (
                    /* ── success state ── */
                    <motion.div
                      key="success"
                      className="ct-success"
                      initial={{ opacity: 0, scale: 0.85, rotateX: -20 }}
                      animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                      style={{ transformPerspective: 700 }}
                    >
                      <motion.div
                        className="ct-success-icon"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, type: 'spring', stiffness: 200 }}
                      >
                        <CheckCircle2 size={40} />
                      </motion.div>
                      <motion.h3
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        Message Sent! 🎉
                      </motion.h3>
                      <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        Thanks, <strong>{form.name}</strong>! Your message has been saved and I'll
                        get back to you at <strong>{form.email}</strong> as soon as possible.
                      </motion.p>
                      <motion.button
                        className="ct-btn ct-btn-primary"
                        onClick={reset}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        Send Another <ArrowRight size={16} />
                      </motion.button>
                    </motion.div>
                  ) : (
                    /* ── form ── */
                    <motion.form
                      key="form"
                      className="ct-form"
                      onSubmit={handleSubmit}
                      noValidate
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="ct-form-row">
                        <FloatField
                          id="name" name="name" type="text"
                          label="Your Name" placeholder="Khalid Mohammed"
                          icon={User}
                          value={form.name} onChange={handleChange}
                          error={errors.name}
                          focused={focused === 'name'}
                          onFocus={() => setFocused('name')}
                          onBlur={() => setFocused(null)}
                        />
                        <FloatField
                          id="email" name="email" type="email"
                          label="Email Address" placeholder="you@example.com"
                          icon={AtSign}
                          value={form.email} onChange={handleChange}
                          error={errors.email}
                          focused={focused === 'email'}
                          onFocus={() => setFocused('email')}
                          onBlur={() => setFocused(null)}
                        />
                      </div>
                      <FloatField
                        id="subject" name="subject" type="text"
                        label="Subject" placeholder="What's this about?"
                        icon={Tag}
                        value={form.subject} onChange={handleChange}
                        error={errors.subject}
                        focused={focused === 'subject'}
                        onFocus={() => setFocused('subject')}
                        onBlur={() => setFocused(null)}
                      />
                      <FloatField
                        id="message" name="message" type="textarea"
                        label="Message" placeholder="Tell me about your project or idea..."
                        icon={MessageCircle}
                        value={form.message} onChange={handleChange}
                        error={errors.message}
                        focused={focused === 'message'}
                        onFocus={() => setFocused('message')}
                        onBlur={() => setFocused(null)}
                        rows={5}
                        maxLength={500}
                        showCount
                      />
                      {/* server-side error */}
                      <AnimatePresence>
                        {serverError && (
                          <motion.div
                            className="ct-server-error"
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <AlertCircle size={15} />
                            <span>{serverError}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <motion.button
                        type="submit"
                        className={`ct-btn ct-btn-primary ct-submit-btn ${loading ? 'ct-btn--loading' : ''}`}
                        disabled={loading}
                        whileHover={!loading ? { scale: 1.03 } : {}}
                        whileTap={!loading ? { scale: 0.97 } : {}}
                      >
                        {loading ? (
                          <>
                            <span className="ct-spinner" /> Sending...
                          </>
                        ) : (
                          <>
                            <Send size={16} /> Send Message
                            <span className="ct-btn-arrow"><ArrowRight size={15} /></span>
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>

        </div>
      </main>
    </PageTransition>
  )
}

/* ─── polished field with icon, glow ring, character counter ─── */
function FloatField({ id, name, type, label, placeholder, value, onChange,
                      error, focused, onFocus, onBlur, rows, icon: Icon,
                      maxLength, showCount }) {
  const hasValue = value.length > 0
  const isActive = focused || hasValue

  return (
    <div className={`ct-field ${error ? 'ct-field--error' : ''} ${isActive ? 'ct-field--active' : ''} ${focused ? 'ct-field--focused' : ''}`}>

      {/* label */}
      <label htmlFor={id} className="ct-field-label">
        {Icon && <Icon size={13} className="ct-label-icon" />}
        {label}
      </label>

      {/* input wrapper — holds icon + input side by side */}
      <div className="ct-input-wrap">
        {Icon && (
          <span className="ct-input-icon" aria-hidden="true">
            <Icon size={17} />
          </span>
        )}

        {type === 'textarea' ? (
          <textarea
            id={id} name={name}
            value={value} onChange={onChange}
            onFocus={onFocus} onBlur={onBlur}
            placeholder={placeholder}
            rows={rows}
            maxLength={maxLength}
            className="ct-input ct-textarea"
            aria-describedby={error ? `${id}-error` : undefined}
          />
        ) : (
          <input
            id={id} name={name} type={type}
            value={value} onChange={onChange}
            onFocus={onFocus} onBlur={onBlur}
            placeholder={placeholder}
            className="ct-input"
            aria-describedby={error ? `${id}-error` : undefined}
          />
        )}

        {/* animated glow border — sits as an inset ring */}
        <AnimatePresence>
          {focused && (
            <motion.span
              className="ct-glow-ring"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* footer row: error left, counter right */}
      <div className="ct-field-footer">
        <AnimatePresence>
          {error && (
            <motion.span
              id={`${id}-error`}
              className="ct-field-error"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              role="alert"
            >
              <AlertCircle size={12} /> {error}
            </motion.span>
          )}
        </AnimatePresence>
        {showCount && maxLength && (
          <span className={`ct-char-count ${value.length >= maxLength * 0.9 ? 'ct-char-count--warn' : ''}`}>
            {value.length}/{maxLength}
          </span>
        )}
      </div>

    </div>
  )
}
