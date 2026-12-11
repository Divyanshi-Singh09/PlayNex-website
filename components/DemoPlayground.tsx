'use client';
import Image from 'next/image';
import {useEffect, useState} from 'react';
import {Volume, Pause} from './Icons';

const choices = [
  {
    label: 'A little connection',
    tone: 'CONNECTION',
    q: 'Today felt like a long day.',
    a: 'That sounds like a lot to carry. Would you like to tell me a little about it, or would a quiet moment feel better?',
    soft: 'I am here to listen, whenever you are ready.'
  },
  {
    label: 'A spark of wonder',
    tone: 'CURIOSITY',
    q: 'Tell me something wonderful.',
    a: 'Did you know that some trees share nutrients through underground fungal networks? Nature has so many surprising ways to stay connected.',
    soft: 'What should we discover next?'
  },
  {
    label: 'Let’s imagine',
    tone: 'IMAGINATION',
    q: 'Can we invent a new world?',
    a: 'Absolutely. Imagine a lantern-lit treehouse filled with singing books, where every melody opens a door to a different season. Which door shall we open first?',
    soft: 'Your story can go anywhere.'
  },
  {
    label: 'A quiet moment',
    tone: 'PRESENCE',
    q: 'Can we take a breath?',
    a: 'Of course. If you would like, take a gentle breath and notice the space around you. There is no need to rush this moment.',
    soft: 'Would you like some quiet, or a little conversation?'
  }
];

export default function DemoPlayground({compact = false}: {compact?: boolean}) {
  const [idx, setIdx] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [audioSupported, setAudioSupported] = useState(false);
  const choice = choices[idx];

  useEffect(() => {
    setAudioSupported('speechSynthesis' in window);
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const choose = (i: number) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setIdx(i);
  };

  const talk = () => {
    if (!('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(choice.a);
    u.rate = 0.92;
    u.pitch = 1.03;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  };

  return (
    <div className={`playground ${compact ? 'playground-compact' : ''}`}>
      <div className="playground-picker">
        <div className="playground-topline">
          <span className="signal-dot" /> A MOMENT WITH PLAYNEX <span>CONCEPT PREVIEW</span>
        </div>
        <h3>
          What would you
          <br />
          like to talk about?
        </h3>
        <p>Choose a moment. See how a thoughtful exchange could feel.</p>
        <div className="demo-options">
          {choices.map((c, i) => (
            <button
              type="button"
              key={c.tone}
              className={idx === i ? 'selected' : ''}
              onClick={() => choose(i)}
              aria-pressed={idx === i}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>
              {c.label}
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </div>

      <div className="playground-response">
        <div className="conversation-heading">
          <div className="demo-avatar">
            <Image
              src="/images/mascot-owl.png"
              width={40}
              height={48}
              alt="Bodhi — PlayNex wise friend mascot"
              className="demo-avatar-img"
            />
          </div>
          <div>
            <strong>PlayNex conversation</strong>
            <span>AN ILLUSTRATIVE EXCHANGE</span>
          </div>
          <div className={`waveform ${speaking ? 'waveform-active' : ''}`}>
            {Array.from({length: 12}, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </div>
        <div className="message-mock you">
          <small>YOU</small>
          <p>{choice.q}</p>
        </div>
        <div className="message-mock playnex" key={idx}>
          <small>PLAYNEX / EXAMPLE RESPONSE</small>
          <p>{choice.a}</p>
          <em>{choice.soft}</em>
        </div>
        <div className="playground-bottom">
          <span>
            {choice.tone} / 0{idx + 1}
          </span>
          <button
            type="button"
            onClick={talk}
            disabled={!audioSupported}
            title={!audioSupported ? 'Audio examples are not supported by this browser' : undefined}
            aria-label={speaking ? 'Stop sample computer-generated voice' : 'Read sample response aloud'}
          >
            {speaking ? <Pause size={15} /> : <Volume size={17} />}{' '}
            {speaking ? 'Stop example' : 'Listen to example'}
          </button>
        </div>
      </div>
      <p className="demo-caption">
        Illustrative scripted responses only. Optional audio uses your browser’s voice, not a
        PlayNex product voice. No real device is connected.
      </p>
    </div>
  );
}
