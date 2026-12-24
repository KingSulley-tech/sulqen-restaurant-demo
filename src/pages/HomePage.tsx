import { FoundationPage } from '../components/layout/FoundationPage.tsx'
import { PageMeta } from '../components/layout/PageMeta.tsx'
import { ButtonLink } from '../components/ui/Button.tsx'
import { site } from '../data/site.ts'

export function HomePage() {
  return (
    <>
      <PageMeta />
      <FoundationPage
        title={site.name}
        description="A modern wood-fire restaurant. The design system is ready to review, and the full homepage comes next."
      >
        <div className="flex flex-col sm:flex-row">
          <ButtonLink to="/design-system">View the design system</ButtonLink>
        </div>
      </FoundationPage>
    </>
  )
}
