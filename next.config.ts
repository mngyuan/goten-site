import type {NextConfig} from 'next';

// Fully static: `next build` writes the site to out/, which Cloudflare Pages
// serves as plain files. No server runtime, API routes or middleware.
const nextConfig: NextConfig = {
  output: 'export',
  images: {unoptimized: true},
  // The app's yarn.lock one folder up would otherwise be taken as the root.
  turbopack: {root: import.meta.dirname},
};

export default nextConfig;
