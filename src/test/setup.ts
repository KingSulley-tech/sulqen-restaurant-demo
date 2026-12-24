import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// The test browser cannot scroll, measure the screen or open dialogs.
window.scrollTo = vi.fn()
Element.prototype.scrollIntoView = vi.fn()
window.matchMedia = vi.fn((media: string) => ({
  media,
  matches: false,
  onchange: null,
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  addListener: vi.fn(),
  removeListener: vi.fn(),
  dispatchEvent: vi.fn(),
}))
HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}
HTMLDialogElement.prototype.close = function () {
  this.open = false
  this.dispatchEvent(new Event('close'))
}

afterEach(cleanup)
