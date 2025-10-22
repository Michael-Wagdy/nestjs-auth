/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This is the critical line for your React components
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}