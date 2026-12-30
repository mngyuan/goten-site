# goten.mngyuan.com

The Goten website: a home page, `/support` and `/privacy-policy`, which the App
Store and Google Play ask for. A Next.js static export, laid out like the
London Cycling Companion and Shokken sites.

```bash
npm install
npm run dev               # http://localhost:3000, live reload
npm run build && npm start   # the built site in out/, with its _headers applied
```

- **Store links, support email, publisher name:** `site.config.ts`. A badge
  shows once its store link is filled in.
- **Privacy policy:** `app/privacy-policy/page.tsx`. It describes what the app
  does today (no accounts, diary on the device, model downloaded from Hugging
  Face). Update it, and its date, before shipping anything that sends data off
  the phone, such as weekly grading or purchases.
- **Headers:** `public/_headers` holds the fixed security headers. The build
  then appends a Content-Security-Policy per page with hashes of that page's
  inline scripts (`scripts/csp-headers.mjs`), so nothing inline runs unless
  Next put it there.
- **Lint:** `../node_modules/.bin/biome check .` (uses `biome.json` here).

## Cloudflare Pages

| Setting | Value |
| --- | --- |
| Root directory | `website` |
| Build command | `npm run build` |
| Build output directory | `out` |
