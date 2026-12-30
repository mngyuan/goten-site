import type {Metadata} from 'next';
import ContentPage from '@/components/ContentPage';
import {openGraphFor, siteConfig, supportMailto} from '@/site.config';

export const metadata: Metadata = {
  title: 'Support',
  description: 'Get help with Goten, the Japanese diary app.',
  alternates: {canonical: '/support'},
  openGraph: openGraphFor(
    '/support',
    'Support · Goten',
    'Get help with Goten, the Japanese diary app.',
  ),
};

const faqs = [
  {
    q: 'Does my diary leave my phone?',
    a: 'No. Your diary entries are kept in the app’s storage on your phone and are not sent to us or anyone else. The AI you can ask about your Japanese runs on your phone too. If your iPhone backs up to iCloud, the backup includes the app’s data. On Android, Google’s backup usually doesn’t include it at the moment.',
  },
  {
    q: 'Why does the first launch download a large file?',
    a: 'That is the AI model, Qwen 3, which runs on your phone rather than on a server. It is about 1.3 to 1.5 GB and comes from Hugging Face, once; after that it works offline. Use Wi-Fi for the first launch if you can.',
  },
];

export default function SupportPage() {
  return (
    <ContentPage path="/support">
      <h1 className="mb-4 text-3xl font-bold">Contact support</h1>
      <p className="mb-6">
        Questions, problems or ideas: send us an email and include screenshots
        if they help.
      </p>
      <a
        href={supportMailto}
        className="inline-block rounded-lg bg-foreground px-5 py-2.5 font-medium text-background transition-opacity hover:opacity-85"
      >
        Email support
      </a>
      <p className="mt-4 text-muted">
        Or write to{' '}
        <span className="font-medium text-foreground select-all">
          {siteConfig.supportEmail}
        </span>
      </p>

      <h2 className="mt-12 mb-4 text-2xl font-semibold">Questions</h2>
      <dl className="flex flex-col gap-6">
        {faqs.map(({q, a}) => (
          <div key={q}>
            <dt className="mb-1 font-semibold">{q}</dt>
            <dd>{a}</dd>
          </div>
        ))}
      </dl>
    </ContentPage>
  );
}
