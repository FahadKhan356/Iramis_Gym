import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, dur, staggerDef, prefersReducedMotion } from './tokens';

gsap.registerPlugin(ScrollTrigger);

interface StaggerOptions {
  selector?: string;
  stagger?: number;
  y?: number;
  delay?: number;
  duration?: number;
}

/**
 * Stagger-reveal children on scroll entry.
 * Pass a CSS selector to target specific child elements.
 */
export function useStagger<T extends HTMLElement = HTMLDivElement>(
  options: StaggerOptions = {}
) {
  const ref = useRef<T>(null);
  const {
    selector = ':scope > *',
    stagger = staggerDef,
    y = 32,
    delay = 0,
    duration = dur.base,
  } = options;

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const els = Array.from(container.querySelectorAll<HTMLElement>(selector));
    if (!els.length) return;

    const reduced = prefersReducedMotion();
    gsap.set(els, { opacity: 0, y: reduced ? 0 : y });

    const st = ScrollTrigger.create({
      trigger: container,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(els, {
          opacity: 1,
          y: 0,
          duration: reduced ? dur.fast : duration,
          stagger: reduced ? 0 : stagger,
          delay,
          ease: ease.out,
        });
      },
      once: true,
    });

    return () => {
      st.kill();
      gsap.set(els, { clearProps: 'all' });
    };
  }, [selector, stagger, y, delay, duration]);

  return ref;
}
