/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    screens: {
      xs: '420px',
      sm: '640px',
      md: '760px',
      lg: '960px',
      xl: '1180px',
      '2xl': '1440px',
    },
    extend: {
      colors: {
        bg: '#10110f',
        fg: '#f2f0e8',
        signal: '#c7ff3e',
        'on-signal': '#10110f',
        muted: '#9b9d95',
        line: '#2e2f2b',
        'tile-a': '#1a1b18',
        'tile-b': '#232420',
        'menu-bg': '#0a0b09',
        'menu-muted': '#8f918a',
        'contact-bg': '#0b0c0a',
        'contact-muted': '#8d8f87',
        'accent-violet': '#b9a7ee',
        'accent-amber': '#ffc83d',
      },
      fontFamily: {
        display: ['"General Sans"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        sans: ['Quicksand', 'Nunito', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'Menlo', 'monospace'],
      },
      maxWidth: {
        container: '1440px',
      },
      borderRadius: {
        pill: '999px',
        card: '24px',
        panel: '28px',
        media: '22px',
        peek: '14px',
      },
    },
  },
  plugins: [],
};
