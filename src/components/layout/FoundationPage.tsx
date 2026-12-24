type FoundationPageProps = {
  title: string
  description: string
}

/** Temporary screen. Each page replaces it with its real design. */
export function FoundationPage({ title, description }: FoundationPageProps) {
  return (
    <div className="py-section page-gutter">
      <div className="mx-auto max-w-page">
        <h1 className="font-display text-title">{title}</h1>
        <p className="mt-6 max-w-[42ch] text-lead text-muted">{description}</p>
      </div>
    </div>
  )
}
