/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // 👈 Add this line
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'portfolio': {
          bg: '#0b0b0b',
          card: '#121212',
          inner: '#181818',
          terminal: '#080808',
          main: '#ffffff',
          muted: '#8e8e8e',
          darker: '#555555',
          border: '#222222',
          subtle: '#1a1a1a',
          
          // 👇 Add light mode variant alternatives here
          'light-bg': '#f9f9f9',
          'light-card': '#ffffff',
          'light-inner': '#f1f1f1',
          'light-border': '#e5e5e5',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"SF Pro Display"', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"SF Mono"', 'SFMono-Regular', 'Consolas', '"Liberation Mono"', 'Menlo', 'Courier', 'monospace'],
      }
    },
  },
  plugins: [],
}