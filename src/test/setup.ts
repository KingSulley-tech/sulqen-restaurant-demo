import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// The test browser has no real scrolling.
window.scrollTo = vi.fn()

afterEach(cleanup)
