import type { PhotoSource } from '../../data/photos.ts'

const shapes = {
  landscape: 'aspect-[4/3]',
  portrait: 'aspect-[4/5]',
  wide: 'aspect-[4/3] md:aspect-[21/9]',
  /** Takes the height of whatever it is placed in. */
  fill: 'h-full',
}

type PhotoProps = {
  photo: PhotoSource
  shape?: keyof typeof shapes
  /** The part to keep in view when cropped, e.g. "50% 70%". */
  focus?: string
  /** How wide the photo appears, so phones download smaller files. */
  sizes: string
  /** Turn on for a photo visible as soon as the page opens. */
  priority?: boolean
}

export function Photo({
  photo,
  shape = 'landscape',
  focus,
  sizes,
  priority = false,
}: PhotoProps) {
  return (
    <div className={`overflow-hidden bg-block ${shapes[shape]}`}>
      <img
        sizes={sizes}
        srcSet={photo.files
          .map(({ src, width }) => `${src} ${width}w`)
          .join(', ')}
        src={photo.files.at(-1)?.src}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        style={{ objectPosition: focus }}
        className="size-full object-cover"
      />
    </div>
  )
}
