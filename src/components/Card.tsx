import React from 'react';
import { useCardTilt } from '../motion/useCardTilt';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
  accent?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hover = false,
  accent = false,
}) => {
  const tiltRef = useCardTilt<HTMLDivElement>(hover, 6);

  return (
    <div
      ref={hover ? tiltRef : undefined}
      onClick={onClick}
      className={`
        group relative overflow-hidden bg-card border rounded-xl transition-[border-color,box-shadow] duration-300
        ${accent
          ? 'border-accent/60 shadow-[0_0_24px_rgba(255,90,31,0.16)]'
          : 'border-border-subtle'}
        ${hover
          ? 'cursor-pointer hover:border-accent/50 hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.85),0_0_20px_rgba(255,90,31,0.12)]'
          : ''}
        ${className}
      `}
    >
      {/* Dynamic 3D spotlight glare on hover */}
      {hover && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-300"
          style={{
            opacity: 'var(--glare-opacity, 0)',
            background:
              'radial-gradient(360px circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255, 90, 31, 0.14), rgba(255, 255, 255, 0.03) 40%, transparent 70%)',
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
