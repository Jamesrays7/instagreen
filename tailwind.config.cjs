/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        instagreen: {
          50: "#f6fff6",
          100: "#edfcef",
          200: "#d8f6d8",
          500: "#2b7a3a",
        }
      }
    }
  },
  plugins: [],
}
