/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        orx: {
          orange: "#ff6a2b",
          dark: "#1b1b1b",
          gray: "#f6f6f6"
        }
      }
    },
  },
  plugins: [],
};