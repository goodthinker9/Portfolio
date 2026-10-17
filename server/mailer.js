const nodemailer = require('nodemailer')
const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env') })

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

async function sendContactEmail({ name, email, subject, message }) {
  const mailOptions = {
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO || process.env.EMAIL_USER,
    replyTo: email,
    subject: `📬 New Contact: ${subject || 'Portfolio Message'} — from ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 30px; border-radius: 10px;">
        <h2 style="color: #00d4aa; border-bottom: 2px solid #00d4aa; padding-bottom: 10px;">
          New Message from Your Portfolio
        </h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #555; width: 100px;">Name:</td>
            <td style="padding: 8px 0; color: #333;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #555;">Email:</td>
            <td style="padding: 8px 0; color: #333;"><a href="mailto:${email}" style="color: #00d4aa;">${email}</a></td>
          </tr>
          ${subject ? `
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #555;">Subject:</td>
            <td style="padding: 8px 0; color: #333;">${subject}</td>
          </tr>` : ''}
        </table>
        <div style="margin-top: 20px; background: #fff; padding: 20px; border-radius: 8px; border-left: 4px solid #00d4aa;">
          <p style="font-weight: bold; color: #555; margin: 0 0 10px;">Message:</p>
          <p style="color: #333; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
        </div>
        <p style="margin-top: 20px; color: #999; font-size: 12px;">
          Sent from Khalid Mohammed's Portfolio — ${new Date().toLocaleString()}
        </p>
      </div>
    `,
  }

  await transporter.sendMail(mailOptions)
}

module.exports = { sendContactEmail }
