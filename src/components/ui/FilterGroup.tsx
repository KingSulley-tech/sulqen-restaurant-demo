type FilterGroupProps = {
  label: string
  options: string[]
  selected: string
  onSelect: (option: string) => void
}

/** A row of choices where one is always active, such as menu courses. */
export function FilterGroup({
  label,
  options,
  selected,
  onSelect,
}: FilterGroupProps) {
  return (
    <fieldset aria-label={label} className="flex flex-wrap gap-x-7">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === selected}
          onClick={() => onSelect(option)}
          className="min-h-12 cursor-pointer border-b-2 border-transparent text-body text-muted transition-colors hover:text-ink aria-pressed:border-accent aria-pressed:text-ink"
        >
          {option}
        </button>
      ))}
    </fieldset>
  )
}
