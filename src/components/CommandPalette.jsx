import {
  ArrowRight,
  ArrowUpRight,
  Copy,
  FileText,
  Github,
  Linkedin,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export default function CommandPalette({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onCopy,
  onOpenResume,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (isOpen) setQuery('');
  }, [isOpen]);

  const actions = useMemo(
    () => [
      {
        id: 'exp',
        label: 'Jump to Experience (CodTech IT Solutions)',
        group: 'Navigate',
        icon: ArrowRight,
        run: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'proj-uni',
        label: 'Jump to Uniswap – Campus Marketplace',
        group: 'Navigate',
        icon: ArrowRight,
        run: () => {
          document.getElementById('project-uniswap')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'proj-qr',
        label: 'Jump to QR Dine – Restaurant Ordering System',
        group: 'Navigate',
        icon: ArrowRight,
        run: () => {
          document.getElementById('project-qrdine')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'skills',
        label: 'Jump to Technical Arsenal & Skills',
        group: 'Navigate',
        icon: ArrowRight,
        run: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'beyond',
        label: 'Jump to Photography Club & Volleyball',
        group: 'Navigate',
        icon: ArrowRight,
        run: () => {
          document.getElementById('beyond')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'resume',
        label: 'Open Resume Snapshot / Print View',
        group: 'Actions',
        icon: FileText,
        run: () => onOpenResume(),
      },
      {
        id: 'copy-email',
        label: `Copy Email (${PROFILE.email})`,
        group: 'Actions',
        icon: Copy,
        run: () => onCopy(PROFILE.email, 'Email copied to clipboard'),
      },
      {
        id: 'copy-phone',
        label: `Copy Phone (${PROFILE.phone})`,
        group: 'Actions',
        icon: Copy,
        run: () => onCopy(PROFILE.phone, 'Phone copied to clipboard'),
      },
      {
        id: 'theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        group: 'Preferences',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => onToggleTheme(),
      },
      {
        id: 'uniswap-live',
        label: 'Open Uniswap Live Demo (uniswap-psi-six.vercel.app)',
        group: 'External',
        icon: ArrowUpRight,
        run: () => window.open('https://uniswap-psi-six.vercel.app/', '_blank', 'noreferrer'),
      },
      {
        id: 'github',
        label: 'Open GitHub Profile (github.com/Ayush03-g)',
        group: 'External',
        icon: Github,
        run: () => window.open(PROFILE.github, '_blank', 'noreferrer'),
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn Profile (linkedin.com/in/ayush03-g)',
        group: 'External',
        icon: Linkedin,
        run: () => window.open(PROFILE.linkedin, '_blank', 'noreferrer'),
      },
    ],
    [onCopy, onOpenResume, onToggleTheme, theme]
  );

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Command Palette">
      <div className="palette-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="palette-search">
          <Search size={16} />
          <input
            type="text"
            autoFocus
            placeholder="Type a command, project, or action..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close palette">
            <X size={16} />
          </button>
        </div>

        <div className="palette-list">
          {filtered.length === 0 ? (
            <div className="palette-empty">No matching actions found.</div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="palette-item"
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                >
                  <div className="palette-item-left">
                    <Icon size={15} />
                    <span>{item.label}</span>
                  </div>
                  <span className="palette-group">{item.group}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
