/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#06060e',
        'bg-card': '#0d0d1a',
        'bg-card-hover': '#12122a',
        'text-main': '#e8e8f0',
        'text-dim': '#8888a4',
        accent: '#00d4ff',
        accent2: '#7b61ff',
        accent3: '#ff6bb5',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        'card-sm': '8px',
      },
      animation: {
        'pulse-dot': 'pulse-dot 2s ease infinite',
        'scroll-pulse': 'scrollPulse 2s ease infinite',
        marquee: 'marquee 25s linear infinite',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(1.5)' },
        },
        scrollPulse: {
          '0%': { transform: 'scaleY(1)', opacity: '1' },
          '50%': { transform: 'scaleY(0.5)', opacity: '0.3' },
          '100%': { transform: 'scaleY(1)', opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
