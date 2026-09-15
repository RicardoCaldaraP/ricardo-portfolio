import { useEffect, useState } from 'react';
import { useWorld } from '@/world/WorldContext';

/**
 * Full-screen door transition overlay.
 *
 * Sits over the whole viewport whenever a door has been clicked. Plays
 * two beats:
 *   1. warm glow expands from the door's screen position out to full
 *      viewport (~360ms)
 *   2. an ink wipe covers the screen briefly (~180ms) while the room
 *      mounts underneath
 *
 * The overlay unmounts once the room animation finishes. If the user
 * closes the room, a reverse variant plays.
 */
export function DoorTransition() {
  const { openRoom, transitionOrigin } = useWorld();
  const [phase, setPhase] = useState<'idle' | 'in-glow' | 'in-wipe' | 'done'>('idle');
  const [key, setKey] = useState(0);

  // Trigger transition whenever openRoom changes to a truthy value
  useEffect(() => {
    if (!openRoom) {
      setPhase('idle');
      return;
    }
    setKey((k) => k + 1);
    setPhase('in-glow');
    const t1 = setTimeout(() => setPhase('in-wipe'), 360);
    const t2 = setTimeout(() => setPhase('done'), 560);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [openRoom]);

  if (phase === 'idle' || phase === 'done') return null;

  const origin = transitionOrigin ?? { x: '50%', y: '50%' };

  return (
    <div
      key={key}
      className="fixed inset-0 z-[95] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Warm glow blooming from the door's on-screen position */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${origin.x} ${origin.y},
            rgba(232, 200, 91, 0.95) 0%,
            rgba(201, 74, 59, 0.55) 30%,
            rgba(20, 18, 16, 0) 65%)`,
          opacity: phase === 'in-glow' ? 1 : 0,
          transform: phase === 'in-glow' ? 'scale(1.4)' : 'scale(1)',
          transition: 'opacity 300ms var(--easing-out), transform 400ms var(--easing-out)',
        }}
      />
      {/* Ink wipe — brief black flash while the room mounts */}
      <div
        className="absolute inset-0 bg-ink"
        style={{
          opacity: phase === 'in-wipe' ? 1 : 0,
          transition: 'opacity 200ms var(--easing-out)',
        }}
      />
    </div>
  );
}
