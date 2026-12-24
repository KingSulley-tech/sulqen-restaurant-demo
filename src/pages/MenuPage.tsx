import { FoundationPage } from '../components/layout/FoundationPage.tsx'
import { PageMeta } from '../components/layout/PageMeta.tsx'

export function MenuPage() {
  return (
    <>
      <PageMeta title="Menu" />
      <FoundationPage
        title="Menu"
        description="Dishes by course, with dietary labels, will live here."
      />
    </>
  )
}
