// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        // Define a custom primary color using a light green shade
        'primary-green': {
          100: '#D9F8E7', // Very light background
          500: '#4CAF50', // Medium shade for buttons/accents
          700: ' #388E3C', // Darker shade for hover/focus
          900: '#1B5E20', // Dark text/headers
        },
      },
      // You can also change the default font for better aesthetics
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

