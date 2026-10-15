import { useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Github, ExternalLink, RotateCcw, ArrowRight } from 'lucide-react'
import '../styles/ProjectCard.css'

export default function ProjectCard({ title, description, tags, githubUrl, demoUrl, index, gradient, image }) {
  const [flipped, setFlipped] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  /* 3-D tilt (front only) */
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]),  { stiffness: 200, damping: 20 })
  const rotY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]),  { stiffness: 200, damping: 20 })

  /* glow spotlight — computed unconditionally (hooks rule) */
  const glowX  = useTransform(mouseX, [-0.5, 0.5], [0, 100])
  const glowY  = useTransform(mouseY, [-0.5, 0.5], [0, 100])
  const glowBg = useTransform(
    [glowX, glowY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255,101,56,0.18) 0%, transparent 65%)`
  )

  function handleMouseMove(e) {
    if (flipped) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width  - 0.5)
    mouseY.set((e.clientY - rect.top)  / rect.height - 0.5)
  }

  function handleMouseLeave() {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      className="card-scene"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={!flipped ? { rotateX: rotX, rotateY: rotY } : {}}
      whileHover={!flipped ? { scale: 1.025 } : {}}
      transition={{ scale: { duration: 0.2 } }}
    >
      <motion.div
        className="card-flipper"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* ══ FRONT ══ */}
        <div
          className="card-face card-front"
          style={{
            ...(image
              ? { backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' }
              : { background: gradient }),
            pointerEvents: flipped ? 'none' : 'auto',
          }}
        >
          {/* shimmer while image loads */}
          {image && !imgLoaded && <div className="card-shimmer" aria-hidden="true" />}
          {image && (
            <img
              src={image}
              alt=""
              onLoad={() => setImgLoaded(true)}
              style={{ display: 'none' }}
            />
          )}

          {/* dark gradient overlay */}
          <div className="card-front-overlay" />

          {/* gradient accent bar top */}
          <div className="card-top-bar" style={{ background: gradient }} />

          <div className="card-front-content">
            <span className="card-number">0{index + 1}</span>
            <h3>{title}</h3>

            <div className="card-tags card-tags-front">
              {tags.slice(0, 3).map(tag => (
                <span key={tag} className="tag tag-front">{tag}</span>
              ))}
              {tags.length > 3 && (
                <span className="tag tag-front">+{tags.length - 3}</span>
              )}
            </div>

            <motion.button
              className="flip-btn"
              onClick={() => setFlipped(true)}
              aria-label="See project details"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.18 }}
            >
              View Details <ArrowRight size={14} />
            </motion.button>
          </div>
        </div>

        {/* ══ BACK ══ */}
        <div
          className="card-face card-back"
          style={{ pointerEvents: flipped ? 'auto' : 'none' }}
        >
          <div className="card-back-stripe" style={{ background: gradient }} />

          <div className="card-back-content">
            <div className="card-back-header">
              <h3>{title}</h3>
              <motion.button
                className="flip-back-btn"
                onClick={() => setFlipped(false)}
                aria-label="Flip back"
                title="Go back"
                whileHover={{ rotate: -180 }}
                transition={{ duration: 0.4 }}
              >
                <RotateCcw size={14} />
              </motion.button>
            </div>

            <p className="card-desc">{description}</p>

            <div className="card-tags">
              {tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>

            <div className="card-links">
              {githubUrl && githubUrl !== '#' && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-link"
                  aria-label="GitHub repository"
                >
                  <Github size={14} /> GitHub
                </a>
              )}
              {demoUrl && demoUrl !== '#' && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-link card-link-demo"
                  aria-label="Live demo"
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* glow spot — rendered outside the flipper so it never intercepts clicks */}
      {!flipped && (
        <motion.div
          className="card-glow-spot"
          style={{ background: glowBg, pointerEvents: 'none' }}
        />
      )}
    </motion.div>
  )
}
