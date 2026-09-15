import type { CSSProperties, SVGProps } from 'react';

type BaseProps = SVGProps<SVGSVGElement> & {
  strokeWidth?: number;
  wobble?: boolean;
  color?: string;
};

const INK = '#141210';

export function Underline({
  strokeWidth = 3,
  wobble = true,
  color = INK,
  style,
  ...rest
}: BaseProps) {
  return (
    <svg
      viewBox="0 0 220 22"
      fill="none"
      preserveAspectRatio="none"
      style={{ filter: wobble ? 'url(#hand-wobble)' : undefined, ...(style as CSSProperties) }}
      {...rest}
    >
      <path
        d="M4 14 C 40 6, 90 20, 140 10 S 210 8, 216 12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CircleMark({
  strokeWidth = 3,
  wobble = true,
  color = INK,
  style,
  ...rest
}: BaseProps) {
  return (
    <svg
      viewBox="0 0 220 120"
      fill="none"
      preserveAspectRatio="none"
      style={{ filter: wobble ? 'url(#hand-wobble)' : undefined, ...(style as CSSProperties) }}
      {...rest}
    >
      <path
        d="M 30 20 C 10 40, 6 90, 60 106 C 130 118, 210 96, 208 60 C 206 26, 140 6, 90 12 C 74 14, 42 12, 30 20 Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Arrow({
  strokeWidth = 2.5,
  wobble = true,
  color = INK,
  style,
  ...rest
}: BaseProps) {
  return (
    <svg
      viewBox="0 0 160 60"
      fill="none"
      style={{ filter: wobble ? 'url(#hand-wobble)' : undefined, ...(style as CSSProperties) }}
      {...rest}
    >
      <path d="M4 30 C 40 4, 90 4, 148 28" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M148 28 L 138 20 M 148 28 L 138 36" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

export function StraightArrow({
  strokeWidth = 2.5,
  wobble = true,
  color = INK,
  style,
  ...rest
}: BaseProps) {
  return (
    <svg
      viewBox="0 0 200 40"
      fill="none"
      preserveAspectRatio="none"
      style={{ filter: wobble ? 'url(#hand-wobble)' : undefined, ...(style as CSSProperties) }}
      {...rest}
    >
      <path d="M6 20 L 186 20" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M186 20 L 172 10 M 186 20 L 172 30" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

export function DashedLine({
  strokeWidth = 1.5,
  wobble = true,
  color = INK,
  style,
  ...rest
}: BaseProps) {
  return (
    <svg
      viewBox="0 0 200 4"
      fill="none"
      preserveAspectRatio="none"
      style={{ filter: wobble ? 'url(#hand-wobble)' : undefined, ...(style as CSSProperties) }}
      {...rest}
    >
      <line
        x1="0" y1="2" x2="200" y2="2"
        stroke={color} strokeOpacity="0.55"
        strokeWidth={strokeWidth} strokeDasharray="4 6" strokeLinecap="round"
      />
    </svg>
  );
}

export function Spark({
  strokeWidth = 2,
  wobble = true,
  color = INK,
  style,
  ...rest
}: BaseProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      style={{ filter: wobble ? 'url(#hand-wobble)' : undefined, ...(style as CSSProperties) }}
      {...rest}
    >
      <path
        d="M20 4 L22 18 L36 20 L22 22 L20 36 L18 22 L4 20 L18 18 Z"
        stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" fill="none"
      />
    </svg>
  );
}

export function CornerFrame({
  strokeWidth = 2,
  wobble = true,
  color = INK,
  style,
  ...rest
}: BaseProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      preserveAspectRatio="none"
      style={{ filter: wobble ? 'url(#hand-wobble)' : undefined, ...(style as CSSProperties) }}
      {...rest}
    >
      <path d="M4 24 L 4 4 L 24 4" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M76 4 L 96 4 L 96 24" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M96 76 L 96 96 L 76 96" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M24 96 L 4 96 L 4 76" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}
