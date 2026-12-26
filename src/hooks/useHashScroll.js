import { useEffect } from 'react'

// The browser looks for a URL's #section before React has rendered it, so scroll once after mount.
export function useHashScroll() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])
}
