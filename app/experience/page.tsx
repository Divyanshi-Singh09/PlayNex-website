import type {Metadata} from 'next';
import {Eyebrow, BottomCTA} from '@/components/Shared';
import DemoPlayground from '@/components/DemoPlayground';
import CompanionVisual from '@/components/CompanionVisual';
import {Arrow, Spark, Wave, Heart} from '@/components/Icons';

export const metadata: Metadata = {
  alternates: {canonical: '/experience'},
  title: 'Designing experiences, not just products',
  description:
    'Explore PlayNex’s three experience directions—Learning, Imagination, and Connection—alongside interactive concept conversations.'
};

export default function Experience() {
  return (
    <main id="main">
      <section className="experience-hero">
        <div className="wrap experience-hero-content">
          <div>
            <Eyebrow light>PRODUCT EXPLORATION · EXPERIENCE PLAYNEX</Eyebrow>
            <h1>
              Designing experiences,<br />
              <em>not just products</em>
            </h1>
            <p>
              Three directions for a broader universe of interactive companions—built around learning, imagination, and belonging. Try these illustrative conversations with Naru &amp; Bodhi.
            </p>
            <a href="#try-it" className="button button-white">
              Try a conversation <Arrow size={18} />
            </a>
          </div>
          <div className="experience-hero-art">
            <CompanionVisual variant="mint" mascot="duo" />
          </div>
        </div>
      </section>

      <section className="experience-interactive section" id="try-it">
        <div className="wrap">
          <div className="center-heading" data-reveal>
            <Eyebrow>01 / TRY THE EXPERIENCE</Eyebrow>
            <h2>
              Choose a moment<br />
              <em>See where it leads</em>
            </h2>
            <p>
              Wonder. Connection. Imagination. No two moments need to feel the same.
            </p>
          </div>
          <DemoPlayground />
        </div>
      </section>

      <section className="section wrap">
        <div className="section-split" data-reveal>
          <div>
            <Eyebrow>02 / THREE EXPERIENCE DIRECTIONS</Eyebrow>
            <h2>
              Learning, imagination<br />
              <em>and belonging</em>
            </h2>
          </div>
          <p className="section-explainer">
            What matters is not simply a response. It is how a person feels during the exchange, how clearly the experience behaves, and whether they remain in control.
          </p>
        </div>
        <div className="moment-grid three">
          <div className="moment-card" data-reveal>
            <span>01 / LEARNING</span>
            <div className="moment-symbol">
              <Spark size={31} />
            </div>
            <h3>Curiosity into confidence</h3>
            <p>
              Exploration, spoken practice and guided discovery that adapt to individual interests.
            </p>
          </div>
          <div className="moment-card" data-reveal>
            <span>02 / IMAGINATION</span>
            <div className="moment-symbol">
              <Wave size={31} />
            </div>
            <h3>Ideas into stories</h3>
            <p>
              Multilingual storytelling and playful prompts that spark creative thinking.
            </p>
          </div>
          <div className="moment-card" data-reveal>
            <span>03 / CONNECTION</span>
            <div className="moment-symbol">
              <Heart size={31} />
            </div>
            <h3>Interaction into belonging</h3>
            <p>
              Gentle conversational experiences and shared activities that encourage expression and connection.
            </p>
          </div>
        </div>
        <p className="disclaimer-copy">
          These are experience directions; product specifications and unreleased designs are intentionally not shown.
        </p>
      </section>

      <section className="quote-panel wrap">
        <span>OUR DESIGN IDEOLOGY</span>
        <blockquote>
          &ldquo;The product is the medium; the experience is the purpose.&rdquo;
        </blockquote>
      </section>

      <BottomCTA
        title="Every conversation begins somewhere"
        subtitle="We'd love to hear about the interactions you'd find meaningful."
      />
    </main>
  );
}
