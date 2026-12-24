import type { ReactNode } from 'react'

const tones = {
  charcoal: 'tone-charcoal',
  soot: 'tone-soot',
  ivory: 'tone-ivory',
  ember: 'tone-ember',
}

export type Tone = keyof typeof tones

type SectionProps = {
  children: ReactNode
  tone?: Tone
  /** The id of the section's heading, so screen readers can name it. */
  labelledBy?: string
}

/** A full-width band of the page with standard edges and breathing room. */
export function Section({
  children,
  tone = 'charcoal',
  labelledBy,
}: SectionProps) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={`py-section page-gutter ${tones[tone]}`}
    >
      <div className="mx-auto max-w-page">{children}</div>
    </section>
  )
}

type SectionHeadingProps = {
  id: string
  title: string
  children?: ReactNode
}

/** A section's title, with an optional introduction beside it. */
export function SectionHeading({ id, title, children }: SectionHeadingProps) {
  return (
    <div className="mb-group grid gap-x-12 gap-y-5 md:grid-cols-12 md:items-end">
      <h2 id={id} className="font-display text-title md:col-span-7">
        {title}
      </h2>
      {children && (
        <p className="max-w-[44ch] text-lead text-muted md:col-span-5">
          {children}
        </p>
      )}
    </div>
  )
}
