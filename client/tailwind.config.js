/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        dark: {
          bg: '#080C14',
          card: '#0F172A',
          border: 'rgba(255, 255, 255, 0.08)',
          hover: '#1E293B'
        }
      }
    },
  },
  plugins: [],
}
