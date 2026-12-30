import {siteConfig} from '@/site.config';

// Store badges, each shown only once its link is in site.config.ts.
export default function StoreBadges({className}: {className?: string}) {
  const {appStore, googlePlay} = siteConfig.stores;
  if (!appStore && !googlePlay) return null;
  return (
    <div
      className={`flex flex-row flex-wrap items-center justify-center gap-4 ${className ?? ''}`}
    >
      {appStore && (
        <a href={appStore}>
          {/* biome-ignore lint/performance/noImgElement: static export, no image optimisation */}
          <img
            src="/app-store-badge.svg"
            alt="Download on the App Store"
            width={150}
            height={50}
            className="h-[50px] w-auto"
          />
        </a>
      )}
      {googlePlay && (
        <a href={googlePlay}>
          {/* biome-ignore lint/performance/noImgElement: static export, no image optimisation */}
          <img
            src="/google-play-badge.png"
            alt="Get it on Google Play"
            width={168}
            height={50}
            className="h-[50px] w-auto"
          />
        </a>
      )}
    </div>
  );
}
