import { useEffect, useRef, useState } from 'react'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio.js'
import { useTheme } from '../theme/ThemeContext.jsx'
import { useActiveSection } from '../hooks/useActiveSection.js'
import { useResumeLink } from '../hooks/useResumeLink.js'

const sectionIds = navLinks.map((link) => link.id)

export default function Navbar() {
  const resumeLink = useResumeLink()
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const themeAction = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'

  const headerRef = useRef(null)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!open) return
    // The links sit before the toggle in the DOM, so move focus into the menu.
    menuRef.current.querySelector('a').focus()

    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current.focus()
    }
    const onClick = (event) => !headerRef.current.contains(event.target) && setOpen(false)
    // Matches the CSS breakpoint where the inline links return.
    const wide = window.matchMedia('(min-width: 981px)')
    const onWide = () => wide.matches && setOpen(false)

    window.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className="navbar" ref={headerRef}>
      <div className="nav-inner">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>{profile.brand}</a>
        <nav id="site-nav" ref={menuRef} className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className={active === link.id ? 'is-active' : ''}
               aria-current={active === link.id ? 'true' : undefined} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={themeAction} title={themeAction}>
            {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <a className="btn btn-ink nav-resume" {...resumeLink}>
            <Download size={16} /> <span>Resume</span>
          </a>
          <button type="button" ref={toggleRef} className="icon-btn nav-menu" onClick={() => setOpen(!open)}
                  aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}
