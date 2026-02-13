// tailwind.config.js

// Import theme using require(), which is now compatible with theme.js's module.exports
const { colors, fonts } = require('./theme/theme');

module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Map custom names to the colors object
        primary: colors.primary,
        secondary: colors.secondary,
        accent: colors.accent,
        background: colors.background,
        textPrimary: colors.textPrimary,
        textSecondary: colors.textSecondary,
      },
      fontFamily: {
        // Map custom names to the fonts object
        primary: [fonts.primary],
        secondary: [fonts.secondary],
      },
    },
  },
  plugins: [],
}