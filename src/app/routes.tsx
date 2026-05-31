import { createBrowserRouter } from 'react-router';
import { RootLayout } from './components/layout/RootLayout';
import { HomePage } from './pages/HomePage';
import { BuilderPage } from './pages/BuilderPage';
import { CatalogPage } from './pages/CatalogPage';
import { SavedBuildsPage } from './pages/SavedBuildsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'builder', Component: BuilderPage },
      { path: 'catalog', Component: CatalogPage },
      { path: 'builds', Component: SavedBuildsPage },
    ],
  },
]);
