/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F7F1E7',
        espresso: '#34251F',
        oat: '#E9DECE',
        sage: '#7D8768',
        terracotta: '#B9694C',
        sand: '#D7C5AF',
        offwhite: '#FFFDF8',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['Manrope', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
