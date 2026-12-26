import { navLinks, profile } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer-brand" aria-hidden="true">{profile.brand}</p>
        <div className="footer-row">
          <nav aria-label="Footer">
            {navLinks.map((link) => <a key={link.id} href={`#${link.id}`}>{link.label}</a>)}
          </nav>
          <p>© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </div>
    </footer>
  )
}
