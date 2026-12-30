// Serves out/ the way Vercel does with this repo's vercel.json, closely enough
// to check the site locally: clean URLs (/support is support.html), unknown
// paths get 404.html with status 404, and the headers in vercel.json apply.
//   npm run build && npm start   →   http://localhost:3000

import {existsSync, readFileSync, statSync} from 'node:fs';
import {createServer} from 'node:http';
import {extname, join, normalize} from 'node:path';

const ROOT = new URL('../', import.meta.url).pathname;
const OUT = join(ROOT, 'out/');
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

// vercel.json's sources here are regexes such as "/(.*)".
const rules = JSON.parse(
  readFileSync(join(ROOT, 'vercel.json'), 'utf8'),
).headers.map(({source, headers}) => ({
  source: new RegExp(`^${source}$`),
  headers,
}));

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
  // cleanUrls: Vercel redirects /support.html to /support.
  if (path.endsWith('.html')) {
    res.writeHead(308, {Location: path.slice(0, -5).replace(/\/index$/, '/')});
    return res.end();
  }
  for (const {source, headers} of rules) {
    if (!source.test(path)) continue;
    for (const {key, value} of headers) res.setHeader(key, value);
  }
  const file = resolve(path);
  res.statusCode = file ? 200 : 404;
  const served = file ?? join(OUT, '404.html');
  res.setHeader(
    'Content-Type',
    TYPES[extname(served)] ?? 'application/octet-stream',
  );
  res.end(readFileSync(served));
}).listen(PORT, () => console.log(`Serving out/ on http://localhost:${PORT}`));
