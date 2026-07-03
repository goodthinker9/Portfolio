import { motion } from 'framer-motion'
import { Code2, Database, Server, Zap } from 'lucide-react'

function About() {
  const stats = [
    { number: '5+', label: 'Years Experience' },
    { number: '40+', label: 'Projects Delivered' },
    { number: '25+', label: 'Happy Clients' },
  ]

  const highlights = [
    { icon: <Code2 size={20} />, text: 'React & Modern JavaScript' },
    { icon: <Server size={20} />, text: 'Node.js & Express APIs' },
    { icon: <Database size={20} />, text: 'MySQL & Database Design' },
    { icon: <Zap size={20} />, text: 'Performance & Scalability' },
  ]

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  }

  return (
    <section className="about" id="about">
      <div className="container">
        <motion.div
          className="about-content"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Avatar / Image Side */}
          <motion.div className="about-image" variants={fadeInUp}>
            <div className="image-wrapper">
              <div className="image-inner">
                <div className="avatar-initials">KM</div>
              </div>
            </div>
            <div className="about-highlights">
              {highlights.map((h, i) => (
                <div className="highlight-item" key={i}>
                  <span className="highlight-icon">{h.icon}</span>
                  <span>{h.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Text Side */}
          <div className="about-text">
            <motion.span className="section-label" variants={fadeInUp}>About Me</motion.span>
            <motion.h2 variants={fadeInUp}>
              Full Stack Developer<br />
              <span className="gradient-text">Building What Matters</span>
            </motion.h2>
            <motion.p variants={fadeInUp}>
              I'm <strong>Khalid Mohammed</strong>, a passionate Full Stack Developer with over 5 years
              of experience crafting complete web solutions — from sleek, responsive frontends to
              powerful, scalable backends.
            </motion.p>
            <motion.p variants={fadeInUp}>
              My stack centers around <strong>React</strong> on the frontend and <strong>Node.js + Express</strong> on
              the backend, with <strong>MySQL</strong> as my go-to database. I care deeply about
              clean architecture, efficient queries, and user experiences that feel effortless.
            </motion.p>
            <motion.p variants={fadeInUp}>
              When I'm not shipping features, I'm exploring new tools, contributing to open source,
              or helping fellow developers level up.
            </motion.p>
            <motion.div className="stats" variants={fadeInUp}>
              {stats.map((stat, index) => (
                <div className="stat-item" key={index}>
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
