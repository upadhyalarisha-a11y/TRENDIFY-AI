/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        lavender: {
          100: "#E6E6FA", // light lavender
          200: "#D8BFD8", // thistle
          300: "#DDA0DD", // plum lavender
        },
      },
    },
  },
  plugins: [],
};
