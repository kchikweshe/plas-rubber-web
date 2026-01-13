module.exports = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}", "./src/pages/**/*.{ts,tsx}"],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        // PlasRubber brand colors - Green, Orange, White
        plas: {
          // Dark backgrounds with subtle green tint
          darker: '#0A0D0A',
          dark: '#121614',
          darkGreen: '#1A2420',
          // Green shades from logo
          green: {
            900: '#0D3D1F',
            800: '#105D2C',
            700: '#137D39',
            600: '#1A9D4A',
            500: '#2DB55D', // Primary PlasRubber green
            400: '#4BC978',
            300: '#6FDB94',
            200: '#9AE7B5',
            100: '#C6F3D5',
          },
          // Orange shades from logo
          orange: {
            900: '#6B3410',
            800: '#8B4513',
            700: '#B45A1A',
            600: '#D67020',
            500: '#F57C00', // Primary PlasRubber orange
            400: '#FF9529',
            300: '#FFAD52',
            200: '#FFC57A',
            100: '#FFDDA8',
          },
          // Gray scale for UI elements
          gray: {
            900: '#1A1F1D',
            800: '#232927',
            700: '#2D3532',
            600: '#3F4945',
            500: '#5A635F',
            400: '#78847F',
            300: '#99A39F',
            200: '#BCC4C0',
            100: '#E0E6E3',
          },
          // White with subtle tint
          white: '#FAFBFA',
          cream: '#F5F7F5',
          // Status colors
          success: '#2DB55D',
          warning: '#F57C00',
          error: '#DC2626',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      boxShadow: {
        'green': '0 8px 32px rgba(45, 181, 93, 0.15)',
        'green-lg': '0 16px 48px rgba(45, 181, 93, 0.2)',
        'orange': '0 8px 32px rgba(245, 124, 0, 0.15)',
        'orange-lg': '0 16px 48px rgba(245, 124, 0, 0.2)',
        'dark': '0 4px 16px rgba(0, 0, 0, 0.5)',
        'dark-lg': '0 8px 32px rgba(0, 0, 0, 0.6)',
        'glow-green': '0 0 20px rgba(45, 181, 93, 0.3), 0 0 40px rgba(45, 181, 93, 0.1)',
        'glow-orange': '0 0 20px rgba(245, 124, 0, 0.3), 0 0 40px rgba(245, 124, 0, 0.1)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #2DB55D 0%, #F57C00 100%)',
        'green-gradient': 'linear-gradient(135deg, #137D39 0%, #2DB55D 100%)',
        'orange-gradient': 'linear-gradient(135deg, #D67020 0%, #F57C00 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0A0D0A 0%, #121614 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(18, 22, 20, 0.95) 0%, rgba(26, 36, 32, 0.95) 100%)',
      },
      borderRadius: {
        'brand': '0.5rem',
        'brand-lg': '0.75rem',
      },
      backdropBlur: {
        'brand': '12px',
      }
    }
  },
  plugins: []
}
