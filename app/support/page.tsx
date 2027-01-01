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
    a: 'Only when you submit it for grading. Your diary is stored on your phone. When you tap Submit for grading, the entries you submit are sent to us to be graded. After grading we delete the entries themselves unless you turn on “Use my weeks to improve grading”, but the corrections we send back quote them, and we keep those until you delete your account. Entries you don’t submit stay on your phone. If your iPhone backs up to iCloud, the backup includes the app’s data too.',
  },
  {
    q: 'How does grading work?',
    a: 'Once a week, the entries you submit are checked for grammar and vocabulary, and the corrections appear in the app next to that week. The first 2 weeks you submit are graded in full, free, whenever you send them. After that, one day a week is graded free, with the corrections and the kind of each mistake. Goten Pro, a subscription, grades every day and adds an explanation for each mistake, a more natural way to say it and a summary of your week. Grading needs an account with your email address.',
  },
  {
    q: 'How do I cancel or restore Goten Pro?',
    a: 'Cancel it in your iPhone’s Settings, under your name → Subscriptions. Weeks graded while you subscribed keep their full corrections. To get your subscription back on a new phone, sign in and tap Restore purchases under Settings → Account.',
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
