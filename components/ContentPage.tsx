import Footer from '@/components/Footer';

// A text page (support, privacy policy): one card of prose, then the footer.
export default function ContentPage({
  path,
  children,
}: {
  path: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <main className="flex grow justify-center px-4 py-8 sm:px-8 lg:py-24">
        <article className="w-full max-w-3xl rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          {children}
        </article>
      </main>
      <Footer current={path} />
    </>
  );
}
