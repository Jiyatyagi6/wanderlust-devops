/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme');

// ---------------------------------------------------------------
// All website colours live here. Change a palette, and the whole
// site follows. (The browser-tab icon is separate: app-icon.svg)
// ---------------------------------------------------------------

// Aubergine: backgrounds, glass and text
const night = {
  50: '#faf7fb',
  100: '#f1eaf4',
  200: '#e2d6e8',
  300: '#c9b6d3',
  400: '#ab93b9',
  500: '#846a94',
  600: '#654d75',
  700: '#4a3558',
  800: '#33223f',
  900: '#241630',
  950: '#170c20',
};

// Coral: buttons, titles and light
const coral = {
  50: '#fff3f1',
  100: '#ffe2de',
  200: '#ffc9c2',
  300: '#ffa399',
  400: '#ff8377',
  500: '#ff6b5e',
  600: '#ed4a3c',
  700: '#b32d20',
  800: '#982c21',
  900: '#7c2a22',
  950: '#440f0b',
};

// Pistachio lime: small highlights only
const spark = {
  200: '#e5f9b4',
  300: '#d6f58d',
  400: '#c8f169',
  500: '#a9d63f',
  700: '#4f6b12',
  800: '#3d5210',
};

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        night,
        coral,
        spark,
        dark: {
          DEFAULT: night[900],
          primary: night[50],
          secondary: night[300],
          tertiary: night[400],
          card: night[800],
          title: night[50],
          description: night[300],
          info: night[300],
        },
        light: {
          DEFAULT: night[50],
          primary: night[900],
          secondary: night[600],
          tertiary: night[500],
          title: night[900],
          description: night[700],
          info: night[600],
        },
        'light-theme-background': coral[200],
        'light-theme-foreground': coral[500],
        'dark-theme-background': night[700],
        'dark-theme-foreground': spark[400],
      },
      fontFamily: {
        sans: ['Poppins', ...defaultTheme.fontFamily.sans],
        display: ['"DM Serif Display"', ...defaultTheme.fontFamily.serif],
      },
    },
  },
  plugins: [],
};
