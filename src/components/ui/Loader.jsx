import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { personal } from '../../data/portfolio';
import './Loader.css';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('intro'); // intro | loading | done

  useEffect(() => {
    // Short intro pause, then start loading bar
    const t = setTimeout(() => setPhase('loading'), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== 'loading') return;
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 14 + 3;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          setPhase('done');
          setTimeout(onComplete, 700);
        }, 400);
      }
      setProgress(Math.floor(current));
    }, 70);
    return () => clearInterval(interval);
  }, [phase, onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="loader-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Subtle grid */}
          <div className="loader-grid" />

          {/* Orbs */}
          <div className="loader-orb loader-orb-1" />
          <div className="loader-orb loader-orb-2" />

          <div className="loader-content">
            {/* Logo / Brand mark */}
            <motion.div
              className="loader-logo"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <span className="loader-logo-bracket">&lt;</span>
              <span className="loader-logo-name">{personal.name.split(' ')[0]}</span>
              <span className="loader-logo-bracket">/&gt;</span>
            </motion.div>

            {/* Role */}
            <motion.p
              className="loader-role"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: phase === 'loading' ? 1 : 0, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {personal.role}
            </motion.p>

            {/* Progress */}
            {phase === 'loading' && (
              <motion.div
                className="loader-progress-wrap"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <div className="loader-bar-track">
                  <motion.div
                    className="loader-bar-fill"
                    style={{ width: `${progress}%` }}
                  />
                  {/* Glow dot at tip */}
                  <div className="loader-bar-tip" style={{ left: `${progress}%` }} />
                </div>

                <div className="loader-progress-row">
                  <span className="loader-status">
                    {progress < 40 ? 'Initializing…' : progress < 75 ? 'Loading assets…' : progress < 100 ? 'Almost there…' : 'Ready'}
                  </span>
                  <span className="loader-percent">{progress}%</span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Corner marks */}
          <div className="loader-corner loader-corner-tl" />
          <div className="loader-corner loader-corner-tr" />
          <div className="loader-corner loader-corner-bl" />
          <div className="loader-corner loader-corner-br" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
