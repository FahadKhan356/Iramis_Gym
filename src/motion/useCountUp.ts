import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, dur, prefersReducedMotion } from './tokens';

gsap.registerPlugin(ScrollTrigger);

interface CountUpOptions {
  end: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}

/**
 * Counts up a numeric value when scrolled into view.
 * Respects prefers-reduced-motion.
 */
export function useCountUp<T extends HTMLElement = HTMLDivElement>({
  end,
  decimals = 0,
  suffix = '',
  duration = dur.slow,
}: CountUpOptions) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      el.textContent = `${end.toFixed(decimals)}${suffix}`;
      return;
    }

    const obj = { val: 0 };
    el.textContent = `${(0).toFixed(decimals)}${suffix}`;

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: end,
          duration,
          ease: ease.out,
          onUpdate: () => {
            el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
          },
        });
      },
    });

    return () => {
      st.kill();
    };
  }, [end, decimals, suffix, duration]);

  return ref;
}
