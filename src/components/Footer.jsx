import { ArrowUp, Github, Linkedin, Twitter, Mail } from 'lucide-react'

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="logo">KM<span className="logo-dot">.</span></span>
            <p>Building full-stack solutions that are fast, clean, and scalable.</p>
          </div>
          <div className="footer-social">
            <a href="#" className="social-link" aria-label="GitHub"><Github size={20} /></a>
            <a href="#" className="social-link" aria-label="LinkedIn"><Linkedin size={20} /></a>
            <a href="#" className="social-link" aria-label="Twitter"><Twitter size={20} /></a>
            <a href="mailto:khalid@example.com" className="social-link" aria-label="Email"><Mail size={20} /></a>
          </div>
        </div>
        <div className="footer-content">
          <p className="footer-text">
            © {new Date().getFullYear()} <strong>Khalid Mohammed</strong>. Built with React & Node.js.
          </p>
          <button className="back-to-top" onClick={scrollToTop} aria-label="Back to top">
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
