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
import venison1280 from '../assets/photos/venison-1280.webp'
import venison640 from '../assets/photos/venison-640.webp'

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
  venison: {
    alt: 'Pink sliced meat on creamed potato, set on a stack of white plates',
    files: [
      { width: 640, src: venison640 },
      { width: 1280, src: venison1280 },
    ],
  },
  mushrooms: {
    alt: 'Roasted mushrooms under a white grating with herbs in a dark bowl',
    files: [
      { width: 640, src: mushrooms640 },
      { width: 1280, src: mushrooms1280 },
    ],
  },
} satisfies Record<string, PhotoSource>
