import React from 'react';

interface BadgeProps {
  variant?: 'orange' | 'green' | 'amber' | 'muted' | 'error';
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'orange', children, className = '', dot = false }) => {
  const variants = {
    orange: 'bg-accent/20 text-accent border border-accent/30',
    green: 'bg-emerald/20 text-emerald border border-emerald/30',
    amber: 'bg-amber/20 text-amber border border-amber/30',
    muted: 'bg-surface-high text-text-muted border border-border-subtle',
    error: 'bg-error/20 text-error border border-error/30',
  };

  const dotColors = {
    orange: 'bg-accent',
    green: 'bg-emerald',
    amber: 'bg-amber',
    muted: 'bg-text-muted',
    error: 'bg-error',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-body-sm font-inter font-medium ${variants[variant]} ${className}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]} animate-pulse`} />}
      {children}
    </span>
  );
};
