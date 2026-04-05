import { ACHIEVEMENTS } from '../config'

export function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <h2 className="section-title">Achievements</h2>
        <ul className="achievements-list">
          {ACHIEVEMENTS.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
