// Motion design tokens — shared easing and duration constants
export const ease = {
  out: 'power3.out',
  in: 'power3.in',
  inOut: 'power3.inOut',
  elastic: 'elastic.out(1, 0.5)',
} as const;

export const dur = {
  fast: 0.3,
  base: 0.5,
  slow: 0.9,
  xslow: 1.2,
} as const;

export const staggerDef = 0.08;

/** Returns true when the user prefers reduced motion */
export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
