import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Eyebrow, BottomCTA } from '@/components/Shared';
import DemoPlayground from '@/components/DemoPlayground';
import CompanionVisual from '@/components/CompanionVisual';
import { Arrow } from '@/components/Icons';

export const metadata: Metadata = {
  alternates: { canonical: '/experience' },
  title: 'The experience',
  description:
    'Designing experiences, not just products: three directions across learning, imagination, and belonging.',
};

export default function Experience() {
  return (
    <main id="main">
      <section className="experience-hero">
        <div className="wrap experience-hero-content">
          <div>
            <Eyebrow light>PRODUCT EXPLORATION</Eyebrow>
            <h1>
              Designing experiences,
              <br />
              <em>not just products</em>
            </h1>
            <p>
              Three directions for a broader universe of interactive companions—without revealing unreleased designs.
            </p>
            <a href="#directions" className="button button-white">
              Explore directions <Arrow size={18} />
            </a>
          </div>
          <div className="experience-hero-art">
            <CompanionVisual variant="mint" />
          </div>
        </div>
      </section>

      {/* Slide 6: PRODUCT EXPLORATION — Designing experiences, not just products */}
      <section className="section deck-cream-band" id="directions">
        <div className="wrap">
          <div className="deck-slide-head" data-reveal>
            <Eyebrow>PRODUCT EXPLORATION</Eyebrow>
            <span className="deck-amber-rule" aria-hidden="true" />
            <h2>
              Three directions for a broader universe of <em>companions</em>
            </h2>
            <p className="deck-lead">
              Without revealing unreleased designs
            </p>
          </div>

          <div className="deck-directions-grid">
            <article className="deck-dir-card tone-blue" data-reveal>
              <span className="dir-circle blue">01</span>
              <small>LEARNING</small>
              <h3>Curiosity into confidence</h3>
              <p>
                Exploration, spoken practice and guided discovery that adapt to individual interests.
              </p>
            </article>

            <article className="deck-dir-card tone-amber" data-reveal>
              <span className="dir-circle amber">02</span>
              <small>IMAGINATION</small>
              <h3>Ideas into stories</h3>
              <p>
                Multilingual storytelling and playful prompts that spark creative thinking.
              </p>
            </article>

            <article className="deck-dir-card tone-teal" data-reveal>
              <span className="dir-circle teal">03</span>
              <small>CONNECTION</small>
              <h3>Interaction into belonging</h3>
              <p>
                Gentle conversational experiences and shared activities that encourage expression and connection.
              </p>
            </article>
          </div>

          <p className="deck-disclosure-muted">
            These are experience directions; product specifications and unreleased designs are intentionally not shown.
          </p>
        </div>
      </section>

      <section className="experience-interactive section" id="try-it">
        <div className="wrap">
          <div className="center-heading" data-reveal>
            <Eyebrow>TRY A CONVERSATION</Eyebrow>
            <h2>
              Choose a moment
              <br />
              <em>See where it leads</em>
            </h2>
            <p>Illustrative voice-led exchanges shaped around curiosity, story, and warmth.</p>
          </div>
          <DemoPlayground />
        </div>
      </section>

      {/* Slide 11 tie-in */}
      <section className="section deck-cream-band">
        <div className="wrap">
          <div className="deck-character-split">
            <div className="deck-media-frame" data-reveal>
              <Image
                src="/images/naru-bodhi-studio.webp"
                width={1364}
                height={768}
                alt="Naru and Bodhi companions with personality"
              />
            </div>

            <div className="deck-character-cards">
              <div className="deck-slide-head" style={{ marginBottom: 4 }}>
                <Eyebrow>CHARACTER-LED EXPLORATION</Eyebrow>
                <span className="deck-amber-rule" aria-hidden="true" />
                <h2 style={{ fontSize: 'clamp(28px, 3vw, 38px)' }}>
                  Naru &amp; Bodhi
                </h2>
              </div>
              <article className="deck-char-card" data-reveal>
                <strong>NARU</strong>
                <span>The curious storyteller</span>
                <p>Brings curiosity, storytelling and a spirit of discovery into play.</p>
              </article>
              <article className="deck-char-card" data-reveal>
                <strong>BODHI</strong>
                <span>The wise friend</span>
                <p>Encourages reflection, imaginative thinking and kindness.</p>
              </article>
              <div>
                <Link href="/our-story#krishna" className="text-button">
                  Explore Little Krishna &amp; life stages <Arrow size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="quote-panel wrap">
        <span>OUR DESIGN IDEOLOGY</span>
        <blockquote>
          &ldquo;The product is the medium; the experience is the purpose. Technology should strengthen human connection.&rdquo;
        </blockquote>
      </section>

      <BottomCTA
        title="Every conversation begins somewhere"
        subtitle="We'd love to hear about the everyday interactions you'd find meaningful."
      />
    </main>
  );
}
