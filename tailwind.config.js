/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          yellow: '#FEBF47',
          orange: '#CC5123', 
          red: '#DF4847',
          dark: '#253539'
        }
      }
    },
  },
  plugins: [],
}