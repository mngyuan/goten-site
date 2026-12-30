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

const LAST_UPDATED = 'December 29, 2026';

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
  const operator = siteConfig.operator || '[publisher name to come]';
  return (
    <ContentPage path="/privacy-policy">
      <h1 className="mb-2 text-3xl font-bold">Privacy Policy</h1>
      <p className="mb-8 text-sm text-muted">Last updated: {LAST_UPDATED}</p>

      <P>
        This policy explains how the Goten (五点) app for iOS and Android
        handles your information. Goten is published by {operator}, an
        individual developer (sole trader) in the United Kingdom, referred to
        here as “we” or “us”.
      </P>

      <H2>Information We Collect</H2>
      <P>
        We don’t collect any personal information. Goten has no accounts: you
        never sign up or give us your name or email address. The app does not:
      </P>
      <UL>
        <li>
          Send your diary entries, or anything you type, to us or anyone else
        </li>
        <li>Use your location, contacts, calendar, microphone or camera</li>
        <li>Access your device’s advertising identifier</li>
        <li>Enable communication between users</li>
      </UL>
      <P>
        <strong>The AI runs on your phone.</strong> When you ask Goten about
        your Japanese, the answer comes from an AI model (Qwen 3) running on
        your device. Your diary entries, your questions and the model’s replies
        are processed on the device and are never sent anywhere.
      </P>
      <P>
        <strong>Downloading the model.</strong> The first time you open the app,
        it downloads the model files (about 1.3 to 1.5 GB) from{' '}
        <A href="https://huggingface.co">Hugging Face</A>, where they are
        published by Software Mansion, the makers of the library Goten uses to
        run the model. Two third parties see this download:
      </P>
      <UL>
        <li>
          <strong>Hugging Face</strong> receives the ordinary information any
          download sends, such as your IP address, the time and the files
          requested. See{' '}
          <A href="https://huggingface.co/privacy">
            Hugging Face’s privacy policy
          </A>
          .
        </li>
        <li>
          <strong>Software Mansion</strong> receives an anonymous record of the
          download: the model’s name, the country or region from your device’s
          language settings, whether the device is iOS or Android, whether it is
          a simulator, and the library’s version. Like any request, it also
          carries your IP address. It contains nothing you write. See{' '}
          <A href="https://swmansion.com/privacy/policy/">
            Software Mansion’s privacy policy
          </A>
          .
        </li>
      </UL>
      <P>
        The model is then kept on your device and isn’t downloaded again unless
        an app update needs a new version of it.
      </P>

      <H2>Data Storage</H2>
      <P>
        Your diary entries and settings are stored in the app’s storage on your
        device. We have no copy of them, so we can’t recover them for you.
        Deleting the app deletes them from the device.
      </P>
      <P>
        If you back up your iPhone with iCloud, the backup includes Goten’s
        data. Android’s Google backup may include it too, though at the moment
        it usually doesn’t, so don’t rely on it to restore your diary. These
        backups are kept by Apple or Google under their own privacy policies,
        and we can’t access them.
      </P>
      <P>
        The nightly diary reminder, if you turn it on, is scheduled on your
        device. No notification server is involved.
      </P>

      <H2>Purchases</H2>
      <P>
        The app has no in-app purchases at the moment. If we add them, we will
        update this policy first to explain what information the purchase
        provider receives.
      </P>

      <H2>Ads and Analytics</H2>
      <P>
        Goten contains no advertisements and no analytics or crash-reporting
        services. The only usage information that leaves your device is the
        anonymous model download record described above.
      </P>

      <H2>Information Sharing</H2>
      <P>
        We don’t receive your information, so we have none to sell or share. The
        only third parties the app contacts are Hugging Face and Software
        Mansion, when it downloads the model, as described above. If we ever did
        hold information about you, we would only disclose it:
      </P>
      <UL>
        <li>As required by law or in response to valid legal process</li>
        <li>To protect our rights, property or safety</li>
      </UL>

      <H2>Security</H2>
      <P>
        Your diary stays on your device, protected by your device’s own security
        such as its passcode. The model is downloaded over an encrypted (HTTPS)
        connection.
      </P>

      <H2>Children’s Privacy</H2>
      <P>
        Goten is not directed at children under 13, and we don’t knowingly
        collect information from them. The app collects no personal information
        from anyone.
      </P>

      <H2>Changes to This Policy</H2>
      <P>
        We may update this policy from time to time, for example when the app
        gains a feature that sends data off your device. Changes will be posted
        on this page with a new “Last updated” date.
      </P>

      <H2>Contact Us</H2>
      <p>
        If you have questions about this policy, email us at{' '}
        <A href={supportMailto}>{siteConfig.supportEmail}</A>.
      </p>
    </ContentPage>
  );
}
