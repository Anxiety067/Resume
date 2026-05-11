/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#000000', // Replace with your actual dark color
        light: '#ffffff', // Replace with your actual light color
      },
      animation: {
        'spin-slow': 'spin 10s linear infinite', // Adjusted animation duration
      },
    },
  },
  plugins: [],
};
