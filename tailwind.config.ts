/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        green: { brand: '#7AB648' },
        blue:  { brand: '#2D4FA3' },
        purple:{ brand: '#8B5EA4' },
        ice:   { brand: '#A8CCE0' },
        dark:  '#0D0D1A',
      },
    },
  },
  plugins: [],
};

