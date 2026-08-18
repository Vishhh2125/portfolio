import { useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, OrbitControls } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { personal, skills } from '../../data/portfolio';
import ManLaptopModel from '../three/ManLaptopModel';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

function ManLaptopCanvas() {
  return (
    <div className="man-laptop-3d-wrap" data-cursor="grab">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.5, 4.5], fov: 50, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 3, 3]} color="#22d3ee" intensity={3} distance={10} />
        <pointLight position={[-3, 2, -2]} color="#8b5cf6" intensity={2.5} distance={8} />
        <Environment preset="city" />
        <Suspense fallback={null}>
          <group rotation={[0, -Math.PI / 8, 0]} scale={0.85} position={[0, -0.3, 0]}>
            <ManLaptopModel />
          </group>
          <ContactShadows position={[0, -1.8, 0]} opacity={0.4} scale={5} blur={2.5} far={4} />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}

export default function AboutSection() {
  const ref = useRef(null);

  useGSAP(() => {
    // Reveal section label
    gsap.from('.about-section .section-label', {
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 80%',
      },
      opacity: 0,
      x: -20,
      duration: 0.5,
    });

    // Reveal bento cards with stagger
    gsap.from('.bento-about-card', {
      scrollTrigger: {
        trigger: '.about-bento-grid',
        start: 'top 75%',
      },
      opacity: 0,
      y: 40,
      scale: 0.98,
      stagger: 0.1,
      duration: 0.6,
      ease: 'easeOut',
    });

    // Animate stats inside their card
    gsap.from('.stat-item', {
      scrollTrigger: {
        trigger: '.bento-stats',
        start: 'top 85%',
      },
      opacity: 0,
      y: 15,
      stagger: 0.1,
      duration: 0.4,
      ease: 'easeOut',
      delay: 0.2
    });

    // Animate skills stagger
    gsap.from('.skill-badge', {
      scrollTrigger: {
        trigger: '.bento-skills',
        start: 'top 85%',
      },
      opacity: 0,
      scale: 0.8,
      stagger: 0.04,
      duration: 0.35,
      ease: 'back.out(1.7)',
      delay: 0.3
    });

  }, { scope: ref });

  return (
    <section id="about" className="about-section section" ref={ref}>
      <div className="container">
        <div className="section-label">
          01 / About
        </div>

        <div className="about-bento-grid">
          
          {/* Main Intro Card */}
          <div className="bento-about-card bento-intro glass-card">
            <div className="intro-content">
              <h2 className="about-heading">
                Software Engineer building <span className="gradient-text">across the stack</span>
              </h2>
              <p className="about-bio">{personal.bio}</p>
            </div>
            <div className="intro-avatar">
              <img src="/profile.jpeg" alt={personal.name} className="avatar-img" />
              <div className="avatar-glow" />
            </div>
          </div>

          {/* 3D Workspace Showcase */}
          <div className="bento-about-card bento-workspace glass-card">
            <div className="workspace-header">
              <h3>The Workspace</h3>
              <p>Where the magic happens</p>
            </div>
            <div className="workspace-3d">
              <ManLaptopCanvas />
            </div>
          </div>

          {/* Skills Card */}
          <div className="bento-about-card bento-skills glass-card">
            <div className="skills-heading">
              <h3>Tech I Work With</h3>
              <div className="skills-line" />
            </div>
            <div className="skills-grid">
              {skills.map((skill, i) => (
                <div
                  key={skill.name}
                  className="skill-badge"
                  style={{ '--skill-color': skill.color }}
                  onMouseEnter={(e) => {
                    gsap.to(e.currentTarget, { scale: 1.08, y: -3, duration: 0.2 });
                  }}
                  onMouseLeave={(e) => {
                    gsap.to(e.currentTarget, { scale: 1, y: 0, duration: 0.2 });
                  }}
                >
                  <span
                    className="skill-dot"
                    style={{ background: skill.color, boxShadow: `0 0 8px ${skill.color}66` }}
                  />
                  {skill.name}
                </div>
              ))}
            </div>
          </div>

          {/* Stats Card */}
          <div className="bento-about-card bento-stats glass-card">
            <div className="about-stats-grid">
              {personal.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="stat-item"
                >
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Currently Card */}
          <div className="bento-about-card bento-currently glass-card">
            <div className="about-card-icon">⚡</div>
            <div className="currently-content">
              <h4>Currently</h4>
              <p>Actively looking for new opportunities. Open to exciting roles in software engineering.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
