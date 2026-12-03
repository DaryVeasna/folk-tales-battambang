'use client';
import { useEffect, useState } from 'react';
import { Berkshire_Swash } from 'next/font/google';
import { useApp } from './Providers';

// Berkshire Swash only comes in one weight (400)
const display = Berkshire_Swash({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
});

const PHRASES = ['phrase1', 'phrase2', 'phrase3'];
const INTERVAL = 4000; // ms each phrase stays on screen

export default function PhraseCarousel() {
  const { t } = useApp();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    // people who ask their OS for reduced motion get no auto-rotation (dots still work)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = setInterval(() => {
      setActive((i) => (i + 1) % PHRASES.length);
    }, INTERVAL);
    return () => clearInterval(id);
    // `active` is a dependency so clicking a dot restarts the 4s countdown
  }, [paused, active]);

  return (
    <section
      className={`pc ${display.variable}`}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="pc-stage">
        {PHRASES.map((key, i) => (
          <p
            key={key}
            className={`pc-phrase${i === active ? ' is-active' : ''}`}
            aria-hidden={i !== active}
          >
            {t(key)}
          </p>
        ))}
      </div>

      <div className="pc-dots">
        {PHRASES.map((key, i) => (
          <button
            key={key}
            type="button"
            className="pc-dot"
            aria-label={`Phrase ${i + 1} of ${PHRASES.length}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  );
}