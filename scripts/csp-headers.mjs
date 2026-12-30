// Runs after `next build`. Next's static pages carry inline <script> tags (the
// page data React hydrates from), which a strict Content-Security-Policy would
// block. Rather than allow every inline script, this hashes each built page's
// inline scripts and appends a CSP allowing exactly those to out/_headers,
// which Cloudflare Pages reads.
//
// The 404 page is served at whatever path was missing, so its CSP goes on /*.
// Each other page then detaches that header (`! Name`) and sets its own:
// Cloudflare would otherwise join the two values with a comma, which browsers
// read as two policies that must both pass. Rules apply in file order, so /*
// comes first.

import {createHash} from 'node:crypto';
import {appendFileSync, readdirSync, readFileSync} from 'node:fs';
import {join, relative} from 'node:path';

const OUT = new URL('../out/', import.meta.url).pathname;
// Cloudflare Pages ignores _headers lines longer than this.
const MAX_LINE = 2000;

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

function cspLine(file) {
  const hashes = new Set();
  for (const [, attrs, body] of readFileSync(file, 'utf8').matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/g,
  )) {
    if (/\bsrc=/.test(attrs) || body.length === 0) continue;
    hashes.add(
      `'sha256-${createHash('sha256').update(body).digest('base64')}'`,
    );
  }
  const csp = [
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
  const line = `  Content-Security-Policy: ${csp}`;
  if (line.length > MAX_LINE) {
    console.error(
      `${relative(OUT, file)}: CSP line is ${line.length} characters; Cloudflare ignores _headers lines over ${MAX_LINE}.`,
    );
    process.exit(1);
  }
  return line;
}

const pages = htmlFiles(OUT)
  .map((file) => ({route: routeOf(file), file}))
  // _not-found is Next's second copy of the 404 page.
  .filter(({route}) => route !== '/404' && !route.startsWith('/_not-found'))
  .sort((a, b) => a.route.localeCompare(b.route));

const rules = [
  `/*\n${cspLine(join(OUT, '404.html'))}\n`,
  ...pages.map(
    ({route, file}) =>
      `${route}\n  ! Content-Security-Policy\n${cspLine(file)}\n`,
  ),
];
appendFileSync(
  join(OUT, '_headers'),
  `\n# Added by scripts/csp-headers.mjs\n${rules.join('\n')}`,
);
console.log(`CSP for /* (404) and ${pages.map((p) => p.route).join(', ')}`);
