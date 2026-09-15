/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#f2ede1',
          light: '#faf6ea',
          dark: '#e5dfd1',
          shade: '#d8d1bf',
        },
        ink: {
          DEFAULT: '#141210',
          soft: '#2a2620',
          mute: '#6b665c',
          faint: '#a8a294',
        },
        accent: {
          red: '#c94a3b',
          yellow: '#e8c85b',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: { tightest: '-0.055em' },
    },
  },
  plugins: [],
};
