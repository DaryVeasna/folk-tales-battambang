'use client';
import { useApp } from './Providers';

// One entry per card: translation key, background colour, picture
// (files in /public are served from the site root, so no "/public" in the path)
const features = [
  { key: 'trending', color: 'var(--card-yellow)', img: '/orbs/meme1.png' },
  { key: 'fun', color: 'var(--card-orange)', img: '/orbs/meme2.png' },
  { key: 'convenient', color: 'var(--card-pink)', img: '/orbs/meme3.jpg' },
];

export default function FeatureCards() {
  const { t } = useApp();

  // No JavaScript is needed for the reveal: CSS staggers the cards using --i
  return (
    <section className="fc-grid">
      {features.map((f, i) => (
        <div key={f.key} className="fc-item" style={{ '--i': i }}>
          <div className="fc-card" style={{ '--c': f.color }}>
            <img src={f.img} alt="" draggable="false" className="fc-img" />
          </div>
          <p className="fc-label">{t(f.key)}</p>
        </div>
      ))}
    </section>
  );
}