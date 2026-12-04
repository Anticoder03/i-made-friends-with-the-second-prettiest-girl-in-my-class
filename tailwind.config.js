/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#19283F',
          950: '#0B1422',
          900: '#101D2E',
          800: '#16253A',
          700: '#1E314A',
          600: '#2A405C',
        },
        cream: {
          DEFAULT: '#F5EBDD',
          50: '#FCF8F2',
          100: '#F5EBDD',
          200: '#EFE1D0',
          300: '#E5D8CE',
        },
        umi: {
          DEFAULT: '#D98F9B',
          200: '#F0CDD2',
          300: '#E7B3BB',
          400: '#D98F9B',
          500: '#C97C88',
          600: '#B77B59',
        },
        twilight: {
          DEFAULT: '#A9B9CB',
          200: '#D5DEE7',
          300: '#C2CEDB',
          400: '#A9B9CB',
          500: '#8DA1B7',
        },
        sunset: '#B77B59',
        charcoal: '#34333B',
        card: '#FFF9F2',
        muted: '#6D7180',
        line: '#E5D8CE',
      },
      fontFamily: {
        display: ['"Playfair Display Variable"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        quote: ['"Cormorant Garamond Variable"', 'Cormorant Garamond', 'Georgia', 'serif'],
        jp: ['"Noto Sans JP Variable"', '"Noto Sans JP"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.24em',
        widest3: '0.36em',
      },
      boxShadow: {
        soft: '0 30px 80px -40px rgba(25, 40, 63, 0.45)',
        card: '0 20px 50px -30px rgba(25, 40, 63, 0.32)',
        glow: '0 0 70px rgba(217, 143, 155, 0.3)',
        inset: 'inset 0 1px 0 rgba(255, 249, 242, 0.12)',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.8' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        drift: {
          '0%': { transform: 'translate3d(0, 0, 0) scale(1.04)' },
          '100%': { transform: 'translate3d(-1.5%, -1%, 0) scale(1.1)' },
        },
        eq: {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        drift: 'drift 24s ease-in-out infinite alternate',
        eq: 'eq 1.1s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
