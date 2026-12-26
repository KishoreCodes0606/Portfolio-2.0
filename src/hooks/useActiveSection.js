import { useEffect, useState } from 'react'
import { pickActiveSection } from '../lib/activeSection.js'

// The active section is the last one whose top has passed a line just under the header.
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const topOf = (id) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity
      setActive(pickActiveSection(ids, topOf, line, atBottom))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}
