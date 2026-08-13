/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pastel: {
          lavender: '#E8E5FE',
          rose: '#FFE4E6',
          peach: '#FFEDD5',
          sage: '#DCFCE7',
          sky: '#E0F2FE',
          cream: '#FAF8F5',
          cardBg: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
