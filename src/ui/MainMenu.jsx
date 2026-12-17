import { Play, FileText, Compass, Sparkles } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { useGameStore } from '../store/useGameStore';

export default function MainMenu() {
  const quality = useGameStore((s) => s.quality);
  const setQuality = useGameStore((s) => s.setQuality);
  const setGamePhase = useGameStore((s) => s.setGamePhase);
  const setLoadProgress = useGameStore((s) => s.setLoadProgress);
  const setQuickResumeOpen = useGameStore((s) => s.setQuickResumeOpen);

  const handleStart = () => {
    setGamePhase('loading');
    setLoadProgress(15);
    let current = 15;
    const timer = setInterval(() => {
      current += 25;
      if (current >= 100) {
        clearInterval(timer);
        setLoadProgress(100);
        setTimeout(() => setGamePhase('playing'), 220);
      } else {
        setLoadProgress(current);
      }
    }, 120);
  };

  return (
    <div className="overlay-backdrop">
      <div className="glass-panel menu-card">
        <span className="accent-pill">
          <Sparkles size={13} /> Interactive 3D Portfolio
        </span>

        <h1 className="menu-title">{PORTFOLIO_PROFILE.worldTitle}</h1>
        <p className="menu-tagline">{PORTFOLIO_PROFILE.tagline}</p>

        <div
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 12,
            padding: '14px 16px',
            marginBottom: 20,
          }}
        >
          <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>
            {PORTFOLIO_PROFILE.name}
          </div>
          <div style={{ color: '#fdba74', fontSize: '0.84rem', fontWeight: 600 }}>
            {PORTFOLIO_PROFILE.title}
          </div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: 4 }}>
            {PORTFOLIO_PROFILE.location}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 22 }}>
          <button type="button" className="btn-game-primary" onClick={handleStart}>
            <Play size={16} /> Explore 3D World
          </button>
          <button
            type="button"
            className="btn-game-secondary"
            onClick={() => setQuickResumeOpen(true)}
          >
            <FileText size={16} /> Quick CV &amp; Contact
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            paddingTop: 16,
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <Compass size={15} color="#f97316" />
            <span>Graphics Quality</span>
          </div>
          <div className="quality-group" role="group" aria-label="Graphics quality">
            {['low', 'medium', 'high'].map((level) => (
              <button
                key={level}
                type="button"
                className={`quality-btn ${quality === level ? 'active' : ''}`}
                onClick={() => setQuality(level)}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
