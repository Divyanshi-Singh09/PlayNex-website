import StoryMotion from '@/components/StoryMotion';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Eyebrow, BottomCTA } from '@/components/Shared';
import { Arrow } from '@/components/Icons';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About PlayNex Interactive Technologies',
  description:
    'PlayNex Interactive is an AI-first consumer tech startup based in India. Meet our founders, vision, approach, companions, and Naru & Bodhi.',
};

const DESIGN_STEPS = [
  {
    num: '01',
    title: 'Understand the human experience',
    body: 'Begin with people, their needs, and the moments that matter.',
  },
  {
    num: '02',
    title: 'Design meaningful interactions',
    body: 'Bring voice, language, and touch together to create intuitive, engaging, and natural experiences.',
  },
  {
    num: '03',
    title: 'Create. Test. Refine.',
    body: 'Transform ideas into prototypes, validate the user experience, and refine every detail for manufacturing.',
  },
];

const COMPANIONS = [
  {
    name: 'Peek-a-boo Panda',
    desc: 'Press its foot to start a game of peek-a-boo.',
    image: '/images/catalog/pnt1-1-peekaboo-panda.jpg',
    tone: 'mint',
  },
  {
    name: 'Musical Elephant',
    desc: 'Its ears move to music as it plays peek-a-boo.',
    image: '/images/catalog/pnt1-2-peekaboo-elephant.jpg',
    tone: 'mint',
  },
  {
    name: 'Bedtime Capybara',
    desc: 'A soft light brightens and dims to gentle music.',
    image: '/images/catalog/pnt2-breathing-capybara.jpg',
    tone: 'cream',
  },
  {
    name: 'Mantra Plush',
    desc: 'Soft chants accompany a glowing Om symbol.',
    image: '/images/catalog/pnt4-mantra-plush.jpg',
    tone: 'cream',
  },
  {
    name: 'Storytelling Owl',
    desc: 'Spoken stories help listeners practise new words.',
    image: '/images/catalog/pnt5-ai-storyteller.jpg',
    tone: 'sky',
  },
  {
    name: 'Dancing Robot',
    desc: 'Choose a song and program a dance in the app.',
    image: '/images/catalog/pnt3-dancing-robot.jpg',
    tone: 'sky',
  },
  {
    name: 'Interactive Pet',
    desc: 'A touch wakes the cat for games and conversation.',
    image: '/images/catalog/pnt6-ai-cat.jpg',
    tone: 'blush',
  },
  {
    name: 'Interactive Plush',
    desc: 'A soft grey bunny wears a heart on its chest.',
    image: '/images/catalog/pnt7-ai-plush.jpg',
    tone: 'blush',
  },
];

const LIFE_STAGES = [
  {
    stage: 'Childhood',
    body: 'Children need encouragement to try again. A playful reply can turn a first attempt into a conversation.',
    dot: 'gold',
  },
  {
    stage: 'Teenage years',
    body: 'Teenagers want to feel accepted. Practising a difficult conversation can help them find their own words.',
    dot: 'mint',
  },
  {
    stage: 'Adulthood',
    body: 'After a demanding day, a familiar voice or a favourite song can offer a moment of calm.',
    dot: 'coral',
  },
  {
    stage: 'Later life',
    body: 'Being heard matters. A question about a favourite place can bring back memories worth sharing with family.',
    dot: 'sky',
  },
];

const AI_FEATURES = [
  {
    title: 'Intelligent voice recognition',
    body: 'AI speech processing recognises spoken words so people can talk to their companion naturally.',
  },
  {
    title: 'Conversational AI',
    body: 'Each character has a distinct personality that shapes its voice and the way it responds.',
  },
  {
    title: 'Child safety',
    body: 'Content filters help keep conversations appropriate for children.',
  },
  {
    title: 'Secure cloud connectivity',
    body: 'Integrated hardware and software connect each companion securely to cloud services.',
  },
  {
    title: 'Mobile and web access',
    body: 'The mobile app and interactive web platform encourage curiosity, creativity and exploration through conversation.',
  },
];

const DISCLAIMERS = [
  {
    title: 'Using a companion',
    body: 'Features and age recommendations vary by product. Follow the guidance for your companion, including any instructions for adult supervision.',
  },
  {
    title: 'AI and emotional intelligence',
    body: 'Voice-enabled companions use conversational AI to respond to speech. A character can sound caring, but it does not feel emotions. AI can make mistakes, so check important information.',
  },
  {
    title: 'Human care and guidance',
    body: 'A PlayNex companion is an interactive device. It cannot take the place of a parent, caregiver, teacher, counsellor, psychologist or therapist.',
  },
];

export default function About() {
  return (
    <main id="main" className="ab-page">
      <StoryMotion />

      {/* Page 1: Cover — Connection with feeling */}
      <section className="ab-hero" data-gsap="rise">
        <div className="wrap ab-hero-grid">
          <div className="ab-hero-copy">
            <span className="ab-amber-bar" aria-hidden="true" />
            <Eyebrow light>INTERACTIVE COMPANIONS FOR ALL AGES</Eyebrow>
            <h1>
              Connection
              <br />
              <span className="ab-mint">with</span>{' '}
              <span className="ab-gold">feeling</span>
            </h1>
            <p className="ab-hero-tagline">
              Emotional intelligence. A new way of life.
            </p>
            <div className="ab-hero-pill">Connect · Interact · Thrive</div>
            <div className="ab-hero-actions">
              <Link href="/experience#directions" className="button button-white">
                Explore companions <Arrow size={17} />
              </Link>
              <a href="#founders" className="text-button light-text">
                Meet our founders <Arrow size={16} />
              </a>
            </div>
          </div>

          <div className="ab-hero-visual">
            <span className="ab-orbit ab-orbit-1" aria-hidden="true" />
            <span className="ab-orbit ab-orbit-2" aria-hidden="true" />
            <span className="ab-orbit ab-orbit-3" aria-hidden="true" />
            <span className="ab-dot ab-dot-gold" aria-hidden="true" />
            <span className="ab-dot ab-dot-gold-sm" aria-hidden="true" />
            <span className="ab-dot ab-dot-mint" aria-hidden="true" />
            <span className="ab-dot ab-dot-coral" aria-hidden="true" />
            <div className="ab-hero-medallion">
              <Image
                src="/images/mascots-duo.png"
                width={756}
                height={533}
                priority
                alt="Naru and Bodhi — PlayNex interactive companions"
                className="ab-hero-mascot-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Page 2: Company Profile & Founders */}
      <section id="founders" className="ab-profile-section">
        <div className="wrap ab-profile-top" data-reveal>
          <div className="ab-profile-header">
            <Eyebrow>COMPANY PROFILE</Eyebrow>
            <h2>About PlayNex</h2>
          </div>

          <div className="ab-profile-copy">
            <p className="ab-profile-lead">
              PlayNex Interactive is an AI-first consumer tech startup based in India.
            </p>
            <p>
              Our team brings together conversational AI, voice technology and design. We study how people of different ages speak, listen and respond to one another.
            </p>

            <div className="ab-founders-intro">
              <h3>Our founders</h3>
              <p>
                Shilpa Sharda and Dr. Shivangi Sharma founded PlayNex to bring learning and companionship to people of all ages.
              </p>
            </div>
          </div>
        </div>

        <div className="ab-founders-wave-band">
          <div className="wrap ab-founders-grid">
            <article className="ab-founder-card" data-reveal>
              <div className="ab-founder-ring ring-mint">
                <Image
                  src="/images/founder-shilpa.png"
                  width={180}
                  height={180}
                  alt="Shilpa Sharda, Founding Director at PlayNex"
                />
              </div>
              <h3>Shilpa Sharda</h3>
              <span className="ab-role-mint">Founding Director</span>
            </article>

            <article className="ab-founder-card" data-reveal>
              <div className="ab-founder-ring ring-gold">
                <Image
                  src="/images/founder-shivangi.png"
                  width={180}
                  height={180}
                  alt="Dr. Shivangi Sharma, Founding Director at PlayNex"
                />
              </div>
              <h3>Dr. Shivangi Sharma</h3>
              <span className="ab-role-gold">Founding Director</span>
            </article>
          </div>
        </div>
      </section>

      {/* Page 3: Vision & Mission */}
      <section className="ab-vm-section">
        <div className="ab-vm-grid">
          <article className="ab-vm-card ab-vm-vision" data-reveal>
            <span className="ab-vm-ring" aria-hidden="true" />
            <span className="ab-vm-ring r2" aria-hidden="true" />
            <span className="ab-kicker gold">OUR VISION</span>
            <p>
              Build a global brand, designed and made in India, that helps people learn, connect, and thrive.
            </p>
          </article>

          <article className="ab-vm-card ab-vm-mission" data-reveal>
            <span className="ab-kicker teal">OUR MISSION</span>
            <p>
              To inspire curiosity, foster meaningful learning, and bring emotionally intelligent companionship into everyday life.
            </p>
          </article>
        </div>
      </section>

      {/* Page 4: Our Approach — How we design */}
      <section className="ab-approach-section">
        <div className="wrap ab-approach-top" data-reveal>
          <div className="ab-section-head">
            <Eyebrow>OUR APPROACH</Eyebrow>
            <h2>How we design</h2>
          </div>

          <div className="ab-mascot-quote">
            <div className="ab-avatar-ring ring-teal">
              <Image
                src="/images/avatar-bodhi.png"
                width={76}
                height={76}
                alt="Bodhi the wise owl"
              />
            </div>
            <div>
              <span className="ab-quote-speaker">BODHI</span>
              <p>When would you like a reply, and when would you prefer a moment of quiet?</p>
            </div>
          </div>
        </div>

        <div className="ab-approach-mint">
          <div className="wrap ab-steps-grid">
            {DESIGN_STEPS.map((step) => (
              <article className="ab-step-card" key={step.num} data-reveal>
                <span className="ab-step-num">{step.num}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Page 5: Product Prototypes — Your companions */}
      <section className="section ab-companions-section">
        <div className="wrap">
          <div className="ab-section-head ab-center-head" data-reveal>
            <Eyebrow>PRODUCT PROTOTYPES</Eyebrow>
            <h2>Your companions</h2>
          </div>

          <div className="ab-companions-grid">
            {COMPANIONS.map((item) => (
              <article className={`ab-companion-card tone-${item.tone}`} key={item.name} data-reveal>
                <div className="ab-companion-thumb">
                  <Image
                    src={item.image}
                    width={160}
                    height={160}
                    alt={item.name}
                  />
                </div>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ab-inline-cta" data-reveal>
            <Link href="/experience#directions" className="button button-blue">
              Explore all companions <Arrow size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Page 6: Who We Design For — Companionship at every stage of life */}
      <section className="section ab-stages-section">
        <div className="wrap ab-stages-wrap">
          <div className="ab-section-head" data-reveal>
            <Eyebrow light>WHO WE DESIGN FOR</Eyebrow>
            <h2>
              Companionship at
              <br />
              <span className="ab-mint">every stage of life</span>
            </h2>
          </div>

          <div className="ab-timeline">
            {LIFE_STAGES.map((item) => (
              <article className="ab-timeline-item" key={item.stage} data-reveal>
                <span className={`ab-timeline-dot dot-${item.dot}`} aria-hidden="true" />
                <div>
                  <h3>{item.stage}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ab-mascot-quote is-dark" data-reveal>
            <div className="ab-avatar-ring ring-gold">
              <Image
                src="/images/avatar-naru.png"
                width={76}
                height={76}
                alt="Naru"
              />
            </div>
            <div>
              <span className="ab-quote-speaker gold">NARU</span>
              <p>Would you like to practise what you want to say?</p>
            </div>
          </div>
        </div>
      </section>

      {/* Page 7: About the Technology — PlayNex AI smart products */}
      <section className="ab-tech-section">
        <div className="wrap ab-tech-top" data-reveal>
          <div className="ab-section-head">
            <Eyebrow>ABOUT THE TECHNOLOGY</Eyebrow>
            <h2>PlayNex AI smart products</h2>
          </div>
          <Link href="/technology" className="text-button">
            Explore the technology <Arrow size={16} />
          </Link>
        </div>

        <div className="ab-tech-mint">
          <div className="wrap ab-tech-grid">
            {AI_FEATURES.map((feat) => (
              <article className="ab-tech-item" key={feat.title} data-reveal>
                <span className="ab-tech-bullet" aria-hidden="true" />
                <div>
                  <h3>{feat.title}</h3>
                  <p>{feat.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Page 8: Disclaimer — Product Purpose and Usage */}
      <section className="section ab-disclaimer-section">
        <div className="wrap">
          <div className="ab-disclaimer-head" data-reveal>
            <Eyebrow>DISCLAIMER</Eyebrow>
            <h2>Product Purpose and Usage</h2>
            <p>
              PlayNex companions support learning, creativity, entertainment and everyday conversation across age groups.
            </p>
          </div>

          <div className="ab-disclaimer-grid">
            {DISCLAIMERS.map((d) => (
              <article className="ab-disclaimer-card" key={d.title} data-reveal>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Page 9: Knowledge and Wisdom — Meet Naru & Bodhi */}
      <section className="ab-duo-section">
        <div className="wrap ab-duo-top" data-reveal>
          <div className="ab-section-head ab-center-head">
            <Eyebrow>KNOWLEDGE AND WISDOM</Eyebrow>
            <h2>Meet Naru &amp; Bodhi</h2>
          </div>

          <div className="ab-duo-image-wrap">
            <Image
              src="/images/naru-bodhi-studio.webp"
              width={1408}
              height={792}
              alt="Naru holding a tanpura and Bodhi the owl holding a book"
              className="ab-duo-image"
            />
          </div>
        </div>

        <div className="ab-duo-dark">
          <div className="wrap">
            <div className="ab-duo-grid">
              <article className="ab-duo-col" data-reveal>
                <h3 className="ab-gold">Naru</h3>
                <span className="ab-duo-role">Knowledge</span>
                <p>
                  Nervous about a presentation? Tell me your topic. We can check the facts and practise answers to likely questions.
                </p>
              </article>

              <article className="ab-duo-col" data-reveal>
                <h3 className="ab-mint">Bodhi</h3>
                <span className="ab-duo-role">Wisdom</span>
                <p>
                  Now think about your audience. What do you want them to remember? We can choose an example they can relate to.
                </p>
              </article>
            </div>

            <div className="ab-duo-footer" data-reveal>
              <p>Together, we help you decide what to do next.</p>
            </div>
          </div>
        </div>
      </section>

      <BottomCTA
        title="Connection begins with a conversation"
        subtitle="Reach out about companions, partnerships, or ideas that bring people closer."
      />
    </main>
  );
}
