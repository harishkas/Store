/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        brandBlue: '#0B4F9C',
        brandOrange: '#F97316',
        brandLight: '#F8FBFF'
      },
      boxShadow: {
        soft: '0 10px 30px rgba(11,79,156,0.12)'
      }
    }
  },
  plugins: []
};
