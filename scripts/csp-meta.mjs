// Runs after `next build`. Next's static pages carry inline <script> tags (the
// page data React hydrates from), which a strict Content-Security-Policy would
// block. Rather than allow every inline script, this hashes each built page's
// inline scripts and puts a CSP allowing exactly those in a <meta> tag at the
// top of that page's <head>, ahead of every script.
//
// A meta tag rather than a header because Vercel reads vercel.json before the
// build, so it can't carry hashes of what the build writes. A meta CSP can't
// set frame-ancestors; X-Frame-Options: DENY in vercel.json covers framing.

import {createHash} from 'node:crypto';
import {readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join, relative} from 'node:path';

const OUT = new URL('../out/', import.meta.url).pathname;

function htmlFiles(dir) {
  return readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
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
  ].join('; ');
}

const files = htmlFiles(OUT);
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  if (!html.includes('<head>')) {
    console.error(`${relative(OUT, file)}: no <head> to put the CSP in.`);
    process.exit(1);
  }
  const meta = `<meta http-equiv="Content-Security-Policy" content="${cspFor(html)}"/>`;
  writeFileSync(file, html.replace('<head>', `<head>${meta}`));
}
console.log(`CSP meta tag in ${files.map((f) => relative(OUT, f)).join(', ')}`);
