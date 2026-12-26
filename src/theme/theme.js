export const THEME_KEY = 'theme'

// 'dark-mode' is the value the previous version of this portfolio saved.
export const resolveTheme = (saved) => (saved === 'dark' || saved === 'dark-mode' ? 'dark' : 'light')
