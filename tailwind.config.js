/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#fdeeea",
          purple: "#3a0d45",
          dark: "#111111",
        },
      },
    },
  },
  plugins: [],
};
