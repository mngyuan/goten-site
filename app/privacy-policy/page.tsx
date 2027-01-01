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
        <li>
          Access device identifiers, apart from the push notification token
          described below
        </li>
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
        submit stay on your device. We use submitted entries to grade them: an
        AI model grades them, and the person who runs Goten may read them to
        check the corrections before they are sent to you.
      </P>
      <P>
        <strong>Improving grading.</strong> If you turn on “Use my weeks to
        improve grading” in the app, we may read the weeks you submit and their
        corrections to check and improve our grading, and we keep the submitted
        entries for that after they are graded. It is off unless you turn it on.
        You can turn it off at any time in Settings: we then stop using your
        weeks and delete the entries we kept. Turning it off doesn’t delete your
        corrections, which quote your entries (see Data Storage).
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
        with Supabase, our database provider. Once a week’s corrections are
        sent, we delete its entries from our database, unless you have chosen to
        keep them to improve grading. Copies on the computer that graded them
        are deleted the same way, or by the next weekly grading if you turn
        keeping off, delete a waiting week or delete your account later. The
        grading tool’s own session logs, which also contain them, are deleted
        after 30 days. The corrections themselves quote every entry you
        submitted, in full and corrected, so they hold the text of your entries.
        We keep them until you delete your account, so you can see them again,
        for example on a new phone. Anthropic, which runs the AI models, keeps
        what we send it as its{' '}
        <A href="https://www.anthropic.com/legal">terms and policies</A>{' '}
        describe.
      </P>
      <P>
        In the app, you can delete a week while it waits to be graded, from that
        week’s Waiting for corrections card, and delete your account with
        everything you have submitted and its corrections under Settings →
        Account. You can also email us at the address below.
      </P>

      <H2>Purchases</H2>
      <P>
        Goten Pro is a subscription, bought through the App Store. Apple
        processes the payment, and we never see your payment details. We use
        RevenueCat to manage subscriptions. The app contacts RevenueCat each
        time it opens, to check whether you subscribe, with a random ID it makes
        on your device and the information any request sends, such as your IP
        address and app and device details. Once you sign in for grading, it
        uses the random ID of your Goten account instead (not your email
        address), so that your subscription follows your account and we know how
        much of each week to grade. RevenueCat also receives your purchases and
        subscription status from Apple. For more information about RevenueCat’s
        data practices, please visit{' '}
        <A href="https://www.revenuecat.com/privacy">revenuecat.com/privacy</A>.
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
          With <A href="https://www.revenuecat.com/privacy">RevenueCat</A>,
          which manages Goten Pro subscriptions, as described under Purchases
        </li>
        <li>
          With Expo and Apple, which deliver push notifications: they receive
          your device’s push token and the notification that your corrections
          are back, not your entries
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
