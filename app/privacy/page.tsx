import type { Metadata } from 'next';
import Link from 'next/link';
import { Eyebrow } from '@/components/Shared';
import DpdpComplianceSection from '@/components/DpdpComplianceSection';

export const metadata: Metadata = {
  alternates: { canonical: '/privacy' },
  title: 'Privacy notice',
  robots: { index: false, follow: false },
};

export default function Privacy() {
  return (
    <main id="main" className="policy-page wrap">
      <Eyebrow>POLICIES / PRIVACY</Eyebrow>
      <h1>
        Your trust
        <br />
        <em>matters to us</em>
      </h1>

      <DpdpComplianceSection compact showLink={false} />

      <div className="policy-banner">
        <strong>Draft privacy notice: requires approval</strong>
        <p>
          The legal entity details, data retention periods, analytics tools, processor list, cross-border disclosures and privacy rights must be completed before launch.
        </p>
      </div>

      <div className="policy-content">
        <h2>Information provided by you</h2>
        <p>
          Where enabled, our website may receive information you submit through contact or ordering forms. The site&apos;s local shopping bag stores product selections in your browser to keep your choices between visits.
        </p>

        <h2>Digital Personal Data Protection (DPDP) Act, 2023</h2>
        <p>
          PlayNex aims to align its data handling practices with India&apos;s Digital Personal Data Protection Act, 2023 — including providing clear notice, limiting data collection to stated purposes, maintaining reasonable security safeguards, protecting children&apos;s data, and honoring data correction or erasure requests where applicable.
        </p>

        <h2>Cookie and analytics choices</h2>
        <p>
          Nonessential analytics or advertising tags should not be activated without appropriate consent controls where required.
        </p>

        <h2>Contact</h2>
        <p>
          For privacy questions, please <Link href="/contact">contact us</Link>.
        </p>
      </div>
    </main>
  );
}
