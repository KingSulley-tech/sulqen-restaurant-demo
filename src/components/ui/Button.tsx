import type { ComponentProps } from 'react'
import { Link } from 'react-router'

/**
 * primary:   the one action that matters most on a screen
 * secondary: anything offered beside it
 */
type ButtonVariant = 'primary' | 'secondary'

const shared =
  'inline-flex min-h-13 cursor-pointer items-center justify-center rounded-control border px-7 py-3 text-center text-body font-medium transition-colors not-data-waiting:disabled:cursor-not-allowed not-data-waiting:disabled:border-joint not-data-waiting:disabled:bg-transparent not-data-waiting:disabled:text-muted'

const variants: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-action text-on-action hover:bg-action-hover active:bg-action',
  secondary: 'border-muted text-ink hover:border-ink active:bg-block',
}

type ButtonProps = Omit<ComponentProps<'button'>, 'className'> & {
  variant?: ButtonVariant
  /** Not ready for a moment: ignores presses without looking switched off. */
  waiting?: boolean
}

/** Does something on this page, such as sending a form. */
export function Button({
  variant = 'primary',
  type = 'button',
  waiting = false,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || waiting}
      data-waiting={waiting || undefined}
      className={`${shared} ${variants[variant]}`}
      {...props}
    />
  )
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, 'className'> & {
  variant?: ButtonVariant
}

/** Looks like a button, but goes to another page. */
export function ButtonLink({ variant = 'primary', ...props }: ButtonLinkProps) {
  return <Link className={`${shared} ${variants[variant]}`} {...props} />
}
