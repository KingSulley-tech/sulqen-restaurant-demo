type FilterGroupProps = {
  label: string
  options: string[]
  selected: string
  onSelect: (option: string) => void
  /** Keep to one line that swipes sideways when the screen is narrow. */
  oneLine?: boolean
}

/** A row of choices where one is always active, such as menu courses. */
export function FilterGroup({
  label,
  options,
  selected,
  onSelect,
  oneLine = false,
}: FilterGroupProps) {
  return (
    <fieldset
      aria-label={label}
      className={`flex min-w-0 gap-x-5 sm:gap-x-7 ${oneLine ? 'scrollbar-none overflow-x-auto max-lg:-mr-gutter max-lg:pr-gutter' : 'flex-wrap'}`}
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === selected}
          onClick={(event) => {
            onSelect(option)
            if (oneLine) {
              event.currentTarget.scrollIntoView({
                block: 'nearest',
                inline: 'center',
              })
            }
          }}
          className="min-h-12 shrink-0 cursor-pointer border-b-2 border-transparent text-body text-muted transition-colors hover:text-ink focus-visible:-outline-offset-2 aria-pressed:border-accent aria-pressed:text-ink"
        >
          {option}
        </button>
      ))}
    </fieldset>
  )
}
