/** @type {import('tailwindcss').Config} */

// Palette dealt by taste-skill for a shop: navy ink on white, one orange accent.
// purple/violet/indigo/fuchsia/pink are remapped so the ~400 old class uses across
// the app (admin included) pick up the brand without touching every file.
const navy = {
  50: '#f3f5f9', 100: '#e4e8f0', 200: '#c9d0e0', 300: '#a2adc6', 400: '#7584a6',
  500: '#4f5f86', 600: '#3a4a70', 700: '#2c3a5d', 800: '#1f2b4d', 900: '#172039', 950: '#0e1426',
}
const tab = {
  50: '#fff7ed', 100: '#feebd3', 200: '#fdd3a5', 300: '#fbb66c', 400: '#f9a240',
  500: '#f7941d', 600: '#db7a0c', 700: '#b45f0b', 800: '#8f4a10', 900: '#743e11', 950: '#3f1e05',
}

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#f7941d',
        'secondary': '#1f2b4d',
        'accent': '#10B981',
        'ink': '#1f2b4d',
        'muted': '#646b81',
        'surface': '#f4f4f2',
        'soft-pink': '#f4f4f2',
        'soft-blue': '#f4f4f2',
        'soft-yellow': '#fff7ed',
        'soft-green': '#F0FDF4',
        'bright-orange': '#db7a0c',
        'deep-purple': '#172039',
        'blackBG': '#FAFAFA',
        'Favorite': '#d6453d',
        purple: navy,
        violet: navy,
        indigo: navy,
        fuchsia: tab,
        pink: tab,
      },
      fontFamily: {
        'primary': ['Archivo', 'system-ui', 'sans-serif'],
        'secondary': ['Archivo', 'system-ui', 'sans-serif'],
        'sans': ['Archivo', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 1px 2px rgba(31,43,77,0.06), 0 1px 1px rgba(31,43,77,0.04)',
        'hover': '0 8px 24px rgba(31,43,77,0.10)',
        'glow': '0 0 0 3px rgba(247,148,29,0.35)',
      }
    },
  },
  plugins: [],
}
