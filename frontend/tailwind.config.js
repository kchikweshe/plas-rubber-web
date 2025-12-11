module.exports = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}", "./src/pages/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#0F8A3E',
        secondary: '#2A2A2A',
        border: '#E5E5E5',
        cardBg: '#F9F9F9',
        hover: '#0D7533'
      },
      fontFamily: {
        sans: ['Oswald', 'system-ui', '-apple-system', 'sans-serif']
      }
    }
  },
  plugins: []
}
