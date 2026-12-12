import { motion } from 'framer-motion'

export default function DesktopFolder({ project, position, index, onOpen }) {
  return (
    <div
      className="folder-slot"
      style={{ left: `${position.x}%`, top: `${position.y}%` }}
    >
      <motion.button
        type="button"
        className="folder"
        style={{ '--tint': project.tint }}
        onClick={() => onOpen(project)}
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          type: 'spring',
          bounce: 0.18,
          duration: 0.5,
          delay: 0.12 + index * 0.04,
        }}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.96 }}
        aria-label={`Open ${project.title}`}
      >
        <span className="folder-art" aria-hidden="true">
          <span className="folder-back" />
          <span
            className="folder-page folder-page--b"
            style={{ backgroundImage: `url(${project.image})` }}
          />
          <span
            className="folder-page folder-page--a"
            style={{ backgroundImage: `url(${project.image})` }}
          />
          <span className="folder-front" />
        </span>
        <span className="folder-label">{project.title}</span>
      </motion.button>
    </div>
  )
}
