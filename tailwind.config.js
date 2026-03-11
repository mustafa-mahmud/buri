/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        gost: ['Ghastly Panic', 'sans-sherif'],
        uDog: ['underdog', 'sans-sherif'],
        love: ['Insanibc', 'sans-sherif'],
      },
    },
  },
  plugins: [],
};
