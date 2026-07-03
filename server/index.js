const express = require('express')
const cors = require('cors')
require('dotenv').config()

const { pool, initDB } = require('./db')
const { sendContactEmail } = require('./mailer')

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
  methods: ['GET', 'POST'],
}))
app.use(express.json())

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Portfolio API is running' })
})

// POST /api/contact — save to DB + send email
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' })
  }

  try {
    // Save to MySQL
    await pool.query(
      'INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
      [name, email, subject || '', message]
    )

    // Send email notification
    await sendContactEmail({ name, email, subject, message })

    res.json({ success: true, message: 'Message received! Khalid will get back to you soon.' })
  } catch (err) {
    console.error('Contact form error:', err.message)
    res.status(500).json({ error: 'Failed to send message. Please try again later.' })
  }
})

// GET /api/messages — retrieve all messages (admin use)
app.get('/api/messages', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM messages ORDER BY created_at DESC')
    res.json(rows)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch messages.' })
  }
})

// Start server
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
    console.log(`📬 Contact endpoint: POST http://localhost:${PORT}/api/contact`)
  })
})
