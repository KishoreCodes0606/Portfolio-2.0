import { projects } from '../data/portfolio.js'
import Section from './Section.jsx'
import ProjectCard from './ProjectCard.jsx'

export default function Projects() {
  return (
    <Section id="projects" number="03" title="Featured Projects" tone="section-ink"
             intro="A learning platform, a code security tool and a task management portal.">
      <div className="project-list">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} number={String(index + 1).padStart(2, '0')} />
        ))}
      </div>
    </Section>
  )
}
