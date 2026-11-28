import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ease, dur, prefersReducedMotion } from './tokens';

/**
 * Page transition hook — call on the page root element.
 * Fades + wipes content in on mount, out on unmount.
 */
export function usePageTransition<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = prefersReducedMotion();

    // Entrance
    gsap.fromTo(
      el,
      { opacity: 0, y: reduced ? 0 : 20 },
      { opacity: 1, y: 0, duration: reduced ? dur.fast : dur.base, ease: ease.out }
    );

    // Exit handled by routing (component unmount = instant)
  }, []);

  return ref;
}
