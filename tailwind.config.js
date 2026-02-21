/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brown: {
          50:  '#fdf8f4',
          100: '#f5e9dc',
          200: '#ead3bc',
          300: '#dbb897',
          400: '#c99870',
          500: '#b87c51',
          600: '#9e6340',
          700: '#7d4e33',
          800: '#5e3b27',
          900: '#3e271a',
        },
        cream: '#fdf8f4',
        sand: '#f0e6d6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'card':   '0 2px 16px 0 rgba(184,124,81,0.08)',
        'card-hover': '0 8px 32px 0 rgba(184,124,81,0.18)',
        'glass': '0 4px 24px 0 rgba(0,0,0,0.06)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'count-up': 'countUp 0.8s ease forwards',
        'shimmer': 'shimmer 1.5s infinite',
        'slide-in': 'slideIn 0.4s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        slideIn: {
          '0%':   { opacity: '0', transform: 'translateX(-12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
