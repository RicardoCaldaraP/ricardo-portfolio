import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Clamp x between a and b. */
export const clamp = (x: number, a: number, b: number) =>
  Math.max(a, Math.min(b, x));

/** Linear interpolation between a and b by t (0..1). */
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Remap x from [aIn, bIn] to [aOut, bOut], clamped at both ends. */
export const remap = (x: number, aIn: number, bIn: number, aOut: number, bOut: number) => {
  const t = clamp((x - aIn) / (bIn - aIn), 0, 1);
  return lerp(aOut, bOut, t);
};
