import { useSyncExternalStore } from 'react'

const openedAt = new Date()
const never = () => () => {}

/**
 * When the visitor opened the site. Pages are built in advance, on another
 * day, so this is undefined until the page is running in their browser. Use it
 * for anything that depends on today's date, or that needs JavaScript.
 */
export function useOpenedAt(): Date | undefined {
  return useSyncExternalStore(
    never,
    () => openedAt,
    () => undefined,
  )
}
