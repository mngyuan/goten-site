import type {Metadata} from 'next';
import ContentPage from '@/components/ContentPage';
import {openGraphFor, siteConfig, supportMailto} from '@/site.config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How the Goten app handles your information.',
  alternates: {canonical: '/privacy-policy'},
  openGraph: openGraphFor(
    '/privacy-policy',
    'Privacy Policy · Goten',
    'How the Goten app handles your information.',
  ),
};

const LAST_UPDATED = 'December 31, 2026';

function H2({children}: {children: React.ReactNode}) {
  return <h2 className="mt-10 mb-3 text-2xl font-semibold">{children}</h2>;
}

function P({children}: {children: React.ReactNode}) {
  return <p className="mb-4">{children}</p>;
}

function UL({children}: {children: React.ReactNode}) {
  return (
    <ul className="mb-4 ml-5 flex list-disc flex-col gap-1">{children}</ul>
  );
}

function A({href, children}: {href: string; children: React.ReactNode}) {
  return (
    <a href={href} className="text-accent underline underline-offset-2">
      {children}
    </a>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <ContentPage path="/privacy-policy">
      <h1 className="mb-2 text-3xl font-bold">Privacy Policy</h1>
      <p className="mb-8 text-sm text-muted">Last updated: {LAST_UPDATED}</p>

      <H2>Information We Collect</H2>
      <P>
        Goten does not collect any personally identifiable information unless
        you sign up for grading. The app does not:
      </P>
      <UL>
        <li>Track location data</li>
        <li>Access device identifiers</li>
        <li>Enable communication between users</li>
        <li>
          Send your diary entries anywhere unless you submit them for grading
        </li>
      </UL>
      <P>
        <strong>Grading.</strong> Grading is optional. If you sign up for it, we
        collect:
      </P>
      <UL>
        <li>Your email address, to create your account and sign you in</li>
        <li>
          The diary entries you submit for grading, and the corrections we send
          back to you
        </li>
        <li>
          A push notification token for your device, if you allow notifications,
          to tell you when your corrections are back
        </li>
      </UL>
      <P>
        Nothing is sent until you tap Submit for grading. Entries you don’t
        submit stay on your device. We use submitted entries to grade them.
      </P>
      <P>
        <strong>Improving grading.</strong> If you turn on “Keep my weeks to
        improve grading” in the app, we also keep the entries you submit after
        they are graded, and read them to check and improve our grading. It is
        off unless you turn it on. You can turn it off at any time in Settings,
        and we then delete the entries we kept.
      </P>
      <P>
        <strong>AI model download.</strong> The app currently downloads an AI
        model the first time you open it, from Hugging Face. Hugging Face
        receives the information any download sends, such as your IP address and
        the files requested. It receives nothing you write.
      </P>

      <H2>Data Storage</H2>
      <P>
        Goten stores your diary entries and settings locally on your device.
        Unless you submit them for grading, they never leave your device and are
        not transmitted to any servers. If you back up your iPhone with iCloud,
        the backup includes Goten’s data and is kept by Apple.
      </P>
      <P>
        Your account, the entries you submit and their corrections are stored
        with Supabase, our database provider. We delete submitted entries once
        they are graded, unless you have chosen to keep them to improve grading.
        We keep your corrections, which include the sentences they correct, so
        you can see them again, for example on a new phone, until you delete
        your account. You can delete your account and everything you have
        submitted in the app, under Settings, or by emailing us at the address
        below.
      </P>

      <H2>Purchases</H2>
      <P>
        Grading will be part of Goten Pro, a subscription that starts with a
        free trial. Goten has no in-app purchases yet. Before we add them, we
        will update this policy to explain how purchases are processed.
      </P>

      <H2>Ads and Analytics</H2>
      <P>
        Goten contains no advertisements and does not use analytics services to
        track user behavior.
      </P>

      <H2>Information Sharing</H2>
      <P>
        We do not sell or transfer any user information to third parties,
        except:
      </P>
      <UL>
        <li>
          With the services that run grading for us:{' '}
          <A href="https://supabase.com/privacy">Supabase</A>, which stores your
          account and submitted entries, and{' '}
          <A href="https://www.anthropic.com/legal/privacy">Anthropic</A>, whose
          Claude AI models grade them
        </li>
        <li>
          With <A href="https://huggingface.co/privacy">Hugging Face</A>, as
          described for the AI model download above
        </li>
        <li>As required by law or in response to valid legal process</li>
        <li>To protect our rights, property, or safety</li>
        <li>
          In connection with a merger, acquisition, or sale of assets (if
          applicable)
        </li>
      </UL>

      <H2>Security</H2>
      <P>
        Goten is designed with privacy in mind. Your diary stays on your device
        unless you submit it for grading, and everything the app sends goes over
        encrypted (HTTPS) connections. That said, no data transmission or
        storage method can be guaranteed to be completely secure.
      </P>

      <H2>Children’s Privacy</H2>
      <P>
        Goten does not knowingly collect information from children under 13
        years of age.
      </P>

      <H2>User Consent</H2>
      <P>By using Goten, you consent to this privacy policy.</P>

      <H2>Changes to This Policy</H2>
      <P>
        We may update this privacy policy from time to time. Changes will be
        posted on this page with an updated revision date.
      </P>

      <H2>Contact Us</H2>
      <p>
        If you have questions about this privacy policy, please contact us at{' '}
        <A href={supportMailto}>{siteConfig.supportEmail}</A>.
      </p>
    </ContentPage>
  );
}
