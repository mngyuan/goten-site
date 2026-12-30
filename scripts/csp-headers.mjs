// Runs after `next build`. Next's static pages carry inline <script> tags (the
// page data React hydrates from), which a strict Content-Security-Policy would
// block. Rather than allow every inline script, this hashes the ones in each
// built page and appends a per-page CSP allowing exactly those to
// out/_headers, which Cloudflare Pages reads.

import {createHash} from 'node:crypto';
import {appendFileSync, readdirSync, readFileSync} from 'node:fs';
import {join, relative} from 'node:path';

const OUT = new URL('../out/', import.meta.url).pathname;

function htmlFiles(dir) {
  return readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

// The URL path Cloudflare serves a built file at: out/support.html is
// /support, out/index.html is /.
function routeOf(file) {
  const path = `/${relative(OUT, file)}`
    .replace(/\.html$/, '')
    .replace(/\/index$/, '/');
  return path === '' ? '/' : path;
}

function cspFor(html) {
  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/g,
  )) {
    if (/\bsrc=/.test(attrs) || body.length === 0) continue;
    hashes.add(
      `'sha256-${createHash('sha256').update(body).digest('base64')}'`,
    );
  }
  return [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(' ')}`.trim(),
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join('; ');
}

const blocks = htmlFiles(OUT)
  .map((file) => ({
    route: routeOf(file),
    csp: cspFor(readFileSync(file, 'utf8')),
  }))
  // 404.html is served at whatever path was missing, so no rule can name it;
  // _not-found is Next's copy of the same page.
  .filter(({route}) => route !== '/404' && !route.startsWith('/_not-found'))
  .sort((a, b) => a.route.localeCompare(b.route));

appendFileSync(
  join(OUT, '_headers'),
  `\n# Added by scripts/csp-headers.mjs\n${blocks
    .map(({route, csp}) => `${route}\n  Content-Security-Policy: ${csp}\n`)
    .join('')}`,
);

for (const {route, csp} of blocks) {
  console.log(`CSP ${route}: ${csp.length} chars`);
}
