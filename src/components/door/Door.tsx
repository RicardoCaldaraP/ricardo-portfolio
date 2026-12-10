import { useRef, useState, type ReactNode } from 'react';
import { useWorld } from '@/world/WorldContext';
import type { ChapterId, RoomId } from '@/world/chapters';
import { sound } from '@/lib/sound';
import { useLang } from '@/i18n';

interface Props {
  /** Chapter id this door belongs to — used for character-look-at logic. */
  chapterId: ChapterId;
  /** Room to open when clicked. Omit for a locked door. */
  roomId?: RoomId;
  /** Big label on the plaque. */
  label: string;
  /** Small caption above the plaque number ("SALA 03"). */
  number: string;
  /** Handwritten note under the plaque ("open 24/7", "coming soon"). */
  hoursHint?: string;
  /** Small note that appears when hovering, next to the door. */
  hoverHint?: ReactNode;
  /** Locked door → no click, subtle tremor + "locked" caption. */
  locked?: boolean;
}

/**
 * A hand-drawn door. The panel rotates open along its left hinge on
 * hover, spilling warm light. Clicking the door sets the URL hash to
 * the associated room id, which the Rooms mount reacts to.
 *
 * Locked doors gently tremor on hover but never open — used for
 * "coming soon" placeholders.
 */
export function Door({
  chapterId,
  roomId,
  label,
  number,
  hoursHint,
  hoverHint,
  locked = false,
}: Props) {
  const { setHoveredDoor, openRoomById } = useWorld();
  const { t } = useLang();
  const [hover, setHover] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const onEnter = () => {
    setHover(true);
    setHoveredDoor(chapterId);
    if (!locked) sound.playDoorHover();
  };
  const onLeave = () => {
    setHover(false);
    setHoveredDoor(null);
  };

  const onClick = () => {
    if (locked || !roomId) return;
    sound.playDoorOpen();
    // Capture the door's on-screen center as the transition's radial origin.
    const rect = rootRef.current?.getBoundingClientRect();
    const origin = rect
      ? {
          x: `${((rect.left + rect.width / 2) / window.innerWidth) * 100}%`,
          y: `${((rect.top + rect.height / 2) / window.innerHeight) * 100}%`,
        }
      : undefined;
    openRoomById(roomId, origin);
  };

  return (
    <div
      ref={rootRef}
      className="relative inline-block select-none"
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      style={{ perspective: 900, filter: 'url(#hand-wobble)' }}
    >
      {/* Door frame (fixed) */}
      <div
        className="relative bg-paper-shade"
        style={{
          width: 240,
          height: 380,
          border: '3px solid #141210',
          boxShadow: 'inset 0 0 0 6px #f2ede1',
        }}
      >
        {/* Room "behind" the door — warm glow that appears when opening */}
        <div
          className="absolute inset-2 flex items-center justify-center transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(60% 80% at 60% 50%, rgba(232, 200, 91, 0.65), rgba(201, 74, 59, 0.25) 60%, transparent 100%)',
            opacity: hover && !locked ? 1 : 0,
          }}
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink/70">
            {locked ? '' : t({ en: 'enter', pt: 'entrar' })}
          </span>
        </div>

        {/* Door panel — rotates around left hinge */}
        <button
          type="button"
          onClick={onClick}
          data-cursor={locked ? 'VIEW' : 'OPEN'}
          className="absolute inset-2 bg-paper-light text-left border-2 border-ink"
          style={{
            transformOrigin: 'left center',
            transform: hover && !locked ? 'rotateY(-42deg)' : 'rotateY(0deg)',
            transition: 'transform 460ms var(--easing-out)',
            cursor: locked ? 'not-allowed' : 'pointer',
            animation: locked && hover ? 'tremor 240ms ease-in-out 2' : undefined,
            boxShadow: hover && !locked ? '4px 0 12px rgba(20,18,16,0.15)' : 'none',
            backfaceVisibility: 'hidden',
          }}
        >
          {/* Plaque */}
          <div
            className="absolute inset-x-6 top-8 border border-ink/70 py-3 px-4 bg-paper"
            style={{ filter: 'url(#hand-wobble)' }}
          >
            <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink-mute">
              {number}
            </div>
            <div
              className="font-display font-black text-ink leading-none mt-1"
              style={{ fontSize: 22 }}
            >
              {label}
            </div>
          </div>

          {/* Panels detail */}
          <div className="absolute inset-x-8 top-[45%] bottom-[24%] border border-ink/25" />
          <div className="absolute inset-x-8 top-[46%] bottom-[25%] border border-ink/10" />

          {/* Handle */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-ink" />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 w-[6px] h-[10px] bg-ink" style={{ transform: 'translateY(-5px) translateX(-6px)' }} />

          {/* Hours / hint */}
          {hoursHint && (
            <div className="absolute inset-x-0 bottom-6 flex items-center justify-center">
              <span className="font-hand text-lg text-ink-mute leading-none rotate-[-1.5deg]">
                {hoursHint}
              </span>
            </div>
          )}

          {/* Wood-grain */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 200" preserveAspectRatio="none">
            <line x1="10" y1="24" x2="10" y2="196" stroke="#141210" strokeOpacity="0.1" strokeWidth="0.6" />
            <line x1="28" y1="30" x2="28" y2="196" stroke="#141210" strokeOpacity="0.08" strokeWidth="0.6" />
            <line x1="70" y1="26" x2="70" y2="196" stroke="#141210" strokeOpacity="0.1" strokeWidth="0.6" />
            <line x1="88" y1="34" x2="88" y2="196" stroke="#141210" strokeOpacity="0.08" strokeWidth="0.6" />
          </svg>
        </button>

        {/* Threshold line at the base */}
        <div
          className="absolute inset-x-2 -bottom-[2px] h-[2px] bg-ink"
          style={{ opacity: hover && !locked ? 0.9 : 0.4 }}
        />
      </div>

      {/* Hover hint floating next to the door */}
      {hoverHint && (
        <div
          className="absolute -right-4 top-4 translate-x-full pointer-events-none transition-all duration-300"
          style={{
            opacity: hover ? 1 : 0,
            transform: `translateX(${hover ? '100%' : '90%'})`,
          }}
        >
          {hoverHint}
        </div>
      )}

      {/* Locked caption */}
      {locked && (
        <div className="absolute inset-x-0 -bottom-6 text-center pointer-events-none">
          <span className="font-hand text-lg text-ink-mute rotate-[-1deg]">
            {t({ en: '(still redrawing this room)', pt: '(ainda redesenhando esta sala)' })}
          </span>
        </div>
      )}

      <style>{`
        @keyframes tremor {
          0%, 100% { transform: rotateY(0) translateX(0); }
          25% { transform: rotateY(0) translateX(-2px); }
          50% { transform: rotateY(0) translateX(2px); }
          75% { transform: rotateY(0) translateX(-1px); }
        }
      `}</style>
    </div>
  );
}
