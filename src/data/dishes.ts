import { photos, type PhotoSource } from './photos.ts'

export type Dish = {
  name: string
  description: string
  price: number
  dietary?: string[]
  photo?: PhotoSource
}

export const signatureDishes: Dish[] = [
  {
    name: 'Venison over oak',
    description: 'Creamed potato, beetroot crumb, glazed shallot',
    price: 34,
    photo: photos.venison,
  },
  {
    name: 'Smoked grains',
    description: 'Toasted seeds, shaved fennel, charred squash',
    price: 19,
    dietary: ['Vegan'],
    photo: photos.smokedGrains,
  },
  {
    name: 'Cured sea bream',
    description: 'Cultured cream, dill oil, garden shoots',
    price: 18,
    dietary: ['Gluten free'],
    photo: photos.curedBream,
  },
  {
    name: 'Fire-roasted mushrooms',
    description: 'Aged cheese, broad bean, chive',
    price: 21,
    dietary: ['Vegetarian', 'Gluten free'],
    photo: photos.mushrooms,
  },
]
