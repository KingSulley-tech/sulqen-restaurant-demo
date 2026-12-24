import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { cloudflareHeaders, headersFile } from './cloudflare-headers.js'

/** Reads the [[headers]] blocks, and stops at any line it doesn't understand. */
function netlifyHeaders() {
  const rules = {}
  let inHeaders = false
  let path
  for (const raw of readFileSync('netlify.toml', 'utf8').split('\n')) {
    const line = raw.trim()
    if (!line || line.startsWith('#')) continue
    if (line === '[[headers]]') {
      inHeaders = true
      path = undefined
    } else if (line.startsWith('[') && line !== '[headers.values]') {
      inHeaders = false
    } else if (inHeaders && line !== '[headers.values]') {
      const match = /^([\w-]+) = "([^"\\]*)"$/.exec(line)
      if (!match) throw new Error(`Can't read this netlify.toml line: ${line}`)
      const [, name, value] = match
      if (name === 'for') {
        path = value
        rules[path] = {}
      } else {
        rules[path][name] = value
      }
    }
  }
  return rules
}

test('Cloudflare and Netlify send the same security and caching headers', () => {
  expect(
    cloudflareHeaders,
    'Headers differ. Make the same change in netlify.toml and scripts/cloudflare-headers.js.',
  ).toEqual(netlifyHeaders())
})

test('Netlify gets only the search instruction in its headers file', () => {
  expect(headersFile({ listedInSearch: false, onCloudflare: false })).toBe(
    '/*\n  X-Robots-Tag: noindex\n',
  )
  expect(headersFile({ listedInSearch: true, onCloudflare: false })).toBe('')
})

test('Cloudflare gets every header, and the search instruction while hidden', () => {
  const hidden = headersFile({ listedInSearch: false, onCloudflare: true })
  const listed = headersFile({ listedInSearch: true, onCloudflare: true })

  for (const [path, headers] of Object.entries(cloudflareHeaders)) {
    for (const file of [hidden, listed]) {
      expect(file.split('\n')).toContain(path)
      for (const [name, value] of Object.entries(headers)) {
        expect(file).toContain(`\n  ${name}: ${value}\n`)
      }
    }
  }
  expect(hidden).toContain('/*\n  X-Robots-Tag: noindex\n')
  expect(listed).not.toContain('X-Robots-Tag')
})
