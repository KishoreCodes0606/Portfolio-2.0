import { createContext, useContext, useState } from 'react'
import { flushSync } from 'react-dom'
import { THEME_KEY } from './theme.js'

const ThemeContext = createContext(null)

export const useTheme = () => useContext(ThemeContext)

export function ThemeProvider({ children }) {
  // index.html sets data-theme before first paint, so read it back instead of guessing again.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.dataset.theme = next
      flushSync(() => setTheme(next))
    }
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      // Storage can be blocked; the theme still switches for this visit.
    }
    const animate = document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (animate) document.startViewTransition(apply)
    else apply()
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}
