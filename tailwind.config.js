/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Modern minimal wedding palette
        sage: {
          50: '#f6f7f6',
          100: '#e3e7e3',
          200: '#c7d0c7',
          300: '#a3b2a3',
          400: '#7d917d',
          500: '#627562',
          600: '#4d5d4d',
          700: '#404c40',
          800: '#363f36',
          900: '#2e352e',
        },
        blush: {
          50: '#fdf8f6',
          100: '#f9ede8',
          200: '#f4dcd3',
          300: '#ecc5b5',
          400: '#e1a78f',
          500: '#d48a6c',
          600: '#c4705a',
          700: '#a35949',
          800: '#864a3f',
          900: '#6e4038',
        },
        champagne: {
          50: '#fbfaf7',
          100: '#f5f2ea',
          200: '#ebe5d5',
          300: '#ddd3b8',
          400: '#ccbc96',
          500: '#bea67a',
          600: '#b0916a',
          700: '#927658',
          800: '#77614b',
          900: '#625040',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}

