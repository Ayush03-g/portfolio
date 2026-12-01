import { Command, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import LogoMark from './LogoMark';

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Beyond Code', href: '#beyond' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, onToggleTheme, onOpenPalette, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar-wrap">
      <nav className="navbar container" aria-label="Primary navigation">
        <a href="#top" className="brand-link" onClick={() => setMobileOpen(false)}>
          <LogoMark size={34} />
          <div className="brand-meta">
            <span className="brand-name">Ayush Garg</span>
            <span className="brand-sub">backend · mern · dsa</span>
          </div>
        </a>

        <ul className="nav-links">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="nav-item">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-pill"
            onClick={onOpenPalette}
            title="Command Palette (Ctrl+K)"
            aria-label="Open command palette"
          >
            <Command size={14} />
            <span className="kbd-hint">Ctrl K</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button type="button" className="btn-resume" onClick={onOpenResume}>
            <FileText size={14} />
            <span>Resume</span>
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-drawer">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-nav-item"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="mobile-nav-item mobile-resume-btn"
            onClick={() => {
              setMobileOpen(false);
              onOpenResume();
            }}
          >
            View Resume Snapshot
          </button>
        </div>
      )}
    </header>
  );
}
