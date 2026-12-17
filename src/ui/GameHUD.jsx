import { useState } from 'react';
import { FileText, Menu, MapPin, Compass, Eye, Video, CheckCircle2, Circle, ChevronDown, ChevronUp } from 'lucide-react';
import { INTERACTABLES, PORTFOLIO_PROFILE } from '../data/portfolioData';
import { useGameStore } from '../store/useGameStore';
import TouchControls from './TouchControls';

export default function GameHUD() {
  const [checklistOpen, setChecklistOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 992 : true,
  );

  const currentZone = useGameStore((s) => s.currentZone);
  const discoveredIds = useGameStore((s) => s.discoveredIds);
  const quality = useGameStore((s) => s.quality);
  const povMode = useGameStore((s) => s.povMode);
  const isPointerLocked = useGameStore((s) => s.isPointerLocked);
  const nearbyTarget = useGameStore((s) => s.nearbyTarget);
  const activePanel = useGameStore((s) => s.activePanel);

  const setQuality = useGameStore((s) => s.setQuality);
  const togglePovMode = useGameStore((s) => s.togglePovMode);
  const setGamePhase = useGameStore((s) => s.setGamePhase);
  const setQuickResumeOpen = useGameStore((s) => s.setQuickResumeOpen);
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const markDiscovered = useGameStore((s) => s.markDiscovered);

  const handleOpenNearby = () => {
    if (!nearbyTarget) return;
    if (document.pointerLockElement) document.exitPointerLock();
    markDiscovered(nearbyTarget.id);
    setActivePanel(nearbyTarget);
  };

  const remainingCount = INTERACTABLES.length - discoveredIds.length;

  return (
    <div className="hud-layer">
      {/* Top Bar */}
      <div className="hud-row">
        <div className="glass-panel hud-box hud-identity-box">
          <div className="hud-identity-text">
            <div className="hud-name">{PORTFOLIO_PROFILE.name}</div>
            <div className="hud-role desktop-only-inline">{PORTFOLIO_PROFILE.title}</div>
          </div>
          <span className="accent-pill hud-zone-badge">
            <MapPin size={12} /> {currentZone}
          </span>
        </div>

        <div className="glass-panel hud-box hud-actions-box">
          <button
            type="button"
            className="btn-game-secondary hud-compact-btn"
            onClick={() => setChecklistOpen((v) => !v)}
          >
            <Compass size={14} color="#f97316" />
            <span>
              <strong>{discoveredIds.length}/{INTERACTABLES.length}</strong>
            </span>
            <span className="desktop-only-inline">
              {checklistOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </span>
          </button>

          <button
            type="button"
            className="btn-game-secondary hud-compact-btn"
            onClick={togglePovMode}
            title="Switch Camera POV (V)"
          >
            <Video size={14} />
            <span className="desktop-only-inline">
              {povMode === 'first-person' ? '1st Person' : '3rd Person'}
            </span>
            <span className="mobile-only-inline">
              {povMode === 'first-person' ? '1P' : '3P'}
            </span>
          </button>

          <div className="quality-group desktop-only-flex" aria-label="Quality settings">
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

          <button
            type="button"
            className="btn-game-secondary hud-compact-btn"
            onClick={() => setQuickResumeOpen(true)}
          >
            <FileText size={14} />
            <span className="desktop-only-inline">CV &amp; Contact</span>
            <span className="mobile-only-inline">CV</span>
          </button>

          <button
            type="button"
            className="btn-game-secondary hud-compact-btn"
            onClick={() => setGamePhase('paused')}
            aria-label="Menu"
          >
            <Menu size={14} />
            <span className="desktop-only-inline">Menu</span>
          </button>
        </div>
      </div>

      {/* Collapsible Exploration Checklist */}
      {checklistOpen && !activePanel && (
        <div className="quest-log-panel glass-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fdba74' }}>
              Discovery Checklist
            </span>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
              {remainingCount === 0 ? 'All explored!' : `${remainingCount} left`}
            </span>
          </div>
          <div style={{ display: 'grid', gap: 5, maxHeight: 240, overflowY: 'auto' }}>
            {INTERACTABLES.map((item) => {
              const done = discoveredIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                    fontSize: '0.76rem',
                    color: done ? '#86efac' : 'var(--text-secondary)',
                    opacity: done ? 0.85 : 1,
                  }}
                >
                  {done ? (
                    <CheckCircle2 size={13} color="#22c55e" style={{ flexShrink: 0 }} />
                  ) : (
                    <Circle size={13} color="#f97316" style={{ flexShrink: 0 }} />
                  )}
                  <span style={{ textDecoration: done ? 'line-through' : 'none' }}>
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Desktop Center Crosshair & [E] Interaction Prompt (Hidden on Mobile!) */}
      {!activePanel && (
        <div className="crosshair-center desktop-only-guide">
          <div className={`crosshair-dot ${nearbyTarget ? 'is-active' : ''}`} />
          {nearbyTarget ? (
            <button
              type="button"
              className="glass-panel interact-prompt-pill"
              onClick={handleOpenNearby}
            >
              <span className="kbd-badge">E</span>
              <div style={{ textAlign: 'left' }}>
                <div style={{ lineHeight: 1.2 }}>{nearbyTarget.label}</div>
                {nearbyTarget.teaser && (
                  <div style={{ fontSize: '0.72rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
                    {nearbyTarget.teaser}
                  </div>
                )}
              </div>
              <span style={{ color: '#fdba74', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Eye size={13} /> {nearbyTarget.actionText}
              </span>
            </button>
          ) : (
            !isPointerLocked && (
              <div className="pointer-hint-pill">
                Click screen to look around &bull; Follow glowing orange crystals (<span className="kbd-badge">E</span> to inspect)
              </div>
            )
          )}
        </div>
      )}

      {/* Bottom Controls Guide (Desktop Only) */}
      <div className="hud-row desktop-only-guide">
        <div className="glass-panel hud-box">
          <div className="control-grid">
            <span className="control-item"><span className="kbd-badge">WASD</span> Move</span>
            <span className="control-item"><span className="kbd-badge">Mouse</span> Look / Zoom</span>
            <span className="control-item"><span className="kbd-badge">Shift</span> Sprint</span>
            <span className="control-item"><span className="kbd-badge">Space</span> Jump</span>
            <span className="control-item"><span className="kbd-badge">E</span> Interact</span>
            <span className="control-item"><span className="kbd-badge">V</span> Switch POV</span>
            <span className="control-item"><span className="kbd-badge">ESC</span> Menu</span>
          </div>
        </div>
      </div>

      {/* Mobile Touch Controls (Analog + Clean UI Button) */}
      <TouchControls onInteract={handleOpenNearby} />
    </div>
  );
}
