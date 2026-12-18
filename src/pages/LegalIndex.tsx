import { Shell } from '@/components/Shell';
import { copy } from '@/content/copy';
import { KIND_TITLES, legalAppList, legalKindsFor } from '@/legal/content';
import { usePageMeta } from '@/lib/meta';
import { LEGAL_INDEX_META } from '@/seo';

export default function LegalIndex() {
  usePageMeta(LEGAL_INDEX_META);
  return (
    <Shell className="legal">
      <header className="legal__hero">
        <p className="label">{copy.legal.eyebrow}</p>
        <h1 className="d legal__title">{copy.legal.heading}</h1>
        <p className="legal__intro">{copy.legal.intro}</p>
      </header>
      <ul className="docs">
        {legalAppList.map((app) => (
          <li key={app.slug} className="docs__row">
            <div className="docs__text">
              <h2 className="docs__name">{app.appName}</h2>
              <p className="docs__summary">{app.summary}</p>
            </div>
            <ul className="docs__links" aria-label={`${app.appName} documents`}>
              {legalKindsFor(app).map((k) => (
                <li key={k}>
                  <a className="pill pill--sm" href={`/${app.slug}/${k}`}>
                    {KIND_TITLES[k]}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
