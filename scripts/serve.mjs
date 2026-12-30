// Serves out/ the way Cloudflare Pages does, closely enough to check the site
// locally: /support is support.html, unknown paths get 404.html, and the
// headers in out/_headers (CSP included) are applied.
//   npm run build && npm start   →   http://localhost:3000

import {existsSync, readFileSync, statSync} from 'node:fs';
import {createServer} from 'node:http';
import {extname, join, normalize} from 'node:path';

const OUT = new URL('../out/', import.meta.url).pathname;
const PORT = Number(process.env.PORT ?? 3000);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
};

// [{pattern, ops}] from Cloudflare's _headers format: a path line, then
// indented "Name: value" lines, or "! Name" to drop what an earlier rule set
// (value null). A trailing * matches any rest of the path.
function parseHeaders() {
  const rules = [];
  for (const line of readFileSync(join(OUT, '_headers'), 'utf8').split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) rules.push({pattern: line.trim(), ops: []});
    else if (line.trim().startsWith('! ')) {
      rules.at(-1).ops.push([line.trim().slice(2), null]);
    } else {
      const [name, ...value] = line.trim().split(':');
      rules.at(-1).ops.push([name, value.join(':').trim()]);
    }
  }
  return rules;
}

const matches = (pattern, path) =>
  pattern.endsWith('*')
    ? path.startsWith(pattern.slice(0, -1))
    : pattern === path;

function resolve(path) {
  const base = normalize(join(OUT, path));
  if (!base.startsWith(OUT)) return null;
  for (const file of [base, `${base}.html`, join(base, 'index.html')]) {
    if (existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = resolve(path);
  // Applied in file order; a header set twice is joined with a comma, as
  // Cloudflare does.
  for (const {pattern, ops} of parseHeaders()) {
    if (!matches(pattern, path)) continue;
    for (const [name, value] of ops) {
      const prior = res.getHeader(name);
      if (value === null) res.removeHeader(name);
      else res.setHeader(name, prior ? `${prior}, ${value}` : value);
    }
  }
  res.statusCode = file ? 200 : 404;
  const served = file ?? join(OUT, '404.html');
  res.setHeader(
    'Content-Type',
    TYPES[extname(served)] ?? 'application/octet-stream',
  );
  res.end(readFileSync(served));
}).listen(PORT, () => console.log(`Serving out/ on http://localhost:${PORT}`));
