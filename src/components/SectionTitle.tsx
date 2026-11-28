import React from 'react';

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
  return (
    <div className={`${align === 'center' ? 'text-center' : ''} ${className}`}>
      <h2 className="font-barlow font-bold uppercase text-headline-lg text-text-primary relative inline-block">
        {children}
        <span className="block h-0.5 bg-accent mt-2 w-full" />
      </h2>
      {subtitle && (
        <p className="text-text-muted text-body-lg font-inter mt-3">{subtitle}</p>
      )}
    </div>
  );
};
