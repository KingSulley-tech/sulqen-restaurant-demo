import type { Dish } from '../../data/dishes.ts'
import { Price } from './Price.tsx'
import { DishTags } from './Tag.tsx'

type MenuRowProps = { dish: Dish }

/**
 * One line of the printed-style menu. Place rows inside a list, under a note
 * saying that prices are in Ghana cedis.
 */
export function MenuRow({ dish }: MenuRowProps) {
  return (
    <li className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-joint py-5 last:border-b">
      <h3 className="font-display text-subheading">{dish.name}</h3>
      <Price amount={dish.price} />
      <p className="col-span-2 max-w-[48ch] text-muted">{dish.description}</p>
      <div className="col-span-2 mt-2 empty:hidden">
        <DishTags dish={dish} />
      </div>
    </li>
  )
}
