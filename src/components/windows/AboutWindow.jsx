import photo from '../../assets/khalid.webp'
import { projects, liveDemoCount, techCount } from '../../data/projects'

const focus = ['React', 'Node.js', 'MySQL', 'Express', 'REST APIs', 'Git']

export default function AboutWindow({ onOpenProjects, onOpenContact }) {
  return (
    <div className="about-win">
      <div className="about-head">
        <div className="about-portrait">
          <img src={photo} alt="Khalid Mohammed" />
        </div>
        <div className="about-id">
          <p className="eyebrow">About Me</p>
          <h2>Khalid Mohammed</h2>
          <p className="about-role">Full-Stack Developer</p>
          <div className="chips">
            {focus.map((tag) => (
              <span className="chip" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="about-copy">
        <p>
          I'm a Full-Stack Developer with a deep passion for building web applications that are
          both functional and elegant. I work across the full stack: from crafting responsive React
          interfaces to designing RESTful APIs and managing relational databases with MySQL.
        </p>
        <p>
          I approach every project with curiosity, attention to detail, and a drive to keep
          improving. My goal is not just to write code that works, but to write code that is clean,
          readable, and something I'm proud of.
        </p>
      </div>

      <div className="about-stats">
        <div className="stat">
          <strong>{projects.length}</strong>
          <span>Projects built</span>
        </div>
        <div className="stat">
          <strong>{liveDemoCount}</strong>
          <span>Live demos</span>
        </div>
        <div className="stat">
          <strong>{techCount}</strong>
          <span>Technologies</span>
        </div>
        <div className="stat">
          <strong>4+</strong>
          <span>Years learning</span>
        </div>
      </div>

      <div className="win-actions">
        <button type="button" className="btn btn-primary" onClick={onOpenProjects}>
          See my projects
        </button>
        <button type="button" className="btn btn-ghost" onClick={onOpenContact}>
          Say hello
        </button>
        <a
          className="btn btn-ghost"
          href="https://github.com/goodthinker9"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
    </div>
  )
}
