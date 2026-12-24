type QuoteProps = {
  children: string
  source: string
}

/** A guest review. The source must say when a review is a sample. */
export function Quote({ children, source }: QuoteProps) {
  return (
    <figure>
      <blockquote className="max-w-[26ch] font-display text-heading text-balance">
        “{children}”
      </blockquote>
      <figcaption className="mt-5 text-muted">{source}</figcaption>
    </figure>
  )
}
