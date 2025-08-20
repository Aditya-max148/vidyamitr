/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Scan all JS/TS/JSX/TSX files in src
    "./public/index.html",        // Also scan your main HTML
  ],
  theme: {
    extend: {
      colors: {
        // Custom colors
        primary:{
            DEFAULT:"#875bf9"

        } ,   // Example blue
        secondary:{
            DEFAULT:"#ee46bd"
        }  , // Example purple
        accent: "#f59e0b",    // Example amber
      },
      fontFamily: {
        // Custom fonts
        sans: ["Inter", "sans-serif"],
        heading: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),     // Nice form styles
    require("@tailwindcss/typography"),// Better prose text
    require("@tailwindcss/aspect-ratio"), // Aspect ratio utilities
  ],
}
