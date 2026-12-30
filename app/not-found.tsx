import Link from 'next/link';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <main className="flex grow flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-3xl font-semibold">Page not found</h1>
        <Link href="/" className="text-accent underline underline-offset-2">
          Go to the home page
        </Link>
      </main>
      <Footer current="" />
    </>
  );
}
