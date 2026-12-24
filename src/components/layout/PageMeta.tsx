import { useEffect } from 'react'
import { site } from '../../data/site.ts'

type PageMetaProps = {
  /** Leave out on the homepage to show the restaurant name and tagline. */
  title?: string
}

/** Sets the text shown in the browser tab. */
export function PageMeta({ title }: PageMetaProps) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${site.name}`
      : `${site.name} | ${site.tagline}`
  }, [title])

  return null
}
