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
          paper: 'var(--mm-paper)',
          surface: 'var(--mm-surface)',
          sand: 'var(--mm-sand)',
          wash: 'var(--mm-wash)',
          ink: 'var(--mm-ink)',
          soft: 'var(--mm-soft)',
          accent: 'var(--mm-accent)',
          'accent-hover': 'var(--mm-accent-hover)',
          botanical: 'var(--mm-botanical)',
          brass: 'var(--mm-brass)',
          dark: 'var(--mm-dark)',
        },
        scheme: {
          background: 'var(--mm-paper)',
          foreground: 'var(--mm-surface)',
          text: 'var(--mm-ink)',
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
