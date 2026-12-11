import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Eyebrow, BottomCTA, Marquee } from '@/components/Shared';
import { Heart, Spark, Wave, Shield, Check } from '@/components/Icons';

export const metadata: Metadata = {
  alternates: { canonical: '/our-story' },
  title: 'Our story',
  description:
    'Why PlayNex exists: meaningful companions across life stages, rooted in Indian culture, curiosity, and real human connection.',
};

export default function OurStory() {
  return (
    <main id="main">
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
              PlayNex Interactive Technologies is building intelligent, interactive companions for people across life stages — making technology a bridge to learning, curiosity, expression, and connection, not a substitute for people.
            </p>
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

      <section className="section wrap">
        <div className="story-manifesto" data-reveal>
          <Eyebrow>01 / WHY THE WORLD NEEDS MEANINGFUL COMPANIONS</Eyebrow>
          <h2>
            A shift from passive screens
            <br />
            toward <em>purposeful</em>
            <br />
            everyday experiences
          </h2>
          <p>
            The world doesn&apos;t need more noise. It needs thoughtful, voice-led and tactile companions that invite curiosity, encourage confidence, and leave generous room for offline human life.
          </p>
        </div>

        <div className="why-companions-grid">
          <article className="why-card" data-reveal>
            <span>01 / DIGITAL ENGAGEMENT</span>
            <div className="value-icon">
              <Wave size={28} />
            </div>
            <h3>Active, not passive</h3>
            <p>
              Voice-led, hands-on experiences that encourage active participation while leaving room for real-world play and offline life.
            </p>
          </article>
          <article className="why-card" data-reveal>
            <span>02 / LEARNING &amp; EXPRESSION</span>
            <div className="value-icon">
              <Spark size={28} />
            </div>
            <h3>Room to ask</h3>
            <p>
              Low-pressure opportunities to explore ideas, ask questions freely, and practise self-expression without hesitation.
            </p>
          </article>
          <article className="why-card" data-reveal>
            <span>03 / HUMAN CONNECTION</span>
            <div className="value-icon">
              <Heart size={28} />
            </div>
            <h3>Moments to share</h3>
            <p>
              Experiences designed to spark shared conversations, reflection, and belonging across generations.
            </p>
          </article>
        </div>
      </section>

      <section className="mission-block">
        <div className="wrap mission-grid">
          <article data-reveal>
            <span>OUR VISION / 01</span>
            <h2>A global brand from India</h2>
            <p>
              Build a global consumer tech brand, designed and made in India, that helps people of all ages learn, connect, and thrive.
            </p>
          </article>
          <article data-reveal>
            <span>OUR MISSION / 02</span>
            <h2>Meaningful everyday play</h2>
            <p>
              Create thoughtful, accessible companions that make play, learning, and everyday interaction more joyful and meaningful.
            </p>
          </article>
        </div>
      </section>

      <section className="section wrap" id="life-stages">
        <div className="section-split" data-reveal>
          <div>
            <Eyebrow>02 / EVERY CHAPTER OF LIFE</Eyebrow>
            <h2>
              Companionship evolves
              <br />
              <em>with us</em>
            </h2>
          </div>
          <p className="section-explainer">
            Rather than age-bound devices, we envision experiences shaped around the person and their evolving needs across every life stage.
          </p>
        </div>

        <div className="life-stages-grid">
          <article className="life-stage-card" data-reveal>
            <span>STAGE 01</span>
            <h3>Early life</h3>
            <strong>Wonder &amp; comfort</strong>
            <p>
              Soothing moments, playful discovery, and warm, language-rich experiences for earliest curiosity.
            </p>
          </article>
          <article className="life-stage-card" data-reveal>
            <span>STAGE 02</span>
            <h3>Growing years</h3>
            <strong>Curiosity &amp; confidence</strong>
            <p>
              Learning at an individual pace, nurturing imagination, storytelling, and confident self-expression.
            </p>
          </article>
          <article className="life-stage-card" data-reveal>
            <span>STAGE 03</span>
            <h3>Adulthood</h3>
            <strong>Reflection &amp; balance</strong>
            <p>
              Meaningful conversation, calmer everyday focus, and unhurried moments of reflection.
            </p>
          </article>
          <article className="life-stage-card" data-reveal>
            <span>STAGE 04</span>
            <h3>Later life</h3>
            <strong>Connection &amp; memories</strong>
            <p>
              Gentle conversation prompts, reminiscence, and meaningful shared moments with loved ones.
            </p>
          </article>
        </div>
      </section>

      <section className="section wrap" id="characters">
        <div className="section-split" data-reveal>
          <div>
            <Eyebrow>03 / NARU, BODHI &amp; CULTURAL ROOTS</Eyebrow>
            <h2>
              Stories woven into
              <br />
              <em>a little more wonder</em>
            </h2>
          </div>
          <p className="section-explainer">
            From original character companions Naru and Bodhi to our Little Krishna plush exploration, familiar culture and timeless curiosity bring generations together.
          </p>
        </div>

        <div className="value-grid">
          <article data-reveal>
            <div className="value-icon">
              <Spark size={31} />
            </div>
            <span>CHARACTER 01</span>
            <h3>Naru — The curious storyteller</h3>
            <p>
              Brings curiosity, storytelling, music, and a playful spirit of discovery into everyday interactions.
            </p>
          </article>
          <article data-reveal>
            <div className="value-icon">
              <Heart size={31} />
            </div>
            <span>CHARACTER 02</span>
            <h3>Bodhi — The wise friend</h3>
            <p>
              Encourages reflection, imaginative thinking, kindness, and thoughtful questions at every age.
            </p>
          </article>
          <article data-reveal>
            <div className="value-icon">
              <Wave size={31} />
            </div>
            <span>PROTOTYPE EXPLORATION</span>
            <h3>Little Krishna — Stories to life</h3>
            <p>
              A plush toy design exploration rooted in Indian culture — reflecting our belief that beloved stories spark imagination across generations.
            </p>
          </article>
        </div>
      </section>

      <section className="section wrap" id="impact">
        <div className="section-split" data-reveal>
          <div>
            <Eyebrow>04 / SOCIETAL IMPACT</Eyebrow>
            <h2>
              Meaningful experiences can
              <br />
              <em>create lasting value</em>
            </h2>
          </div>
          <p className="section-explainer">
            These are intended outcomes guiding our research; evidence will be developed through user research, feedback, and validation.
          </p>
        </div>

        <div className="impact-grid">
          <article className="impact-card" data-reveal>
            <span>01</span>
            <Spark size={24} />
            <h3>Confidence through learning</h3>
            <p>Supporting curiosity and gentle exploration so learners feel encouraged to ask, try, and grow.</p>
          </article>
          <article className="impact-card" data-reveal>
            <span>02</span>
            <Wave size={24} />
            <h3>Healthier digital engagement</h3>
            <p>Shifting everyday technology away from passive feeds toward intentional, voice-first and tactile moments.</p>
          </article>
          <article className="impact-card" data-reveal>
            <span>03</span>
            <Heart size={24} />
            <h3>Meaningful connections</h3>
            <p>Helping bridge conversations between children, parents, and elders through shared stories and play.</p>
          </article>
          <article className="impact-card" data-reveal>
            <span>04</span>
            <Shield size={24} />
            <h3>Inclusion &amp; wellbeing</h3>
            <p>Designing accessible companions across comfort levels, languages, and chapters of life.</p>
          </article>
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
