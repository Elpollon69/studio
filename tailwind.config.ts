
import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['Inter', 'sans-serif'],
        code: ['monospace'],
      },
      colors: {
        background: '#F2F3F4',
        foreground: '#24262E',
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#24262E',
        },
        popover: {
          DEFAULT: '#FFFFFF',
          foreground: '#24262E',
        },
        primary: {
          DEFAULT: '#24262E',
          foreground: '#F2F3F4',
        },
        secondary: {
          DEFAULT: '#E5E7EB',
          foreground: '#24262E',
        },
        muted: {
          DEFAULT: '#F2F3F4',
          foreground: '#6B7280',
        },
        accent: {
          DEFAULT: '#33B2CC',
          foreground: '#FFFFFF',
        },
        destructive: {
          DEFAULT: '#EF4444',
          foreground: '#F2F3F4',
        },
        border: '#E5E7EB',
        input: '#E5E7EB',
        ring: '#33B2CC',
        chart: {
          '1': '#33B2CC',
          '2': '#24262E',
          '3': '#6B7280',
          '4': '#9CA3AF',
          '5': '#D1D5DB',
        },
        sidebar: {
          DEFAULT: '#FFFFFF',
          foreground: '#24262E',
          primary: '#24262E',
          'primary-foreground': '#F2F3F4',
          accent: '#F2F3F4',
          'accent-foreground': '#24262E',
          border: '#E5E7EB',
          ring: '#33B2CC',
        },
      },
      borderRadius: {
        lg: '1rem',
        md: '0.75rem',
        sm: '0.5rem',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
