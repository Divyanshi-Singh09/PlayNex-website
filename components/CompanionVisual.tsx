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
    alt: 'Naru and Bodhi, original PlayNex companion mascots — Naru the curious storyteller playing a tanpura and Bodhi the wise owl holding a book.'
  },
  sage: {
    src: '/images/mascot-sage.png',
    width: 370,
    height: 533,
    alt: 'Naru — PlayNex curious storyteller mascot playing a tanpura with a golden leaf emblem.'
  },
  owl: {
    src: '/images/mascot-owl.png',
    width: 352,
    height: 419,
    alt: 'Bodhi — PlayNex wise owl mascot wearing teal glasses and holding a storybook.'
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
              <strong>Naru · Curious Storyteller</strong>
              <small>Curiosity, song &amp; discovery in play</small>
            </span>
          </div>
          <div className="float-glass float-bottom">
            <div className="float-icon green">
              <Wave size={19} />
            </div>
            <span>
              <strong>Bodhi · Wise Friend</strong>
              <small>Reflection, imagination &amp; kindness</small>
            </span>
          </div>
        </>
      )}
    </div>
  );
}
