import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { certificates, navLinks, profile, projects } from '../src/data/portfolio.js'
import { pickActiveSection } from '../src/lib/activeSection.js'
import { isBlank } from '../src/lib/validation.js'

test('every local asset referenced by the content exists in public/', () => {
  const files = [profile.resume, profile.photo, ...certificates.map((c) => c.file), ...projects.map((p) => p.image)]
  for (const file of files.filter(Boolean)) assert.ok(existsSync(`public${file}`), `missing ${file}`)
})

test('external links are empty placeholders or https URLs', () => {
  const links = [profile.github, profile.linkedin, ...projects.flatMap((p) => [p.github])]
  for (const link of links.filter(Boolean)) assert.match(link, /^https:\/\//)
})

test('navigation ids are unique', () => {
  assert.equal(new Set(navLinks.map((l) => l.id)).size, navLinks.length)
})

test('the active section is the last one that has passed the reading line', () => {
  const ids = ['home', 'about', 'contact']
  const tops = { home: -900, about: 100, contact: 900 }
  assert.equal(pickActiveSection(ids, (id) => tops[id], 280, false), 'about')
  assert.equal(pickActiveSection(ids, (id) => tops[id], 50, false), 'home')
  assert.equal(pickActiveSection(ids, (id) => tops[id], 280, true), 'contact')
})

test('whitespace-only text counts as blank', () => {
  assert.equal(isBlank('   \n '), true)
  assert.equal(isBlank(' hi '), false)
})
