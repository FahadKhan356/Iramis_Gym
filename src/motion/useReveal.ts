import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, dur, prefersReducedMotion } from './tokens';

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  y?: number;
  delay?: number;
  duration?: number;
}

/**
 * Fade + translateY reveal on scroll entry.
 * Respects prefers-reduced-motion (opacity-only on reduced).
 * Kills ScrollTrigger on unmount.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {}
) {
  const ref = useRef<T>(null);
  const { y = 40, delay = 0, duration = dur.base } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = prefersReducedMotion();

    gsap.set(el, { opacity: 0, y: reduced ? 0 : y });

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: reduced ? dur.fast : duration,
          delay,
          ease: ease.out,
        });
      },
      once: true,
    });

    return () => {
      st.kill();
      gsap.set(el, { clearProps: 'all' });
    };
  }, [y, delay, duration]);

  return ref;
}
