import Link from 'next/link';
import Image from 'next/image';

export function HomeLetter() {
  return (
    <>
      <div className="home-kindness-strip" aria-label="Our principles">
        <div className="home-kindness-track">
          {[0, 1].map((n) => (
            <span key={n} className="kindness-group">
              <span>THOUGHTFULLY DESIGNED</span>
              <b>✳</b>
              <span>HUMAN CONNECTION</span>
              <b>✳</b>
              <span>MADE FOR REAL MOMENTS</span>
              <b>✳</b>
              <span>CURIOSITY AT EVERY AGE</span>
              <b>✳</b>
            </span>
          ))}
        </div>
      </div>

      <section className="home-letter-section" id="more-human" aria-labelledby="human-title">
        <div className="wrap home-letter-intro" data-home-reveal>
          <p className="eyebrow">
            <span className="eyebrow-indicator" /> AN OPEN LETTER FROM PLAYNEX
          </p>
          <h2 id="human-title">
            The future is intelligent
            <br />
            <span>
              Let&apos;s make it <i>feel</i> human
            </span>
          </h2>
          <div className="home-letter-bottom">
            <span className="home-letter-symbol" aria-hidden="true">
              ✳
            </span>
            <p>
              Not another device demanding attention. Not another screen to scroll. Just a more
              natural way to share a thought, ask a question, create a story or enjoy a quiet
              moment. That&apos;s the kind of connection we&apos;re designing for.
            </p>
          </div>
        </div>

        <div className="moments-stage wrap" data-home-reveal>
          <article className="moment-card moment-curious">
            <div className="moment-card-head">
              <span>01 / WONDER</span>
              <span>↗</span>
            </div>
            <div className="moment-orbit">
              <span>✦</span>
              <i />
              <i />
            </div>
            <div className="moment-card-bottom">
              <h3>
                For the
                <br />
                &quot;what if?&quot; people
              </h3>
              <p>Some of the best journeys begin with a question.</p>
            </div>
          </article>

          <article className="moment-card moment-calm">
            <div className="moment-card-head">
              <span>02 / PRESENCE</span>
              <span>↗</span>
            </div>
            <div className="moment-mascot-halo">
              <Image
                src="/images/mascot-owl.png"
                width={352}
                height={419}
                alt="Bodhi, PlayNex wise friend mascot"
                className="moment-mascot-img"
              />
            </div>
            <div className="moment-card-bottom">
              <h3>
                For the small,
                <br />
                quiet moments
              </h3>
              <p>Connection can be gentle, simple and unhurried.</p>
            </div>
          </article>

          <article className="moment-card moment-together">
            <div className="moment-card-head">
              <span>03 / TOGETHER</span>
              <span>↗</span>
            </div>
            <div className="moment-mascot-halo moment-mascot-sage">
              <Image
                src="/images/mascot-sage.png"
                width={370}
                height={533}
                alt="Naru, PlayNex curious storyteller mascot"
                className="moment-mascot-img"
              />
            </div>
            <div className="moment-card-bottom">
              <h3>
                For every
                <br />
                generation
              </h3>
              <p>Curiosity and companionship don&apos;t have an age limit.</p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

export function HomeVision() {
  return (
    <section className="home-vision-section" aria-labelledby="vision-title">
      <div className="wrap home-vision-inner" data-home-reveal>
        <div className="vision-sparks" aria-hidden="true">
          ✳ <span>○</span> ✦
        </div>
        <p className="eyebrow light">CONNECTION / INTERACTION / THRIVING</p>
        <h2 id="vision-title">
          We make room
          <br />
          for <em>the human side</em>
          <br />
          of technology
        </h2>
        <p>A more connected tomorrow begins with what we choose to create today.</p>
        <div className="home-vision-actions">
          <Link href="/about" className="button button-white">
            Get to know PlayNex <span>↗</span>
          </Link>
          <Link href="/contact" className="text-button light-text">
            Start a conversation →
          </Link>
        </div>
      </div>
    </section>
  );
}
