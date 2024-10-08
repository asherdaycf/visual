/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'none',
  content: [
    './resources/assets/editor/**/*.{ts,vue,js}'
  ],
  theme: {
    extend: {},
  },
  plugins: [require('tailwindcss-primeui')]
}
