import { readFileSync } from 'node:fs'

import { describe, expect, test } from '@jest/globals'

// Nuxt compiles this file as a module. Node reads a .js file here as CommonJS,
// so it is loaded from its text.
const source = readFileSync(new URL('../utils/dashi.js', import.meta.url), 'utf8')
const { internal, linkable } = await import(`data:text/javascript,${encodeURIComponent(source)}`)

describe('linkable', () => {
  test.each([
    '/about',
    '#content',
    '?page=2',
    '//example.com',
    'https://example.com',
    'mailto:a@example.com',
    'tel:+61',
  ])('links to %s', (address) => {
    expect(linkable(address)).toBe(true)
  })

  test.each([
    '',
    undefined,
    'javascript:alert(1)',
    ' JavaScript:alert(1)',
    'java\nscript:alert(1)',
    'data:text/html,a',
  ])('does not link to %j', (address) => {
    expect(linkable(address)).toBe(false)
  })
})

describe('internal', () => {
  test('is a path of this site, and no other address', () => {
    expect(internal('/about')).toBe(true)
    expect(internal('//example.com')).toBe(false)
    expect(internal('#content')).toBe(false)
  })
})
