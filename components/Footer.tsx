import Link from 'next/link';

const links = [
  {href: '/', label: 'Home'},
  {href: '/privacy-policy', label: 'Privacy Policy'},
  {href: '/support', label: 'Support'},
];

// The same footer on every page, minus a link to the page you're on.
export default function Footer({current}: {current: string}) {
  return (
    <footer className="flex w-full flex-col-reverse items-center gap-3 p-6 text-sm text-muted sm:flex-row sm:justify-between lg:px-16 lg:py-8">
      <div>© {new Date().getFullYear()} Goten</div>
      <nav className="flex flex-row items-center gap-6">
        {links
          .filter((link) => link.href !== current)
          .map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-foreground hover:underline"
            >
              {link.label}
            </Link>
          ))}
      </nav>
    </footer>
  );
}
