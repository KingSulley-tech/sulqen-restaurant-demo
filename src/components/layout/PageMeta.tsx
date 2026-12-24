import { useEffect } from 'react'
import { site } from '../../data/site.ts'

type PageMetaProps = {
  /** Leave out on the homepage to show the restaurant name and tagline. */
  title?: string
  /** One sentence for search results. */
  description?: string
}

const defaultDescription =
  'Ashlar is a fictional modern wood-fire restaurant in Accra, designed and built by SULQEN Creative Technology Studio.'

/** Sets the browser tab's text and the page's search description. */
export function PageMeta({
  title,
  description = defaultDescription,
}: PageMetaProps) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${site.name}`
      : `${site.name} | ${site.tagline}`
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description)
  }, [title, description])

  return null
}
