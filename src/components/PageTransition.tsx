import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ease, dur, prefersReducedMotion } from '../motion/tokens';

/**
 * Wraps route content with a short accent wipe + content fade on route change.
 */
export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const contentRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const content = contentRef.current;
    const wipe = wipeRef.current;
    if (!content) return;

    const reduced = prefersReducedMotion();
    if (reduced) {
      gsap.fromTo(content, { opacity: 0 }, { opacity: 1, duration: dur.fast });
      return;
    }

    const tl = gsap.timeline();
    if (wipe) {
      tl.fromTo(
        wipe,
        { scaleX: 0, transformOrigin: 'left center', opacity: 1 },
        { scaleX: 1, duration: 0.22, ease: ease.inOut }
      ).to(wipe, {
        scaleX: 0,
        transformOrigin: 'right center',
        duration: 0.28,
        ease: ease.out,
      });
    }
    tl.fromTo(
      content,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: dur.base, ease: ease.out },
      wipe ? '-=0.22' : 0
    );

    return () => {
      tl.kill();
    };
  }, [location.pathname]);

  return (
    <div className="relative">
      <div
        ref={wipeRef}
        className="fixed top-0 left-0 right-0 h-[3px] bg-accent z-[60] pointer-events-none origin-left scale-x-0"
      />
      <div ref={contentRef}>{children}</div>
    </div>
  );
};
