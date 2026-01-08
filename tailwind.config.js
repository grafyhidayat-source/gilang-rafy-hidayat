/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./*.{html,js}', './src/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        dark: '#0f172a',
      },
      zIndex: {
        9999: '9999',
      },
    },
  },
  plugins: [],
};
