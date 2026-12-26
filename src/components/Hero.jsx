import { ArrowDown, Download, FileText, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import LinkButton from './LinkButton.jsx'
import Terminal from './Terminal.jsx'
import { useResumeLink } from '../hooks/useResumeLink.js'

export default function Hero() {
  const resumeLink = useResumeLink()
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="status"><span className="status-dot" aria-hidden="true" />{profile.availability}</p>
            <h1 id="hero-title">Engineering Ideas Into Digital Experiences<span className="hero-stop">.</span></h1>
            <p className="hero-intro">I&apos;m {profile.name}.</p>
            <div className="btn-row">
              <a className="btn btn-blue" href="#projects">View Projects <ArrowDown size={17} /></a>
              <a className="btn" {...resumeLink}>Download Resume <Download size={17} /></a>
            </div>
            <div className="hero-social">
              <LinkButton href={profile.github} variant="btn-text"><Github size={18} /> GitHub</LinkButton>
              <LinkButton href={profile.linkedin} variant="btn-text"><Linkedin size={18} /> LinkedIn</LinkButton>
              <a className="btn btn-text" href={profile.resume} target="_blank" rel="noreferrer"><FileText size={18} /> View Resume</a>
            </div>
          </div>
          <Terminal />
        </div>
        <dl className="spec">
          <div><dt>Role</dt><dd>{profile.title}</dd></div>
          <div><dt>Specialization</dt><dd>{profile.specialization}</dd></div>
          <div><dt>Location</dt><dd>{profile.location}</dd></div>
        </dl>
      </div>
    </section>
  )
}
