import type { Dish } from '../../data/dishes.ts'
import { Photo } from './Photo.tsx'
import { TagList } from './Tag.tsx'

type DishCardProps = { dish: Dish }

/** A dish with its photo. Place several inside a "courses" grid. */
export function DishCard({ dish }: DishCardProps) {
  return (
    <article className="flex flex-col bg-block">
      {dish.photo && (
        <div className="aspect-[4/3] md:aspect-auto md:h-[clamp(18rem,34vw,32rem)]">
          <Photo
            photo={dish.photo}
            shape="fill"
            sizes="(min-width: 768px) 55vw, 100vw"
          />
        </div>
      )}
      <div className="flex grow flex-col gap-4 p-5 pb-6 md:p-7">
        <div className="flex items-baseline justify-between gap-6">
          <h3 className="font-display text-subheading">{dish.name}</h3>
          <p className="font-display text-subheading tabular-nums">
            {dish.price}
          </p>
        </div>
        <p className="-mt-2 text-muted">{dish.description}</p>
        {dish.dietary && <TagList tags={dish.dietary} />}
      </div>
    </article>
  )
}
