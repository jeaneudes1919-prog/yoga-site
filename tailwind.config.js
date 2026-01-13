/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'yoga-green': '#5D7E68',
        'yoga-sand': '#F5F5F0',
        'yoga-dark': '#2C3E50',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Assurez-vous d'importer une police clean
      }
    },
  },
  plugins: [],
}