import Image from 'next/image';
import Link from 'next/link';
import { Eyebrow } from './Shared';
import { Arrow } from './Icons';

interface DpdpComplianceSectionProps {
  showLink?: boolean;
  compact?: boolean;
}

const DPDP_PILLARS = [
  {
    title: 'Consent & clear notice',
    body: 'Personal data is handled transparently with clear notice before collection and use.',
  },
  {
    title: 'Children’s safeguards',
    body: 'Designed with content filtering, parental guidance, and age-appropriate protections in mind.',
  },
  {
    title: 'Security & user rights',
    body: 'Built around reasonable security safeguards and straightforward access, correction, or deletion requests.',
  },
];

export default function DpdpComplianceSection({
  showLink = true,
  compact = false,
}: DpdpComplianceSectionProps) {
  if (compact) {
    return (
      <div className="dpdp-inline-card">
        <div className="dpdp-badge-frame is-sm">
          <Image
            src="/images/dpdp-act-badge.png"
            width={76}
            height={76}
            unoptimized
            alt="India Digital Personal Data Protection Act, 2023 badge"
          />
        </div>
        <div className="dpdp-inline-copy">
          <span className="dpdp-kicker">DATA PROTECTION · INDIA</span>
          <h3>Aligned with the DPDP Act, 2023</h3>
          <p>
            PlayNex is designed around the principles of India&apos;s Digital Personal Data Protection Act, 2023 — emphasizing clear notice, purpose-limited data handling, safeguards for children, and user rights over personal data.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="dpdp-section" aria-label="DPDP Act 2023 data protection">
      <div className="wrap">
        <div className="dpdp-card" data-reveal>
          <div className="dpdp-top">
            <div className="dpdp-badge-frame">
              <Image
                src="/images/dpdp-act-badge.png"
                width={116}
                height={116}
                unoptimized
                alt="India Digital Personal Data Protection Act, 2023 badge"
              />
            </div>

            <div className="dpdp-head">
              <Eyebrow>DATA PROTECTION · INDIA</Eyebrow>
              <h2>
                Aligned with the <em>DPDP Act, 2023</em>
              </h2>
              <p>
                Our architecture, connected services, and privacy practices are shaped around India&apos;s Digital Personal Data Protection Act, 2023 — putting user trust, clear notice, and responsible handling of personal data first.
              </p>
              {showLink && (
                <Link href="/privacy" className="text-button">
                  Read our privacy notice <Arrow size={16} />
                </Link>
              )}
            </div>
          </div>

          <div className="dpdp-pillars">
            {DPDP_PILLARS.map((item) => (
              <article className="dpdp-pillar" key={item.title}>
                <span className="dpdp-pillar-dot" aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
