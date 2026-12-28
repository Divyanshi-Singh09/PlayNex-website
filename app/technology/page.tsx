import type { Metadata } from 'next';
import Link from 'next/link';
import { Eyebrow, BottomCTA } from '@/components/Shared';
import { Arrow, Wave, Shield, Heart } from '@/components/Icons';
import DpdpComplianceSection from '@/components/DpdpComplianceSection';

export const metadata: Metadata = {
  alternates: { canonical: '/technology' },
  title: 'About the technology',
  description:
    'From a question to a reply: how PlayNex listens, transcribes, responds, and speaks alongside character controls, device & cloud services, and web software.',
};

const VOICE_FLOW_STEPS = [
  {
    title: 'Listen',
    description: 'The device captures the child’s speech.',
  },
  {
    title: 'Transcribe',
    description: 'Speech recognition turns the recording into text.',
  },
  {
    title: 'Respond',
    description:
      'The AI service selected by PlayNex generates a reply using the character’s persona and conversation settings.',
  },
  {
    title: 'Speak',
    description: 'Text-to-speech converts the reply into a spoken answer.',
  },
];

const TECH_ARCHITECTURE_BLOCKS = [
  {
    accent: 'bar-teal',
    title: 'Character and content',
    description:
      'PlayNex defines each character’s personality and conversation settings. Content filters help screen material for children.',
  },
  {
    accent: 'bar-blue',
    title: 'Device and cloud services',
    description:
      'Firmware runs on the device. A mobile app connects it to the network. Backend services authenticate the device, manage settings and monitor usage.',
  },
  {
    accent: 'bar-gold',
    title: 'Web application and software',
    description:
      'A software interface (API) lets the web app show the character, its persona and interactions. PlayNex’s software package includes the device interface, source code, documentation and reference code for the approved development team.',
  },
];

export default function Technology() {
  return (
    <main id="main">
      <section className="inner-hero tech-hero">
        <div className="wrap tech-hero-layout">
          <div>
            <Eyebrow light>ABOUT THE TECHNOLOGY</Eyebrow>
            <h1>
              From a question
              <br />
              <em>to a reply</em>
            </h1>
            <p>
              How voice recognition, character personas, device firmware, and cloud services work together inside every PlayNex conversation.
            </p>
            <a href="#how-it-works" className="button button-white">
              See how it works <Arrow size={17} />
            </a>
          </div>
          <div className="tech-scene">
            <div className="tech-orbit or1" />
            <div className="tech-orbit or2" />
            <div className="tech-orbit or3" />
            <div className="tech-center">
              ✳
              <span>
                HUMAN
                <br />
                CONNECTION
              </span>
            </div>
            <div className="tech-tag tag-1">
              <Wave size={16} /> Interaction
            </div>
            <div className="tech-tag tag-2">
              <Heart size={16} /> Empathy
            </div>
            <div className="tech-tag tag-3">
              <Shield size={16} /> Responsibility
            </div>
          </div>
        </div>
      </section>

      {/* About the Technology — From a question to a reply */}
      <section className="section tech-page-section" id="how-it-works">
        <div className="wrap">
          <div className="tech-flow-head" data-reveal>
            <div>
              <Eyebrow>ABOUT THE TECHNOLOGY</Eyebrow>
              <h2>
                From a question to a <em>reply</em>
              </h2>
              <blockquote className="tech-question-quote">
                &ldquo;Why does the moon follow our car?&rdquo;
              </blockquote>
            </div>

            <div className="tech-waveform-graphic" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="tech-flow-band" data-reveal>
            <ol className="tech-flow-list">
              {VOICE_FLOW_STEPS.map((step) => (
                <li key={step.title} className="tech-flow-step">
                  <span className="tech-flow-dot" aria-hidden="true" />
                  <strong>{step.title}</strong>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="tech-arch-grid">
            {TECH_ARCHITECTURE_BLOCKS.map((block) => (
              <article
                key={block.title}
                className={`deck-pillar-card tech-arch-card ${block.accent}`}
                data-reveal
              >
                <h3>{block.title}</h3>
                <p>{block.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 10: RESPONSIBLE INNOVATION — Trust is built into the design philosophy */}
      <section className="section deck-cream-band deck-border-top">
        <div className="wrap">
          <div className="deck-slide-head" data-reveal>
            <Eyebrow>RESPONSIBLE INNOVATION</Eyebrow>
            <span className="deck-amber-rule" aria-hidden="true" />
            <h2>
              Trust is built into <em>the design philosophy</em>
            </h2>
            <p className="deck-lead">
              Technology should support people while respecting their choices, privacy and relationships
            </p>
          </div>

          <div className="deck-pillars-grid">
            <article className="deck-pillar-card bar-teal" data-reveal>
              <h3>Privacy &amp; safety</h3>
              <p>
                Design with appropriate safeguards, privacy-conscious interactions and safe materials in mind.
              </p>
            </article>

            <article className="deck-pillar-card bar-gold" data-reveal>
              <h3>Culture &amp; inclusion</h3>
              <p>
                Create experiences that respect different languages, cultural contexts and life stages.
              </p>
            </article>

            <article className="deck-pillar-card bar-blue" data-reveal>
              <h3>Human relationships</h3>
              <p>
                Encourage real-world engagement and keep human support central.
              </p>
            </article>

            <article className="deck-pillar-card bar-coral" data-reveal>
              <h3>Evidence &amp; accountability</h3>
              <p>
                Use iterative testing and feedback to refine accessibility, safety and usefulness.
              </p>
            </article>
          </div>
        </div>
      </section>

      <DpdpComplianceSection />

      <section className="section wrap">
        <div className="section-split">
          <div>
            <Eyebrow>TRUST &amp; TRANSPARENCY</Eyebrow>
            <h2>
              Thoughtful also means
              <br />
              <em>transparent</em>
            </h2>
          </div>
          <div>
            <p className="section-explainer">
              We believe product-specific safety, privacy, age suitability, and connected features must be clearly explained and supported by evidence before any product is sold.
            </p>
            <Link href="/safety" className="text-button">
              Explore our trust principles <Arrow size={18} />
            </Link>
          </div>
        </div>
      </section>

      <BottomCTA title="Let's build a more human future" />
    </main>
  );
}
