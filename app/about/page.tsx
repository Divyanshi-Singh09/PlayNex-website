import StoryMotion from '@/components/StoryMotion';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Eyebrow, BottomCTA } from '@/components/Shared';
import { Arrow, Shield, Spark, Heart } from '@/components/Icons';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About PlayNex Interactive Technologies',
  description:
    'Meet PlayNex Interactive Technologies. Designed in India with a global vision for human-first companions across life stages.',
};

export default function About() {
  return (
    <main id="main">
      <StoryMotion />

      {/* Slide 1: Cover — Building a human-first consumer tech brand */}
      <section className="about-hero" data-gsap="rise">
        <div className="wrap about-hero-grid">
          <div>
            <Eyebrow light>DESIGNED IN INDIA · GLOBAL IN VISION</Eyebrow>
            <h1>
              Building a human-first
              <br />
              <em>consumer tech brand</em>
            </h1>
            <p>
              Meaningful technology for learning, companionship and human connection.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 10 }}>
              <Link href="/our-story" className="button button-white">
                Explore our story <Arrow size={18} />
              </Link>
              <Link href="/experience" className="text-button light-text">
                See experience directions <Arrow size={17} />
              </Link>
            </div>
          </div>
          <div className="deck-orbit-panel">
            <div className="deck-orbit-ring r-outer" />
            <div className="deck-orbit-ring r-mid" />
            <div className="deck-orbit-ring r-inner" />
            <span className="deck-orbit-dot d-gold" aria-hidden="true" />
            <span className="deck-orbit-dot d-mint" aria-hidden="true" />
            <span className="deck-orbit-dot d-coral" aria-hidden="true" />
            <div className="deck-orbit-copy">
              <strong>Technology that brings us closer</strong>
            </div>
            <span className="deck-orbit-pillars">CURIOSITY · CONNECTION · CARE</span>
          </div>
        </div>
      </section>

      {/* Slide 2: ABOUT PLAYNEX — Consumer tech with a human purpose */}
      <section className="section deck-cream-band">
        <div className="wrap">
          <div className="deck-slide-head" data-reveal>
            <Eyebrow>ABOUT PLAYNEX</Eyebrow>
            <span className="deck-amber-rule" aria-hidden="true" />
            <h2>
              Consumer tech with a <em>human purpose</em>
            </h2>
            <p className="deck-lead">An Indian consumer technology company with a global ambition</p>
          </div>

          <div className="deck-purpose-grid">
            <article className="deck-story-card" data-reveal>
              <span className="deck-kicker">OUR STORY &amp; OBJECTIVE</span>
              <h3>
                PlayNex Interactive Technologies is building intelligent, interactive companions for people across life stages.
              </h3>
              <span className="deck-amber-rule" aria-hidden="true" />
              <p>
                Inspired by the need for more meaningful everyday interaction, we aim to make technology a bridge to learning, curiosity, expression and connection—not a substitute for people.
              </p>
            </article>

            <div className="deck-vision-stack">
              <article className="deck-vision-card" data-reveal>
                <span className="deck-kicker light">OUR VISION</span>
                <p>
                  Build a global consumer tech brand, designed and made in India, that helps people of all ages learn, connect and thrive.
                </p>
              </article>
              <article className="deck-mission-card" data-reveal>
                <span className="deck-kicker">OUR MISSION</span>
                <p>
                  Create thoughtful, accessible companions that make play, learning and everyday interaction more joyful and meaningful.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 3: THE IDEOLOGY BEHIND PLAYNEX — The visionaries behind PlayNex */}
      <section className="section deck-cream-band deck-border-top">
        <div className="wrap">
          <div className="deck-slide-head" data-reveal>
            <Eyebrow>THE IDEOLOGY BEHIND PLAYNEX</Eyebrow>
            <span className="deck-amber-rule" aria-hidden="true" />
            <h2>
              The visionaries behind <em>PlayNex</em>
            </h2>
            <p className="deck-lead">
              Two founders. One belief: technology should strengthen human connection.
            </p>
          </div>

          <div className="founders-purpose-banner" data-reveal>
            <strong>
              The founding purpose is to bring emotional intelligence, meaningful play and inclusive companionship into everyday life.
            </strong>
          </div>

          <div className="founders-grid">
            <article className="founder-card card-teal" data-reveal>
              <div className="founder-avatar-ring teal">
                <Image
                  src="/images/founder-shilpa.png"
                  width={128}
                  height={128}
                  alt="Shilpa Sharda portrait"
                />
              </div>
              <div>
                <h3>Shilpa Sharda</h3>
                <span>Founder &amp; Director</span>
              </div>
            </article>

            <article className="founder-card card-gold" data-reveal>
              <div className="founder-avatar-ring gold">
                <Image
                  src="/images/founder-shivangi.png"
                  width={128}
                  height={128}
                  alt="Dr. Shivangi Sharma portrait"
                />
              </div>
              <div>
                <h3>Dr. Shivangi Sharma</h3>
                <span>Founder &amp; Director</span>
              </div>
            </article>
          </div>

          <p className="deck-closing-line">
            Together, they are shaping a people-first consumer tech company rooted in India and built for a more connected world.
          </p>
        </div>
      </section>

      {/* Slide 5: OUR DESIGN IDEOLOGY — Start with the person, not the device */}
      <section className="section deck-cream-band deck-border-top">
        <div className="wrap">
          <div className="deck-slide-head" data-reveal>
            <Eyebrow>OUR DESIGN IDEOLOGY</Eyebrow>
            <span className="deck-amber-rule" aria-hidden="true" />
            <h2>
              Start with the person, <em>not the device</em>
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

      <section className="wrap section about-dual">
        <div className="about-dual-panel">
          <Eyebrow>PROTOTYPE &amp; CHARACTER WORLDS</Eyebrow>
          <h2>
            Little Krishna,
            <br />
            <em>Naru &amp; Bodhi</em>
          </h2>
          <p>
            Explore how Indian cultural storytelling and original companions bring curiosity, reflection, and shared joy across generations.
          </p>
          <Link href="/our-story#krishna">See our story &amp; prototypes ↗</Link>
          <div className="about-panel-icon">
            <Spark size={26} />
          </div>
        </div>
        <div className="about-dual-panel secondary">
          <Eyebrow>RESPONSIBLE INNOVATION</Eyebrow>
          <h2>
            Trust is built into
            <br />
            <em>the design philosophy</em>
          </h2>
          <p>
            Privacy &amp; safety, culture &amp; inclusion, real human relationships, and evidence &amp; accountability sit at the core of every decision.
          </p>
          <Link href="/safety">Explore our trust principles ↗</Link>
          <div className="about-panel-icon">
            <Shield size={26} />
          </div>
        </div>
      </section>

      <section className="wrap section about-made">
        <span className="made-in-kicker">DESIGNED IN INDIA · BUILT FOR THE WORLD</span>
        <h2>
          Helping people of all ages
          <br />
          <em>learn, connect and thrive</em>
        </h2>
        <p>
          Every companion begins with empathy, warmth, and an unwavering respect for real human relationships.
        </p>
        <Link href="/experience" className="button button-blue">
          <Heart size={18} /> Explore experiences
        </Link>
      </section>

      <BottomCTA
        title="Connection begins with a conversation"
        subtitle="Reach out about companions, partnerships, or ideas that bring people closer."
      />
    </main>
  );
}
