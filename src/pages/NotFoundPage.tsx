import { PageMeta } from '../components/layout/PageMeta.tsx'
import { ButtonLink } from '../components/ui/Button.tsx'
import { Section } from '../components/ui/Section.tsx'

export function NotFoundPage() {
  return (
    <Section>
      <PageMeta title="Page not found" />
      <h1 className="font-display text-title">Page not found</h1>
      <p className="mt-6 max-w-[42ch] text-lead text-muted">
        This address doesn’t lead anywhere. The hearth is back this way.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row">
        <ButtonLink to="/">Go to the homepage</ButtonLink>
      </div>
    </Section>
  )
}
