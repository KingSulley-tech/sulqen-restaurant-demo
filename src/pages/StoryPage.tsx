import { FoundationPage } from '../components/layout/FoundationPage.tsx'
import { PageMeta } from '../components/layout/PageMeta.tsx'

export function StoryPage() {
  return (
    <>
      <PageMeta title="Our Story" />
      <FoundationPage
        title="Our Story"
        description="The chef, the hearth and the ingredients will be introduced here."
      />
    </>
  )
}
