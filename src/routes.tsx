import { Suspense, useEffect, useRef, type ComponentType } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import type { LegalKind } from '@/legal/content';

export interface Pages {
  Home: ComponentType;
  LegalIndex: ComponentType;
  LegalPage: ComponentType<{ kind: LegalKind }>;
  NotFound: ComponentType;
}

/** After a client-side route change: back to the top, focus on the new page's main landmark. */
function RouteFocus() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);
  return null;
}

/** The routes, shared by the browser (lazy legal pages) and the prerender step (everything eager). */
export function AppRoutes({ pages: P }: { pages: Pages }) {
  return (
    <>
      <RouteFocus />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<P.Home />} />
          <Route path="/legal" element={<P.LegalIndex />} />
          {/* Canonical per-app document URLs, e.g. /block-destroy/privacy */}
          <Route path="/:appSlug/privacy" element={<P.LegalPage kind="privacy" />} />
          <Route path="/:appSlug/terms" element={<P.LegalPage kind="terms" />} />
          <Route path="/:appSlug/support" element={<P.LegalPage kind="support" />} />
          {/* Older published URLs: Play Console and AdMob may still point here */}
          <Route path="/privacy/:appSlug" element={<P.LegalPage kind="privacy" />} />
          <Route path="/terms/:appSlug" element={<P.LegalPage kind="terms" />} />
          <Route path="*" element={<P.NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}
