import { FoundationPage } from '../components/layout/FoundationPage.tsx'
import { PageMeta } from '../components/layout/PageMeta.tsx'

export function ReservationsPage() {
  return (
    <>
      <PageMeta title="Reservations" />
      <FoundationPage
        title="Reservations"
        description="The demonstration booking form, opening hours and location will live here."
      />
    </>
  )
}
