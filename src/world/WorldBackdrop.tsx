import { useMemo } from 'react';
import { TOTAL_WIDTH_VW } from './chapters';

/**
 * Continuous decorations that live *inside* the World: a hand-drawn
 * ground line that spans every chapter, plus faint atmospheric marks
 * distributed sparsely so the paper doesn't feel empty between chapters.
 */
export function WorldBackdrop() {
  // Precompute random-ish ambient marks — deterministic seed.
  const marks = useMemo(() => {
    const rng = mulberry32(0x1a2b3c);
    const out: Array<{ x: number; y: number; kind: 'dot' | 'x' | 'plus' | 'ring' }> = [];
    for (let i = 0; i < 40; i++) {
      out.push({
        x: rng() * TOTAL_WIDTH_VW * 100,
        y: 6 + rng() * 76,
        kind: (['dot', 'x', 'plus', 'ring'] as const)[Math.floor(rng() * 4)],
      });
    }
    return out;
  }, []);

  const worldWidthVW = TOTAL_WIDTH_VW * 100;

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* Ambient marks scattered across the paper */}
      <svg
        className="absolute inset-0 h-full"
        width={`${worldWidthVW}vw`}
        viewBox={`0 0 ${worldWidthVW} 100`}
        preserveAspectRatio="none"
        style={{ filter: 'url(#hand-wobble)' }}
      >
        {marks.map((m, i) => (
          <Mark key={i} {...m} />
        ))}
      </svg>

      {/* Baseline / horizon — a very light dashed guide near the top-third */}
      <svg
        className="absolute left-0 h-full"
        width={`${worldWidthVW}vw`}
        style={{ top: '32%', width: `${worldWidthVW}vw`, height: 2 }}
        preserveAspectRatio="none"
        viewBox={`0 0 ${worldWidthVW} 2`}
      >
        <line
          x1="0" y1="1" x2={worldWidthVW} y2="1"
          stroke="#141210" strokeOpacity="0.09"
          strokeWidth="0.6" strokeDasharray="0.5 3"
        />
      </svg>

      {/* Ground line — a slightly wobbly horizontal, continuous across chapters */}
      <svg
        className="absolute left-0"
        style={{ bottom: '9%', width: `${worldWidthVW}vw`, height: 12 }}
        preserveAspectRatio="none"
        viewBox={`0 0 ${worldWidthVW} 12`}
      >
        <path
          d={buildGroundPath(worldWidthVW)}
          stroke="#141210"
          strokeWidth="0.4"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function Mark({ x, y, kind }: { x: number; y: number; kind: 'dot' | 'x' | 'plus' | 'ring' }) {
  const opacity = 0.22;
  switch (kind) {
    case 'dot':
      return <circle cx={x} cy={y} r="0.3" fill="#141210" opacity={opacity} />;
    case 'ring':
      return <circle cx={x} cy={y} r="0.7" stroke="#141210" strokeWidth="0.12" fill="none" opacity={opacity} />;
    case 'plus':
      return (
        <g stroke="#141210" strokeWidth="0.14" opacity={opacity}>
          <line x1={x - 0.7} y1={y} x2={x + 0.7} y2={y} />
          <line x1={x} y1={y - 0.7} x2={x} y2={y + 0.7} />
        </g>
      );
    case 'x':
      return (
        <g stroke="#141210" strokeWidth="0.14" opacity={opacity}>
          <line x1={x - 0.6} y1={y - 0.6} x2={x + 0.6} y2={y + 0.6} />
          <line x1={x + 0.6} y1={y - 0.6} x2={x - 0.6} y2={y + 0.6} />
        </g>
      );
  }
}

function buildGroundPath(width: number): string {
  // Piecewise smooth curve — very subtle wobble
  const points: string[] = ['M 0 6'];
  const step = 40;
  for (let x = step; x <= width; x += step) {
    const y = 6 + (Math.sin(x * 0.07) + Math.cos(x * 0.043)) * 0.4;
    points.push(`L ${x} ${y.toFixed(2)}`);
  }
  return points.join(' ');
}

// Small deterministic PRNG so the ambient marks stay stable across mounts
function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
