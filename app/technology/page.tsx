import type { Metadata } from 'next';
import Link from 'next/link';
import { Eyebrow, BottomCTA } from '@/components/Shared';
import { Arrow, Wave, Shield, Heart } from '@/components/Icons';

export const metadata: Metadata = {
  alternates: { canonical: '/technology' },
  title: 'Technology & design ideology',
  description:
    'Start with the person, not the device: PlayNex’s Understand–Create–Validate framework and responsible innovation pillars.',
};

export default function Technology() {
  return (
    <main id="main">
      <section className="inner-hero tech-hero">
        <div className="wrap tech-hero-layout">
          <div>
            <Eyebrow light>OUR DESIGN IDEOLOGY</Eyebrow>
            <h1>
              Start with the person,
              <br />
              <em>not the device</em>
            </h1>
            <p>
              A practical framework for turning genuine human needs into meaningful consumer technology.
            </p>
            <a href="#framework" className="button button-white">
              Explore the framework <Arrow size={17} />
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

      {/* Slide 5: OUR DESIGN IDEOLOGY — Start with the person, not the device */}
      <section className="section deck-cream-band" id="framework">
        <div className="wrap">
          <div className="deck-slide-head" data-reveal>
            <Eyebrow>OUR DESIGN IDEOLOGY</Eyebrow>
            <span className="deck-amber-rule" aria-hidden="true" />
            <h2>
              Understand. Create. <em>Validate.</em>
            </h2>
            <p className="deck-lead">
              A practical framework for turning genuine human needs into meaningful consumer technology
            </p>
          </div>

          <div className="deck-ideology-grid">
            <article className="deck-ideology-card tone-teal" data-reveal>
              <span className="ideology-num">01</span>
              <span className="ideology-bar" aria-hidden="true" />
              <h3>Understand</h3>
              <p>
                Listen to families, learners, caregivers and individuals to understand real needs, routines and barriers.
              </p>
            </article>

            <article className="deck-ideology-card tone-amber" data-reveal>
              <span className="ideology-num">02</span>
              <span className="ideology-bar" aria-hidden="true" />
              <h3>Create</h3>
              <p>
                Translate these needs into intuitive interactions, inclusive experiences and thoughtful physical forms.
              </p>
            </article>

            <article className="deck-ideology-card tone-blue" data-reveal>
              <span className="ideology-num">03</span>
              <span className="ideology-bar" aria-hidden="true" />
              <h3>Validate</h3>
              <p>
                Prototype, observe usability, gather feedback and refine with safety and accessibility in mind.
              </p>
            </article>
          </div>

          <p className="deck-closing-line">
            The product is the medium; the experience is the purpose.
          </p>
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
