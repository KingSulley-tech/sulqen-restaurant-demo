import { ButtonLink } from '../components/ui/Button.tsx'
import { Section } from '../components/ui/Section.tsx'

type ReserveInviteProps = { title: string; children: string }

/** Ends a page with its one ember section and a way to reserve. */
export function ReserveInvite({ title, children }: ReserveInviteProps) {
  return (
    <Section tone="ember" labelledBy="invite-title">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12 lg:items-end">
        <h2
          id="invite-title"
          className="max-w-[11ch] font-display text-display lg:col-span-7"
        >
          {title}
        </h2>
        <div className="flex flex-col gap-8 lg:col-span-5">
          <p className="max-w-[40ch] text-lead">{children}</p>
          <div className="flex flex-col sm:flex-row">
            <ButtonLink to="/reservations">Reserve a table</ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  )
}
