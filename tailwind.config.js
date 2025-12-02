/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'stage-black': '#0D0C1D',
        'electric-violet': '#C934E3',
        'laser-green': '#37FF8C',
        'setlist-white': '#EDEDED',
        'backstage-gray': '#7A788E',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
        'display': ['Rajdhani', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

