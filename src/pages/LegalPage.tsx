import { useParams } from 'react-router';
import { Shell } from '@/components/Shell';
import { copy } from '@/content/copy';
import { getAppLegal, KIND_TITLES, legalKindsFor, type LegalKind } from '@/legal/content';
import { usePageMeta } from '@/lib/meta';
import { legalMeta, NOT_FOUND_META } from '@/seo';
import NotFound from './NotFound';

export default function LegalPage({ kind }: { kind: LegalKind }) {
  const { appSlug } = useParams<{ appSlug: string }>();
  const found = getAppLegal(appSlug);
  // An app without a support document has no support page.
  const app = kind === 'support' && !found?.support ? undefined : found;
  usePageMeta(app ? legalMeta(app, kind) : NOT_FOUND_META);
  if (!app) return <NotFound />;

  const sections = kind === 'privacy' ? app.privacy : kind === 'terms' ? app.terms : (app.support ?? []);
  // Privacy questions and support requests go to different inboxes.
  const email =
    kind === 'privacy'
      ? (app.privacyEmail ?? app.contactEmail)
      : kind === 'support'
        ? (app.supportEmail ?? app.contactEmail)
        : app.contactEmail;
  const title = `${app.appName} ${KIND_TITLES[kind]}`;

  return (
    <Shell className="legal">
      <header className="legal__hero legal__hero--doc">
        <p className="label">
          <a className="link" href="/legal">
            {copy.legal.back}
          </a>
        </p>
        <h1 className="d legal__title legal__title--doc">{title}</h1>
        <p className="legal__summary">
          {app.summary}
          <span className="legal__updated">
            {copy.legal.updated}: {app.lastUpdated ?? app.effectiveDate}
          </span>
        </p>
        <nav className="legal__tabs" aria-label={`${app.appName} documents`}>
          <ul>
            {legalKindsFor(app).map((k) => (
              <li key={k}>
                <a className="pill pill--sm" href={`/${app.slug}/${k}`} aria-current={k === kind ? 'page' : undefined}>
                  {KIND_TITLES[k]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="doc">
        <details className="doc__toc doc__toc--mobile">
          <summary>{copy.legal.onThisPage}</summary>
          <nav aria-label={`${KIND_TITLES[kind]} contents`}>
            <ul>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        </details>
        <aside className="doc__toc doc__toc--side" aria-label={`${KIND_TITLES[kind]} contents`}>
          <p className="label">{copy.legal.onThisPage}</p>
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ul>
        </aside>
        <article className="doc__body">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="doc__section">
              <h2>{s.title}</h2>
              {s.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
              {s.list && (
                <ul className="doc__list">
                  {s.list.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
              {s.links && (
                <ul className="doc__links">
                  {s.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer">
                        {l.label}
                        <span aria-hidden="true"> ↗</span>
                      </a>
                      <span>{l.description}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <aside className="doc__contact">
            <p className="doc__contact-q">{copy.legal.questions}</p>
            <a className="btn" href={`mailto:${email}`}>
              {email}
            </a>
          </aside>
        </article>
      </div>
    </Shell>
  );
}
