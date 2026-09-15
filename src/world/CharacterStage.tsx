import { useEffect, useRef, useState } from 'react';
import { Character, type CharacterState } from '@/components/character';
import { useWorld, useWorldSubscription } from './WorldContext';
import type { WorldState } from './WorldContext';
import type { ChapterId } from './chapters';

/**
 * The character overlay inside the fixed camera.
 *
 * Facing rules:
 *   - Walking → follows scroll direction (right when scrolling forward,
 *     left when scrolling backward).
 *   - Any other pose → always in its original orientation (right), UNLESS
 *     the mouse is hovering a door. In that case the pointing pose flips
 *     to physically point at the door (which sits at ~chapter center; if
 *     the character has already walked past it — chapterProgress > 0.5 —
 *     the door is to the character's left).
 */
export function CharacterStage() {
  const { hoveredDoor } = useWorld();

  const [state, setState] = useState<CharacterState>('idle');
  const [walkFacing, setWalkFacing] = useState<'left' | 'right'>('right');
  const [chapterHalf, setChapterHalf] = useState<'first' | 'second'>('first');
  const [displayed, setDisplayed] = useState<CharacterState>('idle');

  const lastCamXRef = useRef(0);
  const walkFacingRef = useRef<'left' | 'right'>('right');
  const chapterHalfRef = useRef<'first' | 'second'>('first');
  const stateRef = useRef<CharacterState>('idle');

  useWorldSubscription((s) => {
    // Pose selection
    const next = choosePose(s, hoveredDoor);
    if (next !== stateRef.current) {
      stateRef.current = next;
      setState(next);
    }

    // Walking-cycle facing tracks scroll dx
    const dx = s.cameraX - lastCamXRef.current;
    lastCamXRef.current = s.cameraX;

    if (next === 'walking' && Math.abs(dx) >= 0.05) {
      const nf: 'left' | 'right' = dx < 0 ? 'right' : 'left';
      if (nf !== walkFacingRef.current) {
        walkFacingRef.current = nf;
        setWalkFacing(nf);
      }
    }

    // Track which half of the chapter we're in (for door-pointing facing)
    const half: 'first' | 'second' = s.chapterProgress > 0.5 ? 'second' : 'first';
    if (half !== chapterHalfRef.current) {
      chapterHalfRef.current = half;
      setChapterHalf(half);
    }
  });

  useEffect(() => {
    const t = setTimeout(() => setDisplayed(state), 40);
    return () => clearTimeout(t);
  }, [state]);

  const animate = displayed === 'walking';
  const followCursor = !animate;

  const effectiveFacing: 'left' | 'right' = (() => {
    if (displayed === 'walking') return walkFacing;
    if (hoveredDoor) return chapterHalf === 'second' ? 'left' : 'right';
    return 'right';
  })();

  return (
    <div
      className={`pointer-events-none absolute z-20 transition-transform duration-500 ease-out ${
        hoveredDoor ? 'translate-y-[-4px]' : ''
      }`}
      style={{
        left: '48%',
        bottom: 'clamp(60px, 8vh, 120px)',
        transform: 'translateX(-50%)',
      }}
    >
      <CharacterWithGaze
        state={displayed}
        facing={effectiveFacing}
        animate={animate}
        followCursor={followCursor}
      />
      <style>{`
        @keyframes char-fade {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

function CharacterWithGaze({
  state,
  facing,
  animate,
  followCursor,
}: {
  state: CharacterState;
  facing: 'left' | 'right';
  animate: boolean;
  followCursor: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (!followCursor) {
      el.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (window.innerWidth * 0.5);
      const dy = (e.clientY - cy) / (window.innerHeight * 0.5);
      tx = Math.max(-1, Math.min(1, dx)) * 4;
      ty = Math.max(-1, Math.min(1, dy)) * 3;
    };

    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener('pointermove', onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [followCursor]);

  return (
    <div
      ref={wrapRef}
      className="will-change-transform"
      style={{ transition: 'transform 60ms linear' }}
    >
      <div
        key={state}
        className="animate-[char-fade_360ms_var(--easing-out)]"
        style={{ transformOrigin: 'center bottom' }}
      >
        <Character
          state={state}
          facing={facing}
          animate={animate}
          height={typeof window !== 'undefined' && window.innerWidth < 768 ? 220 : 360}
        />
      </div>
    </div>
  );
}

function choosePose(s: WorldState, hoveredDoor: ChapterId | null): CharacterState {
  const p = s.chapterProgress;
  const chapter: ChapterId = s.currentChapter;

  if (hoveredDoor && hoveredDoor === chapter) {
    if (chapter === 'projects' || chapter === 'experience') return 'pointing';
    if (chapter === 'experiments') return 'thinking';
  }

  switch (chapter) {
    case 'hero':
      return s.progress < 0.01 ? 'idle' : 'walking';
    case 'intro':
      return p > 0.2 && p < 0.55 ? 'thinking' : 'walking';
    case 'contact':
      return s.progress > 0.98 ? 'sitting' : 'walking';
    default:
      return 'walking';
  }
}
