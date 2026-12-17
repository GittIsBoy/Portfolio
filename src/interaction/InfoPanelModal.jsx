import { useState } from 'react';
import {
  X,
  ExternalLink,
  Mail,
  Github,
  Play,
  Award,
  GraduationCap,
  Briefcase,
  Code2,
  Gamepad2,
  Network,
  Database,
  Languages as LanguagesIcon,
  MessageCircle,
  Linkedin,
} from 'lucide-react';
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

export default function InfoPanelModal({ item, onClose, onOpenQuickCV }) {
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);

  if (!item) return null;

  const project =
    item.type === 'project'
      ? PROFESSIONAL_PROJECTS.find((p) => p.id === item.projectId)
      : null;

  return (
    <div className="overlay-backdrop" style={{ zIndex: 45 }} onClick={onClose}>
      <div
        className="glass-panel modal-scroll-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div>
            <span className="accent-pill" style={{ marginBottom: 8 }}>
              {item.zone}
            </span>
            <h2 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 800 }}>
              {project ? project.title : item.label}
            </h2>
            {project && (
              <div style={{ color: '#fdba74', fontSize: '0.86rem', fontWeight: 600, marginTop: 2 }}>
                {project.category}
              </div>
            )}
          </div>
          <button
            type="button"
            className="btn-game-secondary"
            onClick={onClose}
            aria-label="Close panel"
          >
            <X size={16} /> ESC
          </button>
        </div>

        {/* 1. Resume & Intro Desk */}
        {item.type === 'resume' && (
          <div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 700, fontSize: '1.08rem' }}>{PORTFOLIO_PROFILE.name}</div>
              <div style={{ color: '#fdba74', fontWeight: 600, fontSize: '0.9rem', marginBottom: 8 }}>
                {PORTFOLIO_PROFILE.title} &bull; {PORTFOLIO_PROFILE.location}
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.65, margin: 0 }}>
                {PORTFOLIO_PROFILE.summary}
              </p>
            </div>

            <div
              style={{
                padding: 16,
                borderRadius: 12,
                border: '1px solid var(--border-subtle)',
                background: 'rgba(255,255,255,0.03)',
                marginBottom: 16,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 4 }}>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Briefcase size={15} color="#f97316" />
                  {WORK_EXPERIENCE.position} — {WORK_EXPERIENCE.company}
                </strong>
                <span style={{ color: '#fdba74', fontSize: '0.82rem', fontWeight: 600 }}>
                  {WORK_EXPERIENCE.period}
                </span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
                {WORK_EXPERIENCE.employmentStatus} &bull; {WORK_EXPERIENCE.department} Department
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.86rem', lineHeight: 1.6 }}>
                {WORK_EXPERIENCE.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <button type="button" className="btn-game-primary" onClick={onOpenQuickCV}>
              Open Full CV Summary
            </button>
          </div>
        )}

        {/* 2. Technical Skills Terminal */}
        {item.type === 'skills' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ fontWeight: 700, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Gamepad2 size={16} color="#f97316" /> Game Development (Primary)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {TECHNICAL_SKILLS.gameDevelopment.map((s) => (
                  <span key={s} className="tag-chip">{s}</span>
                ))}
              </div>
            </div>

            <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ fontWeight: 700, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Code2 size={16} color="#f97316" /> Programming Languages
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {TECHNICAL_SKILLS.languages.map((s) => (
                  <span key={s} className="tag-chip">{s}</span>
                ))}
              </div>
            </div>

            <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ fontWeight: 700, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Network size={16} color="#f97316" /> Networking &amp; Integration
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {TECHNICAL_SKILLS.networkingAndIntegration.map((s) => (
                  <span key={s} className="tag-chip">{s}</span>
                ))}
              </div>
            </div>

            <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ fontWeight: 700, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Database size={16} color="#f97316" /> Backend, Database &amp; Workflow
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {TECHNICAL_SKILLS.backendAndTools.map((s) => (
                  <span key={s} className="tag-chip">{s}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. Education & Certificate Board */}
        {item.type === 'credentials' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.03)' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fdba74', marginBottom: 6 }}>
                Education
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 4 }}>
                <GraduationCap size={18} color="#f97316" /> {EDUCATION.school}
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {EDUCATION.program} ({EDUCATION.period})
              </div>
            </div>

            <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.03)' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fdba74', marginBottom: 6 }}>
                Certificate
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 4 }}>
                <Award size={18} color="#f97316" /> {CERTIFICATE.title}
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {CERTIFICATE.organizer}
              </div>
            </div>

            <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.03)' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fdba74', marginBottom: 6 }}>
                Languages
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <LanguagesIcon size={17} color="#f97316" />
                {LANGUAGES.map((lang) => (
                  <span key={lang.name}>
                    <strong style={{ color: 'var(--text-primary)' }}>{lang.name}:</strong> {lang.level}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4. Professional Unity Projects */}
        {item.type === 'project' && project && (
          <div>
            {project.screenshot && !project.modules && (
              <div
                style={{
                  borderRadius: 12,
                  overflow: 'hidden',
                  border: '1px solid var(--border-subtle)',
                  marginBottom: 16,
                  background: '#060b16',
                }}
              >
                <img
                  src={
                    project.screenshot.startsWith('http')
                      ? project.screenshot
                      : encodeURI(project.screenshot)
                  }
                  alt={`${project.title} screenshot`}
                  referrerPolicy="no-referrer"
                  style={{ width: '100%', maxHeight: 320, objectFit: 'cover', display: 'block' }}
                />
              </div>
            )}

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.65, marginBottom: 14 }}>
              {project.description}
            </p>

            {/* Logistic Application 4-Module Selector */}
            {project.modules && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 8 }}>
                  Simulation Modules (4)
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                  {project.modules.map((mod, idx) => (
                    <button
                      key={mod.name}
                      type="button"
                      className={`quality-btn ${activeModuleIndex === idx ? 'active' : ''}`}
                      style={{ border: '1px solid var(--border-subtle)' }}
                      onClick={() => setActiveModuleIndex(idx)}
                    >
                      {mod.name}
                    </button>
                  ))}
                </div>
                <div
                  style={{
                    padding: 14,
                    borderRadius: 10,
                    border: '1px solid var(--border-subtle)',
                    background: 'rgba(255,255,255,0.03)',
                  }}
                >
                  {project.modules[activeModuleIndex].screenshot && (
                    <div
                      style={{
                        borderRadius: 10,
                        overflow: 'hidden',
                        border: '1px solid var(--border-subtle)',
                        marginBottom: 12,
                        background: '#060b16',
                      }}
                    >
                      <img
                        src={project.modules[activeModuleIndex].screenshot}
                        alt={`${project.modules[activeModuleIndex].name} screenshot`}
                        referrerPolicy="no-referrer"
                        style={{ width: '100%', maxHeight: 240, objectFit: 'cover', display: 'block' }}
                      />
                    </div>
                  )}
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>
                    {project.modules[activeModuleIndex].name}
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: 10 }}>
                    {project.modules[activeModuleIndex].detail}
                  </div>
                  {project.modules[activeModuleIndex].demoUrl && (
                    <a
                      href={project.modules[activeModuleIndex].demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-game-primary"
                      style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                    >
                      <Play size={13} /> Watch {project.modules[activeModuleIndex].name} Demo
                    </a>
                  )}
                </div>
              </div>
            )}

            {project.responsibilities && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 6 }}>
                  Responsibilities
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.86rem', lineHeight: 1.6 }}>
                  {project.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {project.technologies.map((tech) => (
                  <span key={tech} className="tag-chip">{tech}</span>
                ))}
              </div>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-game-primary"
                  style={{ padding: '9px 16px', fontSize: '0.85rem' }}
                >
                  <Play size={14} /> Watch Demo
                </a>
              )}
            </div>
          </div>
        )}

        {/* 5. Personal Lab — MOVARA */}
        {item.type === 'movara' && (
          <div>
            {PERSONAL_PROJECT.screenshot && (
              <div
                style={{
                  borderRadius: 12,
                  overflow: 'hidden',
                  border: '1px solid var(--border-subtle)',
                  marginBottom: 16,
                  background: '#060b16',
                }}
              >
                <img
                  src={encodeURI(PERSONAL_PROJECT.screenshot)}
                  alt="MOVARA preview"
                  style={{ width: '100%', maxHeight: 320, objectFit: 'cover', display: 'block' }}
                />
              </div>
            )}
            <div style={{ color: '#fdba74', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6 }}>
              {PERSONAL_PROJECT.category}
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.65, marginBottom: 14 }}>
              {PERSONAL_PROJECT.description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
              {PERSONAL_PROJECT.technologies.map((t) => (
                <span key={t} className="tag-chip">{t}</span>
              ))}
            </div>
            <a
              href={PERSONAL_PROJECT.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-game-primary"
            >
              <ExternalLink size={15} /> Open movara.fun
            </a>
          </div>
        )}

        {/* 6. Education, Certificate & Contact Deck */}
        {item.type === 'contact' && (
          <div style={{ display: 'grid', gap: 16 }}>
            <div style={{ display: 'grid', gap: 10 }}>
              <div style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.03)' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fdba74', marginBottom: 4 }}>
                  Education
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <GraduationCap size={16} color="#f97316" /> {EDUCATION.school}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: 2 }}>
                  {EDUCATION.program} ({EDUCATION.period})
                </div>
              </div>

              <div style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.03)' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fdba74', marginBottom: 4 }}>
                  Certificate
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <Award size={16} color="#f97316" /> {CERTIFICATE.title}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: 2 }}>
                  {CERTIFICATE.organizer}
                </div>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fdba74', marginBottom: 8 }}>
                Contact &amp; Links
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a href={`mailto:${PORTFOLIO_PROFILE.email}`} className="btn-game-primary">
                  <Mail size={15} /> {PORTFOLIO_PROFILE.email}
                </a>
                <a href={PORTFOLIO_PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn-game-secondary">
                  <Github size={15} /> GitHub
                </a>
                <a href={PORTFOLIO_PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-game-secondary">
                  <Linkedin size={15} /> LinkedIn
                </a>
                <a href={PORTFOLIO_PROFILE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-game-secondary">
                  <MessageCircle size={15} /> WhatsApp
                </a>
                <button type="button" className="btn-game-secondary" onClick={onOpenQuickCV}>
                  Full CV Summary
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
