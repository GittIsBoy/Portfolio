import { Mail, Github, ExternalLink } from 'lucide-react';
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

export default function WebGLFallback() {
  const allSkills = [
    ...TECHNICAL_SKILLS.languages,
    ...TECHNICAL_SKILLS.gameDevelopment,
    ...TECHNICAL_SKILLS.networkingAndIntegration,
    ...TECHNICAL_SKILLS.backendAndTools,
  ];

  return (
    <main className="fallback-page">
      <div className="glass-panel" style={{ padding: 28, marginBottom: 20 }}>
        <span className="accent-pill" style={{ marginBottom: 12 }}>Static Fallback Mode</span>
        <h1 style={{ margin: '0 0 6px', fontSize: '2rem', fontWeight: 800 }}>
          {PORTFOLIO_PROFILE.name}
        </h1>
        <p style={{ margin: '0 0 12px', color: '#fdba74', fontWeight: 600 }}>
          {PORTFOLIO_PROFILE.title} &bull; {PORTFOLIO_PROFILE.location}
        </p>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          {PORTFOLIO_PROFILE.summary}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
          <a href={`mailto:${PORTFOLIO_PROFILE.email}`} className="btn-game-primary">
            <Mail size={15} /> {PORTFOLIO_PROFILE.email}
          </a>
          <a href={PORTFOLIO_PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn-game-secondary">
            <Github size={15} /> GitHub
          </a>
          <a href={PERSONAL_PROJECT.website} target="_blank" rel="noopener noreferrer" className="btn-game-secondary">
            <ExternalLink size={15} /> MOVARA
          </a>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: 24, marginBottom: 20 }}>
        <h2 style={{ marginTop: 0, fontSize: '1.25rem' }}>
          {WORK_EXPERIENCE.position} — {WORK_EXPERIENCE.company}
        </h2>
        <p style={{ color: '#fdba74', fontSize: '0.86rem', fontWeight: 600 }}>
          {WORK_EXPERIENCE.employmentStatus} &bull; {WORK_EXPERIENCE.department} &bull; {WORK_EXPERIENCE.period}
        </p>
        <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 0 }}>
          {WORK_EXPERIENCE.responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="glass-panel" style={{ padding: 24, marginBottom: 20 }}>
        <h2 style={{ marginTop: 0, fontSize: '1.25rem' }}>Projects</h2>
        <div style={{ display: 'grid', gap: 14 }}>
          {PROFESSIONAL_PROJECTS.map((proj) => (
            <div key={proj.id} style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border-subtle)' }}>
              <h3 style={{ margin: '0 0 4px', fontSize: '1.05rem' }}>{proj.title}</h3>
              <p style={{ margin: '0 0 8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{proj.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {proj.technologies.map((tech) => (
                  <span key={tech} className="tag-chip">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-panel" style={{ padding: 24, marginBottom: 20 }}>
        <h2 style={{ marginTop: 0, fontSize: '1.25rem' }}>Technical Skills</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {allSkills.map((skill) => (
            <span key={skill} className="tag-chip">{skill}</span>
          ))}
        </div>
      </div>

      <div className="glass-panel" style={{ padding: 24 }}>
        <h2 style={{ marginTop: 0, fontSize: '1.25rem' }}>Education &amp; Certificate</h2>
        <p style={{ margin: '0 0 8px', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>Education:</strong> {EDUCATION.school} — {EDUCATION.program} ({EDUCATION.period})
        </p>
        <p style={{ margin: '0 0 8px', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>Certificate:</strong> {CERTIFICATE.title} — {CERTIFICATE.organizer}
        </p>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>Languages:</strong> {LANGUAGES.map((l) => `${l.name} (${l.level})`).join(' • ')}
        </p>
      </div>
    </main>
  );
}
