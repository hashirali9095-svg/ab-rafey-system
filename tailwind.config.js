/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        slate900: '#0F172A',
        white: '#FFFFFF',
        gray50: '#F8FAFC',
        border: '#E2E8F0',
        cobalt: '#1E40AF',
        steel: '#0369A1',
      },
    },
  },
  plugins: [],
};
