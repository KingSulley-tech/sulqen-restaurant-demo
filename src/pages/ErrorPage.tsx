import { PageMeta } from '../components/layout/PageMeta.tsx'
import { Button } from '../components/ui/Button.tsx'

/** Shown instead of a blank screen if a page fails to load. */
export function ErrorPage() {
  return (
    <main className="flex min-h-svh flex-col items-start justify-center gap-8 page-gutter">
      <PageMeta title="Something went wrong" />
      <h1 className="font-display text-title">Something went wrong</h1>
      <p className="max-w-[42ch] text-lead text-muted">
        This page didn’t load. Check your connection, then try again.
      </p>
      <Button onClick={() => window.location.reload()}>Reload page</Button>
    </main>
  )
}
