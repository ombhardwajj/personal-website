import { PROJECTS } from '../config'

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="project-grid">
          {PROJECTS.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
            >
              <h3>
                {project.name}
                <span className="arrow">&rarr;</span>
              </h3>
              <p>{project.description}</p>
              <div className="highlight-footer">
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                {project.links && project.links.length > 0 && (
                  <div className="commit-refs">
                    {project.links.map((link) => (
                      <span
                        key={link.url}
                        className="commit-link"
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          window.open(link.url, '_blank', 'noopener,noreferrer')
                        }}
                      >
                        {link.label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
