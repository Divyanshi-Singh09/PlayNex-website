import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {Eyebrow, BottomCTA, Marquee} from '@/components/Shared';
import {Heart, Spark, Wave, Arrow} from '@/components/Icons';

export const metadata: Metadata = {
  alternates: {canonical: '/our-story'},
  title: 'Our story & societal impact',
  description:
    'PlayNex Interactive Technologies is building intelligent, interactive companions for people across life stages—designed and made in India with global ambition.'
};

export default function OurStory() {
  return (
    <main id="main">
      <section className="story-hero">
        <div className="wrap story-hero-inner">
          <div>
            <Eyebrow>OUR STORY &amp; OBJECTIVE</Eyebrow>
            <h1>
              Building intelligent companions <em>across life stages</em>
            </h1>
            <p>
              Inspired by the need for more meaningful everyday interaction, we aim to make technology a bridge to learning, curiosity, expression and connection—not a substitute for people.
            </p>
            <div className="hero-buttons">
              <Link href="/about#founders" className="button button-blue">
                Meet our founders <Arrow size={17} />
              </Link>
            </div>
          </div>
          <div className="story-symbol">
            <div className="story-symbol-ring" />
            <Image src="/images/mascots-duo.png" alt="Naru and Bodhi — PlayNex original characters" width={756} height={533} />
          </div>
        </div>
      </section>

      <Marquee />

      <section className="section wrap">
        <div className="story-manifesto" data-reveal>
          <Eyebrow>01 / WHY WE EXIST</Eyebrow>
          <h2>
            Two founders. One belief:<br />
            technology should strengthen<br />
            <em>human connection</em>
          </h2>
          <p>
            Founded by Shilpa Sharda and Dr. Shivangi Sharma, PlayNex brings emotional intelligence, meaningful play, and inclusive companionship into everyday life—shifting from passive consumption toward active, joyful moments.
          </p>
        </div>
      </section>

      <section className="mission-block">
        <div className="wrap mission-grid">
          <article data-reveal>
            <span>OUR VISION / 01</span>
            <h2>Designed in India, thriving globally</h2>
            <p>
              Build a global consumer tech brand, designed and made in India, that helps people of all ages learn, connect and thrive.
            </p>
          </article>
          <article data-reveal>
            <span>OUR MISSION / 02</span>
            <h2>Thoughtful, accessible companions</h2>
            <p>
              Create thoughtful, accessible companions that make play, learning and everyday interaction more joyful and meaningful.
            </p>
          </article>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-split" data-reveal>
          <div>
            <Eyebrow>02 / SOCIETAL IMPACT</Eyebrow>
            <h2>
              Meaningful experiences can<br />
              <em>create lasting value</em>
            </h2>
          </div>
          <p className="section-explainer">
            Our intended impact extends from individuals and families to society—shaped around real human wellbeing and healthy everyday habits.
          </p>
        </div>
        <div className="impact-grid">
          <article data-reveal>
            <span className="impact-num">01</span>
            <h3>Confidence through learning</h3>
            <p>
              Offer more opportunities to ask questions, practise language and explore ideas without fear of judgement.
            </p>
          </article>
          <article data-reveal>
            <span className="impact-num">02</span>
            <h3>Healthier digital engagement</h3>
            <p>
              Encourage active participation and balanced routines, with space for offline play and real conversations.
            </p>
          </article>
          <article data-reveal>
            <span className="impact-num">03</span>
            <h3>Meaningful connections</h3>
            <p>
              Create prompts for storytelling, shared experiences and conversations across generations.
            </p>
          </article>
          <article data-reveal>
            <span className="impact-num">04</span>
            <h3>Inclusion &amp; wellbeing</h3>
            <p>
              Design for differing needs, languages and life stages; encourage expression, empathy and belonging.
            </p>
          </article>
        </div>
        <p className="disclaimer-copy">
          These are intended outcomes; evidence will be developed through user research, feedback and validation.
        </p>
      </section>

      <section className="section wrap" style={{paddingTop: 20}}>
        <div className="section-split" data-reveal>
          <div>
            <Eyebrow>03 / CHARACTERS WITH PERSONALITY</Eyebrow>
            <h2>
              Meet Naru &amp; Bodhi:<br />
              <em>a little more wonder</em>
            </h2>
          </div>
          <p className="section-explainer">
            A prototype-toy design exploration for two original PlayNex characters—reflecting our belief that familiar stories spark imagination across generations.
          </p>
        </div>
        <div className="value-grid">
          <article data-reveal>
            <div className="value-icon">
              <Spark size={31} />
            </div>
            <span>01</span>
            <h3>Naru</h3>
            <p>
              The curious storyteller—brings curiosity, storytelling and a spirit of discovery into play.
            </p>
          </article>
          <article data-reveal>
            <div className="value-icon">
              <Heart size={31} />
            </div>
            <span>02</span>
            <h3>Bodhi</h3>
            <p>
              The wise friend—encourages reflection, imaginative thinking and kindness.
            </p>
          </article>
          <article data-reveal>
            <div className="value-icon">
              <Wave size={31} />
            </div>
            <span>03</span>
            <h3>Cultural warmth</h3>
            <p>
              Familiar cultural roots paired with approachable, screen-free tactile forms for every generation.
            </p>
          </article>
        </div>
      </section>

      <section className="india-banner">
        <div className="wrap india-banner-inner">
          <span>DESIGNED IN INDIA · GLOBAL IN VISION</span>
          <h2>
            Designed in India<br />
            <em>Thinking beyond borders</em>
          </h2>
          <p>
            Shaping a people-first consumer tech company rooted in India and built for a more connected world.
          </p>
        </div>
      </section>

      <BottomCTA
        title="This is just the beginning"
        subtitle="Join us as we imagine the next chapter of human-centered interactive technology."
      />
    </main>
  );
}
