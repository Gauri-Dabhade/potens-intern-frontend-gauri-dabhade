/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Design tokens — civic-blue + marigold, not the generic AI cream/terracotta pairing
        ink: '#14181F',
        civic: {
          DEFAULT: '#1F3A5F',
          light: '#345580',
          dark: '#132A45'
        },
        marigold: {
          DEFAULT: '#E8A93B',
          dark: '#C98A22'
        },
        success: '#2F6E4F',
        surface: '#FFFFFF',
        bg: '#F7F6F3'
      },
      fontFamily: {
        // System stack on purpose — zero webfont download keeps this fast on Slow-3G
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Noto Sans"',
          '"Noto Sans Devanagari"',
          'sans-serif'
        ]
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,24,31,0.06), 0 4px 12px rgba(20,24,31,0.06)'
      }
    }
  },
  plugins: []
}
