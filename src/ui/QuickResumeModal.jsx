import { X, Mail, Github, GraduationCap, Award, Linkedin, MessageCircle } from 'lucide-react';
import {
  PORTFOLIO_PROFILE,
  WORK_EXPERIENCE,
  PROFESSIONAL_PROJECTS,
  PERSONAL_PROJECT,
  EDUCATION,
  CERTIFICATE,
  LANGUAGES,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';

export default function QuickResumeModal({ onClose }) {
  const allSkills = [
    ...TECHNICAL_SKILLS.languages,
    ...TECHNICAL_SKILLS.gameDevelopment,
    ...TECHNICAL_SKILLS.networkingAndIntegration,
    ...TECHNICAL_SKILLS.backendAndTools,
  ];

  return (
    <div className="overlay-backdrop" style={{ zIndex: 50 }}>
      <div className="glass-panel modal-scroll-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 16 }}>
          <div>
            <span className="accent-pill" style={{ marginBottom: 8 }}>Quick Recruiter Overview</span>
            <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>{PORTFOLIO_PROFILE.name}</h2>
            <div style={{ color: '#fdba74', fontWeight: 600, fontSize: '0.92rem' }}>
              {PORTFOLIO_PROFILE.title} &bull; {PORTFOLIO_PROFILE.location}
            </div>
          </div>
          <button type="button" className="btn-game-secondary" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: 18 }}>
          {PORTFOLIO_PROFILE.summary}
        </p>

        {/* Contact Links */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
          <a href={`mailto:${PORTFOLIO_PROFILE.email}`} className="btn-game-primary" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
            <Mail size={14} /> {PORTFOLIO_PROFILE.email}
          </a>
          <a href={PORTFOLIO_PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn-game-secondary" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
            <Github size={14} /> GitHub
          </a>
          <a href={PORTFOLIO_PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-game-secondary" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
            <Linkedin size={14} /> LinkedIn
          </a>
          <a href={PORTFOLIO_PROFILE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-game-secondary" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
            <MessageCircle size={14} /> WhatsApp
          </a>
        </div>

        {/* Work Experience */}
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>Work Experience</h3>
        <div style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.02)', marginBottom: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <strong>{WORK_EXPERIENCE.position} — {WORK_EXPERIENCE.company}</strong>
            <span style={{ color: '#fdba74', fontSize: '0.82rem', fontWeight: 600 }}>{WORK_EXPERIENCE.period}</span>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
            {WORK_EXPERIENCE.employmentStatus} &bull; {WORK_EXPERIENCE.department} Department
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.84rem', lineHeight: 1.55 }}>
            {WORK_EXPERIENCE.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Projects Summary */}
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>Professional &amp; Personal Projects</h3>
        <div style={{ display: 'grid', gap: 10, marginBottom: 18 }}>
          {PROFESSIONAL_PROJECTS.map((proj) => (
            <div key={proj.id} style={{ padding: 12, borderRadius: 10, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{proj.title}</div>
              <p style={{ margin: '4px 0 8px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{proj.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {proj.technologies.map((t) => (
                  <span key={t} className="tag-chip">{t}</span>
                ))}
              </div>
            </div>
          ))}
          <div style={{ padding: 12, borderRadius: 10, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.02)' }}>
            <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{PERSONAL_PROJECT.title} (Personal Hobby Project)</div>
            <p style={{ margin: '4px 0 8px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{PERSONAL_PROJECT.description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {PERSONAL_PROJECT.technologies.map((t) => (
                <span key={t} className="tag-chip">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Skills */}
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>Technical Skills</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
          {allSkills.map((s) => (
            <span key={s} className="tag-chip">{s}</span>
          ))}
        </div>

        {/* Education, Certificate & Languages (separated properly) */}
        <div style={{ display: 'grid', gap: 10 }}>
          <div style={{ padding: 12, borderRadius: 10, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.02)' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: '#fdba74', marginBottom: 4 }}>
              Education
            </div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <GraduationCap size={15} color="#f97316" />
              <span><strong style={{ color: 'var(--text-primary)' }}>{EDUCATION.school}</strong> — {EDUCATION.program} ({EDUCATION.period})</span>
            </div>
          </div>

          <div style={{ padding: 12, borderRadius: 10, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.02)' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: '#fdba74', marginBottom: 4 }}>
              Certificate
            </div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Award size={15} color="#f97316" />
              <span><strong style={{ color: 'var(--text-primary)' }}>{CERTIFICATE.title}</strong> — {CERTIFICATE.organizer}</span>
            </div>
          </div>

          <div style={{ padding: 12, borderRadius: 10, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.02)', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>Languages:</strong>{' '}
            {LANGUAGES.map((l) => `${l.name} (${l.level})`).join(' • ')}
          </div>
        </div>
      </div>
    </div>
  );
}
