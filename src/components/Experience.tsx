import type { Commit, PR } from '../config'
import { EXPERIENCES } from '../config'

function commitUrl(c: Commit): string {
  return `https://github.com/avniproject/${c.repo}/commit/${c.sha}`
}

function prUrl(pr: PR): string {
  return `https://github.com/${pr.repo}/pull/${pr.number}`
}

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        {EXPERIENCES.map((exp) => (
          <div key={exp.project} className="exp-project">
            <div className="exp-project-header">
              <div>
                <h3 className="exp-project-name">
                  Contributing to{' '}
                  <a href={exp.projectUrl} target="_blank" rel="noopener noreferrer" className="exp-company">
                    {exp.project}
                  </a>
                </h3>
                <p className="exp-project-desc">{exp.projectDescription}</p>
              </div>
              <div className="exp-meta">
                <div>{exp.period}</div>
                <div className="exp-role-line">{exp.role} @ {exp.company}</div>
              </div>
            </div>

            <div className="highlights">
              {exp.highlights.map((h) => (
                <div key={h.title} className="highlight-card">
                  <h4 className="highlight-title">{h.title}</h4>
                  <p className="highlight-desc">{h.description}</p>
                  <div className="highlight-footer">
                    <div className="tags">
                      {h.tags.map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                    {(h.commits?.length || h.prs?.length) ? (
                      <div className="commit-refs">
                        {h.commits?.map((c) => (
                          <a
                            key={`${c.repo}-${c.sha}`}
                            href={commitUrl(c)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="commit-link"
                            title={`${c.repo}@${c.sha}`}
                          >
                            {c.sha.slice(0, 7)}
                          </a>
                        ))}
                        {h.prs?.map((pr) => (
                          <a
                            key={`${pr.repo}-${pr.number}`}
                            href={prUrl(pr)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="commit-link pr-link"
                            title={`${pr.repo}#${pr.number}`}
                          >
                            #{pr.number}
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
