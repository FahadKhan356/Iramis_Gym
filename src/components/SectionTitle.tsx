import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, dur, prefersReducedMotion } from '../motion/tokens';

gsap.registerPlugin(ScrollTrigger);

interface SectionTitleProps {
  children: React.ReactNode;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center';
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  children,
  subtitle,
  className = '',
  align = 'left',
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const line = lineRef.current;
    if (!wrap || !line) return;

    const reduced = prefersReducedMotion();
    gsap.set(wrap, { opacity: 0, y: reduced ? 0 : 24 });
    gsap.set(line, { scaleX: reduced ? 1 : 0, transformOrigin: align === 'center' ? 'center center' : 'left center' });

    const st = ScrollTrigger.create({
      trigger: wrap,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(wrap, { opacity: 1, y: 0, duration: reduced ? dur.fast : dur.base, ease: ease.out });
        if (!reduced) {
          gsap.to(line, { scaleX: 1, duration: dur.slow, delay: 0.15, ease: ease.out });
        }
      },
    });

    return () => {
      st.kill();
    };
  }, [align]);

  return (
    <div ref={wrapRef} className={`${align === 'center' ? 'text-center' : ''} ${className}`}>
      <h2 className="font-barlow font-bold uppercase text-headline-lg text-text-primary relative inline-block">
        {children}
        <span ref={lineRef} className="block h-0.5 bg-accent mt-2 w-full" />
      </h2>
      {subtitle && (
        <p className="text-text-muted text-body-lg font-inter mt-3">{subtitle}</p>
      )}
    </div>
  );
};
