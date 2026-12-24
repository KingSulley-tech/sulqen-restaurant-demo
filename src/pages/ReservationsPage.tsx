import { useState } from 'react'
import { useLocation } from 'react-router'
import { PageMeta } from '../components/layout/PageMeta.tsx'
import { DetailList } from '../components/ui/DetailList.tsx'
import { Photo } from '../components/ui/Photo.tsx'
import { emptyEnquiry, type Enquiry } from '../data/enquiry.ts'
import { photos } from '../data/photos.ts'
import { contact, hours } from '../data/site.ts'
import { Confirmation } from '../sections/reservations/Confirmation.tsx'
import { EnquiryForm } from '../sections/reservations/EnquiryForm.tsx'

/** The evening chosen on the homepage, if that is where the guest began. */
function useChosenEvening(): Enquiry {
  const state = useLocation().state as Partial<Enquiry> | null
  return { ...emptyEnquiry, ...state }
}

export function ReservationsPage() {
  const chosen = useChosenEvening()
  const [enquiry, setEnquiry] = useState(chosen)
  const [complete, setComplete] = useState(false)

  return (
    <>
      <PageMeta
        title="Reservations"
        description="Try the demonstration reservation enquiry for Ashlar, a fictional wood-fire restaurant in Accra. No booking is made."
      />
      <div className="pt-group page-gutter pb-section lg:pt-section">
        <div className="mx-auto grid max-w-page gap-x-16 gap-y-section lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-title">Reservations</h1>
            <p className="mt-6 mb-group border border-joint bg-block p-5 md:p-7">
              <strong className="font-medium">This is a demonstration.</strong>{' '}
              Ashlar is fictional, so no table is booked and what you type never
              leaves this page.
            </p>
            {complete ? (
              <Confirmation
                enquiry={enquiry}
                onChange={() => setComplete(false)}
              />
            ) : (
              <EnquiryForm
                initial={enquiry}
                onComplete={(completed) => {
                  setEnquiry(completed)
                  setComplete(true)
                }}
              />
            )}
          </div>
          <aside
            aria-label="Visiting Ashlar"
            className="lg:col-span-5 lg:self-start"
          >
            <Photo
              photo={photos.diningRoom}
              shape="portrait"
              sizes="(min-width: 1024px) 38vw, 100vw"
            />
            <h2 className="mt-8 mb-4 font-display text-heading">
              When you visit
            </h2>
            <p className="mb-6 text-muted">{contact.address.join(', ')}</p>
            <DetailList items={hours} />
            <p className="mt-6 max-w-[44ch] text-muted">
              We hold a table for twenty minutes. Groups of seven or more share
              one menu, chosen together beforehand.
            </p>
          </aside>
        </div>
      </div>
    </>
  )
}
