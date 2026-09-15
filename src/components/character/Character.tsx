import { useEffect, useRef } from 'react';
import { poses, type CharacterState } from './poses';

export interface CharacterProps {
  state?: CharacterState;
  facing?: 'left' | 'right';
  height?: number;
  /** Play the walking cycle (bob + tilt sine wave from a single frame). */
  animate?: boolean;
  className?: string;
  ariaLabel?: string;
}

/**
 * The character. Each pose is a transparent PNG served from public/.
 * When `animate` is true, a small vertical bob + rotational tilt sells
 * "walking" from a single static frame — combined with the world
 * scrolling underneath it reads convincingly.
 */
export function Character({
  state = 'idle',
  facing = 'right',
  height = 260,
  animate = false,
  className,
  ariaLabel = 'Ricardo, illustrated',
}: CharacterProps) {
  const pose = poses[state];
  const imgRef = useRef<HTMLImageElement>(null);
  const staticTransform = `scaleX(${facing === 'left' ? -1 : 1})`;

  useEffect(() => {
    if (!animate) {
      if (imgRef.current) imgRef.current.style.transform = staticTransform;
      return;
    }
    const el = imgRef.current;
    if (!el) return;
    let raf = 0;
    const start = performance.now();
    const flip = facing === 'left' ? -1 : 1;
    const loop = (now: number) => {
      const t = (now - start) / 1000;
      const bob = Math.sin(t * 6.2) * 3;
      const tilt = Math.sin(t * 6.2 + 1) * 1.4;
      el.style.transform = `translateY(${bob.toFixed(2)}px) rotate(${tilt.toFixed(2)}deg) scaleX(${flip})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [animate, facing, staticTransform]);

  return (
    <img
      ref={imgRef}
      src={pose.url}
      alt={ariaLabel}
      className={className}
      draggable={false}
      style={{
        width: height * pose.aspect,
        height,
        display: 'block',
        userSelect: 'none',
        pointerEvents: 'none',
        transform: staticTransform,
        transformOrigin: 'center bottom',
        filter: 'drop-shadow(0 2px 0 rgba(20, 18, 16, 0.08))',
      }}
    />
  );
}
