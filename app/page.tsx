import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import CompanionVisual from '@/components/CompanionVisual';
import DemoPlayground from '@/components/DemoPlayground';
import LanguageShowcase from '@/components/LanguageShowcase';
import { Arrow, Spark, Heart, Wave, Shield } from '@/components/Icons';
import { Eyebrow, Marquee, BottomCTA } from '@/components/Shared';
import HomeReviewsSlider from '@/components/HomeReviewsSlider';
import type { ProductReview } from '@/app/api/reviews/route';
import { HomeLetter, HomeVision } from '@/components/HomeSections';
import Perspectives from '@/components/Perspectives';
import { getPerspectives } from '@/lib/perspectives';
import StoryMotion from '@/components/StoryMotion';

function getHomeReviews(): ProductReview[] {
  try {
    const file = path.join(process.cwd(), 'data', 'reviews.json');
    if (fs.existsSync(file)) {
      const raw = fs.readFileSync(file, 'utf8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.warn('Could not read reviews for homepage:', err);
  }
  return [];
}

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default async function Home() {
  const perspectives = await getPerspectives();
  const reviews = getHomeReviews();
  return (
    <main id="main">
      <StoryMotion />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'PlayNex Interactive Technologies',
            url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
            logo: `${(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')}/images/playnex-original-logo.png`
          }).replace(/</g, '\\u003c')
        }}
      />
      <section className="hero-frame">
        <div className="hero-panel">
          <div className="hero-grain" />
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <div className="hero-gridlines" />
          <div className="hero-layout wrap">
            <div className="hero-content">
              <Eyebrow light>THE NEXT CHAPTER OF INTERACTIVE CONNECTION</Eyebrow>
              <h1>
                Not just<br />
                something to hold<br />
                <span>Something to<br />connect with</span>
              </h1>
              <p>
                Meet PlayNex. A new vision for interactive items that invite conversation, spark curiosity, and make room for moments that matter. For every age. For everyday life.
              </p>
              <div className="hero-buttons">
                <Link href="/experience" className="text-button light-text">
                  <span className="play-circle">✳</span> Explore our Super Intelligent companions
                </Link>
              </div>
            </div>
            <div className="hero-art">
              <CompanionVisual mascot />
            </div>
          </div>
          <div className="hero-rail wrap">
            <span>CONNECT&nbsp; • &nbsp;INTERACT&nbsp; • &nbsp;THRIVE</span>
            <a href="#philosophy" aria-label="Scroll to philosophy" className="scroll-indicator">
              SCROLL TO EXPLORE ↓
            </a>
          </div>
        </div>
      </section>

      <HomeLetter />

      <section className="home-philosophy section wrap" id="philosophy">
        <div className="section-split" data-reveal>
          <div>
            <h2>Technology should<br />feel a little more <em>human</em></h2>
          </div>
          <p className="section-explainer">
            The best moments rarely ask for a screen. They begin with a conversation, a shared idea, or the simple feeling that someone is listening. We want technology to make more of those moments possible.
          </p>
        </div>
        <div className="belief-grid">
          <article data-reveal className="belief-card belief-dark">
            <span className="card-index">01 / LISTEN</span>
            <div className="belief-graphic chat-graphic">
              <span>How was your day?</span>
              <span>Tell me about it ✳</span>
            </div>
            <div className="belief-info">
              <h3>It starts with<br />a conversation</h3>
              <p>A little exchange can open a world of possibilities.</p>
            </div>
            <span className="corner-arrow">↗</span>
          </article>
          <article data-reveal className="belief-card belief-aqua">
            <span className="card-index">02 / IMAGINE</span>
            <div className="belief-graphic imagination-graphic">
              <div className="imagination-core">✳</div>
              <span className="ring r1" />
              <span className="ring r2" />
              <span className="ring r3" />
            </div>
            <div className="belief-info">
              <h3>Curiosity has<br />no age limit</h3>
              <p>Room for questions, stories and possibilities.</p>
            </div>
            <span className="corner-arrow">↗</span>
          </article>
          <article data-reveal className="belief-card belief-cream">
            <span className="card-index">03 / CONNECT</span>
            <div className="belief-graphic connection-graphic">
              <Heart size={64} />
              <i>✦</i>
              <i>✦</i>
            </div>
            <div className="belief-info">
              <h3>Small moments<br />Real meaning</h3>
              <p>Thoughtful experiences for everyday connection.</p>
            </div>
            <span className="corner-arrow">↗</span>
          </article>
          <article data-reveal className="belief-card belief-together">
            <span className="card-index">04 / TOGETHER</span>
            <div className="belief-graphic together-graphic" aria-hidden="true">
              <i className="together-ring-left" />
              <i className="together-ring-right" />
              <span>∞</span>
            </div>
            <div className="belief-info">
              <h3>For every<br />generation</h3>
              <p>Curiosity and companionship don&apos;t have an age limit.</p>
            </div>
            <span className="corner-arrow">↗</span>
          </article>
        </div>
      </section>

      <section className="companion-spotlight">
        <div className="spotlight-layout wrap">
          <div className="spotlight-image" data-reveal>
            <div className="spotlight-soft">
              <CompanionVisual variant="peach" small cards={false} mascot />
            </div>
            <span className="spotlight-tag">DESIGNED AROUND THE HUMAN EXPERIENCE</span>
          </div>
          <div className="spotlight-copy" data-reveal>
            <h2>PlayNex Super<br /><em>Intelligent Companions</em></h2>
            <div className="spotlight-points spotlight-ai-features">
              <div className="sp-item sp-blue">
                <span>01</span>
                <strong>Intelligent voice recognition</strong>
                <p>AI speech processing recognises spoken words so people can talk to their companion naturally.</p>
              </div>
              <div className="sp-item sp-teal">
                <span>02</span>
                <strong>Conversational AI</strong>
                <p>Each character has a distinct personality that shapes its voice and the way it responds.</p>
              </div>
              <div className="sp-item sp-green">
                <span>03</span>
                <strong>Child safety</strong>
                <p>Content filters help keep conversations appropriate for children.</p>
              </div>
              <div className="sp-item sp-amber">
                <span>04</span>
                <strong>Secure cloud connectivity</strong>
                <p>Integrated hardware and software connect each companion securely to cloud services.</p>
              </div>
              <div className="sp-item sp-coral">
                <span>05</span>
                <strong>Mobile and web access</strong>
                <p>The mobile app and interactive web platform encourage curiosity, creativity and exploration through conversation.</p>
              </div>
            </div>
            <Link href="/technology" className="text-button">
              Explore our technology <Arrow size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-demo section">
        <div className="wrap">
          <div className="section-split" data-reveal>
            <div>
              <h2>A conversation<br />can begin <em>anywhere</em></h2>
            </div>
            <div className="demo-header-aside">
              <p className="section-explainer">
                Not a technical demo. A feeling. We work across different languages to make everyday conversations feel natural, welcoming, and close to home.
              </p>
              <LanguageShowcase />
            </div>
          </div>
          <DemoPlayground />
        </div>
      </section>

      <Marquee />
      <Perspectives section={perspectives} />
      <HomeReviewsSlider initialReviews={reviews} />

      <section className="research-feature" data-reveal>
        <div className="research-feature-inner wrap">
          <div className="research-copy">
            <Eyebrow light>THE THINKING BEHIND IT</Eyebrow>
            <h2>Warm in nature<br /><em>Rigorous in thinking</em></h2>
            <p>
              Meaningful companionship asks for both imagination and care. Our approach starts with people, builds through research, and stays thoughtful about what technology should and should not do.
            </p>
            <Link href="/technology" className="button button-white">
              Explore the technology <Arrow size={18} />
            </Link>
          </div>
          <div className="research-diagram">
            <div className="diagram-halo halo-1" />
            <div className="diagram-halo halo-2" />
            <div className="diagram-halo halo-3" />
            <div className="research-center">
              <Image src="/images/playnex-mark.png" width={160} height={160} alt="" />
            </div>
            <div className="research-chip rc-1"><Spark size={18} /> Human insight</div>
            <div className="research-chip rc-2"><Wave size={19} /> Responsive design</div>
            <div className="research-chip rc-3"><Shield size={18} /> Responsible thinking</div>
          </div>
        </div>
      </section>

      <section className="all-ages-section section wrap" data-reveal>
        <div className="age-header">
          <Eyebrow>FOR EVERY GENERATION</Eyebrow>
          <h2>Because being human<br /><em>is for all of us</em></h2>
          <p>
            For someone bursting with questions. For someone taking a moment to pause. For anyone who simply wants a little more connection.
          </p>
        </div>
        <div className="age-cards">
          <article>
            <span className="age-icon blue">✳</span>
            <h3>The dreamer</h3>
            <p>New worlds begin with a little imagination.</p>
          </article>
          <article>
            <span className="age-icon green">◌</span>
            <h3>The thinker</h3>
            <p>Every good question deserves room to grow.</p>
          </article>
          <article>
            <span className="age-icon gold">♡</span>
            <h3>The conversationalist</h3>
            <p>There is value in being heard, at every age.</p>
          </article>
        </div>
      </section>

      <HomeVision />
      <BottomCTA title="Something wonderful starts with a hello" />
    </main>
  );
}
