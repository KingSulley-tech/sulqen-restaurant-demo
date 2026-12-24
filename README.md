# Ashlar: SULQEN restaurant demo

A restaurant website designed and built by SULQEN, Creative Technology Studio, as a portfolio demonstration.

**Ashlar is fictional.** The restaurant, its chef, story, menu, prices, opening hours, address, phone number, email and the review on the homepage were written for this project. Social accounts are placeholders. The reservation form is a demonstration: it checks what you type and shows a confirmation, but nothing is sent, saved or booked.

## Pages

| Address          | Page                                      |
| ---------------- | ----------------------------------------- |
| `/`              | Homepage                                  |
| `/menu`          | Menu, filtered by course and dietary need |
| `/story`         | Our Story                                 |
| `/reservations`  | Demonstration reservation form            |
| `/design-system` | Guide to colours, type and components     |

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.22 or newer.

```bash
npm install
npm run dev
```

Then open the address shown in the terminal, usually http://localhost:5173.

| Command           | What it does                                       |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Runs the site and updates it as you edit           |
| `npm run check`   | Runs the formatting, lint, test and build checks   |
| `npm run build`   | Creates the finished website in `dist`             |
| `npm run preview` | Shows the finished website locally, after building |
| `npm run format`  | Tidies the code layout                             |

## Put it online with Netlify

The settings are already in `netlify.toml`, so there is nothing to fill in.

1. In Netlify, choose **Add new project**, then **Import an existing project**.
2. Connect GitHub and pick this repository.
3. Choose the branch to publish. Leave the build settings as they are.
4. Deploy. Netlify runs `npm run check` first and stops if a test fails, so a broken version never replaces a working one.

Each later push to that branch updates the site. To undo a release, open **Deploys**, pick an earlier one and publish it.

No passwords or keys are needed. Netlify supplies the site's address in a variable called `URL`, which the build uses for share images, structured data and, when search is allowed, the sitemap. After changing to your own domain, deploy once more so those pick it up. To see them locally, run `URL=https://example.com npm run build`.

## Put it online with Cloudflare Workers

This is a second option. The Netlify setup keeps working either way. Button names may differ slightly.

1. In Cloudflare, open **Workers & Pages** and choose **Create application**.
2. Choose GitHub and pick this repository.
3. Enter these settings:
   - Worker name: `ashlar`, the same as in `wrangler.jsonc`
   - Production branch: `main`
   - Build command: `npm run check`
   - Deploy command: `npx wrangler deploy`
4. Add a **build variable** called `URL` with the value `https://ashlar.sulqen.workers.dev`. Shared links need it to show their picture. If the form has no place for it, deploy first, add it under **Settings > Build > Build variables and secrets**, then deploy again. The other **Variables and Secrets** section doesn't reach the build.
5. Deploy. If a test fails, nothing goes online.

If the address changes, update `URL` and deploy again.

Cloudflare doesn't read the security and caching headers in `netlify.toml`, so the build adds the same ones from `scripts/cloudflare-headers.js`. Change both files together. A test fails if they differ.

## Search engines

For now the site asks Google and other search engines not to list it. Anyone with the link can still open and share it. To allow listing later, set `listedInSearch` to `true` in `src/data/pages.ts` and deploy again. That also creates the sitemap.

## How it works

`npm run build` makes every page its own HTML file, so pages appear before JavaScript has loaded and search engines can read them. React then takes over in the browser. `scripts/prerender.js` does this.

- `src/pages`: one file per page
- `src/sections`: large page blocks
- `src/components/ui`: reusable parts, such as buttons and cards
- `src/data`: dishes, photos, restaurant details and booking rules
- `src/data/pages.ts`: titles and descriptions for search and shared links
- `src/data/structured-data.ts`: details for search engines
- `src/styles/tokens.css`: colours, type, spacing and shapes
- `src/styles/tones.css`: how colours adapt to dark and pale sections
- `src/routes.tsx`: connects web addresses to pages
- `netlify.toml`: Netlify build and security settings
- `wrangler.jsonc`: Cloudflare settings
- `scripts/cloudflare-headers.js`: the same security settings for Cloudflare

To add a page, add it to `src/routes.tsx` and `src/data/pages.ts`, and to the list at the top of `scripts/prerender.js`.

## Design system

The idea comes from the name: ashlar is stone cut square and laid with fine joints.

- Blocks and photos are square. Only controls have a 2px radius.
- Ember marks actions, the current page and errors. It is never decoration.
- Depth comes from tone. The one shadow is for floating layers.
- Use tokens and tones instead of one-off colours and sizes.

## Using it for a real restaurant

Replace the details in `src/data`, connect the reservation form to a booking service, allow that service in the `Content-Security-Policy` in `netlify.toml` and `scripts/cloudflare-headers.js`, and remove the demonstration notices. The site also needs a privacy notice once it collects personal details.

## Credits

Photos are from Pexels and listed in `src/assets/photos/CREDITS.md`. The typefaces are Newsreader and Instrument Sans, under the licence in `src/assets/fonts/OFL.txt`. Built with React, Vite, TypeScript, Tailwind CSS and React Router.
