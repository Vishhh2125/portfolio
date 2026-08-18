import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { achievements } from '../../data/portfolio';
import './TrophyRoom.css';

gsap.registerPlugin(ScrollTrigger);

// 6 items in a 4-col grid:
// Row 1: Techathon (2col × 2row) | EDC (2col × 1row)
// Row 2: Techathon cont.         | IBM DevOps (2col × 1row)
// Row 3: Java DSA (1col) | Beehive (1col) | Internship (2col)
const typeSizes = [
  'bento-large',   // 0 — Techathon 3.0
  'bento-medium',  // 1 — EDC VIIT
  'bento-medium',  // 2 — IBM DevOps
  'bento-small',   // 3 — Java DSA
  'bento-small',   // 4 — Beehive
  'bento-medium',  // 5 — Software Developer Intern (expanded)
];

export default function TrophyRoom() {
  const ref = useRef(null);

  useGSAP(() => {
    gsap.from('.trophy-section .section-label', {
      scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      opacity: 0, x: -20, duration: 0.5
    });

    gsap.from('.trophy-section .section-heading', {
      scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      opacity: 0, y: 20, duration: 0.6, delay: 0.1
    });

    gsap.from('.bento-cell', {
      scrollTrigger: { trigger: '.bento-grid', start: 'top 85%' },
      opacity: 0, y: 30, scale: 0.96, duration: 0.5, stagger: 0.1, ease: 'easeOut'
    });
  }, { scope: ref });

  return (
    <section id="trophies" className="trophy-section section" ref={ref}>
      <div className="container">
        <div className="section-label">
          04 / Trophy Room
        </div>

        <h2 className="section-heading">
          Wins &amp; <span className="gradient-text">Milestones</span>
        </h2>

        <div className="bento-grid">
          {achievements.map((item, i) => (
            <div
              key={item.id}
              className={`bento-cell ${typeSizes[i] || 'bento-small'} glass-card`}
              style={{ '--cell-color': item.color }}
            >
              <div className="bento-glow" />
              <div className="bento-content">
                {item.image && (
                  <div className="bento-image-wrapper">
                    <img src={item.image} alt={item.title} className="bento-image" />
                  </div>
                )}
                <div className="bento-top">
                  <span className="bento-icon">{item.icon}</span>
                  <span
                    className="bento-type-badge"
                    style={{ color: item.color, borderColor: `${item.color}44`, background: `${item.color}11` }}
                  >
                    {item.type}
                  </span>
                </div>
                <div className="bento-body">
                  <h3 className="bento-title">{item.title}</h3>
                  <p className="bento-subtitle" style={{ color: item.color }}>{item.subtitle}</p>
                  <p className="bento-desc">{item.description}</p>
                </div>
              </div>
              <div className="bento-shimmer" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
