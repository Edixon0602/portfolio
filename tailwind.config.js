/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#000000',
        'bg-secondary': '#0d0d12',
        'accent-mint': '#00f5c3',
        'accent-lavender': '#c2a4ff',
        'text-primary': '#ffffff',
        'text-muted': '#b8b8cc',
      },
      fontFamily: {
        sans: ['Geist', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
