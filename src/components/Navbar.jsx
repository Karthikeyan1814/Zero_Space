import React, { useEffect, useState } from 'react';
import { Sun, Moon, ArrowUpRight, Menu, X } from 'lucide-react';
import logoUrl from '../assets/zero-space-logo.png';
import '../css/navbar.css';

const LINKS = [
  { label: 'Services', id: 'services' },
  { label: 'Work', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Team', id: 'founder' },
  { label: 'Careers', id: 'careers' },
];

export default function Navbar({ theme, activeSection, onToggleTheme, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="navbar-inner">
          <a
            href="#hero"
            className="navbar-brand"
            onClick={(e) => handleLinkClick(e, 'hero')}
          >
            <span className="navbar-logo-pill">
              <img src={logoUrl} alt="Zero Space" className="navbar-logo-img" />
            </span>
            <span className="navbar-title">ZERO SPACE</span>
          </a>

          <nav aria-label="Main Navigation">
            <ul className="navbar-links">
              {LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`navbar-link ${activeSection === item.id ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar-actions">
            <button
              type="button"
              onClick={onToggleTheme}
              className="theme-toggle"
              aria-label={theme === 'dark' ? 'Switch to White Theme' : 'Switch to Dark Theme'}
              title={theme === 'dark' ? 'Switch to White Theme' : 'Switch to Dark Theme'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="nav-start-btn"
            >
              <span>Start a Project</span>
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="nav-mobile-btn"
              aria-label="Toggle Menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="nav-mobile-menu">
          {LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className="nav-mobile-item"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="btn-primary"
            style={{ marginTop: '0.5rem' }}
          >
            Start a Project
            <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </>
  );
}
