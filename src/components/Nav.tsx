import { useTheme, toggleTheme } from '../hooks/useTheme'

export function Nav() {
  const theme = useTheme()

  return (
    <nav>
      <div className="inner">
        <a href="#" className="logo">
          <img src="/favicon.png" alt="Om Bhardwaj" className="logo-img" width="32" height="32" />
        </a>
        <div className="nav-links">
          <a href="#experience" className="nav-link">Experience</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#skills" className="nav-link">Skills</a>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19'}
          </button>
        </div>
      </div>
    </nav>
  )
}
