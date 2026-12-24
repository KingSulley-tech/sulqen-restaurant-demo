import { photos, type PhotoSource } from './photos.ts'

export type Dish = {
  name: string
  description: string
  /** In Ghana cedis. */
  price: number
  dietary?: string[]
  /** Common allergens worth naming, e.g. "peanuts". */
  contains?: string
  photo?: PhotoSource
}

const lamb: Dish = {
  name: 'Lamb loin over oak',
  description: 'Creamed yam, beetroot crumb, glazed shallot',
  price: 420,
  photo: photos.lamb,
}

const fonio: Dish = {
  name: 'Smoked fonio',
  description: 'Toasted seeds, shaved fennel, charred squash',
  price: 170,
  dietary: ['Vegan', 'Gluten free'],
  photo: photos.smokedGrains,
}

const bream: Dish = {
  name: 'Cured sea bream',
  description: 'Cultured cream, dill oil, garden shoots',
  price: 190,
  dietary: ['Gluten free'],
  photo: photos.curedBream,
}

const mushrooms: Dish = {
  name: 'Fire-roasted mushrooms',
  description: 'Aged cheese, broad bean, chive',
  price: 260,
  dietary: ['Vegetarian', 'Gluten free'],
  photo: photos.mushrooms,
}

export const signatureDishes = [lamb, fonio, bream, mushrooms]

export type Course = {
  name: string
  note: string
  photo?: PhotoSource
  dishes: Dish[]
}

export const courses: Course[] = [
  {
    name: 'Snacks',
    note: 'To share while the first drinks arrive.',
    dishes: [
      {
        name: 'Hearth bread',
        description: 'Sourdough baked on hot stone, smoked butter',
        price: 60,
        dietary: ['Vegetarian'],
      },
      {
        name: 'Charred plantain',
        description: 'Roasted groundnut, lime, sea salt',
        price: 65,
        dietary: ['Vegan', 'Gluten free'],
        contains: 'peanuts',
      },
      {
        name: 'Oysters over coals',
        description: 'Ginger, shito butter, lime',
        price: 140,
        contains: 'shellfish',
      },
      {
        name: 'Smoked cashews',
        description: 'Suya spice, burnt honey',
        price: 55,
        dietary: ['Vegetarian', 'Gluten free'],
        contains: 'nuts and peanuts',
      },
    ],
  },
  {
    name: 'Small plates',
    note: 'Two or three make a good beginning for a table.',
    photo: photos.curedBream,
    dishes: [
      bream,
      fonio,
      {
        name: 'Ember-roasted garden eggs',
        description: 'Smoked tomato, basil oil, crisp onion',
        price: 150,
        dietary: ['Vegan', 'Gluten free'],
      },
      {
        name: 'Grilled octopus',
        description: 'Black-eyed beans, red palm oil, pickled chilli',
        price: 230,
        dietary: ['Gluten free'],
        contains: 'molluscs',
      },
      {
        name: 'Beef tartare',
        description: 'Coal-warmed fat, egg yolk, cassava crisps',
        price: 220,
        dietary: ['Gluten free'],
      },
    ],
  },
  {
    name: 'From the fire',
    note: 'Cooked over embers and rested beside them.',
    photo: photos.lamb,
    dishes: [
      lamb,
      {
        name: 'Whole red snapper',
        description: 'Banana leaf, green pepper, kelewele spice',
        price: 390,
        dietary: ['Gluten free'],
      },
      {
        name: 'Half guinea fowl',
        description: 'Smoked groundnut sauce, charred greens',
        price: 340,
        dietary: ['Gluten free'],
        contains: 'peanuts',
      },
      {
        name: 'Tiger prawns',
        description: 'Garlic, scotch bonnet, grilled lime',
        price: 450,
        dietary: ['Gluten free'],
        contains: 'shellfish',
      },
      mushrooms,
      {
        name: 'Coal-roasted cabbage',
        description: 'Coconut, turmeric, toasted agushi',
        price: 230,
        dietary: ['Vegan', 'Gluten free'],
      },
      {
        name: 'Dry-aged ribeye for two',
        description: 'Bone marrow, burnt onion, pepper sauce',
        price: 980,
        dietary: ['Gluten free'],
      },
    ],
  },
  {
    name: 'Sides',
    note: 'One each is generous.',
    photo: photos.grilledVegetables,
    dishes: [
      {
        name: 'Ash-baked yam',
        description: 'Smoked butter, chives',
        price: 75,
        dietary: ['Vegetarian', 'Gluten free'],
      },
      {
        name: 'Hearth jollof',
        description: 'Smoked tomato rice, crisp at the edges',
        price: 85,
        dietary: ['Vegan', 'Gluten free'],
      },
      {
        name: 'Charred okra',
        description: 'Chilli, lemon, sea salt',
        price: 70,
        dietary: ['Vegan', 'Gluten free'],
      },
      {
        name: 'Garden leaves',
        description: 'Grilled citrus dressing',
        price: 65,
        dietary: ['Vegan', 'Gluten free'],
      },
    ],
  },
  {
    name: 'Desserts',
    note: 'Made with the last of the heat.',
    photo: photos.chocolate,
    dishes: [
      {
        name: 'Chocolate and smoke',
        description: 'Ghanaian dark chocolate, burnt caramel, ginger crumb',
        price: 140,
        dietary: ['Vegetarian'],
      },
      {
        name: 'Burnt pineapple',
        description: 'Ginger syrup, coconut sorbet',
        price: 120,
        dietary: ['Vegan', 'Gluten free'],
      },
      {
        name: 'Hearth custard',
        description: 'Vanilla, scorched sugar',
        price: 110,
        dietary: ['Vegetarian', 'Gluten free'],
      },
    ],
  },
  {
    name: 'Drinks',
    note: 'A short list. The full cellar is at the table.',
    dishes: [
      {
        name: 'Smoked sobolo',
        description: 'Hibiscus, ginger, clove. No alcohol',
        price: 60,
        dietary: ['Vegan', 'Gluten free'],
      },
      {
        name: 'Ginger and burnt honey',
        description: 'Fresh ginger, lemon, soda. No alcohol',
        price: 55,
        dietary: ['Vegetarian', 'Gluten free'],
      },
      {
        name: 'Palm and lime',
        description: 'Palm wine, lime leaf, soda',
        price: 90,
        dietary: ['Vegan', 'Gluten free'],
      },
      {
        name: 'Barrel old fashioned',
        description: 'Aged rum, cocoa bitters, orange',
        price: 120,
        dietary: ['Vegan', 'Gluten free'],
      },
    ],
  },
]

export const diets = ['Any', 'Vegetarian', 'Vegan', 'Gluten free']

/** A vegan dish also suits vegetarians. */
export function suitsDiet({ dietary = [] }: Dish, diet: string) {
  return (
    diet === 'Any' ||
    dietary.includes(diet) ||
    (diet === 'Vegetarian' && dietary.includes('Vegan'))
  )
}

export const allCourses = 'All'

/** The courses to show. Courses left with no dishes are dropped. */
export function filterMenu(courseName: string, diet: string): Course[] {
  return courses
    .filter(({ name }) => courseName === allCourses || name === courseName)
    .map((course) => ({
      ...course,
      dishes: course.dishes.filter((dish) => suitsDiet(dish, diet)),
    }))
    .filter(({ dishes }) => dishes.length > 0)
}
