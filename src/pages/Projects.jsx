import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import ProjectCard from '../components/ProjectCard'
import '../styles/Projects.css'

const projects = [
  {
    title: 'Hackathon Management System',
    description:
      'A full-stack platform for organizing and running hackathons end-to-end. Handles participant registration, team formation, project submission, judge scoring, and live leaderboards. Built with role-based access control for admins, judges, and participants.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'REST API', 'Auth'],
    githubUrl: 'https://github.com/goodthinker9/Hackathon-Management-System',
    demoUrl: 'https://hackathon-management-system-pi.vercel.app/',
    gradient: 'linear-gradient(135deg, #FF6538 0%, #c0392b 100%)',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80&fit=crop',
    category: 'Full-Stack',
  },
  {
    title: 'National Exit Exam Platform',
    description:
      'An online examination platform designed for national-level exit assessments. Features timed exams, multiple-choice question banks, automatic grading, student result dashboards, and administrative controls for exam scheduling and publishing.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'JWT', 'REST API'],
    githubUrl: 'https://github.com/goodthinker9/national-exit-exam-platform',
    demoUrl: 'https://national-exit-exam-platform.vercel.app/',
    gradient: 'linear-gradient(135deg, #4A90D9 0%, #1a5fa8 100%)',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80&fit=crop',
    category: 'Full-Stack',
  },
  {
    title: 'Netflix Clone',
    description:
      'A pixel-faithful recreation of the Netflix UI featuring a responsive homepage, browsable content rows, hero banner with featured titles, hover previews, and a working authentication flow. Built to practice component architecture and real-world UI patterns.',
    tags: ['React', 'CSS', 'JavaScript', 'Responsive Design'],
    githubUrl: 'https://github.com/goodthinker9/Netflix',
    demoUrl: 'https://netflix-smoky-gamma.vercel.app/',
    gradient: 'linear-gradient(135deg, #1a1a1a 0%, #E50914 100%)',
    image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=600&q=80&fit=crop',
    category: 'Frontend',
  },
  {
    title: 'Apple Website Clone',
    description:
      'A high-fidelity clone of Apple\'s marketing website with smooth scroll-driven animations, product showcase sections, and a fully responsive layout. Demonstrates advanced CSS, animation timing, and attention to design detail.',
    tags: ['React', 'CSS', 'Framer Motion', 'Responsive'],
    githubUrl: 'https://github.com/goodthinker9/apple',
    demoUrl: 'https://apple-rho-seven.vercel.app/',
    gradient: 'linear-gradient(135deg, #555 0%, #111 100%)',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80&fit=crop',
    category: 'Frontend',
  },
  {
    title: 'Amazon Clone',
    description:
      'A full-featured e-commerce clone of Amazon including product listings, search and filter, individual product pages, a shopping cart with quantity management, and a checkout flow. Demonstrates state management and complex UI composition.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'Cart', 'Auth'],
    githubUrl: 'https://github.com/goodthinker9/Amazonclone',
    demoUrl: 'https://amazonclone-umber.vercel.app/',
    gradient: 'linear-gradient(135deg, #FF9900 0%, #c47200 100%)',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80&fit=crop',
    category: 'Full-Stack',
  },
  {
    title: 'Abe Garage',
    description:
      'A full-stack garage management system for an automotive service business. Manages customer vehicles, service orders, employee assignments, invoicing, and service history. Includes an admin dashboard with reporting and role-based access.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'REST API', 'Roles'],
    githubUrl: 'https://github.com/goodthinker9/abe-garage',
    demoUrl: null,
    gradient: 'linear-gradient(135deg, #2ECC71 0%, #1a7a44 100%)',
    image: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&q=80&fit=crop',
    category: 'Full-Stack',
  },
  {
    title: 'Expense & Budget Management System',
    description:
      'A real-world personal finance platform for tracking income, expenses, and budgets. Features category-based expense logging, monthly budget goals with progress tracking, visual spending breakdowns via charts, and an overview dashboard with balance summaries. Supports multi-category budgeting and historical spending analysis.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'REST API', 'Charts'],
    githubUrl: 'https://github.com/goodthinker9/expense-budget-management-system',
    demoUrl: 'https://expense-budget-management-system.vercel.app/',
    gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80&fit=crop',
    category: 'Full-Stack',
  },
]

const FILTERS = ['All', 'Full-Stack', 'Frontend']

/* floating background particles */
const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: 4 + Math.random() * 8,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: 6 + Math.random() * 8,
  delay: Math.random() * 5,
}))

/* stagger container */
const gridVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
  exit: {
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.92 },
  show:   { opacity: 1, y: 0,  scale: 1,    transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] } },
  exit:   { opacity: 0, y: -30, scale: 0.92, transition: { duration: 0.3 } },
}

/* animated word split for heading */
function AnimatedHeading() {
  const words = ['My', 'Projects']
  return (
    <h1 className="proj-heading">
      {words.map((word, wi) => (
        <span key={word} className="proj-word-wrap">
          <motion.span
            className={wi === 1 ? 'accent proj-word' : 'proj-word'}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, delay: wi * 0.15, ease: [0.23, 1, 0.32, 1] }}
          >
            {word}
          </motion.span>
          {wi < words.length - 1 && ' '}
        </span>
      ))}
    </h1>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <PageTransition>
      <main className="projects-page page-wrapper">

        {/* floating bg particles */}
        <div className="proj-particles" aria-hidden="true">
          {particles.map(p => (
            <motion.div
              key={p.id}
              className="proj-particle"
              style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%` }}
              animate={{ y: [0, -30, 0], opacity: [0.15, 0.45, 0.15] }}
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>

        <div className="projects-container">

          {/* ── Header ── */}
          <div className="proj-header">
            <AnimatedHeading />

            <motion.p
              className="proj-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              Click <strong>View Details</strong> on any card to flip it and explore the project.
            </motion.p>

            {/* stats row */}
            <motion.div
              className="proj-stats"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              {[
                { num: projects.length,                          label: 'Projects' },
                { num: projects.filter(p => p.demoUrl).length,  label: 'Live Demos' },
                { num: [...new Set(projects.flatMap(p => p.tags))].length, label: 'Technologies' },
              ].map(({ num, label }) => (
                <div key={label} className="proj-stat">
                  <span className="proj-stat-num">{num}</span>
                  <span className="proj-stat-label">{label}</span>
                </div>
              ))}
            </motion.div>

            {/* filter pills */}
            <motion.div
              className="proj-filters"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              {FILTERS.map(f => (
                <button
                  key={f}
                  className={`proj-filter-btn ${activeFilter === f ? 'active' : ''}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {activeFilter === f && (
                    <motion.span
                      className="proj-filter-bg"
                      layoutId="filter-pill"
                      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                    />
                  )}
                  <span className="proj-filter-label">{f}</span>
                  <span className="proj-filter-count">
                    {f === 'All' ? projects.length : projects.filter(p => p.category === f).length}
                  </span>
                </button>
              ))}
            </motion.div>
          </div>

          {/* ── Grid ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              className="projects-grid"
              variants={gridVariants}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              {filtered.map((project, i) => (
                <motion.div key={project.title} variants={cardVariants}>
                  <ProjectCard {...project} index={i} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* empty state */}
          {filtered.length === 0 && (
            <motion.p
              className="proj-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              No projects in this category yet.
            </motion.p>
          )}

        </div>
      </main>
    </PageTransition>
  )
}
