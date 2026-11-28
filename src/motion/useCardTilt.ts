import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from './tokens';

/**
 * Premium 3D perspective lift, tilt & dynamic spotlight tracking on hover.
 * Uses gsap.quickTo for silky 60fps interpolation; disabled on touch/reduced-motion.
 */
export function useCardTilt<T extends HTMLElement = HTMLDivElement>(
  enabled = true,
  maxTilt = 7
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

    gsap.set(el, { transformPerspective: 1000, transformStyle: 'preserve-3d' });
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.4, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.4, ease: 'power3.out' });
    const ty = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
    const sc = gsap.quickTo(el, 'scale', { duration: 0.4, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;

      rx(-py * maxTilt * 2);
      ry(px * maxTilt * 2);
      ty(-6);
      sc(1.015);

      el.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`);
      el.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`);
      el.style.setProperty('--glare-opacity', '1');
    };

    const onLeave = () => {
      rx(0);
      ry(0);
      ty(0);
      sc(1);
      el.style.setProperty('--glare-opacity', '0');
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      gsap.set(el, { clearProps: 'transform,rotationX,rotationY,y,scale' });
    };
  }, [enabled, maxTilt]);

  return ref;
}
