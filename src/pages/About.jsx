import { motion } from 'framer-motion'
import { Code2, Database, Globe, Lightbulb, BookOpen } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import '../styles/About.css'

const timeline = [
  { year: '2021', title: 'First Lines of Code', desc: 'Discovered programming through HTML & CSS — built first static web pages.' },
  { year: '2022', title: 'JavaScript & Logic', desc: 'Dove into JavaScript, DOM manipulation, and fundamentals of programming logic.' },
  { year: '2023', title: 'Backend & Databases', desc: 'Explored Node.js, Express.js, and MySQL — built first full-stack applications.' },
  { year: '2024', title: 'React & Modern Tooling', desc: 'Adopted React, Vite, React Router, and component-driven architecture.' },
  { year: '2025', title: 'Full-Stack Projects', desc: 'Built complete management systems: courses, students, inventory, and budgeting.' },
  { year: 'Now', title: 'Growing Every Day', desc: 'Deepening expertise, improving code quality, and exploring new technologies.' },
]

const enjoyItems = [
  { icon: Globe, title: 'Web Applications', desc: 'Building responsive, accessible, and visually polished interfaces that users enjoy.' },
  { icon: Database, title: 'Data-Driven Systems', desc: 'Designing clean relational schemas and efficient queries for management systems.' },
  { icon: Code2, title: 'Clean Architecture', desc: 'Writing readable, maintainable code with clear separation of concerns.' },
  { icon: Lightbulb, title: 'Problem Solving', desc: 'Turning complex requirements into practical, working digital solutions.' },
]

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
}

export default function About() {
  return (
    <PageTransition>
      <main className="about-page page-wrapper">
        <div className="about-container">

          <motion.div className="section-header" {...fadeUp}>
            <h1>About <span className="accent">Me</span></h1>
            <p>Developer, learner, and builder — here's my story.</p>
          </motion.div>

          <motion.section className="about-intro" {...fadeUp} transition={{duration: 0.5, delay: 0.1}}>
            <div className="intro-text">
              <h2>Who I Am</h2>
              <p>
                I'm Leyet Yale, a Full-Stack Developer with a deep interest in building web applications
                that are both functional and elegant. I work across the full stack — from crafting
                responsive React interfaces to designing RESTful APIs and managing relational databases.
              </p>
              <p>
                I approach every project with curiosity, attention to detail, and a drive to continuously
                improve. My goal is not just to write code that works, but to write code that is clean,
                readable, and maintainable.
              </p>
            </div>
            <div className="intro-stats">
              {[
                { num: '4+', label: 'Projects Built' },
                { num: '3+', label: 'Years Learning' },
                { num: '10+', label: 'Technologies' },
              ].map(({ num, label }) => (
                <div key={label} className="stat-card">
                  <span className="stat-num">{num}</span>
                  <span className="stat-label">{label}</span>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section className="about-philosophy" {...fadeUp} transition={{duration: 0.5, delay: 0.15}}>
            <div className="philosophy-icon"><BookOpen size={28} /></div>
            <div>
              <h2>Learning Philosophy</h2>
              <p>
                I believe the best way to learn is by building. Theory gives you the vocabulary,
                but projects give you understanding. I focus on understanding the "why" behind
                every concept, not just the "how" — because that's what makes skills transferable
                and durable.
              </p>
              <p>
                My career goal is to become a well-rounded software engineer who can architect
                systems end-to-end, contribute to meaningful products, and keep growing with the
                ever-evolving landscape of software development.
              </p>
            </div>
          </motion.section>

          <section className="timeline-section">
            <motion.h2 className="section-title" {...fadeUp}>My Journey</motion.h2>
            <div className="timeline">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
                  initial={{opacity: 0, x: i % 2 === 0 ? -40 : 40}}
                  whileInView={{opacity: 1, x: 0}}
                  viewport={{once: true}}
                  transition={{duration: 0.5, delay: i * 0.1}}
                >
                  <div className="timeline-dot" />
                  <div className="timeline-card">
                    <span className="timeline-year">{item.year}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
              <div className="timeline-line" />
            </div>
          </section>

          <section className="enjoy-section">
            <motion.h2 className="section-title" {...fadeUp}>What I Enjoy Building</motion.h2>
            <div className="enjoy-grid">
              {enjoyItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="enjoy-card"
                  initial={{opacity: 0, y: 30}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true}}
                  transition={{duration: 0.4, delay: i * 0.1}}
                  whileHover={{y: -6}}
                >
                  <div className="enjoy-icon"><item.icon size={26} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </PageTransition>
  )
}
