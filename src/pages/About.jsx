import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { Code2, Database, Globe, Lightbulb, BookOpen, Layers, Terminal, Zap } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import '../styles/About.css'

/* ─── data ─── */
const timeline = [
  { year: '2021', title: 'First Lines of Code',    icon: '🌱', desc: 'Discovered programming through HTML & CSS — built first static web pages and fell in love with creating things on the web.' },
  { year: '2022', title: 'JavaScript & Logic',     icon: '⚡', desc: 'Dove deep into JavaScript, DOM manipulation, event handling, and the fundamentals of programming logic and algorithms.' },
  { year: '2023', title: 'Backend & Databases',    icon: '🗄️', desc: 'Explored Node.js, Express.js, and MySQL — built first full-stack applications with proper RESTful APIs and relational data.' },
  { year: '2024', title: 'React & Modern Tooling', icon: '⚛️', desc: 'Adopted React, Vite, React Router, and component-driven architecture. Learned state management and modern front-end patterns.' },
  { year: '2025', title: 'Full-Stack Projects',    icon: '🚀', desc: 'Built complete management systems — hackathon platform, exam platform, Amazon & Apple clones, and garage management.' },
  { year: 'Now',  title: 'Growing Every Day',      icon: '🎯', desc: 'Deepening expertise, improving code quality, exploring new technologies, and building towards a professional career.' },
]

const enjoyItems = [
  { icon: Globe,    color: '#4A90D9', bg: 'rgba(74,144,217,0.1)',   title: 'Web Applications',    desc: 'Building responsive, accessible, and polished interfaces that people actually enjoy using.' },
  { icon: Database, color: '#2ECC71', bg: 'rgba(46,204,113,0.1)',   title: 'Data-Driven Systems', desc: 'Designing clean relational schemas and writing efficient queries for real management systems.' },
  { icon: Code2,    color: '#9B59B6', bg: 'rgba(155,89,182,0.1)',   title: 'Clean Architecture',  desc: 'Writing readable, maintainable code with clear separation of concerns and good naming.' },
  { icon: Lightbulb,color: '#FF6538', bg: 'rgba(255,101,56,0.1)',   title: 'Problem Solving',     desc: 'Turning complex, ambiguous requirements into practical and working digital solutions.' },
  { icon: Layers,   color: '#E67E22', bg: 'rgba(230,126,34,0.1)',   title: 'Full-Stack Thinking', desc: 'Connecting the dots between UI, API, and database to build cohesive, end-to-end features.' },
  { icon: Zap,      color: '#E74C3C', bg: 'rgba(231,76,60,0.1)',    title: 'Performance & UX',    desc: 'Caring about load times, smooth animations, and micro-interactions that elevate the experience.' },
]

const cubeWords = ['Developer', 'Builder', 'Learner', 'Creator', 'Coder', 'Engineer']

/* ─── floating particles ─── */
const particles = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  size: 3 + Math.random() * 7,
  x: Math.random() * 100,
  y: Math.random() * 100,
  dur: 7 + Math.random() * 9,
  delay: Math.random() * 6,
}))

/* ─── animated counter ─── */
function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const observed = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !observed.current) {
        observed.current = true
        const num = parseInt(target, 10)
        let start = 0
        const step = Math.ceil(num / 40)
        const tick = setInterval(() => {
          start = Math.min(start + step, num)
          setCount(start)
          if (start >= num) clearInterval(tick)
        }, 35)
      }
    }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [target])

  return <span ref={ref}>{count}{suffix}</span>
}

/* ─── 3-D rotating word cube ─── */
function WordCube() {
  const [face, setFace] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setFace(f => (f + 1) % cubeWords.length), 2200)
    return () => clearInterval(id)
  }, [])

  const angles = [0, -90, -180, -270, 90, 90]
  const axes   = ['Y','Y','Y','Y','X','X']

  const faceConfigs = [
    { rotateY:   0 },
    { rotateY:  90 },
    { rotateY: 180 },
    { rotateY: 270 },
    { rotateX: -90 },
    { rotateX:  90 },
  ]

  const containerRotation = faceConfigs[face]

  return (
    <div className="cube-scene" aria-live="polite" aria-label={`I am a ${cubeWords[face]}`}>
      <motion.div
        className="cube"
        animate={containerRotation}
        transition={{ duration: 0.85, ease: [0.23, 1, 0.32, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {cubeWords.map((word, i) => (
          <div key={word} className={`cube-face cube-face-${i}`}>
            {word}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

/* ─── 3-D tilt card ─── */
function TiltCard({ children, className = '', style = {} }) {
  const cardRef = useRef(null)
  const rotX = useMotionValue(0)
  const rotY = useMotionValue(0)
  const sX = useSpring(rotX, { stiffness: 180, damping: 22 })
  const sY = useSpring(rotY, { stiffness: 180, damping: 22 })

  function onMove(e) {
    const r = cardRef.current.getBoundingClientRect()
    const dx = (e.clientX - r.left) / r.width  - 0.5
    const dy = (e.clientY - r.top)  / r.height - 0.5
    rotY.set(dx * 14)
    rotX.set(-dy * 14)
  }
  function onLeave() { rotX.set(0); rotY.set(0) }

  return (
    <motion.div
      ref={cardRef}
      className={className}
      style={{ rotateX: sX, rotateY: sY, transformPerspective: 900, ...style }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ scale: 1.02 }}
      transition={{ scale: { duration: 0.2 } }}
    >
      {children}
    </motion.div>
  )
}

/* ─── section heading ─── */
function SectionTitle({ children }) {
  return (
    <motion.div
      className="about-section-title"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
    >
      <span className="section-title-line" />
      <h2>{children}</h2>
      <span className="section-title-line" />
    </motion.div>
  )
}

/* ════════════════════════════════ */
export default function About() {
  return (
    <PageTransition>
      <main className="about-page page-wrapper">

        {/* floating bg particles */}
        <div className="about-particles" aria-hidden="true">
          {particles.map(p => (
            <motion.div
              key={p.id}
              className="about-particle"
              style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%` }}
              animate={{ y: [0, -28, 0], opacity: [0.12, 0.4, 0.12] }}
              transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>

        <div className="about-container">

          {/* ══ HERO HEADER ══ */}
          <div className="about-hero">
            <motion.div
              className="about-hero-text"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="about-hero-label">Get to know me</p>
              <h1>
                About <span className="accent">Me</span>
              </h1>
              <p className="about-hero-sub">
                I'm Khalid Mohammed — a Full-Stack Developer who builds things that matter.
                Here's the story behind the code.
              </p>
            </motion.div>

            {/* rotating word cube */}
            <motion.div
              className="about-hero-cube"
              initial={{ opacity: 0, scale: 0.7, rotateY: -30 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="cube-prefix">I am a</p>
              <WordCube />
            </motion.div>
          </div>

          {/* ══ WHO I AM + STATS ══ */}
          <div className="about-intro-row">
            <motion.div
              className="about-intro-text"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3>Who I Am</h3>
              <p>
                I'm a Full-Stack Developer with a deep passion for building web applications
                that are both functional and elegant. I work across the full stack — from crafting
                responsive React interfaces to designing RESTful APIs and managing relational
                databases with MySQL.
              </p>
              <p>
                I approach every project with curiosity, attention to detail, and a drive to
                continuously improve. My goal is not just to write code that works, but to write
                code that is clean, readable, and something I'm proud of.
              </p>
              <div className="intro-tags">
                {['React', 'Node.js', 'MySQL', 'Express', 'REST APIs', 'Git'].map(t => (
                  <span key={t} className="intro-tag">{t}</span>
                ))}
              </div>
            </motion.div>

            <div className="about-stats-col">
              {[
                { num: '6',  suffix: '+', label: 'Projects Built' },
                { num: '4',  suffix: '+', label: 'Years of Learning' },
                { num: '15', suffix: '+', label: 'Technologies',  },
                { num: '2',  suffix: '',  label: 'Live Deployments' },
              ].map(({ num, suffix, label, icon }, i) => (
                <motion.div
                  key={label}
                  className="stat-3d-card"
                  initial={{ opacity: 0, y: 30, rotateX: -20 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -6, rotateX: 6 }}
                  style={{ transformPerspective: 600 }}
                >
                  <span className="stat-3d-icon">{icon}</span>
                  <span className="stat-3d-num">
                    <Counter target={num} suffix={suffix} />
                  </span>
                  <span className="stat-3d-label">{label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ══ PHILOSOPHY ══ */}
          <div className="philosophy-section">
            <SectionTitle>My Philosophy</SectionTitle>
            <div className="philosophy-cards">
              {[
                {
                  icon: BookOpen,
                  color: '#4A90D9',
                  title: 'Learn by Building',
                  body: 'Theory gives you vocabulary, but projects give you understanding. Every project I build teaches me something a tutorial never could — edge cases, real constraints, and the satisfaction of shipping.',
                },
                {
                  icon: Terminal,
                  color: '#FF6538',
                  title: 'Understand the Why',
                  body: 'I focus on understanding the "why" behind every concept, not just the "how". That depth is what makes skills transferable and durable across frameworks, languages, and paradigms.',
                },
                {
                  icon: Zap,
                  color: '#2ECC71',
                  title: 'Always Improve',
                  body: 'My career goal is to become a well-rounded engineer who can architect systems end-to-end, contribute to meaningful products, and keep growing with the evolving landscape of software.',
                },
              ].map((card, i) => (
                <TiltCard key={card.title} className="philosophy-card">
                  <div className="philosophy-card-icon" style={{ color: card.color, background: `${card.color}18` }}>
                    <card.icon size={24} />
                  </div>
                  <h4>{card.title}</h4>
                  <p>{card.body}</p>
                  <div className="philosophy-card-bar" style={{ background: card.color }} />
                </TiltCard>
              ))}
            </div>
          </div>

          {/* ══ TIMELINE ══ */}
          <div className="timeline-section">
            <SectionTitle>My Journey</SectionTitle>
            <div className="timeline">
              <div className="timeline-track" />
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  className={`tl-item ${i % 2 === 0 ? 'tl-left' : 'tl-right'}`}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
                >
                  <TiltCard className="tl-card">
                    <div className="tl-card-top">
                      <span className="tl-year">{item.year}</span>
                      <span className="tl-emoji">{item.icon}</span>
                    </div>
                    <h3 className="tl-title">{item.title}</h3>
                    <p className="tl-desc">{item.desc}</p>
                  </TiltCard>
                  <div className="tl-dot">
                    <motion.div
                      className="tl-dot-inner"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: i * 0.08 + 0.2 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ══ WHAT I ENJOY ══ */}
          <div className="enjoy-section">
            <SectionTitle>What I Enjoy Building</SectionTitle>
            <div className="enjoy-grid">
              {enjoyItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="enjoy-3d-card"
                  style={{ '--card-color': item.color, '--card-bg': item.bg, transformPerspective: 700 }}
                  initial={{ opacity: 0, y: 40, rotateX: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -10, rotateX: 8, rotateY: 4, scale: 1.03 }}
                >
                  <div className="enjoy-3d-icon">
                    <item.icon size={26} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <div className="enjoy-3d-shine" />
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </PageTransition>
  )
}
