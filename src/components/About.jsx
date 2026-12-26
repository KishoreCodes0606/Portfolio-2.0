import { about, profile } from '../data/portfolio.js'
import Section from './Section.jsx'

export default function About() {
  return (
    <Section id="about" number="01" title="About">
      <div className="about-grid">
        <figure className="portrait">
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="720" height="1130" loading="lazy" />
          <figcaption>{profile.name}</figcaption>
        </figure>
        <div className="about-copy">
          <p className="lead">{about.lead}</p>
          {about.paragraphs.map((text) => <p key={text}>{text}</p>)}
          <h3>Development interests</h3>
          <ul className="chips">
            {about.interests.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <dl className="facts">
          {about.facts.map((fact) => (
            <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
