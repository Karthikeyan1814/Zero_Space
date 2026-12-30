import React from 'react';
import { ArrowUp } from 'lucide-react';
import logoUrl from '../assets/zero-space-logo.png';
import '../css/footer.css';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-left">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span className="navbar-logo-pill">
                <img src={logoUrl} alt="Zero Space" className="navbar-logo-img" />
              </span>
              <span className="navbar-title">ZERO SPACE</span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: 340 }}>
              Web Development, Web Management, UI Design, and Brand Promotion Videos &amp; Ads.
            </p>
          </div>

          <div className="footer-links">
            <button type="button" onClick={() => onNavigate('services')}>
              Services
            </button>
            <button type="button" onClick={() => onNavigate('projects')}>
              Work
            </button>
            <button type="button" onClick={() => onNavigate('about')}>
              About
            </button>
            <button type="button" onClick={() => onNavigate('founder')}>
              Team
            </button>
            <button type="button" onClick={() => onNavigate('careers')}>
              Careers
            </button>
            <button type="button" onClick={() => onNavigate('contact')}>
              Start Project
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="theme-toggle"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={17} />
          </button>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Zero Space Studio. All rights reserved.</span>
          <a href="mailto:zerospaceprojects@gmail.com">zerospaceprojects@gmail.com</a>
        </div>
      </div>
    </footer>
  );
}
