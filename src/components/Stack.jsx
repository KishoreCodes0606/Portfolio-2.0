import { stack } from '../data/portfolio.js'
import Section from './Section.jsx'
import { iconFor } from './techIcons.js'

function StackCard({ group }) {
  const isList = group.key === 'concepts'
  return (
    <article className={`stack-card stack-${group.key}`}>
      <header>
        <h3>{group.title}</h3>
        <p>{group.note}</p>
      </header>
      <ul className={isList ? 'concept-list' : 'tech-list'}>
        {group.items.map((item) => {
          const Icon = iconFor(item)
          return <li key={item}>{Icon && <Icon aria-hidden="true" />}<span>{item}</span></li>
        })}
      </ul>
    </article>
  )
}

export default function Stack() {
  return (
    <Section id="stack" number="02" title="Technical Stack" tone="section-grid"
             intro="The tools I work with, grouped by where they sit in an application.">
      <div className="stack-grid">
        {stack.map((group) => <StackCard key={group.key} group={group} />)}
      </div>
    </Section>
  )
}
