import { useEffect, useRef, useState } from 'react';

export type CursorLabel = 'VIEW' | 'OPEN' | 'EXPLORE' | 'DRAG' | 'SCROLL' | null;

/**
 * Custom cursor. Desktop only. A quick dot + a lerped ring + a small
 * contextual label read from `[data-cursor]` attributes on hovered
 * elements.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<CursorLabel>(null);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let lx = mx;
    let ly = my;
    let raf = 0;

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const labelEl = labelRef.current;

    const loop = () => {
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      if (labelEl) {
        lx += (mx - lx) * 0.28;
        ly += (my - ly) * 0.28;
        labelEl.style.transform = `translate3d(${lx + 18}px, ${ly + 18}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) setVisible(true);
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onOver = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.('[data-cursor]');
      setLabel(target ? ((target.getAttribute('data-cursor') || 'VIEW') as CursorLabel) : null);
    };
    const onLeave = () => setVisible(false);

    raf = requestAnimationFrame(loop);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointerover', onOver);
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [visible]);

  const active = label !== null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: active ? 64 : 30,
          height: active ? 64 : 30,
          borderRadius: '50%',
          border: '1.5px solid #141210',
          transition: 'width 220ms var(--easing-out), height 220ms var(--easing-out), opacity 200ms',
          opacity: visible ? 1 : 0,
          background: pressed ? 'rgba(20,18,16,0.06)' : 'transparent',
          mixBlendMode: 'multiply',
          willChange: 'transform',
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      />
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 5,
          height: 5,
          borderRadius: '50%',
          background: '#141210',
          transition: 'opacity 200ms',
          opacity: visible ? 1 : 0,
          willChange: 'transform',
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      />
      {label && (
        <div
          ref={labelRef}
          className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink bg-paper-light/85 border border-ink/40 px-2 py-[3px] rounded-[2px]"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            pointerEvents: 'none',
            willChange: 'transform',
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
}
