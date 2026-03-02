import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, MapPin, Send } from 'lucide-react'

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData)
    console.log('Form submitted:', data)
    alert('Thank you for your message! I will get back to you soon.')
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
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
          >
            <h3>Let's Talk</h3>
            <p>I'm currently available for freelance work and full-time positions. Feel free to reach out if you have a project in mind or just want to chat.</p>
            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-method-icon">
                  <Mail size={20} />
                </div>
                <div className="contact-method-text">
                  <span>Email</span>
                  <p>hello@example.com</p>
                </div>
              </div>
              <div className="contact-method">
                <div className="contact-method-icon">
                  <MapPin size={20} />
                </div>
                <div className="contact-method-text">
                  <span>Location</span>
                  <p>San Francisco, CA</p>
                </div>
              </div>
            </div>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="mailto:hello@example.com" className="social-link" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form 
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" placeholder="Your name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" placeholder="your@email.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" placeholder="Your message..." required></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <Send size={18} style={{ marginRight: '8px' }} /> Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
