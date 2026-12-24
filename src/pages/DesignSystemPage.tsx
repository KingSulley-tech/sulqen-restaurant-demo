import { PageMeta } from '../components/layout/PageMeta.tsx'
import { Actions } from '../sections/design-system/Actions.tsx'
import { Cards } from '../sections/design-system/Cards.tsx'
import { Colour } from '../sections/design-system/Colour.tsx'
import { Foundations } from '../sections/design-system/Foundations.tsx'
import { Intro } from '../sections/design-system/Intro.tsx'
import { MenuAndForms } from '../sections/design-system/MenuAndForms.tsx'
import { Typography } from '../sections/design-system/Typography.tsx'

/** A living guide: it shows the same components the real pages use. */
export function DesignSystemPage() {
  return (
    <>
      <PageMeta title="Design system" />
      <Intro />
      <Colour />
      <Typography />
      <Foundations />
      <Cards />
      <MenuAndForms />
      <Actions />
    </>
  )
}
