'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { useApp } from './Providers';

// d = parallax strength in px, t = float duration, fx/fy = float distance
// img = picture inside the circle, pos = which part of the picture stays in view
const orbs = [
  { cls: 'orb-meme1', d: -30, t: '9s',   fx: '-30px', fy: '25px',  img: '/orbs/meme1.png', pos: '30% 50%' },
  { cls: 'orb-meme2', d: 55,  t: '7s',   fx: '25px',  fy: '-30px', img: '/orbs/meme2.png', pos: 'center' },
  { cls: 'orb-meme3',   d: -80, t: '5.5s', fx: '-20px', fy: '-35px', img: '/orbs/meme3.jpg',   pos: 'center' },
];

export default function Hero() {
  const { t } = useApp();
  const ref = useRef(null);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    ref.current.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const onLeave = () => {
    ref.current.style.setProperty('--mx', 0);
    ref.current.style.setProperty('--my', 0);
  };
  const pop = (e) => {
    const el = e.currentTarget;
    el.classList.remove('pop');
    void el.offsetWidth; // restart the animation
    el.classList.add('pop');
  };

  return (
    <section className="hero" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
      {orbs.map((o) => (
        <div key={o.cls} className={`orb ${o.cls}`} style={{ '--d': o.d }}>
          <div
            className="orb-inner"
            style={{ '--t': o.t, '--fx': o.fx, '--fy': o.fy }}
            onClick={pop}
            onAnimationEnd={(e) => e.currentTarget.classList.remove('pop')}
          >
            {o.img && (
              <img
                src={o.img}
                alt=""
                draggable="false"
                className="orb-img"
                style={{ objectPosition: o.pos }}
              />
            )}
          </div>
        </div>
      ))}

      <h1 className="hero-title">{t('title')}</h1>
      <div className="hero-buttons">
        <a className="btn" href="#entries">{t('explore')}</a>
        <Link className="btn" href="/practice">{t('practice')}</Link>
      </div>

      <svg className="wave" viewBox="0 0 2244 160" preserveAspectRatio="none" aria-hidden="true">
        <rect width="2244" height="160" className="wave-cream" />
      <path
        className="wave-green"
        d="M0,85 Q94,25 187,85 T374,85 T561,85 T748,85 T935,85 T1122,85 T1309,85 T1496,85 T1683,85 T1870,85 T2057,85 T2244,85 L2244,0 L0,0 Z"
      />
      </svg>
    </section>
  );
}