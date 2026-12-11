import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Eyebrow, BottomCTA, Marquee } from '@/components/Shared';
import { Arrow, Check } from '@/components/Icons';

export const metadata: Metadata = {
  alternates: { canonical: '/our-story' },
  title: 'Our story',
  description:
    'Why the world needs meaningful companions, our Little Krishna prototype exploration, life stages, societal impact, and Naru & Bodhi.',
};

export default function OurStory() {
  return (
    <main id="main">
      {/* Hero + Slide 2 / Slide 11 bridge */}
      <section className="story-hero">
        <div className="wrap story-hero-inner">
          <div>
            <Eyebrow>OUR STORY &amp; OBJECTIVE</Eyebrow>
            <h1>
              Technology that
              <br />
              brings us <em>closer</em>
            </h1>
            <p>
              PlayNex Interactive Technologies is building intelligent, interactive companions for people across life stages — making technology a bridge to learning, curiosity, expression and connection, not a substitute for people.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 22 }}>
              <Link href="/about" className="button button-blue">
                Meet our founders <Arrow size={17} />
              </Link>
              <Link href="#krishna" className="text-button">
                Explore prototypes <Arrow size={17} />
              </Link>
            </div>
          </div>
          <div className="story-symbol">
            <div className="story-symbol-ring" />
            <Image
              src="/images/mascots-duo.png"
              alt="Naru and Bodhi companions"
              width={490}
              height={480}
            />
          </div>
        </div>
      </section>

      <Marquee />

      {/* Slide 4: WHY IT MATTERS — Why the world needs meaningful companions */}
      <section className="deck-navy-band section">
        <div className="wrap">
          <div className="deck-slide-head light" data-reveal>
            <Eyebrow light>WHY IT MATTERS</Eyebrow>
            <span className="deck-amber-rule" aria-hidden="true" />
            <h2>
              Why the world needs meaningful companions
            </h2>
            <p className="deck-lead light">
              A shift from passive consumption towards more active, purposeful experiences
            </p>
          </div>

          <div className="deck-why-grid">
            <article className="deck-navy-card" data-reveal>
              <span className="deck-circle-num mint">01</span>
              <h3>Digital engagement</h3>
              <p>
                Much of everyday digital interaction is passive. We see an opportunity for voice-led, hands-on experiences that encourage participation and leave room for offline life.
              </p>
            </article>

            <article className="deck-navy-card" data-reveal>
              <span className="deck-circle-num gold">02</span>
              <h3>Learning &amp; expression</h3>
              <p>
                People learn differently and may hesitate to ask questions or express themselves. Responsive companions can offer low-pressure opportunities to explore and practise.
              </p>
            </article>

            <article className="deck-navy-card" data-reveal>
              <span className="deck-circle-num sky">03</span>
              <h3>Human connection</h3>
              <p>
                The need for conversation, comfort and belonging changes across life stages. Thoughtful products can create moments to share, reflect and reconnect with others.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Slide 7: PROTOTYPE SHOWCASE — Little Krishna: bringing stories to life */}
      <section className="section deck-cream-band" id="krishna">
        <div className="wrap">
          <div className="deck-slide-head" data-reveal>
            <Eyebrow>PROTOTYPE SHOWCASE</Eyebrow>
            <span className="deck-amber-rule" aria-hidden="true" />
            <h2>
              Little Krishna: bringing <em>stories to life</em>
            </h2>
            <p className="deck-lead">
              A plush toy design rooted in Indian culture and meaningful play
            </p>
          </div>

          <div className="deck-krishna-grid">
            <div className="deck-media-frame" data-reveal>
              <Image
                src="/images/little-krishna.webp"
                width={1084}
                height={806}
                alt="Little Krishna illustrative plush prototype visual"
              />
            </div>

            <article className="deck-krishna-panel" data-reveal>
              <h3>The inspiration behind the design</h3>
              <p>
                Little Krishna brings a beloved cultural character into a warm, approachable plush form. It reflects our belief that familiar stories can spark imagination and create moments of connection across generations.
              </p>
              <span className="deck-amber-rule" aria-hidden="true" />
              <small>Illustrative plush prototype visual</small>
            </article>
          </div>
        </div>
      </section>

      {/* Slide 8: EVERY CHAPTER OF LIFE — Companionship evolves with us */}
      <section className="section deck-cream-band deck-border-top" id="life-stages">
        <div className="wrap">
          <div className="deck-slide-head" data-reveal>
            <Eyebrow>EVERY CHAPTER OF LIFE</Eyebrow>
            <span className="deck-amber-rule" aria-hidden="true" />
            <h2>
              Companionship evolves <em>with us</em>
            </h2>
            <p className="deck-lead">
              Different needs at every life stage, one inclusive consumer tech vision
            </p>
          </div>

          <div className="deck-stages-rows">
            <article className="deck-stage-row accent-gold" data-reveal>
              <strong>Early life</strong>
              <span>Wonder &amp; comfort</span>
              <p>Soothing moments, playful discovery and language-rich experiences.</p>
            </article>

            <article className="deck-stage-row accent-teal" data-reveal>
              <strong>Growing years</strong>
              <span>Curiosity &amp; confidence</span>
              <p>Learning at an individual pace, imagination and self-expression.</p>
            </article>

            <article className="deck-stage-row accent-blue" data-reveal>
              <strong>Adulthood</strong>
              <span>Reflection &amp; balance</span>
              <p>Meaningful conversation, everyday focus and moments of reflection.</p>
            </article>

            <article className="deck-stage-row accent-coral" data-reveal>
              <strong>Later life</strong>
              <span>Connection &amp; memories</span>
              <p>Conversation prompts, reminiscence and meaningful shared experiences.</p>
            </article>
          </div>

          <p className="deck-closing-line">
            Rather than age-bound devices, we envision experiences shaped around the person and their evolving needs.
          </p>
        </div>
      </section>

      {/* Slide 9: SOCIETAL IMPACT — Meaningful experiences can create lasting value */}
      <section className="deck-navy-band section" id="impact">
        <div className="wrap">
          <div className="deck-slide-head light" data-reveal>
            <Eyebrow light>SOCIETAL IMPACT</Eyebrow>
            <span className="deck-amber-rule" aria-hidden="true" />
            <h2>
              Meaningful experiences can create lasting value
            </h2>
            <p className="deck-lead light">
              Our intended impact extends from individuals and families to society
            </p>
          </div>

          <div className="deck-impact-grid">
            <article className="deck-navy-card row-layout" data-reveal>
              <span className="deck-circle-num mint">01</span>
              <div>
                <h3>Confidence through learning</h3>
                <p>
                  Offer more opportunities to ask questions, practise language and explore ideas without fear of judgement.
                </p>
              </div>
            </article>

            <article className="deck-navy-card row-layout" data-reveal>
              <span className="deck-circle-num gold">02</span>
              <div>
                <h3>Healthier digital engagement</h3>
                <p>
                  Encourage active participation and balanced routines, with space for offline play and real conversations.
                </p>
              </div>
            </article>

            <article className="deck-navy-card row-layout" data-reveal>
              <span className="deck-circle-num sky">03</span>
              <div>
                <h3>Meaningful connections</h3>
                <p>
                  Create prompts for storytelling, shared experiences and conversations across generations.
                </p>
              </div>
            </article>

            <article className="deck-navy-card row-layout" data-reveal>
              <span className="deck-circle-num coral">04</span>
              <div>
                <h3>Inclusion &amp; wellbeing</h3>
                <p>
                  Design for differing needs, languages and life stages; encourage expression, empathy and belonging.
                </p>
              </div>
            </article>
          </div>

          <p className="deck-disclosure-light">
            These are intended outcomes; evidence will be developed through user research, feedback and validation.
          </p>
        </div>
      </section>

      {/* Slide 11 & 12: CHARACTER-LED DESIGN EXPLORATION — Naru & Bodhi */}
      <section className="section deck-cream-band" id="characters">
        <div className="wrap">
          <div className="deck-slide-head" data-reveal>
            <Eyebrow>CHARACTER-LED DESIGN EXPLORATION</Eyebrow>
            <span className="deck-amber-rule" aria-hidden="true" />
            <h2>
              Naru &amp; Bodhi: <em>companions with personality</em>
            </h2>
            <p className="deck-lead">
              A prototype-toy design exploration for two original PlayNex characters
            </p>
          </div>

          <div className="deck-character-split">
            <div className="deck-media-frame" data-reveal>
              <Image
                src="/images/naru-bodhi-studio.webp"
                width={1364}
                height={768}
                alt="Naru and Bodhi original PlayNex characters"
              />
            </div>

            <div className="deck-character-cards">
              <article className="deck-char-card" data-reveal>
                <strong>NARU</strong>
                <span>The curious storyteller</span>
                <p>
                  Brings curiosity, storytelling and a spirit of discovery into play.
                </p>
              </article>

              <article className="deck-char-card" data-reveal>
                <strong>BODHI</strong>
                <span>The wise friend</span>
                <p>
                  Encourages reflection, imaginative thinking and kindness.
                </p>
              </article>
            </div>
          </div>

          {/* Slide 12 visual finale banner */}
          <div className="deck-wonder-banner" data-reveal>
            <Image
              src="/images/naru-bodhi-banner.webp"
              width={1600}
              height={900}
              alt="PlayNex Naru & Bodhi — A little more wonder"
            />
          </div>
        </div>
      </section>

      <section className="india-banner">
        <div className="wrap india-banner-inner">
          <span>DESIGNED IN INDIA · GLOBAL IN VISION</span>
          <h2>
            Meaningful technology for
            <br />
            <em>learning, companionship &amp; care</em>
          </h2>
          <p>
            Shaped by founders Shilpa Sharda and Dr. Shivangi Sharma to bring emotional intelligence and approachable human warmth into everyday life.
          </p>
          <Link href="/about" className="button button-white" style={{ marginTop: 22 }}>
            <Check size={17} /> Meet the founders
          </Link>
        </div>
      </section>

      <BottomCTA
        title="This is just the beginning"
        subtitle="Join us as we build a more connected, curious future — starting with the person."
      />
    </main>
  );
}
