/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C8A04C',
        },
        cream: {
          DEFAULT: '#FFF8E7',
        },
        green: {
          accent: '#C9D68D',
        }
      }
    },
  },
  plugins: [],
}