import { Check } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import BeyondCode from './components/BeyondCode';
import CommandPalette from './components/CommandPalette';
import ContactSection from './components/ContactSection';
import ExperienceAndProjects from './components/ExperienceAndProjects';
import Hero from './components/Hero';
import LogoMark from './components/LogoMark';
import Navbar from './components/Navbar';
import ResumeModal from './components/ResumeModal';
import SkillsAndCredentials from './components/SkillsAndCredentials';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('ag-theme') || 'dark';
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ag-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setResumeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((current) => (current === msg ? '' : current));
    }, 2200);
  }, []);

  const handleCopy = useCallback(
    async (text, label) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label);
      } catch {
        showToast(text);
      }
    },
    [showToast]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="app-shell">
      <div className="bg-ambient" aria-hidden="true" />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero onCopy={handleCopy} />
        <ExperienceAndProjects />
        <SkillsAndCredentials />
        <BeyondCode />
        <ContactSection onCopy={handleCopy} />
      </main>

      <footer className="site-footer container">
        <div className="footer-left">
          <LogoMark size={26} />
          <span>
            Crafted for <strong>{PROFILE.name}</strong> · MCA ’27 · Indore &amp; Gwalior, MP
          </span>
        </div>
        <div className="footer-right">
          <button type="button" className="footer-link-btn" onClick={() => setPaletteOpen(true)}>
            Command Palette (Ctrl+K)
          </button>
          <span>·</span>
          <button type="button" className="footer-link-btn" onClick={() => setResumeOpen(true)}>
            Resume Snapshot
          </button>
        </div>
      </footer>

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onCopy={handleCopy}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {toast && (
        <div className="toast-banner" role="status">
          <Check size={15} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
