import { motion } from 'framer-motion'
import { User } from 'lucide-react'

function About() {
  const stats = [
    { number: '6+', label: 'Years Experience' },
    { number: '50+', label: 'Projects Completed' },
    { number: '30+', label: 'Happy Clients' },
  ]

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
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
          <motion.div className="about-image" variants={fadeInUp}>
            <div className="image-wrapper">
              <div className="image-inner">
                <User size={80} />
              </div>
            </div>
          </motion.div>
          <div className="about-text">
            <motion.h3 variants={fadeInUp}>About Me</motion.h3>
            <motion.p variants={fadeInUp}>
              I'm a passionate <strong>Full Stack Developer</strong> with expertise in building modern web applications. 
              I love turning complex problems into simple, beautiful, and intuitive solutions. With a strong foundation 
              in <strong>React</strong>, <strong>Node.js</strong>, and cloud technologies, I deliver scalable and 
              performant applications.
            </motion.p>
            <motion.p variants={fadeInUp}>
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
              or sharing knowledge with the developer community.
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
