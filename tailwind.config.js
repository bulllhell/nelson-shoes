/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fdf8ee',
          100: '#f7e8c3',
          200: '#efcf7e',
          300: '#e6b84a',
          400: '#d4a017',
          500: '#b8880f',
          600: '#916c0b',
          700: '#6b4f08',
          800: '#4a3605',
          900: '#2b1f02',
        },
        obsidian: {
          50:  '#f2f2f0',
          100: '#d9d9d5',
          200: '#b3b3ab',
          300: '#8c8c82',
          400: '#666659',
          500: '#404036',
          600: '#2d2d24',
          700: '#1a1a13',
          800: '#0f0f0a',
          900: '#080804',
        },
        cream: {
          50:  '#fffdf7',
          100: '#fdf8ec',
          200: '#f9edcf',
          300: '#f3dfa8',
          400: '#ebcc7a',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      letterSpacing: {
        widest: '0.3em',
        ultrawide: '0.5em',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        silk: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      animation: {
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'shimmer': 'shimmer 2.5s infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(32px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}