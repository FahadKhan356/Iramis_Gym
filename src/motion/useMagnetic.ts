import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Magnetic hover effect on a CTA button.
 * Desktop only — skips on touch devices.
 * Uses gsap.quickTo for smooth tracking.
 */
export function useMagnetic<T extends HTMLElement = HTMLButtonElement>(
  strength = 0.4
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    // Disable on touch devices
    if (!el || window.matchMedia('(hover: none)').matches) return;

    const qx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const qy = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      qx((e.clientX - cx) * strength);
      qy((e.clientY - cy) * strength);
    };

    const handleLeave = () => {
      qx(0);
      qy(0);
    };

    const handleDown = () => {
      gsap.to(el, { scale: 0.95, duration: 0.1, ease: 'power2.out' });
    };

    const handleUp = () => {
      gsap.to(el, { scale: 1, duration: 0.3, ease: 'elastic.out(1, 0.5)' });
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    el.addEventListener('mousedown', handleDown);
    el.addEventListener('mouseup', handleUp);

    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
      el.removeEventListener('mousedown', handleDown);
      el.removeEventListener('mouseup', handleUp);
      gsap.set(el, { clearProps: 'x,y,scale' });
    };
  }, [strength]);

  return ref;
}
