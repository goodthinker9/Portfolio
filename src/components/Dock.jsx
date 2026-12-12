import { motion } from 'framer-motion'
import { UserRound, Folder, Code2, Mail, FileText } from 'lucide-react'

const items = [
  { id: 'about', label: 'About Me', Icon: UserRound, a: '#6fb6ff', b: '#2f6bff' },
  { id: 'projects', label: 'Projects', Icon: Folder, a: '#7cc8ff', b: '#2a72e8' },
  { id: 'skills', label: 'Skills', Icon: Code2, a: '#c3a7ff', b: '#7a4bff' },
  { id: 'contact', label: 'Contact', Icon: Mail, a: '#7ee0b8', b: '#1f9c6b' },
  { id: 'resume', label: 'Résumé', Icon: FileText, a: '#e7ebf2', b: '#9aa4b6' },
]

export default function Dock({ onOpen, openApps }) {
  return (
    <div className="dock-wrap">
      <nav className="dock" aria-label="Dock">
        {items.map(({ id, label, Icon, a, b }) => (
          <motion.div key={id} className="dock-item">
            <motion.button
              type="button"
              className="dock-tile"
              style={{ '--tile-a': a, '--tile-b': b }}
              onClick={() => onOpen(id)}
              aria-label={label}
              whileHover={{ y: -9, scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', bounce: 0.3, duration: 0.3 }}
            >
              <Icon size={24} strokeWidth={2} />
            </motion.button>
            <span className="dock-tip" aria-hidden="true">
              {label}
            </span>
            {openApps.includes(id) && <span className="dock-dot" />}
          </motion.div>
        ))}
      </nav>
    </div>
  )
}
