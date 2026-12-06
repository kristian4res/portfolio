/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--ep-font-serif)'],
        sans: ['var(--ep-font-sans)'],
        mono: ['var(--ep-font-mono)'],
      },
    },
  },
  plugins: [],
}
