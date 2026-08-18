import { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import StarsField from '../three/StarsField';
import FloatingGrid from '../three/FloatingGrid';
import ModelCanvas from '../three/ModelCanvas';
import { personal } from '../../data/portfolio';
import './HeroSection.css';

gsap.registerPlugin(ScrollTrigger);

function HeroCanvas() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 55 }}
      style={{ width: '100%', height: '100%', background: 'transparent', pointerEvents: 'none' }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <StarsField />
        <FloatingGrid />
        <ambientLight intensity={0.35} />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}

const ROLES = ['Software Engineer', 'Full Stack Developer', 'Open Source Contributor'];

export default function HeroSection() {
  const heroRef = useRef(null);
  const roleRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Cycle roles every 2.5s with a quick GSAP flip
  useEffect(() => {
    let idx = 0;
    const id = setInterval(() => {
      if (!roleRef.current) return;
      gsap.to(roleRef.current, {
        y: -12, opacity: 0, duration: 0.25, ease: 'power2.in',
        onComplete: () => {
          idx = (idx + 1) % ROLES.length;
          setRoleIndex(idx);
          gsap.fromTo(roleRef.current,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }
          );
        },
      });
    }, 2500);
    return () => clearInterval(id);
  }, []);

  useGSAP(() => {
    // Parallax on scroll
    gsap.to('.hero-canvas', {
      yPercent: 35, ease: 'none',
      scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.to('.hero-model-col', {
      y: 100, scale: 0.92, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.to('.hero-left', {
      y: -50, ease: 'none',
      scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
    });

    // Entrance
    const tl = gsap.timeline({ delay: 0.2 });
    tl.from('.hero-badge',       { y: 20, opacity: 0, duration: 0.5, ease: 'power3.out' })
      .from('.hero-headline',    { y: 40, opacity: 0, duration: 0.7, ease: 'power4.out' }, '-=0.2')
      .from('.hero-role',        { y: 20, opacity: 0, duration: 0.5, ease: 'power3.out' }, '-=0.3')
      .from('.hero-tagline',     { y: 15, opacity: 0, duration: 0.4, ease: 'power3.out' }, '-=0.2')
      .from('.hero-bio',         { y: 15, opacity: 0, duration: 0.4, ease: 'power3.out' }, '-=0.2')
      .from('.hero-cta > *',     { y: 15, opacity: 0, stagger: 0.1, duration: 0.4, ease: 'power3.out' }, '-=0.2')
      .from('.hero-divider-row', { opacity: 0, duration: 0.4 }, '-=0.1')
      .from('.hero-model-col',   { x: 60, opacity: 0, duration: 1, ease: 'power3.out' }, 0.4)
      .from('.hero-stat-card',   { y: 20, opacity: 0, stagger: 0.1, duration: 0.5, ease: 'back.out(1.5)' }, '-=0.4')
      .from('.hero-scroll',      { y: -10, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2');
  }, { scope: heroRef });

  return (
    <section id="hero" className="hero-section" ref={heroRef}>
      <div className="hero-canvas"><HeroCanvas /></div>
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-gradient-left" />
      <div className="hero-gradient-bottom" />

      <div className="hero-inner">
        {/* ── Left Column ── */}
        <div className="hero-left">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Available for opportunities
          </div>

          <h1 className="hero-headline">
            Hi, I'm{' '}
            <span className="hero-name-gradient">{personal.name}</span>
          </h1>

          <div className="hero-role-wrap">
            <span className="hero-role-prefix">I'm a </span>
            <span className="hero-role" ref={roleRef}>{ROLES[roleIndex]}</span>
          </div>
          <p className="hero-tagline">{personal.tagline}</p>

          <div className="hero-cta">
            <a href="#projects" id="hero-view-work" className="btn btn-primary"
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
              View My Work
            </a>
            <a href={personal.resume} id="hero-resume" className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
              Download Resume ↗
            </a>
          </div>

          <div className="hero-divider-row">
            <div className="hero-divider-line" />
            <div className="hero-socials">
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* ── Right Column ── */}
        <div className="hero-model-col">
          <div className="hero-model-glow" />

          {/* Floating stat cards */}
          {personal.stats && personal.stats.slice(0, 4).map((stat, i) => {
            const positions = ['tl', 'tr', 'bl', 'br'];
            const pos = positions[i];
            return (
              <div key={stat.label} className={`hero-stat-card hero-stat-${pos} glass-card`}>
                <span className="stat-v">{stat.value}</span>
                <span className="stat-l">{stat.label}</span>
              </div>
            );
          })}

          <ModelCanvas className="hero-model-viewport" />
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-mouse"><div className="scroll-wheel" /></div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
