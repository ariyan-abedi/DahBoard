/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Vazirmatn"', 'system-ui', 'sans-serif']
      },
      container: {
        center: true,
        padding: '1rem'
      }
    }
  },
  plugins: [require('tailwindcss-rtl'), require('@tailwindcss/forms')]
};

