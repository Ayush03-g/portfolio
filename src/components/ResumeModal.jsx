import { Printer, X } from 'lucide-react';
import {
  BEYOND_CODE,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Resume Snapshot">
      <div className="resume-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="resume-toolbar">
          <span className="mono-tag">RESUME SNAPSHOT // AYUSH GARG</span>
          <div className="resume-toolbar-actions">
            <button type="button" className="btn-secondary small" onClick={() => window.print()}>
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close resume">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="resume-sheet">
          <header className="rs-header">
            <h2>{PROFILE.name}</h2>
            <p className="rs-contact">
              {PROFILE.phone} · {PROFILE.email} · {PROFILE.linkedinHandle} · {PROFILE.githubHandle}
            </p>
          </header>

          <section className="rs-sec">
            <h3>Summary</h3>
            <p>{PROFILE.summary}</p>
          </section>

          <section className="rs-sec">
            <h3>Education</h3>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="rs-row">
                <div>
                  <strong>{edu.institution}</strong>
                  <div className="rs-italic">{edu.degree}</div>
                </div>
                <div className="rs-right">
                  <strong>{edu.period}</strong>
                  <div className="rs-italic">{edu.score}</div>
                </div>
              </div>
            ))}
          </section>

          <section className="rs-sec">
            <h3>Technical Skills</h3>
            {SKILL_GROUPS.map((grp) => (
              <p key={grp.id} className="rs-skill-line">
                <strong>{grp.title}:</strong> {grp.items.map((i) => i.name).join(', ')}
              </p>
            ))}
          </section>

          <section className="rs-sec">
            <h3>Experience</h3>
            {EXPERIENCE.map((exp) => (
              <div key={exp.company} className="rs-block">
                <div className="rs-row">
                  <div>
                    <strong>{exp.company}</strong>
                    <div className="rs-italic">{exp.role}</div>
                  </div>
                  <strong>{exp.period}</strong>
                </div>
                <ul>
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="rs-sec">
            <h3>Projects</h3>
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="rs-block">
                <div className="rs-row">
                  <div>
                    <strong>{proj.title}</strong> |{' '}
                    <span className="rs-italic">{proj.stack.join(', ')}</span>
                  </div>
                  <strong>{proj.date}</strong>
                </div>
                <ul>
                  {proj.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="rs-sec">
            <h3>Certifications, Achievements &amp; Leadership</h3>
            <ul>
              {CERTIFICATIONS.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong>, {c.issuer} ({c.year})
                </li>
              ))}
              <li>{BEYOND_CODE.sports.description}</li>
              <li>
                <strong>{BEYOND_CODE.photography.title}</strong> ({BEYOND_CODE.photography.period},{' '}
                {BEYOND_CODE.photography.org}) — {BEYOND_CODE.photography.description}
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
