import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        mm: {
          paper: 'rgb(var(--mm-paper) / <alpha-value>)',
          surface: 'rgb(var(--mm-surface) / <alpha-value>)',
          sand: 'rgb(var(--mm-sand) / <alpha-value>)',
          wash: 'rgb(var(--mm-wash) / <alpha-value>)',
          ink: 'rgb(var(--mm-ink) / <alpha-value>)',
          soft: 'rgb(var(--mm-soft) / <alpha-value>)',
          accent: 'rgb(var(--mm-accent) / <alpha-value>)',
          'accent-hover': 'rgb(var(--mm-accent-hover) / <alpha-value>)',
          botanical: 'rgb(var(--mm-botanical) / <alpha-value>)',
          brass: 'rgb(var(--mm-brass) / <alpha-value>)',
          dark: 'rgb(var(--mm-dark) / <alpha-value>)',
        },
        scheme: {
          background: 'rgb(var(--mm-paper) / <alpha-value>)',
          foreground: 'rgb(var(--mm-surface) / <alpha-value>)',
          text: 'rgb(var(--mm-ink) / <alpha-value>)',
          border: 'var(--mm-line)',
          'btn-text': '#FFFFFF',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Cormorant Garamond', 'Georgia', 'serif'],
        script: ['var(--font-script)', 'Pinyon Script', 'cursive'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        button: '9999px',
        card: '8px',
        image: '4px',
        form: '4px',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0', opacity: '0' },
          to: { height: 'var(--radix-accordion-content-height)', opacity: '1' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)', opacity: '1' },
          to: { height: '0', opacity: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        'accordion-up': 'accordion-up 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
