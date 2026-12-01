import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Cpu,
  GitBranch,
  Layers,
} from 'lucide-react';
import { useState } from 'react';
import { EXPERIENCE, PROFILE, PROJECTS } from '../data/portfolioData';

function ProjectCard({ project }) {
  const [view, setView] = useState('overview'); // 'overview' | 'blueprint'
  const [selectedNodeId, setSelectedNodeId] = useState(project.architecture[0].id);

  const activeNode =
    project.architecture.find((n) => n.id === selectedNodeId) || project.architecture[0];

  return (
    <article className="project-card" id={`project-${project.id}`}>
      <div className="project-top">
        <div className="project-title-group">
          <div className="project-index-row">
            <span className="project-index">{project.index}</span>
            <span className="project-date">{project.date}</span>
          </div>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-subtitle">{project.subtitle}</p>
        </div>

        <div className="project-view-toggle" role="tablist" aria-label={`${project.title} view`}>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'overview'}
            className={`toggle-pill ${view === 'overview' ? 'active' : ''}`}
            onClick={() => setView('overview')}
          >
            <Layers size={14} />
            <span>Overview</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'blueprint'}
            className={`toggle-pill ${view === 'blueprint' ? 'active' : ''}`}
            onClick={() => setView('blueprint')}
          >
            <Cpu size={14} />
            <span>System Blueprint</span>
          </button>
        </div>
      </div>

      <p className="project-summary">{project.summary}</p>

      {view === 'overview' ? (
        <ul className="project-bullets">
          {project.bullets.map((bullet, idx) => (
            <li key={idx}>
              <CheckCircle2 size={15} className="bullet-icon" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="blueprint-box">
          <div className="blueprint-hint">
            Click any architecture layer to inspect backend design
          </div>
          <div className="blueprint-flow">
            {project.architecture.map((node, idx) => (
              <div key={node.id} className="blueprint-step-wrap">
                <button
                  type="button"
                  className={`blueprint-node ${
                    node.id === activeNode.id ? 'selected' : ''
                  }`}
                  onClick={() => setSelectedNodeId(node.id)}
                >
                  <span className="node-stage">{node.stage}</span>
                  <span className="node-title">{node.title}</span>
                  <span className="node-tech">{node.tech}</span>
                </button>
                {idx < project.architecture.length - 1 && (
                  <ArrowRight size={16} className="flow-arrow" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          <div className="blueprint-inspector">
            <div className="inspector-header">
              <span className="inspector-badge">{activeNode.stage}</span>
              <span className="inspector-tech">{activeNode.tech}</span>
            </div>
            <h4>{activeNode.title}</h4>
            <p>{activeNode.detail}</p>
          </div>
        </div>
      )}

      <div className="project-footer-row">
        <div className="project-stack">
          {project.stack.map((tech) => (
            <span key={tech} className="stack-chip">
              {tech}
            </span>
          ))}
        </div>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="project-live-btn"
          >
            <span>Live Demo</span>
            <ArrowUpRight size={15} />
          </a>
        )}
      </div>
    </article>
  );
}

export default function ExperienceAndProjects() {
  return (
    <>
      <section id="experience" className="section container">
        <div className="section-head">
          <span className="section-kicker">01 // EXPERIENCE</span>
          <h2 className="section-title">
            Production <span className="serif-accent">engineering</span> exposure
          </h2>
        </div>

        <div className="experience-list">
          {EXPERIENCE.map((exp) => (
            <div key={exp.company} className="experience-card">
              <div className="exp-rail" aria-hidden="true">
                <span className="exp-node">
                  <GitBranch size={15} />
                </span>
                <span className="exp-line" />
              </div>

              <div className="exp-body">
                <div className="exp-header">
                  <div>
                    <div className="exp-badge-row">
                      <span className="exp-type-badge">
                        <Briefcase size={13} />
                        {exp.type}
                      </span>
                      <span className="exp-duration">{exp.duration}</span>
                    </div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <p className="exp-company">{exp.company}</p>
                  </div>
                  <span className="exp-period">{exp.period}</span>
                </div>

                <ul className="exp-bullets">
                  {exp.bullets.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <div className="exp-tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="stack-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section container">
        <div className="section-head section-head-row">
          <div>
            <span className="section-kicker">02 // SELECTED SYSTEMS</span>
            <h2 className="section-title">
              Full-stack <span className="serif-accent">builds</span> &amp; API architecture
            </h2>
          </div>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            <span>More on GitHub (@Ayush03-g)</span>
            <ArrowRight size={15} />
          </a>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}
