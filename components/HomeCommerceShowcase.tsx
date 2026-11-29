import Link from 'next/link';
import {Eyebrow} from './Shared';

export default function HomeCommerceShowcase() {
  return (
    <section className="wrap home-commerce section" data-reveal>
      <div className="section-split">
        <div>
          <Eyebrow>EXPLORE / PLAYNEX CREATIONS</Eyebrow>
          <h2>
            PlayNex Items<br />
            <em>Engineered for connection</em>
          </h2>
        </div>
        <p className="section-explainer">
          Explore official PlayNex items crafted for curiosity, bedtime storytelling, and natural conversation.
        </p>
      </div>

      <div className="home-commerce-grid">
        <Link href="/shop" className="home-commerce-tile hct-one">
          <span className="micro-label">THE PLAYNEX SHOP</span>
          <div className="home-commerce-tile-art">✳</div>
          <div>
            <h3>
              PlayNex Items<br />
              Made to feel
            </h3>
            <p>Official brand creations crafted for conversation and connection.</p>
            <strong>Explore PlayNex shop ↗</strong>
          </div>
        </Link>

        <Link href="/experience" className="home-commerce-tile hct-two">
          <span className="micro-label">INTERACTIVE DEMO</span>
          <div className="home-commerce-tile-art">✺</div>
          <div>
            <h3>
              Interactive Experience<br />
              Screen-free play
            </h3>
            <p>Explore natural voice dialogue and empathetic responses.</p>
            <strong>Try the experience ↗</strong>
          </div>
        </Link>
      </div>
    </section>
  );
}
