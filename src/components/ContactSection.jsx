import { ArrowUpRight, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection({ onCopy }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleComposeMail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry${name.trim() ? ` from ${name.trim()}` : ''}`
    );
    const body = encodeURIComponent(
      message.trim() || 'Hi Ayush, I viewed your portfolio and would love to connect!'
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section container">
      <div className="contact-wrapper">
        <div className="contact-left">
          <span className="section-kicker">07 // GET IN TOUCH</span>
          <h2 className="section-title">
            Let&apos;s build something <span className="serif-accent">reliable</span> together.
          </h2>
          <p className="contact-desc">
            Looking for a backend-focused MERN developer or software engineering intern?
            Reach out directly via email, phone, or connect on GitHub and LinkedIn.
          </p>

          <div className="contact-cards">
            <button
              type="button"
              className="contact-item"
              onClick={() => onCopy(PROFILE.email, 'Email copied to clipboard')}
            >
              <Mail size={17} className="contact-icon" />
              <div className="contact-item-text">
                <span className="contact-label">Email (click to copy)</span>
                <span className="contact-val">{PROFILE.email}</span>
              </div>
              <Copy size={15} className="copy-hint" />
            </button>

            <button
              type="button"
              className="contact-item"
              onClick={() => onCopy(PROFILE.phone, 'Phone number copied to clipboard')}
            >
              <Phone size={17} className="contact-icon" />
              <div className="contact-item-text">
                <span className="contact-label">Phone (click to copy)</span>
                <span className="contact-val">{PROFILE.phone}</span>
              </div>
              <Copy size={15} className="copy-hint" />
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <Linkedin size={17} className="contact-icon" />
              <div className="contact-item-text">
                <span className="contact-label">LinkedIn</span>
                <span className="contact-val">{PROFILE.linkedinHandle}</span>
              </div>
              <ArrowUpRight size={15} className="copy-hint" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <Github size={17} className="contact-icon" />
              <div className="contact-item-text">
                <span className="contact-label">GitHub</span>
                <span className="contact-val">{PROFILE.githubHandle}</span>
              </div>
              <ArrowUpRight size={15} className="copy-hint" />
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleComposeMail}>
          <div className="form-header">
            <span className="form-title">Quick Dispatch</span>
            <span className="form-badge">Opens your mail client</span>
          </div>

          <label className="field-group">
            <span>Your Name</span>
            <input
              type="text"
              placeholder="e.g. Priya Sharma · Recruiter"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="field-group">
            <span>Message</span>
            <textarea
              rows="4"
              placeholder="Hi Ayush, we'd love to chat about a Backend / Full-Stack opportunity..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>

          <button type="submit" className="btn-primary full-width">
            <Send size={15} />
            <span>Compose Email to Ayush</span>
          </button>
        </form>
      </div>
    </section>
  );
}
