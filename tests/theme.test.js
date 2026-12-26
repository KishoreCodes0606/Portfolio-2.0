import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolveTheme, THEME_KEY } from '../src/theme/theme.js'

test('light is the default and only a saved dark choice changes it', () => {
  assert.equal(resolveTheme(null), 'light')
  assert.equal(resolveTheme('nonsense'), 'light')
  assert.equal(resolveTheme('light'), 'light')
  assert.equal(resolveTheme('dark'), 'dark')
})

test('a dark choice saved by the previous portfolio is still honoured', () => {
  assert.equal(resolveTheme('dark-mode'), 'dark')
})

test('the pre-paint script in index.html applies the same rules', () => {
  const script = readFileSync('index.html', 'utf8').match(/<script>([\s\S]*?)<\/script>/)[1]
  for (const saved of [null, 'light', 'dark', 'dark-mode', 'x']) {
    const root = { dataset: {} }
    const storage = { getItem: (key) => (key === THEME_KEY ? saved : null) }
    new Function('localStorage', 'document', script)(storage, { documentElement: root })
    assert.equal(root.dataset.theme, resolveTheme(saved), `saved=${saved}`)
  }
})
