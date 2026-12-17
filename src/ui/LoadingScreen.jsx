import { useGameStore } from '../store/useGameStore';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export default function LoadingScreen() {
  const loadProgress = useGameStore((s) => s.loadProgress);

  return (
    <div className="overlay-backdrop">
      <div className="glass-panel menu-card" style={{ width: 'min(420px, 100%)', textAlign: 'center' }}>
        <span className="accent-pill" style={{ marginBottom: 14 }}>
          Loading World
        </span>
        <h2 style={{ margin: '0 0 6px', fontSize: '1.35rem', fontWeight: 700 }}>
          {PORTFOLIO_PROFILE.worldTitle}
        </h2>
        <p style={{ margin: '0 0 18px', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          Preparing floating island environment &amp; robot systems...
        </p>

        <div className="progress-track" aria-label="Loading progress">
          <div className="progress-fill" style={{ width: `${loadProgress}%` }} />
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: '0.78rem',
            color: 'var(--text-secondary)',
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {loadProgress}%
        </div>
      </div>
    </div>
  );
}
