import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [project, onClose]);

  return createPortal(
    <AnimatePresence>
      {project && (
        <div className="modal-backdrop" onClick={onClose}>
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div className="modal-header-inner">
                <span className="modal-icon">{project.icon}</span>
                <div>
                  <h2 className="modal-title">{project.title}</h2>
                  <p className="modal-tagline">{project.tagline}</p>
                </div>
              </div>
              <div className="modal-actions">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  id={`modal-live-${project.id}`}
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
                  className="btn btn-ghost"
                  id={`modal-source-${project.id}`}
                >
                  Source Code
                </a>
                <button
                  className="modal-close"
                  onClick={onClose}
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <h3>Overview</h3>
                <p>{project.description}</p>
              </div>

              <div className="modal-grid-2">
                <div className="modal-section">
                  <h3>🔴 The Problem</h3>
                  <p>{project.problem}</p>
                </div>
                <div className="modal-section">
                  <h3>🟢 The Solution</h3>
                  <p>{project.solution}</p>
                </div>
              </div>

              <div className="modal-section">
                <h3>Architecture</h3>
                <div className="modal-arch">{project.architecture}</div>
              </div>

              <div className="modal-section">
                <h3>Tech Stack</h3>
                <div className="modal-tech">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="tech-badge">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
