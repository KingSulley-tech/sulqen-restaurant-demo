import { Photo } from '../../components/ui/Photo.tsx'
import { ButtonLink } from '../../components/ui/Button.tsx'
import { TextLink } from '../../components/ui/TextLink.tsx'
import { photos } from '../../data/photos.ts'
import { contact, reserveLink } from '../../data/site.ts'

/**
 * Fills exactly the first screen. On phones the photo takes whatever height
 * the words leave free, so the button is visible without scrolling.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="flex min-h-first-screen flex-col lg:grid lg:grid-cols-2"
    >
      <div className="relative min-h-64 grow animate-kindle lg:order-last">
        <div className="absolute inset-0">
          <Photo
            photo={photos.hearth}
            shape="fill"
            focus="50% 68%"
            sizes="(min-width: 1024px) 50vw, 75vw"
            priority
          />
        </div>
      </div>
      <div className="flex flex-col justify-between gap-group pt-7 pr-gutter pb-8 bleed-start lg:pt-12 lg:pb-16">
        <p className="hidden text-muted lg:block">
          {contact.address.join(', ')}
          <br />
          Dinner, Tuesday to Saturday
        </p>
        <div>
          <h1 id="hero-title" className="font-display text-display">
            Cooked{' '}
            <span className="min-[22rem]:whitespace-nowrap">over oak</span>
          </h1>
          <p className="mt-5 max-w-[34ch] text-lead text-muted lg:mt-9">
            One hearth, one long evening, and a menu that changes with the wood.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4 lg:mt-10">
            <ButtonLink {...reserveLink}>Reserve a table</ButtonLink>
            <TextLink to="/menu">View the menu</TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}
