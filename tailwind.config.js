/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          sky: '#0284C7',
          skyDark: '#0369A1',
          skyLight: '#E0F2FE',
          emerald: '#10B981',
          emeraldDark: '#059669',
          amber: '#F59E0B',
          amberDark: '#D97706',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(2, 132, 199, 0.06), 0 2px 8px -2px rgba(15, 23, 42, 0.04)',
        cardHover: '0 16px 32px -4px rgba(2, 132, 199, 0.14), 0 6px 14px -3px rgba(15, 23, 42, 0.06)',
      },
    },
  },
  plugins: [],
};
