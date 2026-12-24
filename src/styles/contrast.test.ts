import { describe, expect, it } from 'vitest'
import tokens from './tokens.css?raw'
import tones from './tones.css?raw'

function brandColour(name: string) {
  const hex = tokens.match(new RegExp(`--color-${name}: (#[0-9a-f]{6});`))?.[1]
  if (!hex) throw new Error(`Missing colour: ${name}`)
  return hex
}

function toneColour(tone: string, role: string) {
  const block = tones.split(`@utility tone-${tone} {`)[1]?.split('\n}')[0]
  const name = block?.match(
    new RegExp(`--${role}: var\\(--color-([a-z-]+)\\)`),
  )?.[1]
  if (!name) throw new Error(`Missing role: ${tone} ${role}`)
  return brandColour(name)
}

function luminance(hex: string) {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string) {
  const [dark = 0, light = 0] = [luminance(a), luminance(b)].sort(
    (x, y) => x - y,
  )
  return (light + 0.05) / (dark + 0.05)
}

// 4.5 is the WCAG AA minimum for normal-size text.
describe.each(['charcoal', 'soot', 'ivory', 'ember'])('text on %s', (tone) => {
  it.each([
    ['ink', 'surface'],
    ['ink', 'block'],
    ['muted', 'surface'],
    ['muted', 'block'],
    ['accent', 'surface'],
    ['accent', 'block'],
    ['on-action', 'action'],
    ['on-action', 'action-hover'],
  ])('%s is readable on %s', (text, background) => {
    expect(
      contrast(toneColour(tone, text), toneColour(tone, background)),
    ).toBeGreaterThanOrEqual(4.5)
  })
})
