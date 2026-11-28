import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Surface tokens
        canvas: '#0F1012',
        background: '#121315',
        'surface-lowest': '#0d0e10',
        'surface-low': '#1b1c1e',
        'surface': '#1f2022',
        'surface-high': '#292a2c',
        'surface-highest': '#343537',
        'surface-bright': '#38393b',
        // On-surface
        'on-surface': '#e3e2e4',
        'on-surface-variant': '#e4beb3',
        // Brand tokens
        accent: '#FF5A1F',
        'accent-hover': '#E04D16',
        'text-primary': '#F5F5F2',
        'text-muted': '#A8ACB3',
        'border-subtle': '#2E3238',
        // Status
        emerald: '#10B981',
        amber: '#F59E0B',
        // Design system
        primary: '#ffb59e',
        tertiary: '#4edea3',
        error: '#ffb4ab',
        // Card bg
        'card': '#1A1C1F',
      },
      fontFamily: {
        barlow: ['"Barlow Condensed"', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'display-hero': ['64px', { lineHeight: '1.05', letterSpacing: '0.03em' }],
        'headline-lg': ['40px', { lineHeight: '1.1', letterSpacing: '0.04em' }],
        'headline-md': ['28px', { lineHeight: '1.15', letterSpacing: '0.03em' }],
        'headline-sm': ['22px', { lineHeight: '1.2', letterSpacing: '0.03em' }],
        'body-lg': ['19px', { lineHeight: '1.6' }],
        'body-default': ['17px', { lineHeight: '1.6' }],
        'body-sm': ['14px', { lineHeight: '1.5' }],
        'label-caps': ['15px', { lineHeight: '1.3', letterSpacing: '0.08em' }],
        'metric-numeral': ['56px', { lineHeight: '1', letterSpacing: '-0.02em' }],
      },
      spacing: {
        'xs': '0.25rem',
        'sm': '0.5rem',
        'md': '1rem',
        'lg': '1.5rem',
        'xl': '2.5rem',
        'gutter': '1.5rem',
        'margin': '2rem',
      },
      borderRadius: {
        'sm': '0.25rem',
        'DEFAULT': '8px',
        'md': '0.75rem',
        'lg': '12px',
        'xl': '1.5rem',
        'full': '9999px',
      },
      maxWidth: {
        'container': '1200px',
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(180deg, #0F1012 0%, #121315 100%)',
      },
      keyframes: {
        'pulse-accent': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255, 90, 31, 0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(255, 90, 31, 0)' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(32px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'count-up': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'underline-draw': {
          from: { width: '0' },
          to: { width: '100%' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'pulse-accent': 'pulse-accent 2s infinite',
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'slide-in-right': 'slide-in-right 0.4s ease-out forwards',
        'spin-slow': 'spin-slow 8s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
