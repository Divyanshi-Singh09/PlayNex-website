import Image from 'next/image';
import {Spark, Wave} from './Icons';

export type CompanionMascot = 'duo' | 'sage' | 'owl';

interface CompanionVisualProps {
  variant?: 'blue' | 'mint' | 'peach';
  mascot?: CompanionMascot;
  small?: boolean;
  cards?: boolean;
  priority?: boolean;
}

const MASCOT_ASSETS: Record<
  CompanionMascot,
  {src: string; width: number; height: number; alt: string}
> = {
  duo: {
    src: '/images/mascots-duo.png',
    width: 756,
    height: 533,
    alt: 'PlayNex companion mascots — a cheerful young storyteller playing a tanpura and a wise bespectacled owl holding a storybook.'
  },
  sage: {
    src: '/images/mascot-sage.png',
    width: 370,
    height: 533,
    alt: 'PlayNex storyteller mascot — a joyful young companion playing a tanpura with a golden leaf emblem.'
  },
  owl: {
    src: '/images/mascot-owl.png',
    width: 352,
    height: 419,
    alt: 'PlayNex wise owl mascot — a friendly owl wearing teal glasses and a scarf while holding a storybook.'
  }
};

export default function CompanionVisual({
  variant = 'blue',
  mascot = 'duo',
  small = false,
  cards = true,
  priority = false
}: CompanionVisualProps) {
  const asset = MASCOT_ASSETS[mascot];

  return (
    <div
      className={`visual-stage visual-${variant} mascot-kind-${mascot} ${
        small ? 'visual-small' : ''
      }`}
    >
      <div className="visual-ambient" aria-hidden="true" />
      <div className="visual-warm-halo" aria-hidden="true" />
      <div className="visual-ring visual-ring-one" aria-hidden="true" />
      <div className="visual-ring visual-ring-two" aria-hidden="true" />
      <div className="visual-ring visual-ring-three" aria-hidden="true" />
      <div className="visual-orbit-dot dot-a" aria-hidden="true" />
      <div className="visual-orbit-dot dot-b" aria-hidden="true" />
      <div className="visual-orbit-dot dot-c" aria-hidden="true" />
      <div className="visual-ground" aria-hidden="true" />

      <div className="mascot-stage-figure">
        <Image
          src={asset.src}
          width={asset.width}
          height={asset.height}
          alt={asset.alt}
          priority={priority}
          sizes={
            small
              ? '(max-width: 680px) 75vw, 320px'
              : '(max-width: 960px) 88vw, 560px'
          }
          className="mascot-stage-img"
        />
      </div>

      {cards && !small && (
        <>
          <div className="float-glass float-top">
            <div className="float-icon">
              <Spark size={17} />
            </div>
            <span>
              <strong>Story &amp; Song</strong>
              <small>Playful, voice-led imagination</small>
            </span>
          </div>
          <div className="float-glass float-bottom">
            <div className="float-icon green">
              <Wave size={19} />
            </div>
            <span>
              <strong>Curiosity &amp; Wisdom</strong>
              <small>Thoughtful answers at every age</small>
            </span>
          </div>
        </>
      )}
    </div>
  );
}
