import type {Metadata} from 'next';
import {Eyebrow, BottomCTA} from '@/components/Shared';
import {Shield, Heart, Check, Spark} from '@/components/Icons';

export const metadata: Metadata = {
  alternates: {canonical: '/safety'},
  title: 'Responsible Innovation & Trust',
  description:
    'Trust is built into the PlayNex design philosophy: privacy & safety, culture & inclusion, human relationships, and evidence & accountability.'
};

export default function Safety() {
  return (
    <main id="main">
      <section className="inner-hero safety-hero">
        <div className="wrap safety-hero-layout">
          <div>
            <Eyebrow>RESPONSIBLE INNOVATION</Eyebrow>
            <h1>
              Trust is built into<br />
              <em>the design philosophy</em>
            </h1>
            <p>
              Technology should support people while respecting their choices, privacy and relationships. Here is how PlayNex approaches creating companions worthy of lasting trust.
            </p>
          </div>
          <div className="shield-art">
            <div className="shield-orbit orbit-one" />
            <div className="shield-orbit orbit-two" />
            <div className="shield-center">
              <Shield size={115} />
            </div>
            <span>HUMAN FIRST</span>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-split">
          <div>
            <Eyebrow>01 / FOUR PILLARS OF TRUST</Eyebrow>
            <h2>
              Care should not<br />
              be an <em>afterthought</em>
            </h2>
          </div>
          <p className="section-explainer">
            The promises that matter most should be specific, understandable, testable, and reflected in every conversation and physical form.
          </p>
        </div>
        <div className="safety-grid">
          <article data-reveal>
            <span>01 / PRIVACY &amp; SAFETY</span>
            <Shield size={32} />
            <h3>Privacy &amp; safety</h3>
            <p>
              Design with appropriate safeguards, privacy-conscious interactions and safe materials in mind.
            </p>
          </article>
          <article data-reveal>
            <span>02 / CULTURE &amp; INCLUSION</span>
            <Spark size={32} />
            <h3>Culture &amp; inclusion</h3>
            <p>
              Create experiences that respect different languages, cultural contexts and life stages.
            </p>
          </article>
          <article data-reveal>
            <span>03 / HUMAN RELATIONSHIPS</span>
            <Heart size={32} />
            <h3>Human relationships</h3>
            <p>
              Encourage real-world engagement and keep human support central—technology as a bridge, never a substitute.
            </p>
          </article>
          <article data-reveal>
            <span>04 / EVIDENCE &amp; ACCOUNTABILITY</span>
            <Check size={32} />
            <h3>Evidence &amp; accountability</h3>
            <p>
              Use iterative testing and feedback to refine accessibility, safety and usefulness.
            </p>
          </article>
        </div>
      </section>

      <section className="trust-statement">
        <div className="wrap">
          <Eyebrow light>02 / AN IMPORTANT DISTINCTION</Eyebrow>
          <h2>
            Intent is not<br />
            <em>a product claim</em>
          </h2>
          <p>
            These pages describe PlayNex&apos;s design principles and vision. They do not certify that any particular product is medically therapeutic, suitable for every age, fully private, or independently safety tested. Published product-specific capabilities and policies should be confirmed by the PlayNex team before launch.
          </p>
        </div>
      </section>

      <section className="section wrap">
        <div className="center-heading">
          <Eyebrow>03 / BEFORE THE FIRST PRODUCT LAUNCH</Eyebrow>
          <h2>
            Transparency is part<br />
            <em>of the experience</em>
          </h2>
          <p>
            The website will need verified product-specific information on the following areas when products become available.
          </p>
        </div>
        <div className="trust-checklist">
          <div>
            <Check size={18} /> Product age guidance and intended uses
          </div>
          <div>
            <Check size={18} /> Data collection, storage and deletion policy
          </div>
          <div>
            <Check size={18} /> Device connectivity and service dependencies
          </div>
          <div>
            <Check size={18} /> Safety, compliance and testing evidence
          </div>
          <div>
            <Check size={18} /> Warranty, refunds and support information
          </div>
          <div>
            <Check size={18} /> Accessibility and usage limitations
          </div>
        </div>
      </section>

      <BottomCTA
        title="Questions are welcome"
        subtitle="For specific product questions or partnership discussions, reach out to our team."
      />
    </main>
  );
}
