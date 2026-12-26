import { Github, Image } from 'lucide-react'
import LinkButton from './LinkButton.jsx'

export default function ProjectCard({ project, number }) {
  const kind = project.image.endsWith('.svg') ? 'Illustration' : 'Screenshot'
  return (
    <article className="project">
      <div className="project-shot">
        <div className="shot-bar" aria-hidden="true"><i /><i /><i /><span>{project.title}{kind === 'Illustration' && ' (illustration)'}</span></div>
        {project.image ? (
          <img src={project.image} alt={`${kind} of ${project.title}`} loading="lazy" />
        ) : (
          <div className="shot-empty">
            <Image size={28} aria-hidden="true" />
            <span>Screenshot coming soon</span>
          </div>
        )}
      </div>
      <div className="project-body">
        <span className="project-number">{number}</span>
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p>{project.description}</p>
        <ul className="chips">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        <div className="btn-row">
          <LinkButton href={project.github}><Github size={16} /> GitHub</LinkButton>
        </div>
      </div>
    </article>
  )
}
