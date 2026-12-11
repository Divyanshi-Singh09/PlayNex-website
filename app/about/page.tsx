import StoryMotion from '@/components/StoryMotion';
import type {Metadata} from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {Eyebrow, BottomCTA} from '@/components/Shared';
import {Arrow} from '@/components/Icons';

export const metadata: Metadata = {
  alternates: {canonical: '/about'},
  title: 'About PlayNex Interactive Technologies',
  description:
    'An Indian consumer technology company with a global ambition—founded by Shilpa Sharda and Dr. Shivangi Sharma to build meaningful companions across life stages.'
};

export default function About() {
  return (
    <main id="main">
      <StoryMotion />
      <section className="about-hero" data-gsap="rise">
        <div className="wrap about-hero-grid">
          <div>
            <Eyebrow light>ABOUT PLAYNEX · DESIGNED IN INDIA</Eyebrow>
            <h1>
              Consumer tech with<br />
              <em>a human purpose</em>
            </h1>
            <p>
              PlayNex Interactive Technologies is an Indian consumer technology company with a global ambition—making technology a bridge to learning, curiosity, expression and connection, not a substitute for people.
            </p>
            <Link href="/our-story" className="button button-white">
              Read our story &amp; impact <Arrow size={18} />
            </Link>
          </div>
          <div className="about-emblem">
            <div className="about-emblem-ring" />
            <div className="about-emblem-glass">
              <Image
                src="/images/playnex-mark.png"
                width={240}
                height={240}
                alt="PlayNex connection emblem"
              />
            </div>
            <span>CURIOSITY · CONNECTION · CARE</span>
          </div>
        </div>
      </section>

      <section className="wrap section about-manifesto">
        <Eyebrow>01 / THE REASON WE EXIST</Eyebrow>
        <p>
          &ldquo;The product is the medium; <em>the experience is the purpose.</em>&rdquo;
        </p>
        <span>OUR DESIGN IDEOLOGY</span>
      </section>

      <section className="section founders-section" id="founders">
        <div className="wrap">
          <div className="section-split" data-reveal>
            <div>
              <Eyebrow>02 / THE IDEOLOGY BEHIND PLAYNEX</Eyebrow>
              <h2>
                The visionaries<br />
                <em>behind PlayNex</em>
              </h2>
            </div>
            <p className="section-explainer">
              Two founders. One belief: technology should strengthen human connection. Their founding purpose is to bring emotional intelligence, meaningful play and inclusive companionship into everyday life.
            </p>
          </div>

          <div className="founders-purpose-banner" data-reveal>
            <span>FOUNDING PURPOSE</span>
            <p>
              To bring emotional intelligence, meaningful play and inclusive companionship into everyday life—shaping a people-first consumer tech company rooted in India and built for a more connected world.
            </p>
          </div>

          <div className="founders-grid">
            <article className="founder-card founder-teal" data-reveal>
              <div className="founder-monogram" aria-hidden="true">
                SS
              </div>
              <div className="founder-meta">
                <span className="founder-role-badge">FOUNDER &amp; DIRECTOR</span>
                <h3>Shilpa Sharda</h3>
                <p>
                  Co-leading PlayNex&apos;s human-first vision—turning cultural storytelling, emotional warmth, and everyday curiosity into approachable companion experiences.
                </p>
              </div>
            </article>

            <article className="founder-card founder-amber" data-reveal>
              <div className="founder-monogram" aria-hidden="true">
                DS
              </div>
              <div className="founder-meta">
                <span className="founder-role-badge">FOUNDER &amp; DIRECTOR</span>
                <h3>Dr. Shivangi Sharma</h3>
                <p>
                  Co-shaping PlayNex&apos;s research-grounded approach—anchoring interactive companions in learning, accessibility, and lasting human wellbeing across life stages.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section about-three">
        <div className="wrap">
          <div className="section-split">
            <div>
              <Eyebrow>03 / WHAT GUIDES US</Eyebrow>
              <h2>
                Start with the person,<br />
                <em>not the device</em>
              </h2>
            </div>
            <p className="section-explainer">
              A practical framework for turning genuine human needs into meaningful consumer technology across every chapter of life.
            </p>
          </div>
          <div className="values-three">
            <article data-reveal>
              <span>01</span>
              <strong>Understand</strong>
              <p>
                Listen to families, learners, caregivers and individuals to understand real needs, routines and barriers.
              </p>
              <b>♡</b>
            </article>
            <article data-reveal>
              <span>02</span>
              <strong>Create</strong>
              <p>
                Translate these needs into intuitive interactions, inclusive experiences and thoughtful physical forms.
              </p>
              <b>✳</b>
            </article>
            <article data-reveal>
              <span>03</span>
              <strong>Validate</strong>
              <p>
                Prototype, observe usability, gather feedback and refine with safety and accessibility in mind.
              </p>
              <b>◌</b>
            </article>
          </div>
        </div>
      </section>

      <section className="wrap section about-dual">
        <div className="about-dual-panel">
          <Eyebrow>04 / CHARACTER EXPLORATION</Eyebrow>
          <h2>
            Naru &amp; Bodhi:<br />
            a little more wonder
          </h2>
          <p>
            From Naru the curious storyteller to Bodhi the wise friend, our original characters explore how playful personality sparks imagination and kindness across generations.
          </p>
          <Link href="/shop">Explore PlayNex items ↗</Link>
          <div className="about-panel-icon">✳</div>
        </div>
        <div className="about-dual-panel secondary">
          <Eyebrow>05 / RESPONSIBLE INNOVATION</Eyebrow>
          <h2>
            Trust built into<br />
            our philosophy
          </h2>
          <p>
            Technology should support people while respecting their choices, privacy and relationships—guided by safeguards, cultural inclusion, and evidence.
          </p>
          <Link href="/safety">Explore our trust principles ↗</Link>
          <div className="about-panel-icon">✺</div>
        </div>
      </section>

      <section className="wrap section about-made">
        <span className="made-in-kicker">DESIGNED IN INDIA · GLOBAL IN VISION</span>
        <h2>
          Designed &amp; made in India<br />
          <em>Built for the world</em>
        </h2>
        <p>
          Our vision is to build a global consumer tech brand, designed and made in India, that helps people of all ages learn, connect and thrive.
        </p>
        <Link href="/technology" className="button button-blue">
          Explore our approach ↗
        </Link>
      </section>

      <BottomCTA
        title="Connection begins with a conversation"
        subtitle="Reach out about products, partnership opportunities or an idea worth sharing."
      />
    </main>
  );
}
