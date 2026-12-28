'use client';

import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { PerspectivesSection, Perspective } from '@/lib/perspectives';
import {
  DEFAULT_TESTIMONIALS,
  TESTIMONIAL_SECTION_COPY,
  type TestimonialCategory,
  type TestimonialItem,
} from '@/data/testimonials';

type Props = { section: PerspectivesSection };

function getInitials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') || 'PN'
  );
}

function mapCategoryFromEyebrow(eyebrow: string): TestimonialCategory {
  const lower = eyebrow.toLowerCase();
  if (lower.includes('learn') || lower.includes('play') || lower.includes('story') || lower.includes('educat')) {
    return 'Play & Learning';
  }
  if (lower.includes('safe') || lower.includes('ethic') || lower.includes('ai') || lower.includes('tech')) {
    return 'AI & Safety';
  }
  if (lower.includes('industr') || lower.includes('product') || lower.includes('advisor') || lower.includes('founder')) {
    return 'Industry Advisors';
  }
  return 'Child Development';
}

function mapShopifyStory(story: Perspective, index: number): TestimonialItem {
  const fallbackThumb =
    DEFAULT_TESTIMONIALS[index % DEFAULT_TESTIMONIALS.length]?.thumbnail ||
    '/images/catalog/pnt6-ai-cat.jpg';
  const poster = story.image?.url || story.video?.poster?.url || fallbackThumb;
  const alt =
    story.image?.alt ||
    story.video?.poster?.alt ||
    `${story.name} sharing their PlayNex perspective`;

  return {
    id: story.id,
    category: mapCategoryFromEyebrow(story.eyebrow),
    featured: index === 0,
    badge: index === 0 ? 'FEATURED STORY' : story.eyebrow.toUpperCase(),
    headline: story.title,
    quote: story.quote,
    summary: story.eyebrow,
    name: story.name,
    role: story.role || 'PlayNex Mentor',
    organization: 'Approved Mentor Story',
    avatar: story.image?.url || null,
    initials: getInitials(story.name),
    thumbnail: poster,
    thumbnailAlt: alt,
    videoUrl: story.featuredMedia === 'video' ? story.video?.url || null : null,
    videoMimeType: story.video?.mimeType || 'video/mp4',
    duration: story.video?.url ? 'Watch video' : 'Photo story',
    isPreviewSlot: false,
  };
}

function ReviewerAvatar({
  src,
  initials,
  name,
  size = 'sm',
}: {
  src: string | null;
  initials: string;
  name: string;
  size?: 'sm' | 'lg';
}) {
  return (
    <div className={`pt-avatar pt-avatar-${size}`} aria-hidden={!src}>
      {src ? (
        <Image
          src={src}
          alt={name}
          fill
          sizes={size === 'lg' ? '52px' : '40px'}
          className="pt-avatar-img"
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}

export default function Perspectives({ section }: Props) {
  const hasLiveStories = section.stories.length > 0;

  const items = useMemo<TestimonialItem[]>(() => {
    if (hasLiveStories) {
      return section.stories.map((s, i) => mapShopifyStory(s, i));
    }
    return DEFAULT_TESTIMONIALS;
  }, [hasLiveStories, section.stories]);

  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const safeFeaturedIndex = Math.min(featuredIndex, items.length - 1);
  const featured = items[safeFeaturedIndex];
  const modalItem = modalIndex !== null ? items[modalIndex] : null;

  const openModalAt = useCallback((index: number) => {
    setFeaturedIndex(index);
    setModalIndex(index);
  }, []);

  const closeModal = useCallback(() => {
    videoRef.current?.pause();
    dialogRef.current?.close();
    setModalIndex(null);
  }, []);

  const stepFeatured = useCallback(
    (delta: number) => {
      setFeaturedIndex((prev) => (prev + delta + items.length) % items.length);
    },
    [items.length]
  );

  const stepModal = useCallback(
    (delta: number) => {
      setModalIndex((prev) => {
        if (prev === null) return null;
        const next = (prev + delta + items.length) % items.length;
        setFeaturedIndex(next);
        return next;
      });
    },
    [items.length]
  );

  // Sync native <dialog>
  useEffect(() => {
    const dialog = dialogRef.current;
    if (modalIndex === null) {
      videoRef.current?.pause();
      if (dialog?.open) dialog.close();
      return;
    }
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    return () => {
      videoRef.current?.pause();
    };
  }, [modalIndex]);

  // Keyboard navigation inside modal
  useEffect(() => {
    if (modalIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') stepModal(-1);
      if (e.key === 'ArrowRight') stepModal(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalIndex, stepModal]);

  if (!hasLiveStories && process.env.NEXT_PUBLIC_HIDE_EMPTY_VOICES === 'true') {
    return null;
  }

  return (
    <section className="pt-section" id="voices" aria-labelledby="voices-title">
      <div className="pt-ambient-glow pt-glow-top" aria-hidden="true" />
      <div className="pt-ambient-glow pt-glow-bottom" aria-hidden="true" />

      <div className="wrap pt-container">
        {/* Section Heading */}
        <header className="pt-header" data-reveal>
          <div className="pt-header-main">
            <p className="pt-eyebrow">
              <span className="pt-eyebrow-dot" aria-hidden="true" />
              {TESTIMONIAL_SECTION_COPY.eyebrow}
            </p>
            <h2 id="voices-title">
              {TESTIMONIAL_SECTION_COPY.headingLead}
              <br />
              <span>{TESTIMONIAL_SECTION_COPY.headingHighlight}</span>
            </h2>
          </div>

          <div className="pt-header-aside">
            <p>{TESTIMONIAL_SECTION_COPY.description}</p>
          </div>
        </header>

        {/* Main Featured Testimonial Stage */}
        <article className="pt-featured" aria-label="Featured mentor review" data-reveal>
          <button
            type="button"
            className="pt-featured-media"
            onClick={() => openModalAt(safeFeaturedIndex)}
            aria-label={
              featured.videoUrl
                ? `Play video testimonial from ${featured.name}`
                : `Preview testimonial slot: ${featured.headline}`
            }
          >
            <Image
              key={featured.id}
              src={featured.thumbnail}
              fill
              priority
              sizes="(max-width: 960px) 100vw, 56vw"
              alt={featured.thumbnailAlt}
              className="pt-featured-img"
            />
            <span className="pt-media-scrim" aria-hidden="true" />

            <span className="pt-media-badges-top">
              <span className="pt-badge pt-badge-cyan">
                {featured.featured ? 'FEATURED MENTOR' : featured.badge}
              </span>
              <span className="pt-badge pt-badge-glass">
                {featured.isPreviewSlot ? 'PREVIEW SLOT' : featured.category.toUpperCase()}
              </span>
            </span>

            <span className="pt-play-trigger" aria-hidden="true">
              <span className="pt-play-ring" />
              <span className="pt-play-btn">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M8 5.5v13l10.5-6.5L8 5.5z" />
                </svg>
              </span>
              <span className="pt-play-caption">
                {featured.videoUrl ? 'Play mentor video' : 'Preview mentor slot'}
              </span>
            </span>

            <span className="pt-media-badges-bottom">
              <span>{featured.category}</span>
              <span>{featured.duration || (featured.videoUrl ? 'Watch video' : 'Photo story')}</span>
            </span>
          </button>

          <div className="pt-featured-body">
            <div className="pt-featured-topbar">
              <span className="pt-counter" aria-live="polite">
                {String(safeFeaturedIndex + 1).padStart(2, '0')}{' '}
                <span>/ {String(items.length).padStart(2, '0')}</span>
              </span>
              <div className="pt-circle-controls">
                <button
                  type="button"
                  onClick={() => stepFeatured(-1)}
                  aria-label="Previous featured testimonial"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => stepFeatured(1)}
                  aria-label="Next featured testimonial"
                >
                  →
                </button>
              </div>
            </div>

            <div className="pt-featured-content" key={`${featured.id}-copy`}>
              <span className="pt-category-label">{featured.category}</span>
              <h3>{featured.headline}</h3>
              <blockquote>
                <span className="pt-quote-mark" aria-hidden="true">“</span>
                {featured.quote}
              </blockquote>
              <p className="pt-featured-summary">{featured.summary}</p>
            </div>

            <div className="pt-featured-footer">
              <div className="pt-author">
                <ReviewerAvatar
                  src={featured.avatar}
                  initials={featured.initials}
                  name={featured.name}
                  size="lg"
                />
                <div className="pt-author-meta">
                  <strong>{featured.name}</strong>
                  <span>{featured.role}</span>
                  <small>{featured.organization}</small>
                </div>
              </div>

              <div className="pt-featured-actions">
                <button
                  type="button"
                  className="pt-btn-primary"
                  onClick={() => openModalAt(safeFeaturedIndex)}
                >
                  {featured.videoUrl ? 'Watch Story' : 'Preview Slot'}
                  <span aria-hidden="true">▶</span>
                </button>
                {featured.isPreviewSlot && (
                  <Link href="/contact" className="pt-btn-ghost">
                    Connect as a mentor ↗
                  </Link>
                )}
              </div>
            </div>
          </div>
        </article>

        {/* Sleek Horizontal Mentor Story Selector (no duplicate card grid) */}
        <div className="pt-selector-strip" role="tablist" aria-label="Choose a mentor perspective">
          {items.map((item, idx) => {
            const isSelected = idx === safeFeaturedIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`pt-selector-item ${isSelected ? 'is-active' : ''}`}
                onClick={() => setFeaturedIndex(idx)}
              >
                <ReviewerAvatar
                  src={item.avatar}
                  initials={item.initials}
                  name={item.name}
                />
                <span className="pt-selector-copy">
                  <small>{item.category}</small>
                  <strong>{item.role}</strong>
                </span>
                <span className="pt-selector-arrow" aria-hidden="true">
                  {isSelected ? '●' : '↗'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Video / Story Modal */}
      <dialog
        ref={dialogRef}
        className="pt-modal"
        aria-label={modalItem ? `${modalItem.category}: ${modalItem.headline}` : 'Testimonial viewer'}
        onClose={() => setModalIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        {modalItem && (
          <div className="pt-modal-shell">
            <button
              type="button"
              className="pt-modal-close"
              onClick={closeModal}
              aria-label="Close testimonial modal"
            >
              ×
            </button>

            <div className="pt-modal-media">
              {modalItem.videoUrl ? (
                <video
                  key={modalItem.id}
                  ref={videoRef}
                  controls
                  playsInline
                  preload="metadata"
                  poster={modalItem.thumbnail}
                  className="pt-modal-video"
                >
                  <source src={modalItem.videoUrl} type={modalItem.videoMimeType || 'video/mp4'} />
                  Your browser does not support video playback.
                </video>
              ) : (
                <div className="pt-modal-poster-wrap">
                  <Image
                    src={modalItem.thumbnail}
                    fill
                    sizes="(max-width: 760px) 100vw, 820px"
                    alt={modalItem.thumbnailAlt}
                    className="pt-modal-poster-img"
                  />
                  <div className="pt-modal-poster-overlay">
                    <span className="pt-badge pt-badge-cyan">MENTOR VIDEO SLOT READY</span>
                    <p>
                      This preview slot is ready for an approved mentor video recording and review.
                    </p>
                    <Link href="/contact" className="pt-btn-primary" onClick={closeModal}>
                      Share a mentor review ↗
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-modal-info">
              <div className="pt-modal-meta-top">
                <span className="pt-category-label">{modalItem.category}</span>
                <span className="pt-modal-index">
                  {String((modalIndex ?? 0) + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
              </div>
              <h3>{modalItem.headline}</h3>
              <blockquote>“{modalItem.quote}”</blockquote>

              <div className="pt-modal-bottom">
                <div className="pt-author">
                  <ReviewerAvatar
                    src={modalItem.avatar}
                    initials={modalItem.initials}
                    name={modalItem.name}
                    size="lg"
                  />
                  <div className="pt-author-meta">
                    <strong>{modalItem.name}</strong>
                    <span>{modalItem.role}</span>
                    <small>{modalItem.organization}</small>
                  </div>
                </div>

                <div className="pt-circle-controls">
                  <button
                    type="button"
                    onClick={() => stepModal(-1)}
                    aria-label="Previous testimonial"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => stepModal(1)}
                    aria-label="Next testimonial"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
