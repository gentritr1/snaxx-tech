// After `vite build` (client, dist/) and `vite build --ssr src/entry-server.tsx`
// (dist-server/): writes every route as static HTML into dist/, then refuses
// any page that would break the Content-Security-Policy in vercel.json
// (script-src 'self', style-src 'self': no inline scripts, no style attributes).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const { prerender } = await import(pathToFileURL(path.join(root, 'dist-server', 'entry-server.js')).href);

const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const problems = [];
let pagesWritten = 0;
for (const { file, body } of prerender(shell)) {
  if (file.endsWith('.html')) {
    pagesWritten++;
    if (/\sstyle="/.test(body)) problems.push(`${file}: a style attribute (blocked by style-src 'self')`);
    for (const m of body.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
      const attrs = m[1];
      if (/type="application\/ld\+json"/.test(attrs)) continue;
      if (!/\ssrc="/.test(attrs) || m[2].trim()) problems.push(`${file}: an inline script (blocked by script-src 'self')`);
    }
    if (!/<div id="root">(<!--\$-->)?<[a-z]/.test(body)) problems.push(`${file}: empty root, the route did not prerender`);
  }
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, body);
}
fs.rmSync(path.join(root, 'dist-server'), { recursive: true, force: true });
if (problems.length) {
  console.error(`prerender: ${problems.length} problem(s)\n  ${[...new Set(problems)].slice(0, 20).join('\n  ')}`);
  process.exit(1);
}
console.log(`prerender: ${pagesWritten} pages written, CSP-safe`);
