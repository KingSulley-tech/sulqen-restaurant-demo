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
          <dt className="text-muted">{term}</dt>
          <dd className="text-right whitespace-nowrap tabular-nums">
            {detail}
          </dd>
        </div>
      ))}
    </dl>
  )
}
