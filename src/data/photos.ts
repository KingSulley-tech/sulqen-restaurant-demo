type PhotoFile = { width: number; src: string }

export type PhotoSource = {
  /** Describes the picture for people who can't see it. */
  alt: string
  /** Width and height of the largest file. */
  size: [number, number]
  /** The same picture at several widths, smallest first. */
  avif: PhotoFile[]
  /** For older browsers that can't open AVIF. */
  webp: PhotoFile[]
}

/** Every photo file, named like "hearth-800.avif": picture, then width. */
const files = import.meta.glob<string>('../assets/photos/*.{avif,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

function filesFor(name: string, format: string): PhotoFile[] {
  return Object.entries(files)
    .map(([path, src]) => {
      const [, base, width, type] = /([^/]+)-(\d+)\.(\w+)$/.exec(path) ?? []
      return { base, width: Number(width), type, src }
    })
    .filter(({ base, type }) => base === name && type === format)
    .map(({ width, src }) => ({ width, src }))
    .sort((a, b) => a.width - b.width)
}

function photo(name: string, size: [number, number], alt: string): PhotoSource {
  return {
    alt,
    size,
    avif: filesFor(name, 'avif'),
    webp: filesFor(name, 'webp'),
  }
}

/** Photographers and licences are listed in src/assets/photos/CREDITS.md. */
export const photos = {
  hearth: photo(
    'hearth',
    [1600, 2000],
    'Tall flames rising from a grill against a wall of cut stone blocks',
  ),
  embers: photo(
    'embers',
    [1920, 1280],
    'Red embers glowing between ash-covered logs',
  ),
  diningRoom: photo(
    'dining-room',
    [1600, 2134],
    'A wooden table lit by a small lamp in a dark, quiet dining room',
  ),
  smokedGrains: photo(
    'smoked-grains',
    [1057, 793],
    'Grains and seeds under shaved fennel in a ridged black bowl',
  ),
  curedBream: photo(
    'cured-bream',
    [1280, 960],
    'Cured fish with cream, green oil and herbs in a wide pale bowl',
  ),
  lamb: photo(
    'lamb',
    [1280, 960],
    'Pink sliced meat on creamed potato, set on a stack of white plates',
  ),
  mushrooms: photo(
    'mushrooms',
    [1280, 960],
    'Roasted mushrooms under a white grating with herbs in a dark bowl',
  ),
  ash: photo(
    'ash',
    [920, 690],
    'Pale ash around the last glowing pieces of a wood fire',
  ),
  chocolate: photo(
    'chocolate',
    [1280, 960],
    'A dark chocolate bar topped with caramel shards on a stoneware plate',
  ),
  cook: photo(
    'cook',
    [1240, 1425],
    'A cook’s hand turning meat with tongs beside tall flames and smoke',
  ),
  firewood: photo(
    'firewood',
    [1920, 1280],
    'Split logs stacked tightly, their cut faces forming a wall',
  ),
  grilledVegetables: photo(
    'grilled-vegetables',
    [1280, 853],
    'Peppers, courgettes and onions charring on a wire grill',
  ),
  terracottaRoom: photo(
    'terracotta-room',
    [1600, 2400],
    'A dining room with earth-coloured walls, wooden chairs and woven lamps',
  ),
} satisfies Record<string, PhotoSource>
