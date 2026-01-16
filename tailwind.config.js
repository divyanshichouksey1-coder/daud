/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neonPink: '#FF10F0',
        electricYellow: '#FFEB00',
        daudOrange: '#FF6B35',
        daudOrangeLight: '#FF8C61',
        daudOrangeDark: '#E55A2B',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
