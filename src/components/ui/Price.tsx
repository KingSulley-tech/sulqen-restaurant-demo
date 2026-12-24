type PriceProps = {
  /** In Ghana cedis. */
  amount: number
  /** Show "GHS" beside the number, where no note nearby gives the currency. */
  currency?: boolean
}

export function Price({ amount, currency = false }: PriceProps) {
  return (
    <p className="font-display text-subheading whitespace-nowrap tabular-nums">
      {currency && (
        <span aria-hidden="true" className="font-sans text-small text-muted">
          GHS{' '}
        </span>
      )}
      {amount}
      <span className="sr-only"> Ghana cedis</span>
    </p>
  )
}
