import React from 'react';
import { useMagnetic } from '../motion/useMagnetic';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'pill';
  size?: 'sm' | 'md' | 'lg';
  magnetic?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  magnetic,
  children,
  className = '',
  ...props
}) => {
  const isMagnetic = magnetic ?? (variant === 'primary' || variant === 'pill');
  const magRef = useMagnetic<HTMLButtonElement>(isMagnetic ? 0.3 : 0);

  const base = 'inline-flex items-center justify-center font-barlow font-bold uppercase tracking-widest transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-accent hover:bg-accent-hover text-text-primary rounded-lg',
    secondary: 'bg-transparent border border-border-subtle hover:border-accent text-text-primary rounded-lg',
    ghost: 'bg-transparent hover:bg-surface-high text-text-muted hover:text-text-primary rounded-lg',
    pill: 'bg-accent hover:bg-accent-hover text-text-primary rounded-full',
  };

  const sizes = {
    sm: 'px-4 py-2 text-body-sm',
    md: 'px-6 py-3 text-label-caps',
    lg: 'px-8 py-4 text-body-default',
  };

  return (
    <button
      ref={isMagnetic ? magRef : undefined}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
