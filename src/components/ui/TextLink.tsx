import type { ComponentProps } from 'react'
import { Link } from 'react-router'

type TextLinkProps = Omit<ComponentProps<typeof Link>, 'className'>

/**
 * A quiet link for use inside or beneath text. The invisible "after" layer
 * makes it tall enough for a thumb.
 */
export function TextLink(props: TextLinkProps) {
  return (
    <Link
      className="relative text-ink underline decoration-accent decoration-1 underline-offset-[0.3em] transition-[text-decoration-thickness] after:absolute after:inset-x-0 after:-inset-y-2.5 hover:decoration-2"
      {...props}
    />
  )
}
