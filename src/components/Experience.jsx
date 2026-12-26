import { experience } from '../data/portfolio.js'
import Section from './Section.jsx'

export default function Experience() {
  return (
    <Section id="experience" number="04" title="Experience"
             intro="Professional work, open source and campus involvement.">
      <ol className="ledger">
        {experience.map((item) => (
          <li key={item.org} className="ledger-row">
            <div className="ledger-when">
              <span>{item.when || 'Campus and community'}</span>
              <small>{item.kind}</small>
            </div>
            <div>
              <h3>{item.role}</h3>
              <p>{item.org}</p>
              {item.points.length > 0 && <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
