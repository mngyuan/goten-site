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

// [{pattern, headers}] from Cloudflare's _headers format: a path line, then
// indented "Name: value" lines. A trailing * matches any rest of the path.
function parseHeaders() {
  const rules = [];
  for (const line of readFileSync(join(OUT, '_headers'), 'utf8').split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) rules.push({pattern: line.trim(), headers: {}});
    else {
      const [name, ...value] = line.trim().split(':');
      rules.at(-1).headers[name] = value.join(':').trim();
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
  for (const {pattern, headers} of parseHeaders()) {
    if (matches(pattern, path)) {
      for (const [name, value] of Object.entries(headers))
        res.setHeader(name, value);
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
