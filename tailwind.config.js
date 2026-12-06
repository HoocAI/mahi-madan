/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        corporate: {
          navy: '#0B2A4A',
          'navy-dark': '#06192C',
          'navy-light': '#143B66',
          green: '#1F8A5B',
          'green-dark': '#166E48',
          'green-light': '#27A56E',
          'green-subtle': '#EEF4F1',
          slate: '#475569',
          'slate-light': '#F8FAFC',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        heading: ['"Montserrat"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
