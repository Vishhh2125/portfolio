import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { personal } from '../../data/portfolio';
import './ContactSection.css';

gsap.registerPlugin(ScrollTrigger);

const terminalLines = [
  { delay: 0,    text: '$ whoami',                 color: '#a78bfa' },
  { delay: 0.4,  text: `> ${personal.name}`,        color: '#06b6d4' },
  { delay: 0.8,  text: `> ${personal.role}`,        color: '#94a3b8' },
  { delay: 1.2,  text: "$ echo \"Let's build something great together\"", color: '#a78bfa' },
  { delay: 1.6,  text: '> Awaiting your message...', color: '#10b981' },
];

export default function ContactSection() {
  const ref = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  useGSAP(() => {
    gsap.from('.contact-section .section-label', {
      scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      opacity: 0, x: -20, duration: 0.5
    });

    gsap.from('.contact-section .section-heading', {
      scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      opacity: 0, y: 20, duration: 0.6, delay: 0.1
    });

    gsap.from('.contact-left', {
      scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      opacity: 0, x: -40, duration: 0.7, delay: 0.2
    });

    gsap.from('.contact-right', {
      scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      opacity: 0, x: 40, duration: 0.7, delay: 0.3
    });

    gsap.from('.contact-footer', {
      scrollTrigger: { trigger: ref.current, start: 'top 90%' },
      opacity: 0, duration: 0.5, delay: 0.8
    });

    // Terminal Lines
    gsap.from('.terminal-line', {
      scrollTrigger: { trigger: '.terminal-window', start: 'top 85%' },
      opacity: 0, x: -10, duration: 0.4, stagger: 0.4
    });

    // Blinking cursor
    gsap.to('.terminal-blink', {
      opacity: 0,
      duration: 0.4,
      repeat: -1,
      yoyo: true,
      ease: 'steps(1)'
    });
  }, { scope: ref });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Web3Forms (100% Free)
    // 1. Go to https://web3forms.com/
    // 2. Enter your email to get a free access key
    // 3. Paste it inside the frontend/.env file as VITE_WEB3FORMS_ACCESS_KEY
    const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";
    
    if (ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
      alert("Developer note: Please add your Web3Forms access key in the .env file to enable email sending!");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("access_key", ACCESS_KEY);
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("message", form.message);
      // Extra fields to help prevent spam flagging:
      formData.append("subject", `Portfolio Contact: Message from ${form.name}`);
      formData.append("from_name", "Portfolio Contact Form");
      
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      if (res.ok) {
        setSent(true);
        setTimeout(() => setSent(false), 4000);
        setForm({ name: '', email: '', message: '' });
      } else {
        alert("Oops! Something went wrong.");
      }
    } catch (error) {
      console.error(error);
      alert("Error sending message.");
    }
  };

  return (
    <section id="contact" className="contact-section section" ref={ref}>
      <div className="container">
        <div className="section-label">
          05 / Contact
        </div>

        <h2 className="section-heading">
          Let&apos;s <span className="gradient-text">Connect</span>
        </h2>

        <div className="contact-grid">
          {/* Left: terminal + links */}
          <div className="contact-left">
            <div className="terminal-window glass-card">
              <div className="terminal-header">
                <span className="t-dot t-red" />
                <span className="t-dot t-yellow" />
                <span className="t-dot t-green" />
                <span className="t-title">terminal</span>
              </div>
              <div className="terminal-body">
                {terminalLines.map((line, i) => (
                  <div key={i} className="terminal-line" style={{ color: line.color }}>
                    {line.text}
                    {line.text.startsWith('$') && <span className="terminal-blink" style={{ display: 'inline-block', width: '8px', height: '16px', background: 'currentColor', marginLeft: '8px', verticalAlign: 'middle' }} />}
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-links">
              <a
                href={`mailto:${personal.email}`}
                className="contact-link-card glass-card"
                id="contact-email"
              >
                <span className="contact-link-icon">✉</span>
                <div>
                  <span className="contact-link-label">Email</span>
                  <span className="contact-link-value">{personal.email}</span>
                </div>
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-card glass-card"
                id="contact-github"
              >
                <span className="contact-link-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                </span>
                <div>
                  <span className="contact-link-label">GitHub</span>
                  <span className="contact-link-value">@Vishhh2125</span>
                </div>
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-card glass-card"
                id="contact-linkedin"
              >
                <span className="contact-link-icon">in</span>
                <div>
                  <span className="contact-link-label">LinkedIn</span>
                  <span className="contact-link-value">Connect with me</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right: form */}
          <div className="contact-right">
            <form className="contact-form glass-card" onSubmit={handleSubmit} id="contact-form">
              <div className="form-group">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="e.g. Alex Smith"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email-input">Email</label>
                <input
                  id="contact-email-input"
                  type="email"
                  placeholder="hello@company.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about an opportunity, a project, or just say hi..."
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  required
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary form-submit"
                id="contact-submit"
                onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.02, duration: 0.2 })}
                onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })}
                onMouseDown={(e) => gsap.to(e.currentTarget, { scale: 0.97, duration: 0.1 })}
                onMouseUp={(e) => gsap.to(e.currentTarget, { scale: 1.02, duration: 0.1 })}
              >
                {sent ? '✓ Message Sent!' : 'Send Message →'}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="contact-footer">
          <p>
            Designed &amp; built by{' '}
            <span className="gradient-text">{personal.name}</span> · 2026
          </p>
          <button
            className="scroll-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            id="scroll-to-top"
          >
            ↑ Back to top
          </button>
        </div>
      </div>
    </section>
  );
}
