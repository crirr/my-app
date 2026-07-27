const primeui = require('@primeng/tailwindcss-plugin');

/** @type {import('tailwindcss').Config} */
module.exports = {
    
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {},
  },
  
  plugins: [primeui]
};
