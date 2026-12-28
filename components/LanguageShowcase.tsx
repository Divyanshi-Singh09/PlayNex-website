'use client';

import { useEffect, useState } from 'react';

export type LanguageCode = 'EN' | 'HI' | 'FR' | 'ES' | 'DE' | 'PA' | 'BN' | 'TA' | 'TE' | 'MR' | 'GU' | 'KN';

type LanguageEntry = {
  code: LanguageCode;
  label: string;
  greeting: string;
  pronunciation: string;
  accent: string;
  bcp47: string;
  extra?: boolean;
};

const LANGUAGES: LanguageEntry[] = [
  {
    code: 'EN',
    label: 'English',
    greeting: 'Hello! Ready to explore together?',
    pronunciation: 'English',
    accent: '#38d1ee',
    bcp47: 'en-US',
  },
  {
    code: 'HI',
    label: 'हिन्दी',
    greeting: 'नमस्ते! चलो कुछ नया सीखें!',
    pronunciation: 'Namaste · Hindi',
    accent: '#ffbc19',
    bcp47: 'hi-IN',
  },
  {
    code: 'FR',
    label: 'Français',
    greeting: 'Bonjour ! Prêt à découvrir ?',
    pronunciation: 'Bonjour · French',
    accent: '#ff636c',
    bcp47: 'fr-FR',
  },
  {
    code: 'ES',
    label: 'Español',
    greeting: '¡Hola! ¿Listos para imaginar?',
    pronunciation: 'Hola · Spanish',
    accent: '#49c65b',
    bcp47: 'es-ES',
  },
  {
    code: 'DE',
    label: 'Deutsch',
    greeting: 'Hallo! Bereit für eine Geschichte?',
    pronunciation: 'Hallo · German',
    accent: '#38d1ee',
    bcp47: 'de-DE',
  },
  {
    code: 'PA',
    label: 'ਪੰਜਾਬੀ',
    greeting: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਆਓ ਇਕੱਠੇ ਕੁਝ ਨਵਾਂ ਸਿੱਖੀਏ!',
    pronunciation: 'Sat Sri Akal · Punjabi',
    accent: '#ffbc19',
    bcp47: 'pa-IN',
  },
  {
    code: 'BN',
    label: 'বাংলা',
    greeting: 'নমস্কার! চলো একসাথে কিছু নতুন শিখি!',
    pronunciation: 'Nomoshkar · Bengali',
    accent: '#38d1ee',
    bcp47: 'bn-IN',
    extra: true,
  },
  {
    code: 'TA',
    label: 'தமிழ்',
    greeting: 'வணக்கம்! ஒன்றாகப் புதியதைக் கற்போமா?',
    pronunciation: 'Vanakkam · Tamil',
    accent: '#ff636c',
    bcp47: 'ta-IN',
    extra: true,
  },
  {
    code: 'TE',
    label: 'తెలుగు',
    greeting: 'నమస్కారం! కలిసి కొత్త విషయాలు తెలుసుకుందామా?',
    pronunciation: 'Namaskaram · Telugu',
    accent: '#49c65b',
    bcp47: 'te-IN',
    extra: true,
  },
  {
    code: 'MR',
    label: 'मराठी',
    greeting: 'नमस्कार! चला एकत्र काहीतरी नवीन शिकूया!',
    pronunciation: 'Namaskar · Marathi',
    accent: '#ffbc19',
    bcp47: 'mr-IN',
    extra: true,
  },
  {
    code: 'GU',
    label: 'ગુજરાતી',
    greeting: 'નમસ્તે! ચાલો સાથે મળીને કંઈક નવું શીખીએ!',
    pronunciation: 'Namaste · Gujarati',
    accent: '#38d1ee',
    bcp47: 'gu-IN',
    extra: true,
  },
  {
    code: 'KN',
    label: 'ಕನ್ನಡ',
    greeting: 'ನಮಸ್ಕಾರ! ಒಟ್ಟಾಗಿ ಹೊಸದನ್ನು ಕಲಿಯೋಣವೇ?',
    pronunciation: 'Namaskara · Kannada',
    accent: '#49c65b',
    bcp47: 'kn-IN',
    extra: true,
  },
];

const PRIMARY_COUNT = LANGUAGES.filter((l) => !l.extra).length;

export default function LanguageShowcase() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [userLocked, setUserLocked] = useState(false);
  const [showMore, setShowMore] = useState(false);

  const visibleLanguages = showMore ? LANGUAGES : LANGUAGES.slice(0, PRIMARY_COUNT);
  const current = LANGUAGES[active] ?? LANGUAGES[0];

  useEffect(() => {
    if (hovered || userLocked) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const poolLength = showMore ? LANGUAGES.length : PRIMARY_COUNT;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % poolLength);
    }, 3200);
    return () => window.clearInterval(id);
  }, [hovered, userLocked, showMore]);

  const selectLanguage = (index: number) => {
    const chosen = LANGUAGES[index];
    if (!chosen) return;
    setActive(index);
    setUserLocked(true);
    window.dispatchEvent(
      new CustomEvent('playnex:set-language', {
        detail: { code: chosen.code, label: chosen.label, bcp47: chosen.bcp47 },
      })
    );
  };

  return (
    <div
      className="lang-showcase"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ '--lang-accent': current.accent } as React.CSSProperties}
      aria-label="Interactive multilingual conversation preview"
    >
      <div className="lang-showcase-top">
        <span className="lang-live-label">
          <i className="lang-live-dot" aria-hidden="true" />
          SPEAKS 10+ LANGUAGES
        </span>
        <div className="lang-wave" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="lang-greeting-stage" key={current.code}>
        <p className="lang-greeting-text">&ldquo;{current.greeting}&rdquo;</p>
        <span className="lang-greeting-meta">{current.pronunciation}</span>
      </div>

      <div className="lang-chip-list" role="tablist" aria-label="Choose a language">
        {visibleLanguages.map((lang, index) => {
          const isActive = index === active;
          return (
            <button
              key={lang.code}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`lang-chip ${isActive ? 'is-active' : ''}`}
              onClick={() => selectLanguage(index)}
            >
              <span className="lang-chip-code">{lang.code}</span>
              <span className="lang-chip-name">{lang.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          className="lang-chip lang-chip-more"
          aria-expanded={showMore}
          onClick={() => {
            if (showMore && active >= PRIMARY_COUNT) {
              setActive(0);
              window.dispatchEvent(
                new CustomEvent('playnex:set-language', {
                  detail: { code: LANGUAGES[0].code, label: LANGUAGES[0].label, bcp47: LANGUAGES[0].bcp47 },
                })
              );
            }
            setShowMore((prev) => !prev);
          }}
        >
          {showMore ? '− Less' : '+ More'}
        </button>
      </div>
    </div>
  );
}
