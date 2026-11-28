import React from 'react';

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
  return (
    <div
      onClick={onClick}
      className={`
        bg-card border rounded-lg
        ${accent ? 'border-accent/60 shadow-[0_0_20px_rgba(255,90,31,0.15)]' : 'border-border-subtle'}
        ${hover ? 'cursor-pointer hover:border-accent/40 transition-colors duration-200' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};
