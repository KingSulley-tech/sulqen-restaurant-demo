import ash460 from '../assets/photos/ash-460.webp'
import ash920 from '../assets/photos/ash-920.webp'
import chocolate640 from '../assets/photos/chocolate-640.webp'
import chocolate1280 from '../assets/photos/chocolate-1280.webp'
import cook640 from '../assets/photos/cook-640.webp'
import cook1240 from '../assets/photos/cook-1240.webp'
import firewood640 from '../assets/photos/firewood-640.webp'
import firewood1280 from '../assets/photos/firewood-1280.webp'
import firewood1920 from '../assets/photos/firewood-1920.webp'
import grilledVegetables640 from '../assets/photos/grilled-vegetables-640.webp'
import grilledVegetables1280 from '../assets/photos/grilled-vegetables-1280.webp'
import terracottaRoom640 from '../assets/photos/terracotta-room-640.webp'
import terracottaRoom1080 from '../assets/photos/terracotta-room-1080.webp'
import terracottaRoom1600 from '../assets/photos/terracotta-room-1600.webp'
import curedBream1280 from '../assets/photos/cured-bream-1280.webp'
import curedBream640 from '../assets/photos/cured-bream-640.webp'
import diningRoom1080 from '../assets/photos/dining-room-1080.webp'
import diningRoom1600 from '../assets/photos/dining-room-1600.webp'
import diningRoom640 from '../assets/photos/dining-room-640.webp'
import embers1280 from '../assets/photos/embers-1280.webp'
import embers1920 from '../assets/photos/embers-1920.webp'
import embers640 from '../assets/photos/embers-640.webp'
import hearth1080 from '../assets/photos/hearth-1080.webp'
import hearth1600 from '../assets/photos/hearth-1600.webp'
import hearth640 from '../assets/photos/hearth-640.webp'
import mushrooms1280 from '../assets/photos/mushrooms-1280.webp'
import mushrooms640 from '../assets/photos/mushrooms-640.webp'
import smokedGrains1057 from '../assets/photos/smoked-grains-1057.webp'
import smokedGrains640 from '../assets/photos/smoked-grains-640.webp'
import lamb1280 from '../assets/photos/lamb-1280.webp'
import lamb640 from '../assets/photos/lamb-640.webp'

export type PhotoSource = {
  /** Describes the picture for people who can't see it. */
  alt: string
  /** The same picture at several widths; the browser picks the best fit. */
  files: { width: number; src: string }[]
}

/** Photographers and licences are listed in src/assets/photos/CREDITS.md. */
export const photos = {
  hearth: {
    alt: 'Tall flames rising from a grill against a wall of cut stone blocks',
    files: [
      { width: 640, src: hearth640 },
      { width: 1080, src: hearth1080 },
      { width: 1600, src: hearth1600 },
    ],
  },
  embers: {
    alt: 'Red embers glowing between ash-covered logs',
    files: [
      { width: 640, src: embers640 },
      { width: 1280, src: embers1280 },
      { width: 1920, src: embers1920 },
    ],
  },
  diningRoom: {
    alt: 'A wooden table lit by a small lamp in a dark, quiet dining room',
    files: [
      { width: 640, src: diningRoom640 },
      { width: 1080, src: diningRoom1080 },
      { width: 1600, src: diningRoom1600 },
    ],
  },
  smokedGrains: {
    alt: 'Grains and seeds under shaved fennel in a ridged black bowl',
    files: [
      { width: 640, src: smokedGrains640 },
      { width: 1057, src: smokedGrains1057 },
    ],
  },
  curedBream: {
    alt: 'Cured fish with cream, green oil and herbs in a wide pale bowl',
    files: [
      { width: 640, src: curedBream640 },
      { width: 1280, src: curedBream1280 },
    ],
  },
  lamb: {
    alt: 'Pink sliced meat on creamed potato, set on a stack of white plates',
    files: [
      { width: 640, src: lamb640 },
      { width: 1280, src: lamb1280 },
    ],
  },
  mushrooms: {
    alt: 'Roasted mushrooms under a white grating with herbs in a dark bowl',
    files: [
      { width: 640, src: mushrooms640 },
      { width: 1280, src: mushrooms1280 },
    ],
  },
  ash: {
    alt: 'Pale ash around the last glowing pieces of a wood fire',
    files: [
      { width: 460, src: ash460 },
      { width: 920, src: ash920 },
    ],
  },
  chocolate: {
    alt: 'A dark chocolate bar topped with caramel shards on a stoneware plate',
    files: [
      { width: 640, src: chocolate640 },
      { width: 1280, src: chocolate1280 },
    ],
  },
  cook: {
    alt: 'A cook’s hand turning meat with tongs beside tall flames and smoke',
    files: [
      { width: 640, src: cook640 },
      { width: 1240, src: cook1240 },
    ],
  },
  firewood: {
    alt: 'Split logs stacked tightly, their cut faces forming a wall',
    files: [
      { width: 640, src: firewood640 },
      { width: 1280, src: firewood1280 },
      { width: 1920, src: firewood1920 },
    ],
  },
  grilledVegetables: {
    alt: 'Peppers, courgettes and onions charring on a wire grill',
    files: [
      { width: 640, src: grilledVegetables640 },
      { width: 1280, src: grilledVegetables1280 },
    ],
  },
  terracottaRoom: {
    alt: 'A dining room with earth-coloured walls, wooden chairs and woven lamps',
    files: [
      { width: 640, src: terracottaRoom640 },
      { width: 1080, src: terracottaRoom1080 },
      { width: 1600, src: terracottaRoom1600 },
    ],
  },
} satisfies Record<string, PhotoSource>
