import type { Metadata } from 'next';
import { Eyebrow, BottomCTA } from '@/components/Shared';
import DemoPlayground from '@/components/DemoPlayground';
import CompanionVisual from '@/components/CompanionVisual';
import { Arrow, Spark, Wave, Heart } from '@/components/Icons';

export const metadata: Metadata = {
  alternates: { canonical: '/experience' },
  title: 'The experience',
  description:
    'Designing experiences, not just products: explore PlayNex’s three experience directions across learning, imagination, and human connection.',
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
              Technology matters most when it sparks a conversation, encourages a question, or makes space for a moment together. Try these illustrative dialogues to explore how PlayNex thinks about everyday companionship.
            </p>
            <a href="#try-it" className="button button-white">
              Try a conversation <Arrow size={18} />
            </a>
          </div>
          <div className="experience-hero-art">
            <CompanionVisual variant="mint" />
          </div>
        </div>
      </section>

      <section className="experience-interactive section" id="try-it">
        <div className="wrap">
          <div className="center-heading" data-reveal>
            <Eyebrow>01 / TRY THE EXPERIENCE</Eyebrow>
            <h2>
              Choose a moment
              <br />
              <em>See where it leads</em>
            </h2>
            <p>Wonder. Connection. Imagination. No two moments need to feel the same.</p>
          </div>
          <DemoPlayground />
        </div>
      </section>

      <section className="section wrap">
        <div className="section-split" data-reveal>
          <div>
            <Eyebrow>02 / THREE EXPERIENCE DIRECTIONS</Eyebrow>
            <h2>
              Learning, imagination,
              <br />
              <em>and belonging</em>
            </h2>
          </div>
          <p className="section-explainer">
            These are experience directions guiding our work; product specifications and unreleased designs are intentionally not shown here.
          </p>
        </div>

        <div className="moment-grid three">
          <div className="moment-card" data-reveal>
            <span>01 / LEARNING</span>
            <div className="moment-symbol">
              <Wave size={31} />
            </div>
            <h3>Curiosity into confidence</h3>
            <p>
              Voice-led exploration that meets each person at their own pace — welcoming questions without judgment or screen fatigue.
            </p>
          </div>
          <div className="moment-card" data-reveal>
            <span>02 / IMAGINATION</span>
            <div className="moment-symbol">
              <Spark size={31} />
            </div>
            <h3>Ideas into stories</h3>
            <p>
              Inspired by characters like Naru, Bodhi, and culturally rooted storytelling such as Little Krishna to spark creative play.
            </p>
          </div>
          <div className="moment-card" data-reveal>
            <span>03 / CONNECTION</span>
            <div className="moment-symbol">
              <Heart size={31} />
            </div>
            <h3>Interaction into belonging</h3>
            <p>
              Designed to bring people together — across early life, growing years, adulthood, and later life — without replacing human warmth.
            </p>
          </div>
        </div>
      </section>

      <section className="quote-panel wrap">
        <span>DESIGN IDEOLOGY</span>
        <blockquote>
          &ldquo;The product is the medium; the experience is the purpose. Technology should strengthen human connection, never replace it.&rdquo;
        </blockquote>
      </section>

      <BottomCTA
        title="Every conversation begins somewhere"
        subtitle="We'd love to hear about the everyday interactions you'd find meaningful."
      />
    </main>
  );
}
