import type {Metadata} from 'next';
import Footer from '@/components/Footer';
import StoreBadges from '@/components/StoreBadges';

export const metadata: Metadata = {alternates: {canonical: '/'}};

// Each block rises in after the one above it: .rise in globals.css, delayed by
// --step.
export default function Home() {
  return (
    <>
      <main className="flex grow flex-col items-center justify-center gap-10 px-6 py-12 text-center sm:py-20">
        {/* biome-ignore lint/performance/noImgElement: static export, no image optimisation */}
        <img
          src="/goten-icon.png"
          alt="Goten (五点) app icon"
          width={1024}
          height={1024}
          className="rise [--step:0] logo w-[min(62vw,300px)]"
        />
        <div className="flex max-w-xl flex-col items-center gap-4">
          <h1 className="rise [--step:1] text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Write 5 things you did every day to learn Japanese
          </h1>
          <p className="rise [--step:2] text-lg text-muted text-balance sm:text-xl">
            and have your grammar and vocabulary graded, too
            <span aria-hidden="true">*</span>
          </p>
        </div>
        <p className="rise [--step:3] text-sm text-muted">
          <span aria-hidden="true">*</span>The first 2 weeks you submit are
          graded in full. After that, one day a week is graded free, or every
          day with Goten Pro.
        </p>
        <StoreBadges className="rise [--step:4]" />
      </main>
      <Footer current="/" />
    </>
  );
}
