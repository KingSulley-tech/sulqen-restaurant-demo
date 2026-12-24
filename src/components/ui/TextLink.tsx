import type { ComponentProps } from 'react'
import { Link } from 'react-router'

type TextLinkProps = Omit<ComponentProps<typeof Link>, 'className'>

/** A quiet link for use inside or beneath text. */
export function TextLink(props: TextLinkProps) {
  return (
    <Link
      className="text-ink underline decoration-accent decoration-1 underline-offset-[0.3em] transition-[text-decoration-thickness] hover:decoration-2"
      {...props}
    />
  )
}
