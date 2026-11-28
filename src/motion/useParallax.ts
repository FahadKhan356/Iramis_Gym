import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './tokens';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxOptions {
  speed?: number; // 0 = no parallax, 1 = full scroll speed
}

/**
 * Vertical parallax on a full-bleed image/container.
 * The element moves slower than the page scroll (depth effect).
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  options: ParallaxOptions = {}
) {
  const ref = useRef<T>(null);
  const { speed = 0.3 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const st = gsap.to(el, {
      yPercent: speed * 30,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });

    return () => {
      st.kill();
      gsap.set(el, { clearProps: 'yPercent' });
    };
  }, [speed]);

  return ref;
}
