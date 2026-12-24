import { FoundationPage } from '../components/layout/FoundationPage.tsx'
import { PageMeta } from '../components/layout/PageMeta.tsx'

export function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page not found" />
      <FoundationPage
        title="Page not found"
        description="This address doesn’t lead anywhere. Choose a page above to carry on."
      />
    </>
  )
}
