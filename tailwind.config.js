/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', 
  theme: {
    extend: {
      colors: {
        // Ini opsional, untuk memastikan warna merahnya pekat
        brandRed: '#dc2626',
      },
    },
  },
  plugins: [],
}