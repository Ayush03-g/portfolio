import { Aperture, Trophy } from 'lucide-react';
import { BEYOND_CODE } from '../data/portfolioData';

export default function BeyondCode() {
  const { photography, sports } = BEYOND_CODE;

  return (
    <section id="beyond" className="section container">
      <div className="section-head">
        <span className="section-kicker">06 // BEYOND THE TERMINAL</span>
        <h2 className="section-title">
          Perspective through the <span className="serif-accent">lens</span> &amp; on the court
        </h2>
        <p className="section-desc">
          Engineering precision meets creative storytelling and competitive team discipline.
        </p>
      </div>

      <div className="beyond-grid">
        {/* IFPC Photography Club Card — styled with camera viewfinder brackets */}
        <article className="beyond-card photo-card">
          <div className="vf-corner vf-tl" />
          <div className="vf-corner vf-tr" />
          <div className="vf-corner vf-bl" />
          <div className="vf-corner vf-br" />

          <div className="beyond-top">
            <span className="beyond-badge amber">
              <Aperture size={14} />
              <span>Leadership &amp; Creative</span>
            </span>
            <span className="beyond-period">{photography.period}</span>
          </div>

          <h3 className="beyond-title">{photography.title}</h3>
          <p className="beyond-subtitle">
            {photography.role} · {photography.org}
          </p>
          <p className="beyond-desc">{photography.description}</p>

          <div className="exif-strip">
            {photography.exif.map((tag) => (
              <span key={tag} className="exif-tag">
                {tag}
              </span>
            ))}
          </div>
        </article>

        {/* MLA Cup Volleyball Championship Card */}
        <article className="beyond-card sports-card">
          <div className="beyond-top">
            <span className="beyond-badge emerald">
              <Trophy size={14} />
              <span>Achievement</span>
            </span>
            <span className="beyond-period">{sports.period}</span>
          </div>

          <h3 className="beyond-title">{sports.title}</h3>
          <p className="beyond-subtitle">
            {sports.role} · {sports.org}
          </p>
          <p className="beyond-desc">{sports.description}</p>

          <div className="trait-row">
            {sports.traits.map((trait) => (
              <span key={trait} className="stack-chip">
                {trait}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
