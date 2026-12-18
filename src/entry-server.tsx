// Prerender: every route becomes a static HTML file with its own <head> and its
// full content, so crawlers, link previews, store reviewers and visitors without
// JavaScript get the real page, and the strict CSP in vercel.json holds (no
// inline scripts, no style attributes). Built with `vite build --ssr` and run by
// scripts/prerender.mjs after the client build.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { AppRoutes, type Pages } from './routes';
import Home from './pages/Home';
import LegalIndex from './pages/LegalIndex';
import LegalPage from './pages/LegalPage';
import NotFound from './pages/NotFound';
import { STUDIO_EMAIL, products } from './config';
import { LEGACY_SLUGS, legalAppList, legalApps, legalKindsFor } from './legal/content';
import { legalAppNames } from './legal/names';
import { HOME_META, LEGAL_INDEX_META, NOT_FOUND_META, SITE_URL, legalMeta, type PageMeta } from './seo';

const pages: Pages = { Home, LegalIndex, LegalPage, NotFound };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes pages={pages} />
    </StaticRouter>,
  );
}

function setHead(shell: string, meta: PageMeta, extraHead = ''): string {
  const url = SITE_URL + meta.path;
  return shell
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`)
    .replace('</head>', `${meta.noindex ? '    <meta name="robots" content="noindex" />\n' : ''}${extraHead}  </head>`);
}

function page(shell: string, url: string, meta: PageMeta, extraHead = ''): string {
  return setHead(shell, meta, extraHead).replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`);
}

function homeJsonLd(): string {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Snaxx Tech', url: `${SITE_URL}/`, logo: `${SITE_URL}/icon-512.png`, email: STUDIO_EMAIL },
      { '@type': 'WebSite', name: 'Snaxx Tech', url: `${SITE_URL}/`, publisher: { '@id': `${SITE_URL}/#org` } },
      ...products
        .filter((p) => p.href)
        .map((p) => {
          const play = p.href!.includes('play.google.com');
          const game = Boolean(p.legalSlug) || p.id === 'fjale';
          return {
            '@type': play ? 'MobileApplication' : 'WebApplication',
            name: p.name,
            applicationCategory: game ? 'GameApplication' : 'BusinessApplication',
            operatingSystem: play ? 'Android' : 'Any',
            url: p.href,
            description: `${p.line} ${p.facts.map((f) => f.value).join('. ')}.`,
            publisher: { '@id': `${SITE_URL}/#org` },
          };
        }),
    ],
  };
  return `    <script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n`;
}

export interface Output {
  file: string;
  body: string;
}

/** Every file the site serves besides the client bundle: one HTML file per route, robots.txt, sitemap.xml. */
export function prerender(shell: string): Output[] {
  // The footer's list of legal apps must match the documents.
  const names = legalAppNames.map((a) => a.slug).sort().join();
  const docs = legalAppList.map((a) => a.slug).sort().join();
  if (names !== docs) throw new Error(`src/legal/names.ts (${names}) does not match src/legal/content.ts (${docs})`);

  const out: Output[] = [];
  const write = (route: string, body: string) => out.push({ file: route === '/' ? 'index.html' : `${route.slice(1)}.html`, body });

  write('/', page(shell, '/', HOME_META, homeJsonLd()));
  write('/legal', page(shell, '/legal', LEGAL_INDEX_META));
  write('/404', page(shell, '/404', NOT_FOUND_META));

  const sitemap: { loc: string; lastmod?: string }[] = [{ loc: '/' }, { loc: '/legal' }];
  for (const app of legalAppList) {
    for (const kind of legalKindsFor(app)) {
      const meta = legalMeta(app, kind);
      write(meta.path, page(shell, meta.path, meta));
      // Older URLs still resolve; their canonical points at the new one.
      if (kind !== 'support') write(`/${kind}/${app.slug}`, page(shell, `/${kind}/${app.slug}`, meta));
      const updated = new Date(`${app.lastUpdated ?? app.effectiveDate} UTC`);
      sitemap.push({ loc: meta.path, lastmod: Number.isNaN(+updated) ? undefined : updated.toISOString().slice(0, 10) });
    }
  }
  for (const [legacy, target] of Object.entries(LEGACY_SLUGS)) {
    const app = legalApps[target];
    for (const kind of legalKindsFor(app)) {
      const meta = legalMeta(app, kind);
      write(`/${legacy}/${kind}`, page(shell, `/${legacy}/${kind}`, meta));
      if (kind !== 'support') write(`/${kind}/${legacy}`, page(shell, `/${kind}/${legacy}`, meta));
    }
  }

  out.push({ file: 'robots.txt', body: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n` });
  out.push({
    file: 'sitemap.xml',
    body: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap
      .map((u) => `  <url><loc>${SITE_URL}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
      .join('\n')}\n</urlset>\n`,
  });
  return out;
}
