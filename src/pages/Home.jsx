import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail, ArrowRight, Download } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import profileImg from '../assets/profile.png'
import '../styles/Home.css'

export default function Home() {
  return (
    <PageTransition>
      <main className="home-page page-wrapper">
        <section className="hero">

          {/* ── LEFT: Portrait ── */}
          <div className="hero-portrait-container">
            {/* orange geometric shape behind */}
            <motion.div
              className="orange-rect"
              initial={{ x: -60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />

            {/* photo wrapper with float */}
            <motion.div
              className="portrait-wrapper"
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            >
              <motion.div
                className="portrait-float"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img
                  src={profileImg}
                  alt="Khalid Mohammed — Full-Stack Developer"
                  className="portrait-photo"
                  draggable={false}
                />
              </motion.div>
            </motion.div>
          </div>

          <div className="hero-content">
            <motion.p
              className="hero-greeting"
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.3}}
            >
              Hi, I'm
            </motion.p>

            <motion.h1
              className="hero-name"
              initial={{opacity: 0, y: 25}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.45}}
            >
              <span className="accent">Khalid Mohammed.</span>
            </motion.h1>

            <motion.h2
              className="hero-title"
              initial={{opacity: 0, y: 25}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.55}}
            >
              Full-Stack Developer.
            </motion.h2>

            <motion.p
              className="hero-description"
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.65}}
            >
              I'm a passionate developer who enjoys building modern, responsive web applications
              with clean code, intuitive interfaces, and reliable backend systems. I love turning
              ideas into practical digital experiences.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.75}}
            >
              <Link to="/projects" className="btn btn-primary">
                View Projects <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Get In Touch
              </Link>
              <a
                href="/Kalid_Mohammed_CV.pdf"
                download="Kalid_Mohammed_CV.pdf"
                className="btn btn-cv"
              >
                <Download size={16} /> Download CV
              </a>
            </motion.div>

            <motion.div
              className="hero-socials"
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.5, delay: 0.9}}
            >
              <a href="https://github.com/goodthinker9" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-link">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/kalidmohammeddev" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-link">
                <Linkedin size={20} />
              </a>
              <a href="mailto:kalid.m.dev@gmail.com" aria-label="Email" className="social-link">
                <Mail size={20} />
              </a>
            </motion.div>
          </div>
        </section>
      </main>
    </PageTransition>
  )
}
