/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFAF3',
          100: '#FBF4E6',
          200: '#F6E9CE',
          300: '#EFDBB0',
        },
        brown: {
          50: '#F7F0E8',
          100: '#EADFD1',
          200: '#D8C3A9',
          300: '#B98F63',
          400: '#A1763F',
          500: '#8B5E2F',
          600: '#74491F',
          700: '#5C3717',
          800: '#452811',
          900: '#2E1A0A',
        },
        accent: {
          amber: '#D9A441',
          terracotta: '#C96F4A',
          sage: '#8A9B6E',
        },
      },
      fontFamily: {
        display: ['Quicksand', 'ui-rounded', 'system-ui', 'sans-serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(92, 55, 23, 0.18)',
        lift: '0 18px 50px -16px rgba(92, 55, 23, 0.28)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'paw-pop': {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '70%': { transform: 'scale(1.15)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        'fade-in': 'fade-in 0.9s ease-out both',
        float: 'float 6s ease-in-out infinite',
        wiggle: 'wiggle 1.2s ease-in-out infinite',
        'paw-pop': 'paw-pop 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};
