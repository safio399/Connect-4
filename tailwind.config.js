import tailwindcssAnimate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      colors: {
        board: {
          base: '#0f172a',
          panel: '#111827',
        },
        neon: {
          red: '#ff477e',
          blue: '#38bdf8',
          amber: '#fbbf24',
        },
      },
      boxShadow: {
        glow: '0 10px 50px rgba(56, 189, 248, 0.25)',
        inset: 'inset 0 -6px 16px rgba(15, 23, 42, 0.8)',
      },
      backgroundImage: {
        grid: 'linear-gradient(135deg, rgba(56,189,248,0.08) 0%, rgba(15,23,42,0.35) 100%)',
      },
      animation: {
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        drop: 'drop 400ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { opacity: 0.7 },
          '50%': { opacity: 1 },
        },
        drop: {
          '0%': { transform: 'translateY(-180%) scale(0.9)', opacity: 0 },
          '100%': { transform: 'translateY(0) scale(1)', opacity: 1 },
        },
      },
    },
  },
  plugins: [tailwindcssAnimate],
};


