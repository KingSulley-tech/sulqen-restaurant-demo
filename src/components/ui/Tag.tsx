type TagProps = { children: string }

/** A short dietary label. Always whole words, never initials to decode. */
export function Tag({ children }: TagProps) {
  return (
    <span className="inline-block rounded-control border border-joint px-2 py-0.5 text-small text-muted">
      {children}
    </span>
  )
}

type TagListProps = { tags: string[] }

export function TagList({ tags }: TagListProps) {
  return (
    <ul aria-label="Dietary information" className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  )
}
