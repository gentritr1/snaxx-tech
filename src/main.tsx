import { StrictMode, lazy } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './index.css';
import { AppRoutes, type Pages } from './routes';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

// Lets CSS run the load animation only when the page is live (without JavaScript everything shows at once).
document.documentElement.classList.add('js');

// Legal pages are reached straight from store listings: they load only their own code.
const pages: Pages = {
  Home,
  NotFound,
  LegalIndex: lazy(() => import('./pages/LegalIndex')),
  LegalPage: lazy(() => import('./pages/LegalPage')),
};

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes pages={pages} />
    </BrowserRouter>
  </StrictMode>
);
// Every route is prerendered (src/entry-server.tsx): hydrate it. The dev server serves an empty shell.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
