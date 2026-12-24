import type { RouteObject } from 'react-router'
import { RootLayout } from './components/layout/RootLayout.tsx'
import { ErrorPage } from './pages/ErrorPage.tsx'
import { HomePage } from './pages/HomePage.tsx'
import { NotFoundPage } from './pages/NotFoundPage.tsx'

/**
 * Connects each web address to its page. Home loads immediately; the pages
 * marked "lazy" are downloaded only when needed, keeping the first visit fast.
 */
export const routes: RouteObject[] = [
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    HydrateFallback: () => null,
    children: [
      { index: true, Component: HomePage },
      {
        path: 'menu',
        lazy: async () => ({
          Component: (await import('./pages/MenuPage.tsx')).MenuPage,
        }),
      },
      {
        path: 'story',
        lazy: async () => ({
          Component: (await import('./pages/StoryPage.tsx')).StoryPage,
        }),
      },
      {
        path: 'reservations',
        lazy: async () => ({
          Component: (await import('./pages/ReservationsPage.tsx'))
            .ReservationsPage,
        }),
      },
      {
        path: 'design-system',
        lazy: async () => ({
          Component: (await import('./pages/DesignSystemPage.tsx'))
            .DesignSystemPage,
        }),
      },
      { path: '*', Component: NotFoundPage },
    ],
  },
]
