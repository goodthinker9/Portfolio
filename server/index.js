const express = require('express')
const cors = require('cors')
const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env') })

const { supabase, initDB } = require('./db')
const { sendContactEmail } = require('./mailer')

const app = express()
const PORT = process.env.PORT || 5000
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
  'https://portfolio-ashen-two-94.vercel.app',
  ...(process.env.FRONTEND_URL || '').split(','),
].map(origin => origin.trim()).filter(Boolean)

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST'],
}))
app.use(express.json())

// ─── Health check ───────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Portfolio API is running' })
})

// ─── POST /api/contact ───────────────────────────────────────
// Saves message to Supabase + sends email notification
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body

  // Validation
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Name, email, and message are required.' })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' })
  }
  if (message.trim().length < 10) {
    return res.status(400).json({ error: 'Message must be at least 10 characters.' })
  }

  try {
    // Save to Supabase
    const { error: dbError } = await supabase
      .from('messages')
      .insert([{
        name:    name.trim(),
        email:   email.trim().toLowerCase(),
        subject: subject?.trim() || null,
        message: message.trim(),
      }])

    if (dbError) {
      console.error('Supabase insert error:', dbError.message)
      return res.status(500).json({ error: 'Failed to save message. Please try again.' })
    }

    // Send email notification (optional — won't crash if unconfigured)
    try {
      await sendContactEmail({ name, email, subject, message })
    } catch (mailErr) {
      console.warn('Email send failed (message still saved):', mailErr.message)
    }

    res.json({
      success: true,
      message: "Message received! Khalid will get back to you soon.",
    })

  } catch (err) {
    console.error('Contact form error:', err.message)
    res.status(500).json({ error: 'Something went wrong. Please try again later.' })
  }
})

// ─── GET /api/messages ───────────────────────────────────────
// Retrieve all messages (admin/personal use)
app.get('/api/messages', async (req, res) => {
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return res.status(500).json({ error: 'Failed to fetch messages.' })
  }
  res.json(data)
})

// ─── Start ────────────────────────────────────────────────────
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
    console.log(`📬 Contact endpoint: POST http://localhost:${PORT}/api/contact`)
  })
})
