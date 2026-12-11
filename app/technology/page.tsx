import type { Metadata } from 'next';
import Link from 'next/link';
import { Eyebrow, BottomCTA } from '@/components/Shared';
import { Arrow, Wave, Shield, Spark, Heart } from '@/components/Icons';

export const metadata: Metadata = {
  alternates: { canonical: '/technology' },
  title: 'Technology & design ideology',
  description:
    'Start with the person, not the device: PlayNex’s practical framework and responsible innovation pillars.',
};

export default function Technology() {
  return (
    <main id="main">
      <section className="inner-hero tech-hero">
        <div className="wrap tech-hero-layout">
          <div>
            <Eyebrow light>DESIGN IDEOLOGY</Eyebrow>
            <h1>
              Start with the person,
              <br />
              <em>not the device</em>
            </h1>
            <p>
              A practical framework for turning genuine human needs into meaningful consumer technology — where intelligence fades into the background and human connection stays front and centre.
            </p>
            <a href="#principles" className="button button-white">
              Explore our framework <Arrow size={17} />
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

      <section className="section wrap" id="principles">
        <div className="section-split" data-reveal>
          <div>
            <Eyebrow>01 / RESPONSIBLE INNOVATION</Eyebrow>
            <h2>
              Trust is built into
              <br />
              <em>the design philosophy</em>
            </h2>
          </div>
          <p className="section-explainer">
            Intelligent hardware only succeeds when families and individuals understand what it does, how it respects boundaries, and who it is built to serve.
          </p>
        </div>
        <div className="tech-capability-grid">
          <article data-reveal>
            <span className="cap-icon">
              <Shield size={27} />
            </span>
            <small>01 / PRIVACY &amp; SAFETY</small>
            <h3>Safeguards first</h3>
            <p>
              Privacy expectations, age-appropriate boundaries, and clear user control are treated as foundational requirements, not add-ons.
            </p>
          </article>
          <article data-reveal>
            <span className="cap-icon">
              <Spark size={27} />
            </span>
            <small>02 / CULTURE &amp; INCLUSION</small>
            <h3>Rooted &amp; welcoming</h3>
            <p>
              Shaped by Indian cultural warmth while remaining accessible across languages, comfort levels, and generations worldwide.
            </p>
          </article>
          <article data-reveal>
            <span className="cap-icon">
              <Heart size={27} />
            </span>
            <small>03 / HUMAN RELATIONSHIPS</small>
            <h3>Bridge, not substitute</h3>
            <p>
              Technology designed to encourage conversations with family, caregivers, and peers — never to isolate or manipulate.
            </p>
          </article>
          <article data-reveal>
            <span className="cap-icon">
              <Wave size={27} />
            </span>
            <small>04 / EVIDENCE &amp; ACCOUNTABILITY</small>
            <h3>Verified claims</h3>
            <p>
              Intended outcomes are tested through user research, feedback, and validation, with transparent communication at every release.
            </p>
          </article>
        </div>
      </section>

      <section className="technology-steps">
        <div className="wrap">
          <div className="center-heading">
            <Eyebrow light>02 / THE PLAYNEX PROCESS</Eyebrow>
            <h2>
              The product is the medium;
              <br />
              <em>the experience is the purpose</em>
            </h2>
          </div>
          <div className="step-list">
            <div data-reveal>
              <span>01</span>
              <div>
                <h3>Listen &amp; Understand</h3>
                <p>
                  Listen to families, learners, caregivers, and individuals to ground every concept in real daily needs.
                </p>
              </div>
              <strong>UNDERSTAND</strong>
            </div>
            <div data-reveal>
              <span>02</span>
              <div>
                <h3>Create Intuitive Interactions</h3>
                <p>
                  Design inclusive voice-led conversations, tactile plush forms, and culturally resonant storytelling.
                </p>
              </div>
              <strong>CREATE</strong>
            </div>
            <div data-reveal>
              <span>03</span>
              <div>
                <h3>Prototype &amp; Validate</h3>
                <p>
                  Observe usability in real environments, gather honest feedback, and refine with safety and accessibility.
                </p>
              </div>
              <strong>VALIDATE</strong>
            </div>
            <div data-reveal>
              <span>04</span>
              <div>
                <h3>Share Transparently</h3>
                <p>
                  Publish clear product guidance, age suitability, and verified documentation before any device reaches homes.
                </p>
              </div>
              <strong>ACCOUNTABILITY</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-split">
          <div>
            <Eyebrow>03 / TRUST &amp; SAFETY</Eyebrow>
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
