import Link from 'next/link';
import Image from 'next/image';
import {
  Arrow,
  InstagramIcon,
  FacebookIcon,
  LinkedInIcon,
  WhatsAppIcon
} from './Icons';

export default function SiteFooter() {
  return (
    <>
      <section className="footer-banner-band" aria-label="PlayNex brand promise">
        <div className="footer-top wrap">
          <span className="banner-orb banner-orb-left" aria-hidden="true" />
          <span className="banner-orb banner-orb-right" aria-hidden="true" />

          <div className="footer-banner-inner">
            <Image
              src="/images/playnex-nav-logo.png"
              width={230}
              height={70}
              unoptimized
              alt="PlayNex Interactive Technologies"
              className="footer-banner-logo"
            />

            <div className="footer-banner-pill">
              <span>CONNECT &nbsp;·&nbsp; INTERACT &nbsp;·&nbsp; THRIVE</span>
            </div>

            <h2>
              More than products
              <span className="footer-heading-sep" aria-hidden="true"> · </span>
              <br className="footer-heading-break" />
              <em>Moments that matter</em>
            </h2>

            <p className="footer-banner-sub">
              Thoughtful interactive companions crafted for curiosity, calm, and everyday connection.
            </p>

            <ul className="footer-banner-traits" aria-label="PlayNex pillars">
              <li>
                <span className="trait-dot dot-green" aria-hidden="true" />
                Screen-Free Comfort
              </li>
              <li>
                <span className="trait-dot dot-amber" aria-hidden="true" />
                For Every Age
              </li>
              <li>
                <span className="trait-dot dot-coral" aria-hidden="true" />
                Built with Care
              </li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-bottom wrap">
        <div className="footer-logo">
          <p>
            PlayNex original creations engineered for meaningful connection.<br />
            Connection, at every age.
          </p>

          {/* Social Media Channels */}
          <div className="footer-social-block">
            <span className="footer-social-title">CONNECT WITH US</span>
            <div className="footer-social-icons">
              <a
                href="https://www.instagram.com/playnexinteractive"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PlayNex on Instagram"
                className="footer-social-btn instagram"
                title="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href="https://www.facebook.com/playnexinteractive"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PlayNex on Facebook"
                className="footer-social-btn facebook"
                title="Facebook"
              >
                <FacebookIcon size={18} />
              </a>
              <a
                href="https://www.linkedin.com/company/playnex-interactive"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PlayNex on LinkedIn"
                className="footer-social-btn linkedin"
                title="LinkedIn"
              >
                <LinkedInIcon size={18} />
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=919876543210&text=Hi%20PlayNex%20team,%20I%20have%20a%20question%20about%20your%20products"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="footer-social-btn whatsapp"
                title="WhatsApp Support"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          <Link
            href="/privacy"
            className="footer-dpdp-badge"
            aria-label="DPDP Act, 2023 privacy policy notice"
          >
            <Image
              src="/images/dpdp-act-badge.png"
              width={46}
              height={46}
              unoptimized
              alt="India Digital Personal Data Protection Act, 2023 badge"
              className="footer-dpdp-img"
            />
            <span className="footer-dpdp-text">
              <strong>DPDP Act, 2023</strong>
              <small>Data Privacy Aligned</small>
            </span>
          </Link>
        </div>

        <div className="footer-columns">
          <div>
            <span>EXPLORE</span>
            <Link href="/shop">Shop PlayNex</Link>
            <Link href="/experience">Experience</Link>
            <Link href="/technology">Technology</Link>
          </div>
          <div>
            <span>PLAYNEX</span>
            <Link href="/about">About us</Link>
            <Link href="/technology">Technology</Link>
            <Link href="/our-story">Our story</Link>
            <Link href="/journal">Journal</Link>
          </div>
          <div>
            <span>HELP</span>
            <Link href="/contact">Contact</Link>
            <Link href="/faq">FAQs</Link>
            <Link href="/shipping">Shipping</Link>
            <Link href="/returns">Returns</Link>
          </div>
          <div>
            <span>SOCIAL</span>
            <a href="https://www.instagram.com/playnexinteractive" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            <a href="https://www.facebook.com/playnexinteractive" target="_blank" rel="noopener noreferrer">Facebook ↗</a>
            <a href="https://www.linkedin.com/company/playnex-interactive" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>
      </div>

      <div className="footer-base wrap">
        <p>© {new Date().getFullYear()} PlayNex Interactive Technologies</p>
        <span>CONNECT · INTERACT · THRIVE</span>
        <Link href="#main">
          Back to top <Arrow size={14} />
        </Link>
      </div>
      </footer>
    </>
  );
}
