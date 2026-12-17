import { useRef } from 'react';
import { Eye, ArrowUp } from 'lucide-react';
import { mobileInputState } from '../hooks/useMobileInput';
import { useGameStore } from '../store/useGameStore';

export default function TouchControls({ onInteract }) {
  const nearbyTarget = useGameStore((s) => s.nearbyTarget);
  const activePanel = useGameStore((s) => s.activePanel);
  const isQuickResumeOpen = useGameStore((s) => s.isQuickResumeOpen);
  const knobRef = useRef(null);
  const stickBaseRef = useRef(null);
  const activeTouchIdRef = useRef(null);

  if (activePanel || isQuickResumeOpen) return null;

  const findTouch = (touchList) => {
    for (let i = 0; i < touchList.length; i++) {
      if (touchList[i].identifier === activeTouchIdRef.current) {
        return touchList[i];
      }
    }
    return null;
  };

  const updateStick = (touch) => {
    if (!stickBaseRef.current || !knobRef.current || !touch) return;
    const rect = stickBaseRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = 36;
    let dx = touch.clientX - cx;
    let dy = touch.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    knobRef.current.style.transform = `translate(${dx}px, ${dy}px)`;
    mobileInputState.moveX = dist > 6 ? dx / maxR : 0;
    mobileInputState.moveY = dist > 6 ? dy / maxR : 0;
  };

  const handleStickStart = (e) => {
    e.stopPropagation();
    const touch = e.changedTouches[0];
    if (!touch) return;
    activeTouchIdRef.current = touch.identifier;
    updateStick(touch);
  };

  const handleStickMove = (e) => {
    e.stopPropagation();
    const touch = findTouch(e.touches) || e.touches[0];
    if (touch) updateStick(touch);
  };

  const handleStickEnd = (e) => {
    if (e.changedTouches && activeTouchIdRef.current !== null) {
      const ended = findTouch(e.changedTouches);
      if (!ended) return;
    }
    activeTouchIdRef.current = null;
    mobileInputState.moveX = 0;
    mobileInputState.moveY = 0;
    if (knobRef.current) knobRef.current.style.transform = 'translate(0px, 0px)';
  };

  return (
    <div className="touch-controls-layer">
      {/* Left Virtual Analog Stick (steers both movement & camera) */}
      <div className="touch-stick-wrap">
        <div
          ref={stickBaseRef}
          className="touch-stick-base"
          onTouchStart={handleStickStart}
          onTouchMove={handleStickMove}
          onTouchEnd={handleStickEnd}
          onTouchCancel={handleStickEnd}
        >
          <div ref={knobRef} className="touch-stick-knob" />
        </div>
        <span className="touch-stick-hint">Move &amp; Turn</span>
      </div>

      {/* Right Action Buttons (Clean UI button instead of [E] overlay) */}
      <div className="touch-actions">
        {nearbyTarget && (
          <button
            type="button"
            className="touch-interact-btn"
            onClick={onInteract}
          >
            <div className="touch-interact-label">{nearbyTarget.label}</div>
            <div className="touch-interact-cta">
              <Eye size={15} /> {nearbyTarget.actionText}
            </div>
          </button>
        )}

        <button
          type="button"
          className="touch-jump-btn"
          onTouchStart={(e) => {
            e.stopPropagation();
            mobileInputState.jumpRequested = true;
          }}
          onClick={() => {
            mobileInputState.jumpRequested = true;
          }}
          aria-label="Jump"
        >
          <ArrowUp size={18} />
          <span>Jump</span>
        </button>
      </div>
    </div>
  );
}
