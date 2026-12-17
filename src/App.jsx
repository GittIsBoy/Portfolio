import { Suspense, lazy, useEffect } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import { useWebGLSupport } from './hooks/useQualitySettings';
import { useGameStore } from './store/useGameStore';
import MainMenu from './ui/MainMenu';
import LoadingScreen from './ui/LoadingScreen';
import GameHUD from './ui/GameHUD';
import QuickResumeModal from './ui/QuickResumeModal';
import InfoPanelModal from './interaction/InfoPanelModal';
import WebGLFallback from './ui/WebGLFallback';

const GameScene = lazy(() => import('./scenes/GameScene'));

export default function App() {
  const webGLSupported = useWebGLSupport();
  const gamePhase = useGameStore((s) => s.gamePhase);
  const quality = useGameStore((s) => s.quality);
  const setQuality = useGameStore((s) => s.setQuality);
  const setGamePhase = useGameStore((s) => s.setGamePhase);
  const isQuickResumeOpen = useGameStore((s) => s.isQuickResumeOpen);
  const setQuickResumeOpen = useGameStore((s) => s.setQuickResumeOpen);
  const activePanel = useGameStore((s) => s.activePanel);
  const setActivePanel = useGameStore((s) => s.setActivePanel);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (activePanel) {
        setActivePanel(null);
        return;
      }
      if (isQuickResumeOpen) {
        setQuickResumeOpen(false);
        return;
      }
      if (gamePhase === 'playing') setGamePhase('paused');
      else if (gamePhase === 'paused') setGamePhase('playing');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gamePhase, activePanel, isQuickResumeOpen, setActivePanel, setGamePhase, setQuickResumeOpen]);

  if (!webGLSupported) {
    return <WebGLFallback />;
  }

  return (
    <ErrorBoundary>
      <div className="world-viewport">
        <Suspense fallback={<LoadingScreen />}>
          <GameScene />
        </Suspense>

        {gamePhase === 'menu' && <MainMenu />}
        {gamePhase === 'loading' && <LoadingScreen />}
        {gamePhase === 'playing' && <GameHUD />}

        {gamePhase === 'paused' && (
          <div className="overlay-backdrop">
            <div className="glass-panel menu-card" style={{ width: 'min(420px, 100%)', textAlign: 'center' }}>
              <span className="accent-pill" style={{ marginBottom: 12 }}>Paused</span>
              <h2 style={{ margin: '0 0 8px', fontWeight: 800 }}>Game Menu</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: 20 }}>
                Resume exploring the floating island or jump directly to the recruiter overview.
              </p>
              <div style={{ display: 'grid', gap: 10, marginBottom: 16 }}>
                <button type="button" className="btn-game-primary" onClick={() => setGamePhase('playing')}>
                  Resume Exploration
                </button>
                <button type="button" className="btn-game-secondary" onClick={() => setQuickResumeOpen(true)}>
                  Quick CV &amp; Contact
                </button>
                <button type="button" className="btn-game-secondary" onClick={() => setGamePhase('menu')}>
                  Back to Title Screen
                </button>
              </div>
              <div style={{ paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
                  Graphics Quality
                </div>
                <div className="quality-group" aria-label="Graphics quality">
                  {['low', 'medium', 'high'].map((q) => (
                    <button
                      key={q}
                      type="button"
                      className={`quality-btn ${quality === q ? 'active' : ''}`}
                      onClick={() => setQuality(q)}
                    >
                      {q.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activePanel && (
          <InfoPanelModal
            item={activePanel}
            onClose={() => setActivePanel(null)}
            onOpenQuickCV={() => {
              setActivePanel(null);
              setQuickResumeOpen(true);
            }}
          />
        )}

        {isQuickResumeOpen && (
          <QuickResumeModal onClose={() => setQuickResumeOpen(false)} />
        )}
      </div>
    </ErrorBoundary>
  );
}
