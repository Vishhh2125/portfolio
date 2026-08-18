import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { personal } from '../../data/portfolio';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Projects', href: '#projects' },
  { label: 'Trophies', href: '#trophies' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useGSAP(() => {
    gsap.from('.navbar', {
      y: -80,
      opacity: 0,
      duration: 0.6,
      delay: 0.2,
      ease: 'power3.out'
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNav = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActive(id);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a className="nav-logo" href="#hero" onClick={(e) => handleNav(e, '#hero')}>
          <span className="nav-logo-bracket">&lt;</span>
          {personal.name.split(' ')[0]}
          <span className="nav-logo-bracket">/&gt;</span>
        </a>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <button
                className={`nav-link ${active === link.href.replace('#', '') ? 'active' : ''}`}
                onClick={(e) => handleNav(e, link.href)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <a
          className="nav-cta"
          href={personal.resume}
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume ↗
        </a>

        <button
          className="nav-hamburger"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={`ham-line ${mobileOpen ? 'open' : ''}`} />
          <span className={`ham-line ${mobileOpen ? 'open' : ''}`} />
          <span className={`ham-line ${mobileOpen ? 'open' : ''}`} />
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
            />
            {/* Drawer */}
            <motion.div
              className="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                ✕
              </button>
              <ul className="mobile-links">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <button onClick={(e) => handleNav(e, link.href)}>{link.label}</button>
                  </motion.li>
                ))}
              </ul>
              <div className="mobile-drawer-footer">
                <a href={personal.resume} className="btn btn-primary" target="_blank" rel="noopener noreferrer">Resume ↗</a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
