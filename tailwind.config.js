/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pink-50': '#fff5f7',
        'pink-100': '#ffe3e8',
        'pink-200': '#ffc7d2',
        'pink-300': '#ff9fb0',
        'pink-400': '#ff6b8a',
        'pink-500': '#ff3d67',
        'pink-600': '#ed1c4e',
        'pink-700': '#c71540',
        'pink-800': '#a5153d',
        'pink-900': '#8c1739',
        'lavender-50': '#f8f7ff',
        'lavender-100': '#f0eeff',
        'lavender-200': '#e4e0ff',
        'lavender-300': '#d0c8ff',
        'lavender-400': '#b4a3ff',
        'lavender-500': '#9b7eff',
        'lavender-600': '#8b5cf6',
      },
      fontFamily: {
        'vazirmatn': ['Vazirmatn', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'heart-float': 'heartFloat 2s ease-out forwards',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        heartFloat: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-100px) scale(1.5)', opacity: '0' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
