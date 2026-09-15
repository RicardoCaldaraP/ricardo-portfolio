/**
 * Library of small hand-drawn SVG doodles used as background decorations
 * across chapters. Every doodle:
 *   - draws in a single ink color (currentColor) so parent styling controls tone
 *   - is roughly 60×60 to 120×120 in viewBox units for easy positioning
 *   - is meant to be rendered at low opacity behind content
 */
import type { CSSProperties, SVGProps } from 'react';

type BaseProps = SVGProps<SVGSVGElement> & {
  strokeWidth?: number;
};

const wobble = { filter: 'url(#hand-wobble)' } as CSSProperties;

/* ------------------------------- Dev doodles ------------------------------- */

export function CurlyBraces({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 26 12 C 18 12, 18 30, 12 40 C 18 50, 18 68, 26 68" />
      <path d="M 54 12 C 62 12, 62 30, 68 40 C 62 50, 62 68, 54 68" />
    </svg>
  );
}

export function AngleBrackets({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 90 60" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 26 12 L 8 30 L 26 48" />
      <path d="M 64 12 L 82 30 L 64 48" />
      <path d="M 52 8 L 40 52" />
    </svg>
  );
}

export function Semicolon({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 30 60" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" style={{ ...wobble, ...style }} {...rest}>
      <circle cx="15" cy="20" r="3" fill="currentColor" />
      <path d="M 15 38 C 15 42, 15 46, 10 52" />
    </svg>
  );
}

export function TodoComment({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 120 30" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 10 15 L 16 15 M 20 15 L 26 15" />
      <text x="34" y="20" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="currentColor" stroke="none">TODO:</text>
      <path d="M 84 15 L 110 15" strokeDasharray="3 3" />
    </svg>
  );
}

export function ConsoleLog({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 120 30" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" style={{ ...wobble, ...style }} {...rest}>
      <text x="8" y="20" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="currentColor" stroke="none">
        console.log()
      </text>
    </svg>
  );
}

export function TerminalPrompt({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 60 30" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" style={{ ...wobble, ...style }} {...rest}>
      <text x="10" y="20" fontFamily="JetBrains Mono, monospace" fontSize="14" fill="currentColor" stroke="none">$ _</text>
    </svg>
  );
}

export function CursorClick({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 12 10 L 12 46 L 22 38 L 30 52 L 36 48 L 28 34 L 42 34 Z" fill="none" />
    </svg>
  );
}

export function MonitorMini({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 80 60" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <rect x="10" y="10" width="60" height="36" rx="2" />
      <path d="M 34 46 L 34 52 L 46 52 L 46 46" />
      <line x1="26" y1="52" x2="54" y2="52" />
      <line x1="18" y1="22" x2="38" y2="22" opacity="0.5" />
      <line x1="18" y1="30" x2="52" y2="30" opacity="0.5" />
    </svg>
  );
}

/* ---------------------------- Everyday doodles ----------------------------- */

export function CoffeeMug({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 20 28 L 20 60 L 54 60 L 54 28 Z" />
      <path d="M 54 34 C 66 34, 66 54, 54 54" />
      <path d="M 26 20 C 26 16, 30 16, 30 12 M 36 20 C 36 16, 40 16, 40 12 M 46 20 C 46 16, 50 16, 50 12" opacity="0.55" />
    </svg>
  );
}

export function MusicNote({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 60 80" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 20 62 C 20 68, 32 68, 32 62 L 32 20 L 48 14" />
      <ellipse cx="26" cy="62" rx="6" ry="4" fill="currentColor" />
      <path d="M 48 14 L 48 30" />
    </svg>
  );
}

export function Gamepad({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 20 40 C 12 40, 8 20, 30 20 L 70 20 C 92 20, 88 40, 80 40 C 74 40, 72 30, 68 30 L 32 30 C 28 30, 26 40, 20 40 Z" />
      <line x1="24" y1="24" x2="28" y2="24" />
      <line x1="26" y1="22" x2="26" y2="26" />
      <circle cx="70" cy="24" r="1.5" fill="currentColor" />
      <circle cx="76" cy="26" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function HeartDoodle({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 30 50 C 10 40, 8 20, 20 16 C 28 14, 30 22, 30 24 C 30 22, 32 14, 40 16 C 52 20, 50 40, 30 50 Z" />
    </svg>
  );
}

export function QuestionCluster({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 90 90" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 18 22 C 18 12, 32 12, 32 20 C 32 28, 24 28, 24 36" /><circle cx="24" cy="44" r="1.5" fill="currentColor" />
      <path d="M 50 42 C 50 34, 62 34, 62 40 C 62 46, 55 46, 55 52" /><circle cx="55" cy="58" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function StarSpark({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 30 8 L 34 26 L 52 30 L 34 34 L 30 52 L 26 34 L 8 30 L 26 26 Z" />
    </svg>
  );
}

/* ---------------------------- Tools & science ------------------------------ */

export function Gear({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 70 70" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <circle cx="35" cy="35" r="14" />
      <circle cx="35" cy="35" r="4" />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI) / 4;
        const x1 = 35 + Math.cos(a) * 14;
        const y1 = 35 + Math.sin(a) * 14;
        const x2 = 35 + Math.cos(a) * 22;
        const y2 = 35 + Math.sin(a) * 22;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
    </svg>
  );
}

export function Wrench({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 20 12 C 12 20, 12 32, 20 40 L 12 48 L 32 68 L 40 60 C 48 68, 60 68, 68 60 C 74 54, 74 44, 68 38 L 58 48 L 46 36 L 56 26 C 50 20, 40 20, 34 26 L 24 16 Z" />
    </svg>
  );
}

export function Flask({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 70 90" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 24 12 L 46 12" />
      <path d="M 28 14 L 28 38 L 14 76 C 12 82, 16 84, 22 84 L 48 84 C 54 84, 58 82, 56 76 L 42 38 L 42 14" />
      <line x1="20" y1="60" x2="52" y2="60" opacity="0.5" />
      <circle cx="26" cy="66" r="2" opacity="0.7" />
      <circle cx="42" cy="72" r="1.5" opacity="0.7" />
    </svg>
  );
}

export function Bulb({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 70 80" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 20 34 C 20 20, 50 20, 50 34 C 50 42, 42 46, 42 54 L 28 54 C 28 46, 20 42, 20 34 Z" />
      <line x1="28" y1="60" x2="42" y2="60" />
      <line x1="30" y1="66" x2="40" y2="66" />
      <path d="M 10 22 L 4 18 M 60 22 L 66 18 M 35 8 L 35 2" opacity="0.7" />
    </svg>
  );
}

export function CommandKey({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 70 70" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <rect x="24" y="24" width="22" height="22" />
      <path d="M 24 24 C 24 16, 16 16, 16 20 C 16 24, 24 24, 24 24 Z" />
      <path d="M 46 24 C 46 16, 54 16, 54 20 C 54 24, 46 24, 46 24 Z" />
      <path d="M 24 46 C 24 54, 16 54, 16 50 C 16 46, 24 46, 24 46 Z" />
      <path d="M 46 46 C 46 54, 54 54, 54 50 C 54 46, 46 46, 46 46 Z" />
    </svg>
  );
}

/* ------------------------- Timeline / journey ------------------------------ */

export function CalendarMini({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 70 70" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <rect x="10" y="16" width="50" height="46" />
      <line x1="10" y1="28" x2="60" y2="28" />
      <line x1="22" y1="12" x2="22" y2="22" />
      <line x1="48" y1="12" x2="48" y2="22" />
      <rect x="18" y="34" width="6" height="6" />
      <rect x="30" y="34" width="6" height="6" />
      <rect x="42" y="34" width="6" height="6" fill="currentColor" opacity="0.4" />
      <rect x="18" y="46" width="6" height="6" />
      <rect x="30" y="46" width="6" height="6" />
    </svg>
  );
}

export function ClockDoodle({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 70 70" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <circle cx="35" cy="35" r="24" />
      <line x1="35" y1="35" x2="35" y2="18" />
      <line x1="35" y1="35" x2="50" y2="35" />
      <circle cx="35" cy="35" r="1.5" fill="currentColor" />
      {[0, 90, 180, 270].map((deg) => {
        const a = (deg * Math.PI) / 180;
        const x = 35 + Math.cos(a) * 21;
        const y = 35 + Math.sin(a) * 21;
        return <circle key={deg} cx={x} cy={y} r="1" fill="currentColor" />;
      })}
    </svg>
  );
}

export function Compass({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <circle cx="40" cy="40" r="26" />
      <path d="M 40 20 L 46 40 L 40 60 L 34 40 Z" fill="none" />
      <path d="M 40 20 L 46 40 L 40 40 Z" fill="currentColor" />
      <circle cx="40" cy="40" r="1.5" fill="currentColor" />
      <text x="40" y="16" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="currentColor" stroke="none">N</text>
    </svg>
  );
}

export function Mountains({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 120 60" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 8 52 L 32 22 L 46 40 L 62 12 L 82 44 L 96 26 L 112 52" />
      <path d="M 24 30 L 28 34 M 38 22 L 42 26 M 58 20 L 62 16 M 76 32 L 80 28" opacity="0.55" />
    </svg>
  );
}

/* ---------------------------- Paper & office ------------------------------- */

export function Paperclip({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 40 80" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 12 10 L 12 58 C 12 66, 28 66, 28 58 L 28 20 C 28 14, 20 14, 20 20 L 20 50" />
    </svg>
  );
}

export function Signature({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 140 40" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 8 24 C 20 8, 30 32, 40 20 C 48 10, 56 30, 64 22 C 72 14, 78 30, 88 22 C 96 16, 106 24, 120 20 L 132 20" />
    </svg>
  );
}

export function EnvelopeMini({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 80 60" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <rect x="10" y="14" width="60" height="36" />
      <path d="M 10 14 L 40 36 L 70 14" />
    </svg>
  );
}

export function AtSymbol({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 70 70" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <circle cx="35" cy="35" r="12" />
      <path d="M 47 35 L 47 42 C 47 52, 58 52, 58 42 L 58 30 C 58 14, 12 14, 12 40 C 12 60, 44 60, 52 52" />
    </svg>
  );
}

export function Ruler({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 140 40" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <rect x="8" y="12" width="124" height="18" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={16 + i * 10} y1="12" x2={16 + i * 10} y2={i % 2 === 0 ? 20 : 16} />
      ))}
    </svg>
  );
}

export function Folder({ strokeWidth = 2, style, ...rest }: BaseProps) {
  return (
    <svg viewBox="0 0 90 70" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ ...wobble, ...style }} {...rest}>
      <path d="M 10 22 L 10 58 L 80 58 L 80 26 L 42 26 L 36 20 L 10 20 Z" />
    </svg>
  );
}
