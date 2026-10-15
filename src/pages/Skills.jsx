import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import '../styles/Skills.css'

/* ─── Real tech icons from Simple Icons CDN (free, no install) ─── */
const orbitSkills = [
  { name: 'HTML5',       color: '#E34F26', si: 'html5' },
  { name: 'CSS3',        color: '#1572B6', si: 'css3' },
  { name: 'JavaScript',  color: '#F7DF1E', si: 'javascript' },
  { name: 'React',       color: '#61DAFB', si: 'react' },
  { name: 'Node.js',     color: '#339933', si: 'nodedotjs' },
  { name: 'Express',     color: '#ffffff', si: 'express' },
  { name: 'MySQL',       color: '#4479A1', si: 'mysql' },
  { name: 'Git',         color: '#F05032', si: 'git' },
  { name: 'GitHub',      color: '#ffffff', si: 'github' },
  { name: 'Vite',        color: '#646CFF', si: 'vite' },
  { name: 'Postman',     color: '#FF6C37', si: 'postman' },
  { name: 'VS Code',     color: '#007ACC', si: 'visualstudiocode' },
  { name: 'Axios',       color: '#5A29E4', si: 'axios' },
  { name: 'JWT',         color: '#D63AFF', si: 'jsonwebtokens' },
  { name: 'npm',         color: '#CB3837', si: 'npm' },
  { name: 'React Router',color: '#CA4245', si: 'reactrouter' },
]

/* Distribute N points evenly on a sphere */
function fibonacciSphere(n, radius) {
  const pts = []
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = goldenAngle * i
    pts.push({
      x: Math.cos(theta) * r * radius,
      y: y * radius,
      z: Math.sin(theta) * r * radius,
    })
  }
  return pts
}

function IconOrb() {
  const containerRef = useRef(null)
  const isDragging = useRef(false)
  const lastPos = useRef({ x: 0, y: 0 })
  const rotX = useRef(15)
  const rotY = useRef(0)
  const velX = useRef(0)
  const velY = useRef(0)
  const rafRef = useRef(null)
  const [, rerender] = useState(0)
  const [hovered, setHovered] = useState(null)

  const RADIUS = 165
  const positions = fibonacciSphere(orbitSkills.length, RADIUS)

  /* auto-rotate + momentum */
  useEffect(() => {
    let last = performance.now()
    function tick(now) {
      const dt = Math.min((now - last) / 16, 3)
      last = now
      if (!isDragging.current) {
        velY.current += (0.25 - velY.current) * 0.04   // drift toward gentle spin
        velX.current += (0 - velX.current) * 0.04
        rotY.current += velY.current * dt
        rotX.current += velX.current * dt
        rotX.current = Math.max(-45, Math.min(45, rotX.current))
      }
      rerender(n => n + 1)
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  function onPointerDown(e) {
    isDragging.current = true
    lastPos.current = { x: e.clientX, y: e.clientY }
    velX.current = 0
    velY.current = 0
    containerRef.current?.setPointerCapture(e.pointerId)
  }

  function onPointerMove(e) {
    if (!isDragging.current) return
    const dx = e.clientX - lastPos.current.x
    const dy = e.clientY - lastPos.current.y
    velY.current = dx * 0.25
    velX.current = dy * 0.25
    rotY.current += dx * 0.25
    rotX.current += dy * 0.25
    rotX.current = Math.max(-70, Math.min(70, rotX.current))
    lastPos.current = { x: e.clientX, y: e.clientY }
  }

  function onPointerUp() {
    isDragging.current = false
  }

  /* project 3-D point to 2-D with perspective */
  function project(px, py, pz) {
    const cosX = Math.cos((rotX.current * Math.PI) / 180)
    const sinX = Math.sin((rotX.current * Math.PI) / 180)
    const cosY = Math.cos((rotY.current * Math.PI) / 180)
    const sinY = Math.sin((rotY.current * Math.PI) / 180)

    // rotate around Y then X
    const x1 = px * cosY + pz * sinY
    const z1 = -px * sinY + pz * cosY
    const y2 = py * cosX - z1 * sinX
    const z2 = py * sinX + z1 * cosX

    const fov = 600
    const scale = fov / (fov + z2 + RADIUS)
    return { sx: x1 * scale, sy: y2 * scale, scale, depth: z2 }
  }

  const projected = positions.map((p, i) => ({ ...project(p.x, p.y, p.z), i }))
  projected.sort((a, b) => a.depth - b.depth) // painter's order

  return (
    <div
      className="orb-wrapper"
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      style={{ cursor: isDragging.current ? 'grabbing' : 'grab' }}
      aria-label="Interactive 3D skill sphere — drag to rotate"
    >
      {/* central glow */}
      <div className="orb-glow" />

      {projected.map(({ sx, sy, scale, depth, i }) => {
        const skill = orbitSkills[i]
        const isVisible = depth > -RADIUS * 0.9
        const opacity = isVisible ? 0.35 + 0.65 * ((depth + RADIUS) / (RADIUS * 2)) : 0

        return (
          <div
            key={skill.name}
            className={`orb-icon ${hovered === i ? 'orb-icon--hovered' : ''}`}
            style={{
              transform: `translate(${sx}px, ${sy}px) scale(${scale})`,
              opacity,
              zIndex: Math.round(depth + RADIUS),
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            title={skill.name}
          >
            <div className="orb-icon-inner" style={{ '--icon-color': skill.color }}>
              <img
                src={`https://cdn.simpleicons.org/${skill.si}/${skill.color.replace('#', '')}`}
                alt={skill.name}
                width="28"
                height="28"
                draggable={false}
              />
            </div>
            {hovered === i && (
              <span className="orb-tooltip">{skill.name}</span>
            )}
          </div>
        )
      })}

      <p className="orb-hint">Drag to rotate</p>
    </div>
  )
}

/* ─── Category cards with 3-D tilt on hover ─── */
const categories = [
  {
    title: 'Frontend',
    color: '#4A90D9',
    bg: 'rgba(74,144,217,0.08)',
    border: 'rgba(74,144,217,0.25)',
    emoji: '🖥️',
    skills: [
      { name: 'HTML5',        si: 'html5',        color: '#E34F26' },
      { name: 'CSS3',         si: 'css3',         color: '#1572B6' },
      { name: 'JavaScript',   si: 'javascript',   color: '#F7DF1E' },
      { name: 'React',        si: 'react',        color: '#61DAFB' },
      { name: 'React Router', si: 'reactrouter',  color: '#CA4245' },
      { name: 'Axios',        si: 'axios',        color: '#5A29E4' },
      { name: 'Framer Motion',si: 'framer',       color: '#0055FF' },
    ],
  },
  {
    title: 'Backend',
    color: '#9B59B6',
    bg: 'rgba(155,89,182,0.08)',
    border: 'rgba(155,89,182,0.25)',
    emoji: '⚙️',
    skills: [
      { name: 'Node.js',     si: 'nodedotjs',        color: '#339933' },
      { name: 'Express.js',  si: 'express',          color: '#ffffff' },
      { name: 'REST APIs',   si: 'fastapi',          color: '#009688' },
      { name: 'JWT',         si: 'jsonwebtokens',    color: '#D63AFF' },
      { name: 'Middleware',  si: 'webpack',          color: '#8DD6F9' },
    ],
  },
  {
    title: 'Database',
    color: '#2ECC71',
    bg: 'rgba(46,204,113,0.08)',
    border: 'rgba(46,204,113,0.25)',
    emoji: '🗄️',
    skills: [
      { name: 'MySQL',        si: 'mysql',       color: '#4479A1' },
      { name: 'SQL Queries',  si: 'sqlite',      color: '#003B57' },
      { name: 'Relational DB',si: 'postgresql',  color: '#4169E1' },
    ],
  },
  {
    title: 'Tools',
    color: '#FF6538',
    bg: 'rgba(255,101,56,0.08)',
    border: 'rgba(255,101,56,0.25)',
    emoji: '🛠️',
    skills: [
      { name: 'Git',     si: 'git',                color: '#F05032' },
      { name: 'GitHub',  si: 'github',             color: '#ffffff' },
      { name: 'Postman', si: 'postman',            color: '#FF6C37' },
      { name: 'VS Code', si: 'visualstudiocode',   color: '#007ACC' },
      { name: 'Vite',    si: 'vite',               color: '#646CFF' },
      { name: 'npm',     si: 'npm',                color: '#CB3837' },
    ],
  },
]

function TiltCard({ cat, index }) {
  const cardRef = useRef(null)
  const rotX = useMotionValue(0)
  const rotY = useMotionValue(0)
  const sRotX = useSpring(rotX, { stiffness: 200, damping: 20 })
  const sRotY = useSpring(rotY, { stiffness: 200, damping: 20 })

  function handleMouseMove(e) {
    const rect = cardRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) / (rect.width / 2)
    const dy = (e.clientY - cy) / (rect.height / 2)
    rotY.set(dx * 12)
    rotX.set(-dy * 12)
  }

  function handleMouseLeave() {
    rotX.set(0)
    rotY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      className="cat-card"
      style={{
        rotateX: sRotX,
        rotateY: sRotY,
        transformPerspective: 800,
        '--cat-color': cat.color,
        '--cat-bg': cat.bg,
        '--cat-border': cat.border,
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="cat-card-header">
        <span className="cat-emoji">{cat.emoji}</span>
        <h3>{cat.title}</h3>
        <span className="cat-count">{cat.skills.length} skills</span>
      </div>
      <div className="cat-skills-grid">
        {cat.skills.map(skill => (
          <div key={skill.name} className="cat-skill-item" title={skill.name}>
            <div className="cat-skill-icon">
              <img
                src={`https://cdn.simpleicons.org/${skill.si}/${skill.color.replace('#', '')}`}
                alt={skill.name}
                width="22"
                height="22"
              />
            </div>
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <PageTransition>
      <main className="skills-page page-wrapper">
        <div className="skills-container">

          <motion.div
            className="skills-header"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <h1>My <span className="accent">Skills</span></h1>
            <p>Technologies I work with every day — drag the sphere to explore them all.</p>
          </motion.div>

          {/* 3-D orbiting sphere */}
          <motion.div
            className="orb-section"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <IconOrb />
          </motion.div>

          {/* Category tilt cards */}
          <div className="cat-cards-grid">
            {categories.map((cat, i) => (
              <TiltCard key={cat.title} cat={cat} index={i} />
            ))}
          </div>

        </div>
      </main>
    </PageTransition>
  )
}
