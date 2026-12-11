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
              PlayNex Interactive Technologies is building intelligent, interactive companions for people across life stages — making technology a bridge to learning, curiosity, expression, and connection, not a substitute for people.
            </p>
            <Link href="/our-story" className="button button-white">
              Read our story <Arrow size={18} />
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
        <Eyebrow>01 / OUR DESIGN IDEOLOGY</Eyebrow>
        <p>
          &ldquo;The product is the medium; the <em>experience</em> is the purpose.&rdquo;
        </p>
        <span>START WITH THE PERSON, NOT THE DEVICE</span>
      </section>

      <section className="section founders-section">
        <div className="wrap">
          <div className="section-split">
            <div>
              <Eyebrow>02 / THE VISIONARIES BEHIND PLAYNEX</Eyebrow>
              <h2>
                Two founders.
                <br />
                <em>One human belief.</em>
              </h2>
            </div>
            <p className="section-explainer">
              Together, they are shaping a people-first consumer tech company rooted in India and built for a more connected world.
            </p>
          </div>

          <div className="founders-purpose-banner" data-reveal>
            <strong>
              Technology should strengthen human connection — bringing emotional intelligence, meaningful play, and inclusive companionship into everyday life.
            </strong>
          </div>

          <div className="founders-grid">
            <article className="founder-card" data-reveal>
              <div className="founder-monogram" aria-hidden="true">
                SS
              </div>
              <div>
                <span>FOUNDER &amp; DIRECTOR</span>
                <h3>Shilpa Sharda</h3>
                <p>
                  Shaping PlayNex around approachable consumer products where emotional warmth, everyday play, and genuine human usefulness come before technical complexity.
                </p>
              </div>
            </article>
            <article className="founder-card" data-reveal>
              <div className="founder-monogram secondary" aria-hidden="true">
                SS
              </div>
              <div>
                <span>FOUNDER &amp; DIRECTOR</span>
                <h3>Dr. Shivangi Sharma</h3>
                <p>
                  Guiding PlayNex with a focus on inclusive companionship, curious learning, and thoughtful human-centered validation across generations.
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
              <Eyebrow>03 / HOW WE BUILD</Eyebrow>
              <h2>
                Start with the person,
                <br />
                <em>not the device</em>
              </h2>
            </div>
            <p className="section-explainer">
              A practical framework for turning genuine human needs into meaningful consumer technology.
            </p>
          </div>
          <div className="values-three">
            <article data-reveal>
              <span>01 / UNDERSTAND</span>
              <strong>Listen first</strong>
              <p>
                Listen closely to families, learners, caregivers, and individuals to understand real everyday moments worth improving.
              </p>
              <b>♡</b>
            </article>
            <article data-reveal>
              <span>02 / CREATE</span>
              <strong>Shape the experience</strong>
              <p>
                Bring together intuitive interactions, inclusive experiences, and warm physical forms that feel inviting rather than intimidating.
              </p>
              <b>✳</b>
            </article>
            <article data-reveal>
              <span>03 / VALIDATE</span>
              <strong>Refine with care</strong>
              <p>
                Prototype, observe usability, gather feedback, and refine continuously with safety and accessibility at the centre.
              </p>
              <b>◌</b>
            </article>
          </div>
        </div>
      </section>

      <section className="wrap section about-dual">
        <div className="about-dual-panel">
          <Eyebrow>04 / CHARACTER WORLDS &amp; PROTOTYPES</Eyebrow>
          <h2>
            Naru &amp; Bodhi
            <br />
            <em>and cultural roots</em>
          </h2>
          <p>
            From character companions like Naru (the curious storyteller) and Bodhi (the wise friend) to early cultural explorations like Little Krishna in warm plush form, we bring familiar stories into tactile everyday play.
          </p>
          <Link href="/our-story#characters">Meet Naru, Bodhi &amp; our story ↗</Link>
          <div className="about-panel-icon">
            <Spark size={26} />
          </div>
        </div>
        <div className="about-dual-panel secondary">
          <Eyebrow>05 / RESPONSIBLE INNOVATION</Eyebrow>
          <h2>
            Trust built into
            <br />
            <em>the design philosophy</em>
          </h2>
          <p>
            Our approach rests on four commitments: privacy &amp; safety, culture &amp; inclusion, supporting real human relationships, and evidence &amp; accountability before any product claim.
          </p>
          <Link href="/safety">Explore our safety philosophy ↗</Link>
          <div className="about-panel-icon">
            <Shield size={26} />
          </div>
        </div>
      </section>

      <section className="wrap section about-made">
        <span className="made-in-kicker">OUR VISION · ROOTED IN INDIA</span>
        <h2>
          Designed &amp; made in India
          <br />
          <em>for people of all ages</em>
        </h2>
        <p>
          Our vision is to build a global consumer tech brand, designed and made in India, that helps people of all ages learn, connect, and thrive — with meaningful technology that brings us closer.
        </p>
        <Link href="/experience" className="button button-blue">
          <Heart size={18} /> Explore the experience
        </Link>
      </section>

      <BottomCTA
        title="Connection begins with a conversation"
        subtitle="Reach out about companions, partnerships, or ideas that bring people closer."
      />
    </main>
  );
}
