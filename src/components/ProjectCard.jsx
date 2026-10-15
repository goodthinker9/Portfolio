import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import '../styles/ProjectCard.css'

export default function ProjectCard({ title, description, tags, githubUrl, demoUrl, index }) {
  return (
    <motion.div
      className="project-card"
      initial={{opacity: 0, y: 30}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true}}
      transition={{duration: 0.4, delay: index * 0.1}}
      whileHover={{y: -6}}
    >
      <div className="card-header">
        <h3>{title}</h3>
        <div className="card-links">
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="card-link" aria-label="GitHub repo" title="GitHub Repository">
              <Github size={18} />
            </a>
          )}
          {demoUrl && (
            <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="card-link" aria-label="Live demo" title="Live Demo">
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>
      <p className="card-desc">{description}</p>
      <div className="card-tags">
        {tags.map(tag => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
    </motion.div>
  )
}
