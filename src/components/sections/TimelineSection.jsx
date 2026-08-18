import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { timeline } from '../../data/portfolio';
import './TimelineSection.css';

gsap.registerPlugin(ScrollTrigger);

const TYPE_COLORS = {
  Education:   { bg: 'rgba(124, 58, 237, 0.12)',  border: 'rgba(124, 58, 237, 0.4)',  text: '#a78bfa' },
  'Open Source': { bg: 'rgba(6, 182, 212, 0.1)',  border: 'rgba(6, 182, 212, 0.4)',   text: '#22d3ee' },
  Industry:    { bg: 'rgba(16, 185, 129, 0.1)',  border: 'rgba(16, 185, 129, 0.4)',  text: '#34d399' },
  Leadership:  { bg: 'rgba(245, 158, 11, 0.1)',  border: 'rgba(245, 158, 11, 0.4)',  text: '#fbbf24' },
  Achievement: { bg: 'rgba(244, 63, 94, 0.1)',   border: 'rgba(244, 63, 94, 0.4)',   text: '#fb7185' },
};

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function CertIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
      <circle cx="12" cy="8" r="6"/><path d="M9 21l3-3 3 3M9 16v5M15 16v5"/>
    </svg>
  );
}

export default function TimelineSection() {
  const ref = useRef(null);
  const [activeNode, setActiveNode] = useState(null);

  useGSAP(() => {
    gsap.from('.timeline-section .section-label', {
      scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      opacity: 0, x: -20, duration: 0.5,
    });
    gsap.from('.timeline-section .section-heading', {
      scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      opacity: 0, y: 20, duration: 0.6, delay: 0.1,
    });
    gsap.from('.timeline-line-fill', {
      scrollTrigger: { trigger: '.timeline-track', start: 'top 70%' },
      scaleY: 0, duration: 1.5, ease: 'power2.out', delay: 0.4, transformOrigin: 'top',
    });
    const nodes = gsap.utils.toArray('.timeline-node');
    nodes.forEach((node, i) => {
      const isLeft = i % 2 === 0;
      gsap.from(node, {
        scrollTrigger: { trigger: node, start: 'top 85%' },
        opacity: 0, x: isLeft ? -50 : 50, duration: 0.6, ease: 'power3.out',
      });
    });
  }, { scope: ref });

  const toggle = (id) => setActiveNode(activeNode === id ? null : id);

  return (
    <section id="journey" className="timeline-section section" ref={ref}>
      <div className="container">
        <div className="section-label">02 / Journey</div>
        <h2 className="section-heading">The Path So Far</h2>
        <p className="timeline-intro">From my first line of code to Google Summer of Code — every milestone, project, and lesson that shaped who I am as an engineer.</p>

        <div className="timeline-track">
          {/* Vertical line */}
          <div className="timeline-line">
            <div className="timeline-line-fill" />
          </div>

          {timeline.map((item, i) => {
            const isLeft = i % 2 === 0;
            const isActive = activeNode === item.id;
            const typeStyle = TYPE_COLORS[item.type] || {};

            return (
              <div
                key={item.id}
                className={`timeline-node ${isLeft ? 'left' : 'right'} ${isActive ? 'active' : ''}`}
                onClick={() => toggle(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(item.id); }
                }}
              >
                {/* Year badge on the spine */}
                <div className="node-year-badge" style={{ color: item.color }}>
                  {item.year}
                </div>

                {/* Dot */}
                <div className="node-dot" style={{
                  background: item.color,
                  boxShadow: isActive ? `0 0 0 6px ${item.color}22, 0 0 20px ${item.color}55` : `0 0 12px ${item.color}55`,
                }}>
                  <span className="node-dot-inner" />
                </div>

                {/* Card */}
                <div className="node-card glass-card" style={{ '--node-color': item.color }}>
                  {/* Type pill */}
                  <div className="node-type-pill" style={{
                    background: typeStyle.bg,
                    border: `1px solid ${typeStyle.border}`,
                    color: typeStyle.text,
                  }}>
                    {item.type}
                  </div>

                  {/* Header */}
                  <div className="node-header">
                    <div className="node-icon-wrap" style={{ background: `${item.color}18`, border: `1px solid ${item.color}33` }}>
                      <span className="node-icon">{item.icon}</span>
                    </div>
                    <div className="node-meta">
                      <h3 className="node-title">{item.title}</h3>
                      <p className="node-subtitle">{item.subtitle}</p>
                    </div>
                    <div className={`node-chevron ${isActive ? 'open' : ''}`}>▼</div>
                  </div>

                  {/* Impact badge always visible */}
                  {item.impact && (
                    <div className="node-impact" style={{ background: `${item.color}15`, borderColor: `${item.color}40` }}>
                      <span className="node-impact-dot" style={{ background: item.color }} />
                      {item.impact}
                    </div>
                  )}

                  {/* Expandable content */}
                  <div className="node-expand-body" style={{
                    display: 'grid',
                    gridTemplateRows: isActive ? '1fr' : '0fr',
                    transition: 'grid-template-rows 0.35s ease',
                  }}>
                    <div style={{ overflow: 'hidden' }}>
                      <div className="node-expand-inner">
                        {/* Image if present */}
                        {item.image && (
                          <div className="node-image-wrap">
                            <img src={item.image} alt={item.title} className="node-image" />
                          </div>
                        )}

                        {/* Description */}
                        <p className="node-desc">{item.description}</p>

                        {/* Tech stack */}
                        {item.tech && item.tech.length > 0 && (
                          <div className="node-tech-row">
                            {item.tech.map(t => (
                              <span key={t} className="node-tech-pill">{t}</span>
                            ))}
                          </div>
                        )}

                        {/* Links */}
                        {(item.githubUrl || item.certUrl) && (
                          <div className="node-links">
                            {item.githubUrl && (
                              <a
                                href={item.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="node-link-btn"
                                onClick={(e) => e.stopPropagation()}
                                style={{ '--link-color': item.color }}
                              >
                                <GitHubIcon /> View on GitHub
                              </a>
                            )}
                            {item.certUrl && (
                              <a
                                href={item.certUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="node-link-btn node-link-cert"
                                onClick={(e) => e.stopPropagation()}
                                style={{ '--link-color': item.color }}
                              >
                                <CertIcon /> {
                                  item.certUrl.includes('lnkd.in') || item.certUrl.includes('linkedin.com') 
                                    ? 'View Post' 
                                    : item.certUrl.includes('docs.google.com') 
                                      ? "GSoC'26 Proposal" 
                                      : item.title.toLowerCase().includes('rubiscape') 
                                        ? 'View Certificate' 
                                        : item.title.toLowerCase().includes('gitvault') || item.title.toLowerCase().includes('aramattire')
                                          ? 'View Demo Video'
                                          : 'View Document'
                                }
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
