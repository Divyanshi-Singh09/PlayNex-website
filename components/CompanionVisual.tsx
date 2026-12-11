import Image from 'next/image';
import { Spark, Wave } from './Icons';

export default function CompanionVisual({
  variant = 'blue',
  small = false,
  cards = true,
  mascot = false
}: {
  variant?: 'blue' | 'mint' | 'peach',
  small?: boolean,
  cards?: boolean,
  mascot?: boolean
}) {
  return (
    <div
      className={`visual-stage visual-${variant} ${small ? 'visual-small' : ''}`}
      role={mascot ? undefined : 'img'}
      aria-label={mascot ? undefined : 'Conceptual illustration of a soft interactive companion with ambient light and dialogue indicators. Not final product photography.'}
    >
      <div className="visual-ambient" />
      {mascot && <div className="visual-warm-halo" aria-hidden="true" />}
      <div className="visual-ring visual-ring-one" />
      <div className="visual-ring visual-ring-two" />
      <div className="visual-ring visual-ring-three" />
      <div className="visual-orbit-dot dot-a" />
      <div className="visual-orbit-dot dot-b" />
      <div className="visual-orbit-dot dot-c" />
      <div className="visual-ground" />
      {mascot ? (
        <div className="hero-mascot-figure">
          <Image
            src="/images/mascots-duo.png"
            width={756}
            height={533}
            alt="PlayNex mascots — cheerful storyteller with tanpura and wise bespectacled owl with storybook"
            priority
            sizes="(max-width: 960px) 88vw, 560px"
            className="hero-mascot-img"
          />
        </div>
      ) : (
        <>
          <div className="plush-ear ear-left" />
          <div className="plush-ear ear-right" />
          <div className="plush-body">
            <div className="plush-sheen" />
            <div className="plush-eye eye-l" />
            <div className="plush-eye eye-r" />
            <div className="plush-smile" />
          </div>
        </>
      )}
      {cards && !small && (
        <>
          <div className="float-glass float-top">
            <div className="float-icon"><Spark size={17} /></div>
            <span><strong>Thoughtfully responsive</strong><small>Conversation with intention</small></span>
          </div>
          <div className="float-glass float-bottom">
            <div className="float-icon green"><Wave size={19} /></div>
            <span><strong>Made for moments</strong><small>That feel a little closer</small></span>
          </div>
        </>
      )}
    </div>
  );
}
