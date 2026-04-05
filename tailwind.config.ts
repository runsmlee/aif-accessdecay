import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#EF4444',
          hover: '#DC2626',
          muted: 'rgba(239, 68, 68, 0.15)',
          subtle: 'rgba(239, 68, 68, 0.08)',
        },
        secondary: '#1F2937',
        success: '#10B981',
        background: '#0B1120',
        surface: {
          DEFAULT: '#151D2E',
          raised: '#1C2740',
          overlay: '#222D45',
        },
        critical: '#DC2626',
        high: '#F97316',
        medium: '#EAB308',
        low: '#22C55E',
        border: {
          DEFAULT: 'rgba(148, 163, 184, 0.08)',
          hover: 'rgba(148, 163, 184, 0.16)',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'SF Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      maxWidth: {
        '7xl': '80rem',
        '8xl': '88rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 2s linear infinite',
        'flicker': 'flicker 0.15s infinite',
        'fade-in-up': 'fade-in-up 0.3s ease-out both',
        'shimmer': 'shimmer 1.5s ease-in-out infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'glow': '0 0 20px rgba(239, 68, 68, 0.15)',
        'glow-lg': '0 0 40px rgba(239, 68, 68, 0.2)',
        'surface': '0 1px 3px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)',
        'surface-md': '0 4px 12px rgba(0, 0, 0, 0.4)',
        'surface-lg': '0 8px 24px rgba(0, 0, 0, 0.5)',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
      },
    },
  },
  plugins: [],
};

export default config;
