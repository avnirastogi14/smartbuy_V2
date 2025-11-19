/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",  // Scans all JS/JSX in src (includes pages/, components/)
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}