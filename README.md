# goten.mngyuan.com

The website for [Goten](https://github.com/mngyuan/goten): a home page,
`/support` and `/privacy-policy`, which the App Store and Google Play ask for.
A Next.js static export, laid out like the Shokken and London Cycling
Companion sites, hosted on Vercel.

```bash
npm install
npm run dev                  # http://localhost:3000, live reload
npm run build && npm start   # the built site in out/, served with vercel.json's headers
npm run lint && npm run typecheck
```

- **Store links, support email:** `site.config.ts`. A badge shows only while
  its store link is filled in.
- **Privacy policy:** `app/privacy-policy/page.tsx`, in the wording of the
  owner's other app policies (Shokken, London Cycling Companion). It covers
  grading as planned in mngyuan/goten#19 (an email account, and entries sent
  only when the learner submits them) and the on-device model's download from
  Hugging Face, and Goten Pro through RevenueCat (mngyuan/goten#42). Update
  it, and its date, when the on-device model is removed, or when grading or
  purchases change from that.
- **Headers:** `vercel.json` sets the fixed security headers. The build then
  puts a Content-Security-Policy in a `<meta>` tag on each page, with hashes
  of that page's inline scripts (`scripts/csp-meta.mjs`), so nothing inline
  runs unless Next put it there.

## Vercel

`vercel.json` sets the build, so import the repo with its defaults: framework
"Other", build command `npm run build`, output directory `out`, clean URLs.
Then add the domain `goten.mngyuan.com` and point its DNS at Vercel.
