import { courses } from './dishes.ts'
import { findPage, type PageInfo } from './pages.ts'
import { site } from './site.ts'

const dietTypes: Record<string, string> = {
  Vegan: 'https://schema.org/VeganDiet',
  Vegetarian: 'https://schema.org/VegetarianDiet',
  'Gluten free': 'https://schema.org/GlutenFreeDiet',
}

/**
 * Describes the site to search engines in the schema.org vocabulary.
 *
 * Address, phone, hours, ratings and price range are left out on purpose:
 * Ashlar is fictional, and stating them here would present them as fact. Add
 * them if the site is ever used for a real restaurant.
 */
export function structuredData(page: PageInfo, origin: string, image: string) {
  const at = (path: string) => `${origin}${path}`
  const restaurantId = at('/#restaurant')
  const websiteId = at('/#website')
  const parts: object[] = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: at('/'),
      name: site.name,
      inLanguage: 'en-GB',
      creator: {
        '@type': 'Organization',
        name: 'SULQEN',
        description: 'Creative technology studio',
      },
    },
    {
      '@type': 'WebPage',
      '@id': at(page.path),
      url: at(page.path),
      name: page.title,
      description: page.description,
      isPartOf: { '@id': websiteId },
      about: { '@id': restaurantId },
    },
    {
      '@type': 'Restaurant',
      '@id': restaurantId,
      name: site.name,
      url: at('/'),
      image,
      description:
        'A fictional wood-fire restaurant set in Accra, Ghana, created for a website demonstration. It does not trade or take bookings.',
      servesCuisine: ['Wood-fire', 'Ghanaian'],
      acceptsReservations: false,
      hasMenu: { '@id': at('/menu#menu') },
    },
  ]

  if (page.path !== '/') {
    parts.push({
      '@type': 'BreadcrumbList',
      itemListElement: [findPage('/'), page].map(({ path, title }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: title.split(' | ')[0],
        item: at(path),
      })),
    })
  }

  if (page.path === '/menu') {
    parts.push({
      '@type': 'Menu',
      '@id': at('/menu#menu'),
      name: 'Sample dinner menu',
      hasMenuSection: courses.map(({ name, dishes }) => ({
        '@type': 'MenuSection',
        name,
        hasMenuItem: dishes.map((dish) => ({
          '@type': 'MenuItem',
          name: dish.name,
          description: dish.description,
          suitableForDiet: dish.dietary?.map((diet) => dietTypes[diet]),
          offers: { '@type': 'Offer', price: dish.price, priceCurrency: 'GHS' },
        })),
      })),
    })
  }

  return { '@context': 'https://schema.org', '@graph': parts }
}
