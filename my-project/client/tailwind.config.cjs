const colors = require('tailwindcss/colors')

module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        // Provide `gray` alias mapped to `slate` palette (preserves `bg-gray-*` classes)
        gray: colors.slate,
      }
    },
  },
  plugins: [],
}
