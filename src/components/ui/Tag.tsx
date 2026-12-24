import type { Dish } from '../../data/dishes.ts'

type TagProps = { children: string }

/** A short dietary label. Always whole words, never initials to decode. */
export function Tag({ children }: TagProps) {
  return (
    <span className="inline-block rounded-control border border-joint px-2 py-0.5 text-small text-muted">
      {children}
    </span>
  )
}

type DishTagsProps = { dish: Dish }

/** Everything a guest with dietary needs should know about a dish. */
export function DishTags({ dish }: DishTagsProps) {
  const tags = [...(dish.dietary ?? [])]
  if (dish.contains) tags.push(`Contains ${dish.contains}`)
  if (tags.length === 0) return null

  return (
    <ul aria-label="Dietary information" className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  )
}
