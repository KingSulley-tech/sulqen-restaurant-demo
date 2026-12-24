import type { Dish } from '../../data/dishes.ts'
import { TagList } from './Tag.tsx'

type MenuRowProps = { dish: Dish }

/** One line of the printed-style menu. Place rows inside a list. */
export function MenuRow({ dish }: MenuRowProps) {
  return (
    <li className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-joint py-5 last:border-b">
      <h3 className="font-display text-subheading">{dish.name}</h3>
      <p className="font-display text-subheading tabular-nums">{dish.price}</p>
      <p className="col-span-2 max-w-[48ch] text-muted">{dish.description}</p>
      {dish.dietary && (
        <div className="col-span-2 mt-2">
          <TagList tags={dish.dietary} />
        </div>
      )}
    </li>
  )
}
