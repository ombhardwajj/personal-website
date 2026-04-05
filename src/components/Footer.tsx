import { SITE } from '../config'

export function Footer() {
  return (
    <footer>
      <div className="container">
        <p>
          {SITE.name} &middot;{' '}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a> &middot;{' '}
          <a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a> &middot;{' '}
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </p>
      </div>
    </footer>
  )
}
