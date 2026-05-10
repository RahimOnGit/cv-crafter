/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        electricIndigo: '#FF6F61',
        slateGray: '#2F3A4F',
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        mytheme: {
          "primary": "#FF6F61",
          "base-100": "#ffffff",
          "neutral": "#2F3A4F",
          "accent": "#6C5CE7",
        },
      },
    ],
    styled: true,
    base: true,
    utils: true,
    logs: false,
  },
};