import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter, matchRoutes } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { findPage } from './data/pages.ts'
import { routes } from './routes.tsx'
import './styles/index.css'

/** Downloads the code of the page being opened, before it takes over. */
async function loadOpeningPage() {
  const matches = matchRoutes(routes, window.location) ?? []
  await Promise.all(
    matches.map(async ({ route }) => {
      if (typeof route.lazy !== 'function') return
      Object.assign(route, await route.lazy(), { lazy: undefined })
    }),
  )
}

async function start(root: HTMLElement) {
  // If this fails, the router tries again and shows the error page if needed.
  await loadOpeningPage().catch(() => {})

  const app = (
    <StrictMode>
      <RouterProvider router={createBrowserRouter(routes)} />
    </StrictMode>
  )

  // Bring the ready-made HTML to life when it matches what React would draw.
  // It doesn't during development, or when returning to a half-made booking.
  const history = window.history.state as { usr?: unknown } | null
  const ready = root.dataset.page === findPage(window.location.pathname).path
  if (ready && !history?.usr) {
    hydrateRoot(root, app)
  } else {
    root.replaceChildren()
    createRoot(root).render(app)
  }
}

const root = document.getElementById('root')
if (!root) throw new Error('index.html is missing the #root element')
void start(root)
