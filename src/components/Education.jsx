import { ArrowUpRight } from 'lucide-react'
import { certificates, education } from '../data/portfolio.js'
import Section from './Section.jsx'

export default function Education() {
  const [degree, ...school] = education
  return (
    <Section id="education" number="05" title="Education & Achievements" tone="section-grid">
      <div className="edu-grid">
        <div>
          <article className="degree">
            <p className="degree-when">{degree.when}</p>
            <h3>{degree.title}</h3>
            <p>{degree.place}</p>
            <p className="degree-note">{degree.note}</p>
          </article>
          <ul className="school">
            {school.map((item) => (
              <li key={item.title}>
                <div><h4>{item.title}</h4><p>{item.place}</p></div>
                <span>{item.when}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="certs">
          <h3>Certifications</h3>
          <ul>
            {certificates.map((cert) => (
              <li key={cert.file}>
                <a href={encodeURI(cert.file)} target="_blank" rel="noreferrer">
                  <span><strong>{cert.title}</strong><small>{cert.org}</small></span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="slot">
            <h4>Contributions and achievements</h4>
            <p>Space reserved for merged pull requests, awards and new certificates.</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
