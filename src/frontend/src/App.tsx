import { RouterProvider, createRouter, createRootRoute, createRoute } from '@tanstack/react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import GameDetailPage from './pages/GameDetailPage';
import XboxEmbedPage from './pages/XboxEmbedPage';

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const gameDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/game/$id',
  component: GameDetailPage,
});

const xboxRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/xbox',
  component: XboxEmbedPage,
});

const routeTree = rootRoute.addChildren([indexRoute, gameDetailRoute, xboxRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return <RouterProvider router={router} />;
}

export default App;
