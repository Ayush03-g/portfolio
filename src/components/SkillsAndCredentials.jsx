import { Award, GraduationCap, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { CERTIFICATIONS, EDUCATION, SKILL_GROUPS } from '../data/portfolioData';

export default function SkillsAndCredentials() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <>
      <section id="skills" className="section container">
        <div className="section-head">
          <span className="section-kicker">03 // TECHNICAL ARSENAL</span>
          <h2 className="section-title">
            Tools, languages &amp; <span className="serif-accent">backend</span> foundations
          </h2>
          <p className="section-desc">
            Click any skill below to see where Ayush applied it across projects and internship work.
          </p>
        </div>

        {selectedSkill && (
          <div className="skill-tracer" role="status">
            <Sparkles size={15} className="tracer-icon" />
            <span>
              <strong>{selectedSkill.name}</strong> — applied in{' '}
              {selectedSkill.linkedTo.join(' · ')}
            </span>
          </div>
        )}

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className={`skill-card skill-card-${group.id} accent-${group.accent}`}
            >
              <h3 className="skill-group-title">{group.title}</h3>
              <div className="skill-chips">
                {group.items.map((item) => {
                  const isSelected = selectedSkill?.name === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      className={`skill-chip ${isSelected ? 'selected' : ''}`}
                      onClick={() =>
                        setSelectedSkill((prev) =>
                          prev?.name === item.name ? null : item
                        )
                      }
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="credentials" className="section container">
        <div className="credentials-grid">
          <div className="credential-col">
            <div className="section-head compact">
              <span className="section-kicker">04 // EDUCATION</span>
              <h2 className="section-title small">
                Academic <span className="serif-accent">foundation</span>
              </h2>
            </div>

            <div className="edu-list">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="edu-card">
                  <div className="edu-icon-wrap">
                    <GraduationCap size={18} />
                  </div>
                  <div className="edu-content">
                    <div className="edu-top-row">
                      <span className="edu-period">{edu.period}</span>
                      <span className="edu-score">{edu.score}</span>
                    </div>
                    <h3 className="edu-degree">{edu.degree}</h3>
                    <p className="edu-inst">{edu.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="credential-col">
            <div className="section-head compact">
              <span className="section-kicker">05 // CERTIFICATIONS</span>
              <h2 className="section-title small">
                Verified <span className="serif-accent">training</span>
              </h2>
            </div>

            <div className="cert-list">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="cert-card">
                  <div className="cert-icon-wrap">
                    <Award size={18} />
                  </div>
                  <div className="edu-content">
                    <div className="edu-top-row">
                      <span className="edu-period">CERTIFICATE</span>
                      <span className="mono-year">{cert.year}</span>
                    </div>
                    <h3 className="cert-title">{cert.title}</h3>
                    <p className="edu-inst">{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
