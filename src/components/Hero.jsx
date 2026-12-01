import {
  ArrowDownRight,
  Camera,
  Check,
  Copy,
  Github,
  Linkedin,
  MapPin,
  Server,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { API_ENDPOINTS, PROFILE } from '../data/portfolioData';
import LogoMark from './LogoMark';

export default function Hero({ onCopy }) {
  const [cardMode, setCardMode] = useState('api'); // 'api' | 'viewfinder'
  const [activeEndpoint, setActiveEndpoint] = useState(API_ENDPOINTS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const currentEndpoint =
    API_ENDPOINTS.find((ep) => ep.id === activeEndpoint) || API_ENDPOINTS[0];

  const handleCopyEmail = () => {
    onCopy(PROFILE.email, 'Email copied to clipboard');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <section id="top" className="hero-section container">
      <div className="hero-grid">
        <div className="hero-left">
          <div className="status-pill">
            <span className="pulse-dot" />
            <span>{PROFILE.availability}</span>
            <span className="pill-divider">·</span>
            <span className="mono-tag">MCA ’27</span>
          </div>

          <h1 className="hero-title">
            Building <span className="serif-accent">scalable</span> backends &amp;
            reliable web systems.
          </h1>

          <p className="hero-summary">{PROFILE.heroSummary}</p>

          <div className="hero-cta-row">
            <a href="#projects" className="btn-primary">
              <span>Explore Projects</span>
              <ArrowDownRight size={16} />
            </a>

            <button type="button" className="btn-secondary" onClick={handleCopyEmail}>
              {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
              <span>{copiedEmail ? 'Copied Email!' : PROFILE.email}</span>
            </button>
          </div>

          <div className="hero-meta-bar">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="meta-link"
            >
              <Github size={15} />
              <span>github.com/Ayush03-g</span>
            </a>
            <span className="meta-dot" aria-hidden="true">·</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="meta-link"
            >
              <Linkedin size={15} />
              <span>linkedin.com/in/ayush03-g</span>
            </a>
            <span className="meta-dot" aria-hidden="true">·</span>
            <span className="meta-link muted">
              <MapPin size={14} />
              <span>Indore / Gwalior, MP</span>
            </span>
          </div>
        </div>

        {/* Right Interactive Identity Console: API Inspector + Viewfinder HUD */}
        <div className="hero-right">
          <div className="identity-console">
            <div className="console-topbar">
              <div className="console-dots">
                <span />
                <span />
                <span />
              </div>
              <div className="console-mode-switch" role="tablist" aria-label="Profile Inspector">
                <button
                  type="button"
                  role="tab"
                  aria-selected={cardMode === 'api'}
                  className={`mode-tab ${cardMode === 'api' ? 'active' : ''}`}
                  onClick={() => setCardMode('api')}
                >
                  <Terminal size={13} />
                  <span>API Inspector</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={cardMode === 'viewfinder'}
                  className={`mode-tab ${cardMode === 'viewfinder' ? 'active' : ''}`}
                  onClick={() => setCardMode('viewfinder')}
                >
                  <Camera size={13} />
                  <span>Viewfinder HUD</span>
                </button>
              </div>
            </div>

            {cardMode === 'api' ? (
              <div className="api-panel">
                <div className="endpoint-tabs">
                  {API_ENDPOINTS.map((ep) => (
                    <button
                      key={ep.id}
                      type="button"
                      className={`ep-btn ${ep.id === activeEndpoint ? 'active' : ''}`}
                      onClick={() => setActiveEndpoint(ep.id)}
                    >
                      <span className="method-badge">{ep.method}</span>
                      <span>/{ep.id}</span>
                    </button>
                  ))}
                </div>

                <div className="request-bar">
                  <span className="request-url">
                    <Server size={13} />
                    <code>{currentEndpoint.path}</code>
                  </span>
                  <span className="status-ok">
                    {currentEndpoint.status} · {currentEndpoint.latency}
                  </span>
                </div>

                <pre className="json-viewer">
                  <code>{JSON.stringify(currentEndpoint.payload, null, 2)}</code>
                </pre>
              </div>
            ) : (
              <div className="viewfinder-panel">
                <div className="vf-corner vf-tl" />
                <div className="vf-corner vf-tr" />
                <div className="vf-corner vf-bl" />
                <div className="vf-corner vf-br" />

                <div className="vf-header">
                  <span className="vf-rec">
                    <span className="vf-rec-dot" /> LIVE FOCUS
                  </span>
                  <span className="vf-exif">ISO 400 · MERN · C++</span>
                </div>

                <div className="vf-center">
                  <LogoMark size={68} />
                  <h2 className="vf-name">Ayush Garg</h2>
                  <p className="vf-role">Backend Architect &amp; Visual Storyteller</p>
                </div>

                <div className="vf-grid-specs">
                  <div className="vf-spec">
                    <span className="vf-spec-k">CAMPUS</span>
                    <span className="vf-spec-v">Medicaps Univ., Indore</span>
                  </div>
                  <div className="vf-spec">
                    <span className="vf-spec-k">INTERNSHIP</span>
                    <span className="vf-spec-v">CodTech IT Solutions</span>
                  </div>
                  <div className="vf-spec">
                    <span className="vf-spec-k">CREATIVE</span>
                    <span className="vf-spec-v">IFPC Photography Club</span>
                  </div>
                  <div className="vf-spec">
                    <span className="vf-spec-k">ATHLETICS</span>
                    <span className="vf-spec-v">MLA Cup Volleyball</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="hero-highlights">
        {PROFILE.highlights.map((item) => (
          <div key={item.label} className="highlight-stat">
            <span className="highlight-label">{item.label}</span>
            <span className="highlight-value">{item.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
