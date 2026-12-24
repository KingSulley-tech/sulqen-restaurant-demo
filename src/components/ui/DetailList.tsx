type DetailListProps = {
  items: { term: string; detail: string }[]
}

/** Pairs of facts, such as days and opening hours. */
export function DetailList({ items }: DetailListProps) {
  return (
    <dl className="border-b border-joint">
      {items.map(({ term, detail }) => (
        <div
          key={term}
          className="flex justify-between gap-6 border-t border-joint py-4"
        >
          <dt className="shrink-0 text-muted">{term}</dt>
          <dd className="min-w-0 text-right wrap-anywhere tabular-nums">
            {detail}
          </dd>
        </div>
      ))}
    </dl>
  )
}
