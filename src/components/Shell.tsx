import type { ReactNode } from 'react';
import { Nav } from './Nav';
import { Footer } from './Footer';

/** Every page: the bar, one main landmark (the skip link's target), the footer. */
export function Shell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className={className}>
        {children}
      </main>
      <Footer />
    </>
  );
}
