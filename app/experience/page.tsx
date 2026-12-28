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
    'Designing experiences, not just products: explore our lineup of interactive plushies, bedtime companions, AI pets, and programmable robots.',
};

type CatalogDirection = {
  num: string;
  code: string;
  tone: 'blue' | 'amber' | 'teal';
  category: string;
  title: string;
  summary: string;
  points: string[];
  image: string;
  alt: string;
};

const CATALOG_DIRECTIONS: CatalogDirection[] = [
  {
    num: '01',
    code: 'PNT1.1',
    tone: 'blue',
    category: 'INTERACTIVE PLAY',
    title: 'Peek-a-Boo Panda',
    summary: 'Talk-to-me peek-a-boo panda blending voice interaction, movement, and visual play in one companion.',
    points: ['Voice interaction & lively motion', 'Peek-a-boo visual action', 'Easy foot-button play'],
    image: '/images/catalog/pnt1-1-peekaboo-panda.jpg',
    alt: 'HD studio concept of an interactive Peek-a-Boo Panda plush toy with foot-button play icon',
  },
  {
    num: '02',
    code: 'PNT2',
    tone: 'amber',
    category: 'BEDTIME CALM',
    title: 'Breathing Capybara',
    summary: 'A peaceful bedtime helper designed for warm hugging comfort and gentle sleep routines.',
    points: ['Calming melodies & breathing light', 'Warm hugging capybara design', 'Dual-use with backpack straps'],
    image: '/images/catalog/pnt2-breathing-capybara.jpg',
    alt: 'HD studio concept of a peaceful breathing capybara bedtime plush with warm belly glow and backpack straps',
  },
  {
    num: '03',
    code: 'PNT1.2',
    tone: 'teal',
    category: 'SENSORY PLAY',
    title: 'Peek-a-Boo Elephant',
    summary: 'An engaging musical elephant toy crafted for toddlers to discover sound, touch, and motion.',
    points: ['Interactive moving ears', 'Musical peek-a-boo play', 'Encourages sensory development'],
    image: '/images/catalog/pnt1-2-peekaboo-elephant.jpg',
    alt: 'HD studio concept of a soft blue-grey Peek-a-Boo Elephant plush with musical footpad',
  },
  {
    num: '04',
    code: 'PNT3',
    tone: 'blue',
    category: 'MUSIC & CODING',
    title: 'Dancing Robot Toy',
    summary: 'A fun Bluetooth speaker robot toy that dances to the beat and invites playful programming.',
    points: ['Built-in Bluetooth speaker', 'Dances along to music', 'App-programmable movements'],
    image: '/images/catalog/pnt3-dancing-robot.jpg',
    alt: 'HD studio concept of a white and sky-blue dancing Bluetooth speaker robot toy',
  },
  {
    num: '05',
    code: 'PNT4',
    tone: 'amber',
    category: 'MINDFUL CALM',
    title: 'Soothing Mantra Plush',
    summary: 'Gentle colors, a peaceful expression, and glowing Om-inspired calm cues for relaxation and bedtime.',
    points: ['Soothing mantra sound & rattles', 'Soft glowing light cues', 'Tactile comfort for toddlers'],
    image: '/images/catalog/pnt4-mantra-plush.jpg',
    alt: 'HD studio concept of a soothing ivory bedtime plush with a soft golden chest glow',
  },
  {
    num: '06',
    code: 'PNT5',
    tone: 'teal',
    category: 'AI LEARNING',
    title: 'AI Storyteller & Learner',
    summary: 'A language-learning and storytelling companion powered by interactive AI technologies.',
    points: ['AI-assisted language practice', 'Interactive storytelling play', 'Screen-free voice guidance'],
    image: '/images/catalog/pnt5-ai-storyteller.jpg',
    alt: 'HD studio concept of a mint-and-cream AI language learning and storytelling plush companion',
  },
  {
    num: '07',
    code: 'PNT6',
    tone: 'blue',
    category: 'AI COMPANIONSHIP',
    title: 'AI Pet (Cat / Dog)',
    summary: 'Smart interactive pet designed for emotional companionship, learning support, and family bonding (15 × 15 × 25 cm).',
    points: [
      'Multi-language dialogue',
      'Long-term memory',
      'Voice cloning',
      'Game interaction',
      'Learning guidance',
      'Storytelling',
      'Parent chat summary',
      'Emotional expression',
      'Touch-activated wake-up',
    ],
    image: '/images/catalog/pnt6-ai-cat.jpg',
    alt: 'HD studio concept of a smart cream-and-apricot AI pet cat companion with glowing eyes',
  },
  {
    num: '08',
    code: 'PNT7',
    tone: 'amber',
    category: 'AI PLUSH',
    title: 'AI Plush Companion',
    summary: 'Soft, huggable AI-enabled plush companion crafted for warm everyday conversation and comfort.',
    points: ['Ultra-soft plush exterior', 'Smart conversational core', 'Everyday cozy companion'],
    image: '/images/catalog/pnt7-ai-plush.jpg',
    alt: 'HD studio concept of a velvety cream-and-sky-blue AI plush companion toy',
  },
];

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
          </div>
          <div className="experience-hero-art">
            <CompanionVisual variant="mint" />
          </div>
        </div>
      </section>

      {/* Product Exploration Catalog Showcase */}
      <section className="section deck-cream-band" id="directions">
        <div className="wrap">
          <div className="deck-slide-head" data-reveal>
            <Eyebrow>Explore our Super Intelligent Companions</Eyebrow>
            <span className="deck-amber-rule" aria-hidden="true" />
            <h2>
              A broader universe of <em>companions</em>
            </h2>
            <p className="deck-lead">
              Highlights from our interactive toy exploration catalog, from peek-a-boo plushies and soothing bedtime helpers to AI pets and dancing robots.
            </p>
          </div>

          <div className="deck-catalog-grid">
            {CATALOG_DIRECTIONS.map((item) => (
              <article key={item.code} className={`deck-dir-card deck-catalog-card tone-${item.tone}`} data-reveal>
                <div className="deck-catalog-media">
                  <Image
                    src={item.image}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1120px) 50vw, 25vw"
                    alt={item.alt}
                  />
                  <span className={`dir-circle dir-circle-badge ${item.tone}`}>{item.num}</span>
                  <span className="deck-catalog-code">{item.code}</span>
                </div>

                <div className="deck-catalog-body">
                  <small>{item.category}</small>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  {item.points.length > 4 ? (
                    <ul className="deck-catalog-chips" aria-label={`${item.title} features`}>
                      {item.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="deck-catalog-points" aria-label={`${item.title} features`}>
                      {item.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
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
