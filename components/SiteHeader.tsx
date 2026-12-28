'use client';

import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import {useEffect, useState} from 'react';
import {Arrow, MenuIcon, Close} from './Icons';

const left = [
  {href: '/shop', label: 'Shop'},
  {href: '/experience', label: 'Experience'}
];

const right = [
  {href: '/#voices', label: 'Voices'},
  {href: '/about', label: 'About us'},
  {href: '/technology', label: 'Technology'}
];

const mobileItems = [
  {href: '/shop', label: 'Shop'},
  {href: '/experience', label: 'Experience'},
  {href: '/#voices', label: 'Voices'},
  {href: '/about', label: 'About Us'},
  {href: '/technology', label: 'Technology'},
  {href: '/contact', label: 'Contact'}
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  const closeMenu = () => {
    document.body.style.overflow = '';
    setOpen(false);
  };

  const handleMobileNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    closeMenu();
    if (href.startsWith('/#') && path === '/') {
      e.preventDefault();
      const id = href.slice(2);
      window.history.replaceState(null, '', href);
      requestAnimationFrame(() => {
        const el =
          document.getElementById(id) ||
          document.querySelector('.home-reviews-slider-section');
        el?.scrollIntoView({behavior: 'smooth', block: 'start'});
      });
    }
  };

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    const cb = () => setScrolled(window.scrollY > 15);
    cb();
    window.addEventListener('scroll', cb, {passive: true});
    return () => window.removeEventListener('scroll', cb);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <div className="announcement">
        <span className="announcement-diamond">✳</span> Built for moments that matter.{' '}
        <Link href="/shop">
          Explore the collection <Arrow size={13} />
        </Link>
      </div>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <nav className="nav-container" aria-label="Main navigation">
          <div className="nav-links nav-left">
            {left.map((x) => (
              <Link
                key={x.href}
                className={path.startsWith(x.href) ? 'active' : ''}
                href={x.href}
              >
                {x.label}
              </Link>
            ))}
          </div>

          <Link href="/" className="main-logo" aria-label="PlayNex home">
            <Image
              src="/images/playnex-nav-logo.png"
              width={230}
              height={70}
              priority
              unoptimized
              alt="PlayNex Interactive Technologies"
              className="main-logo-img"
            />
          </Link>

          <div className="nav-links nav-right">
            {right.map((x) => (
              <Link
                key={x.href}
                className={path === x.href ? 'active' : ''}
                href={x.href}
              >
                {x.label}
              </Link>
            ))}
            <button
              type="button"
              className="nav-cta"
              onClick={() => window.dispatchEvent(new Event('playnex:open-chat'))}
            >
              Say hello <Arrow size={15} />
            </button>
          </div>

          <div className="header-tools">
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-site-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen(!open)}
            >
              {open ? <Close size={23} /> : <MenuIcon size={23} />}
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-site-nav"
        className={`mobile-nav ${open ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="mobile-nav-topbar">
          <Link
            href="/"
            className="mobile-nav-logo"
            onClick={closeMenu}
            aria-label="PlayNex home"
          >
            <Image
              src="/images/playnex-nav-logo.png"
              width={184}
              height={56}
              priority
              unoptimized
              alt="PlayNex Interactive Technologies"
            />
          </Link>
          <button
            type="button"
            className="mobile-nav-close-btn"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <Close size={22} />
          </button>
        </div>

        <nav className="mobile-nav-links" aria-label="Mobile menu links">
          {mobileItems.map((x, i) => {
            const isActive = x.href.startsWith('/#')
              ? false
              : x.href === '/'
              ? path === '/'
              : path.startsWith(x.href);
            return (
              <Link
                tabIndex={open ? 0 : -1}
                href={x.href}
                className={isActive ? 'active' : ''}
                onClick={(e) => handleMobileNavClick(e, x.href)}
                key={x.href}
              >
                <span className="mobile-nav-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="mobile-nav-label">{x.label}</span>
                <span className="mobile-nav-arrow" aria-hidden="true">
                  <Arrow size={17} />
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
