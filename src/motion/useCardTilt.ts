import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from './tokens';

/**
 * 3D perspective lift & tilt on hover using gsap.quickTo.
 * Automatically disabled on touch devices or reduced-motion.
 */
export function useCardTilt<T extends HTMLElement = HTMLDivElement>(
  enabled = true,
  maxTilt = 6
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      !enabled ||
      prefersReducedMotion() ||
      window.matchMedia('(hover: none)').matches
    ) {
      return;
    }

    gsap.set(el, { transformPerspective: 900, transformStyle: 'preserve-3d' });
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.35, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.35, ease: 'power3.out' });
    const tz = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      rx(-py * maxTilt * 2);
      ry(px * maxTilt * 2);
      tz(-4);
    };

    const onLeave = () => {
      rx(0);
      ry(0);
      tz(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      gsap.set(el, { clearProps: 'transform,rotationX,rotationY,y' });
    };
  }, [enabled, maxTilt]);

  return ref;
}
