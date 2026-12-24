# Ashlar: SULQEN restaurant demo

Premium restaurant website demonstration built by SULQEN Creative Technology Studio. Ashlar is a fictional modern wood-fire restaurant.

**Status:** Stage 1, foundation. The page designs are still to come.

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

## Where things are

- `src/pages`: one file per page
- `src/components`: reusable parts
- `src/data`: restaurant name and navigation links
- `src/styles/index.css`: colours and fonts
- `src/routes.tsx`: connects web addresses to pages
- `netlify.toml`: Netlify build settings

Built with React, Vite, TypeScript, Tailwind CSS, Motion and React Router.
