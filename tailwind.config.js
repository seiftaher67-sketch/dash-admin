/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}', './public/index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Tahoma', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
