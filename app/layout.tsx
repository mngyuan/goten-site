import type {Metadata, Viewport} from 'next';
import {siteConfig} from '@/site.config';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} (${siteConfig.nameJa})`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    title: `${siteConfig.name} (${siteConfig.nameJa})`,
    description: siteConfig.description,
    images: [{url: '/goten-icon.png', width: 1024, height: 1024}],
  },
  twitter: {card: 'summary'},
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    {media: '(prefers-color-scheme: light)', color: '#f3f8f2'},
    {media: '(prefers-color-scheme: dark)', color: '#0d160f'},
  ],
};

export default function RootLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <div className="flex min-h-dvh flex-col">{children}</div>
      </body>
    </html>
  );
}
