import { projects } from '../../data/projects'

export default function ProjectsWindow({ onOpenProject }) {
  return (
    <div className="projects-win">
      <div className="win-intro">
        <div>
          <h2>Case studies</h2>
          <p>
            {projects.length} projects from the last few years. Open a folder on the desktop, or pick
            a card below.
          </p>
        </div>
        <span className="pill">{projects.length} items</span>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <button
            type="button"
            className="project-card"
            key={project.slug}
            onClick={() => onOpenProject(project)}
          >
            <span className="project-card-media">
              <img src={project.image} alt="" loading="lazy" />
              <span className="project-card-tint" style={{ background: project.tint }} />
            </span>
            <span className="project-card-body">
              <span className="project-card-top">
                <strong>{project.title}</strong>
                <span className="project-card-arrow" aria-hidden="true">
                  ↗
                </span>
              </span>
              <span className="project-card-meta">{project.category}</span>
              <span className="project-card-tags">
                {project.tags.slice(0, 3).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
