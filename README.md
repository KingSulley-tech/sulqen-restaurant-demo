# Ashlar: SULQEN restaurant demo

Premium restaurant website demonstration built by SULQEN Creative Technology Studio. Ashlar is a fictional modern wood-fire restaurant in Accra, Ghana. Its people, contact details and social links are placeholders, and reservations are a demonstration: nothing is sent or booked.

**Status:** Stage 4, all pages built. Polish and launch are still to come.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.22 or newer.

```bash
npm install
npm run dev
```

Then open the address shown in the terminal, usually http://localhost:5173.

## Commands

| Command           | What it does                                       |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Runs the site and updates it as you edit           |
| `npm run check`   | Runs the formatting, lint, test and build checks   |
| `npm run build`   | Creates the finished website in `dist`             |
| `npm run preview` | Shows the finished website locally, after building |
| `npm run format`  | Tidies the code layout                             |

## Design system

Open `/design-system` to see every colour, text style and component. The idea comes from the name: ashlar is stone cut square and laid with fine joints.

- Blocks and photos are square. Only controls have a 2px radius.
- Ember marks actions, the current page and errors. It is never decoration.
- Depth comes from tone. The one shadow is for floating layers.
- Use tokens and tones instead of one-off colours and sizes.

Photo credits are in `src/assets/photos/CREDITS.md`.

## Where things are

- `src/pages`: one file per page
- `src/components/ui`: reusable parts, such as buttons and cards
- `src/sections`: large page blocks
- `src/data`: dishes, photos, restaurant name and navigation links
- `src/styles/tokens.css`: colours, type, spacing and shapes
- `src/styles/tones.css`: how colours adapt to dark and pale sections
- `src/routes.tsx`: connects web addresses to pages
- `netlify.toml`: Netlify build settings

Built with React, Vite, TypeScript, Tailwind CSS, Motion and React Router.
