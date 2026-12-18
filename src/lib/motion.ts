/** True when the visitor asked for less motion (checked at the moment of use, so a change applies at once). */
export const reducedMotion = () =>
  typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

