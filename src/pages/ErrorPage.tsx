import { PageMeta } from '../components/layout/PageMeta.tsx'

/** Shown instead of a blank screen if a page fails to load. */
export function ErrorPage() {
  return (
    <main className="flex min-h-svh flex-col items-start justify-center gap-8 page-gutter">
      <PageMeta title="Something went wrong" />
      <h1 className="font-display text-title">Something went wrong</h1>
      <p className="max-w-[42ch] text-lg text-ash">
        This page didn’t load. Check your connection, then try again.
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="min-h-12 cursor-pointer bg-ivory px-6 text-charcoal"
      >
        Reload page
      </button>
    </main>
  )
}
