/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#123D32', 800: '#0E2F27', 900: '#0A231C', 600: '#1B5445', 100: '#DCE8E3' },
        charcoal: '#17231F',
        cream: { DEFAULT: '#F8F6EF', 200: '#EFEBDD' },
        gold: { DEFAULT: '#C9A45C', 600: '#9C7A34', 300: '#E2C98F' },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(18,61,50,.06), 0 12px 32px -12px rgba(18,61,50,.22)',
        lift: '0 2px 4px rgba(18,61,50,.08), 0 24px 48px -16px rgba(18,61,50,.35)',
      },
    },
  },
  plugins: [],
}
