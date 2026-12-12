import { useEffect, useState } from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'

function formatNow() {
  const now = new Date()
  const date = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
  const time = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })
  return `${date}  ${time}`
}

export default function MenuBar({ onOpenAbout }) {
  const [clock, setClock] = useState(formatNow)

  useEffect(() => {
    const id = setInterval(() => setClock(formatNow()), 20000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="menubar">
      <button className="menu-name" onClick={onOpenAbout} title="Open About Me">
        Khalid Mohammed
      </button>

      <div className="menu-right">
        <a
          className="menu-link"
          href="https://github.com/goodthinker9"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <Github size={15} />
        </a>
        <a
          className="menu-link"
          href="https://www.linkedin.com/in/kalidmohammeddev"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <Linkedin size={15} />
        </a>
        <a className="menu-link" href="mailto:kalid.m.dev@gmail.com" aria-label="Email">
          <Mail size={15} />
        </a>
        <span className="menu-clock" aria-label="Current date and time">
          {clock}
        </span>
      </div>
    </header>
  )
}
