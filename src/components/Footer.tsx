import { STUDIO_EMAIL, products } from '@/config';
import { copy } from '@/content/copy';
import { legalAppNames } from '@/legal/names';
import { Wordmark } from './Logo';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot__top">
        <div className="foot__intro">
          <p>{copy.footer.tagline}</p>
          <p>
            <a className="link" href={`mailto:${STUDIO_EMAIL}`}>
              {STUDIO_EMAIL}
            </a>
          </p>
        </div>
        <nav className="foot__cols" aria-label="Footer">
          <div>
            <h2 className="label">{copy.footer.columns.products}</h2>
            <ul>
              {products.map((p) => (
                <li key={p.id}>
                  <a href={p.href ?? `/#p-${p.id}`} {...(p.href ? external : {})}>
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="label">{copy.footer.columns.studio}</h2>
            <ul>
              {[...copy.nav.links.slice(0, 2), copy.nav.contact].map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="label">{copy.footer.columns.legal}</h2>
            <ul>
              <li>
                <a href="/legal">{copy.footer.legalAll}</a>
              </li>
              {legalAppNames.map((a) => (
                <li key={a.slug}>
                  <a href={`/${a.slug}/privacy`}>{a.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
      <p className="foot__giant" aria-hidden="true">
        <Wordmark />
      </p>
      <div className="foot__base">
        <p>{copy.footer.copyright}</p>
        <p>
          <a className="link" href="#main">
            {copy.footer.top}
          </a>
        </p>
      </div>
    </footer>
  );
}
