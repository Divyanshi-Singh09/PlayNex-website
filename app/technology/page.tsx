import type {Metadata} from 'next';
import Link from 'next/link';
import {Eyebrow, BottomCTA} from '@/components/Shared';
import {Arrow, Wave, Shield, Spark, Heart} from '@/components/Icons';

export const metadata: Metadata = {
  alternates: {canonical: '/technology'},
  title: 'Design Ideology & Technology',
  description:
    'Start with the person, not the device: explore PlayNex’s practical framework for turning genuine human needs into meaningful consumer technology.'
};

export default function Technology() {
  return (
    <main id="main">
      <section className="inner-hero tech-hero">
        <div className="wrap tech-hero-layout">
          <div>
            <Eyebrow light>OUR DESIGN IDEOLOGY</Eyebrow>
            <h1>
              Start with the person,<br />
              <em>not the device</em>
            </h1>
            <p>
              A practical framework for turning genuine human needs into meaningful consumer technology. The product is the medium; the experience is the purpose.
            </p>
            <a href="#principles" className="button button-white">
              Explore our framework <Arrow size={17} />
            </a>
          </div>
          <div className="tech-scene">
            <div className="tech-orbit or1" />
            <div className="tech-orbit or2" />
            <div className="tech-orbit or3" />
            <div className="tech-center">
              ✳
              <span>
                HUMAN
                <br />
                CONNECTION
              </span>
            </div>
            <div className="tech-tag tag-1">
              <Wave size={16} /> Understand
            </div>
            <div className="tech-tag tag-2">
              <Heart size={16} /> Create
            </div>
            <div className="tech-tag tag-3">
              <Shield size={16} /> Validate
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap" id="principles">
        <div className="section-split" data-reveal>
          <div>
            <Eyebrow>01 / RESPONSIBLE INNOVATION</Eyebrow>
            <h2>
              Trust is built into<br />
              <em>the design philosophy</em>
            </h2>
          </div>
          <p className="section-explainer">
            Technology should support people while respecting their choices, privacy and relationships—making technology a bridge to human connection, not a substitute for people.
          </p>
        </div>
        <div className="tech-capability-grid">
          <article data-reveal>
            <span className="cap-icon">
              <Shield size={27} />
            </span>
            <small>01 / PRIVACY &amp; SAFETY</small>
            <h3>Safeguards from day one</h3>
            <p>
              Design with appropriate safeguards, privacy-conscious interactions and safe materials in mind.
            </p>
          </article>
          <article data-reveal>
            <span className="cap-icon">
              <Spark size={27} />
            </span>
            <small>02 / CULTURE &amp; INCLUSION</small>
            <h3>Multilingual &amp; contextual</h3>
            <p>
              Create experiences that respect different languages, cultural contexts and life stages.
            </p>
          </article>
          <article data-reveal>
            <span className="cap-icon">
              <Heart size={27} />
            </span>
            <small>03 / HUMAN RELATIONSHIPS</small>
            <h3>Offline life comes first</h3>
            <p>
              Encourage real-world engagement and keep human support central, leaving room for offline play.
            </p>
          </article>
          <article data-reveal>
            <span className="cap-icon">
              <Wave size={27} />
            </span>
            <small>04 / EVIDENCE &amp; ACCOUNTABILITY</small>
            <h3>Tested with real people</h3>
            <p>
              Use iterative testing and feedback to refine accessibility, safety and usefulness.
            </p>
          </article>
        </div>
      </section>

      <section className="technology-steps">
        <div className="wrap">
          <div className="center-heading">
            <Eyebrow light>02 / FROM HUMAN NEED TO EXPERIENCE</Eyebrow>
            <h2>
              Understand, create,<br />
              <em>and validate</em>
            </h2>
          </div>
          <div className="step-list">
            <div data-reveal>
              <span>01</span>
              <div>
                <h3>Understand</h3>
                <p>
                  Listen to families, learners, caregivers and individuals to understand real needs, routines and barriers.
                </p>
              </div>
              <strong>LISTEN FIRST</strong>
            </div>
            <div data-reveal>
              <span>02</span>
              <div>
                <h3>Create</h3>
                <p>
                  Translate these needs into intuitive interactions, inclusive experiences and thoughtful physical forms.
                </p>
              </div>
              <strong>DESIGN</strong>
            </div>
            <div data-reveal>
              <span>03</span>
              <div>
                <h3>Validate</h3>
                <p>
                  Prototype, observe usability, gather feedback and refine with safety and accessibility in mind.
                </p>
              </div>
              <strong>REFINE</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-split">
          <div>
            <Eyebrow>03 / OUR RESPONSIBILITY</Eyebrow>
            <h2>
              Thoughtful also means<br />
              <em>transparent</em>
            </h2>
          </div>
          <div>
            <p className="section-explainer">
              We believe product-specific safety, privacy, age suitability and connected features must be clearly explained and supported by evidence before any product is sold.
            </p>
            <Link href="/safety" className="text-button">
              Our responsibility principles <Arrow size={18} />
            </Link>
          </div>
        </div>
      </section>

      <BottomCTA title="Let's build a more human future" />
    </main>
  );
}
