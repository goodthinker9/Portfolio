import { ArrowLeft, ExternalLink, Github } from 'lucide-react'

export default function ProjectWindow({ project, onOpenAll }) {
  return (
    <article className="project-win">
      <div className="project-hero">
        <img src={project.image} alt={project.title} />
        <div className="project-hero-fade" />
      </div>

      <div className="project-content">
        <button type="button" className="link-back" onClick={onOpenAll}>
          <ArrowLeft size={14} /> All projects
        </button>

        <p className="eyebrow">{project.category}</p>
        <h2>{project.title}</h2>
        <p className="project-desc">{project.description}</p>

        <div className="project-meta">
          <div>
            <span>Type</span>
            <strong>{project.category}</strong>
          </div>
          <div>
            <span>Stack</span>
            <strong>{project.tags.length} technologies</strong>
          </div>
          <div>
            <span>Live demo</span>
            <strong>{project.demoUrl ? 'Available' : 'Code only'}</strong>
          </div>
        </div>

        <div className="chips">
          {project.tags.map((tag) => (
            <span className="chip" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className="win-actions">
          {project.demoUrl && (
            <a
              className="btn btn-primary"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit live project <ExternalLink size={14} />
            </a>
          )}
          <a
            className="btn btn-ghost"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={14} /> Source code
          </a>
        </div>
      </div>
    </article>
  )
}
