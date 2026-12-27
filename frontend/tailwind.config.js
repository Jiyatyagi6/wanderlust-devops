/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors');
const defaultTheme = require('tailwindcss/defaultTheme');

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // The old blue-grey (slate) becomes a neutral grey everywhere
        slate: colors.zinc,
        dark: {
          DEFAULT: colors.zinc[900],
          primary: colors.zinc[50],
          secondary: colors.zinc[300],
          tertiary: colors.zinc[400],
          card: colors.zinc[800],
          title: colors.zinc[50],
          description: colors.zinc[400],
          info: colors.zinc[400],
        },
        light: {
          DEFAULT: colors.zinc[50],
          primary: colors.zinc[900],
          secondary: colors.zinc[600],
          tertiary: colors.zinc[500],
          title: colors.zinc[900],
          description: colors.zinc[700],
          info: colors.zinc[600],
        },
        'light-theme-background': '#fed7aa',
        'light-theme-foreground': '#f97316',
        'dark-theme-background': '#3f3f46',
        'dark-theme-foreground': '#fb923c',
      },
      fontFamily: {
        sans: ['Poppins', ...defaultTheme.fontFamily.sans],
        display: ['"DM Serif Display"', ...defaultTheme.fontFamily.serif],
      },
    },
  },
  plugins: [],
};
