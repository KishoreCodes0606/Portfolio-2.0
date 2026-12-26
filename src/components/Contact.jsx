import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import Section from './Section.jsx'
import LinkButton from './LinkButton.jsx'
import ContactForm from './ContactForm.jsx'

export default function Contact() {
  return (
    <Section id="contact" number="06" title="Contact" tone="section-blue">
      <div className="contact-grid">
        <div>
          <p className="contact-invite">Have a role, a project or an idea? Let&apos;s build it together.</p>
          <ul className="contact-links">
            <li>
              <LinkButton href={profile.email && `mailto:${profile.email}`}>
                <Mail size={18} /> {profile.email || 'Email: to be added'}
              </LinkButton>
            </li>
            <li><LinkButton href={profile.github}><Github size={18} /> GitHub</LinkButton></li>
            <li><LinkButton href={profile.linkedin}><Linkedin size={18} /> LinkedIn</LinkButton></li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </Section>
  )
}
