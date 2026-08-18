import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { projects } from '../../data/portfolio';
import TiltCard from '../ui/TiltCard';
import ProjectModal from '../ui/ProjectModal';
import './ProjectsSection.css';

gsap.registerPlugin(ScrollTrigger);

const techColors = {
  React: '#61dafb', 'Node.js': '#68a063', AWS: '#ff9900', Docker: '#2496ed',
  PostgreSQL: '#336791', TypeScript: '#3178c6', Python: '#ffd43b', Go: '#00add8',
  GraphQL: '#e10098', Redis: '#dc382d', WebSockets: '#a78bfa', OpenAI: '#10a37f',
  'Next.js': '#ffffff', Supabase: '#3ecf8e', Vercel: '#ffffff', Resend: '#000000',
  Yjs: '#7c3aed', ML: '#f43f5e', Kubernetes: '#326ce5',
};

export default function ProjectsSection() {
  const ref = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useGSAP(() => {
    gsap.from('.projects-section .section-label', {
      scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      opacity: 0, x: -20, duration: 0.5
    });

    gsap.from('.projects-section .section-heading', {
      scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      opacity: 0, y: 20, duration: 0.6, delay: 0.1
    });

    gsap.from('.projects-section .section-subheading', {
      scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      opacity: 0, y: 20, duration: 0.6, delay: 0.2
    });

    gsap.from('.project-card-wrapper', {
      scrollTrigger: { trigger: '.projects-grid', start: 'top 85%' },
      opacity: 0, y: 40, duration: 0.6, stagger: 0.12, ease: 'easeOut'
    });
  }, { scope: ref });

  return (
    <section id="projects" className="projects-section section" ref={ref}>
      <div className="container">
        <div className="section-label">
          03 / Projects
        </div>

        <div className="projects-header">
          <h2 className="section-heading">
            Things I&apos;ve <span className="gradient-text">Built</span>
          </h2>
          <p className="section-subheading">
            From enterprise systems to hackathon winners — each project represents a real problem solved.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div key={project.id} className="project-card-wrapper">
              <TiltCard className="project-card glass-card">
                {/* Card top bar */}
                <div
                  className="project-card-bar"
                  style={{ background: `linear-gradient(135deg, ${project.color}14 0%, transparent 100%)` }}
                >
                  <div className="project-icon-wrap" style={{ background: `${project.color}18`, border: `1px solid ${project.color}30` }}>
                    <span className="project-icon">{project.icon}</span>
                  </div>
                  <div
                    className="project-card-glow"
                    style={{ background: `radial-gradient(circle at 50% 120%, ${project.color}18, transparent 65%)` }}
                  />
                </div>

                {/* Card content */}
                <div className="project-card-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-tagline">{project.tagline}</p>

                  {/* Tech badges */}
                  <div className="project-tech">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="tech-badge"
                        style={{ '--tc': techColors[t] || '#a78bfa' }}
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="tech-badge">+{project.tech.length - 4}</span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="project-actions">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                      id={`project-live-${project.id}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.liveUrl?.includes('lnkd.in') || project.liveUrl?.includes('linkedin.com') 
                        ? 'View Post ↗' 
                        : project.liveUrl?.includes('drive.google.com') 
                          ? 'View Certificate ↗' 
                          : project.liveUrl?.includes('docs.google.com') 
                            ? "View Proposal ↗" 
                            : 'Live Demo ↗'}
                    </a>
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                      id={`project-source-${project.id}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      Source Code
                    </a>
                    <button
                      className="btn btn-icon btn-sm"
                      id={`project-detail-${project.id}`}
                      onClick={() => setSelectedProject(project)}
                    >
                      Details →
                    </button>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
