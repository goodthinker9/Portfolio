import { Download } from 'lucide-react'
import { projects } from '../../data/projects'

const skills = ['React', 'Node.js', 'Express', 'MySQL', 'REST APIs', 'JWT', 'Git', 'Vite']

export default function ResumeWindow() {
  return (
    <div className="resume-win">
      <div className="resume-toolbar">
        <span className="pill">Résumé.pdf</span>
        <a className="btn btn-primary btn-sm" href="/Kalid_Mohammed_CV.pdf" download>
          <Download size={14} /> Download
        </a>
      </div>

      <article className="paper">
        <header className="paper-head">
          <div>
            <h2>Khalid Mohammed</h2>
            <p>Full-Stack Developer</p>
          </div>
          <div className="paper-contact">
            <a href="mailto:kalid.m.dev@gmail.com">kalid.m.dev@gmail.com</a>
            <a href="https://github.com/goodthinker9" target="_blank" rel="noopener noreferrer">
              github.com/goodthinker9
            </a>
            <a
              href="https://www.linkedin.com/in/kalidmohammeddev"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/kalidmohammeddev
            </a>
          </div>
        </header>

        <section>
          <h3>Profile</h3>
          <p>
            Full-stack developer who builds complete web applications: responsive React
            interfaces, REST APIs with Node.js and Express, authentication, and relational data in
            MySQL. Careful about clean code, clear structure, and small interface details.
          </p>
        </section>

        <section>
          <h3>Core skills</h3>
          <div className="paper-tags">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section>
          <h3>Selected projects</h3>
          <ul className="paper-projects">
            {projects.slice(0, 3).map((project) => (
              <li key={project.slug}>
                <strong>{project.title}</strong>
                <span>{project.tags.join(' · ')}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="paper-foot">
          <span>Available remotely · Worldwide</span>
          <span>Open to freelance and full-time roles</span>
        </footer>
      </article>
    </div>
  )
}
