import { NavLink, useLocation } from 'react-router-dom'
import { Home, User, Briefcase, GraduationCap, Mail, Download } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import '../styles/Navbar.css'

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/about', icon: User, label: 'About' },
  { to: '/projects', icon: Briefcase, label: 'Projects' },
  { to: '/skills', icon: GraduationCap, label: 'Skills' },
  { to: '/contact', icon: Mail, label: 'Contact' },
]

export default function Navbar({ theme, toggleTheme }) {
  const location = useLocation()

  return (
    <nav className="navbar">
      <div className="navbar-name">Khalid Mohammed</div>
      <div className="navbar-icons">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to
          return (
            <NavLink
              key={to}
              to={to}
              className={`nav-icon-btn ${isActive ? 'active' : ''}`}
              aria-label={label}
              title={label}
            >
              <Icon size={22} strokeWidth={2.2} />
            </NavLink>
          )
        })}
      </div>
      <div className="navbar-right">
        <a
          href="/Kalid_Mohammed_CV.pdf"
          download="Kalid_Mohammed_CV.pdf"
          className="cv-download-btn"
          aria-label="Download CV"
        >
          <Download size={15} strokeWidth={2.4} />
          <span>CV</span>
        </a>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
    </nav>
  )
}
