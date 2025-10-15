/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#e6fafe",
          200: "#8be0f2",
          600: "#06b6d4",
          700: "#0e7490",
        },
      },
    },
  },
  plugins: [],
};
