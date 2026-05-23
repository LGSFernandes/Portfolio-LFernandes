/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      colors: {
        purple: {
          950: '#1a0a2e',
          900: '#2d1457',
          800: '#4c1d95',
          700: '#5b21b6',
          600: '#6d28d9',
          500: '#7c3aed',
          400: '#9d5cf6',
          300: '#b17df7',
          200: '#c4a3f9',
          100: '#ddc9fd',
          50:  '#f5f0ff',
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        pulse2: 'pulse2 2s infinite',
        glitch: 'glitch 6s infinite',
        'scroll-down': 'scroll-down 2s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulse2: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.4)' },
        },
        glitch: {
          '0%, 90%, 100%': { transform: 'none' },
          '92%': { transform: 'skewX(-8deg)' },
          '94%': { transform: 'skewX(4deg)' },
          '96%': { transform: 'none' },
        },
        'scroll-down': {
          '0%': { top: '6px', opacity: '1' },
          '100%': { top: '22px', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}