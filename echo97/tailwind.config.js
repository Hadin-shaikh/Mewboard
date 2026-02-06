/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary palette - calming, familiar tones
        'echo-primary': '#4A90A4',
        'echo-secondary': '#F4A460',
        'echo-warm': '#FFF8F0',
        'echo-warmCard': '#FFFAF5',
        'echo-text': '#2C3E50',
        'echo-emergency': '#E74C3C',
        
        // Extended palette for dementia care
        'echo-success': '#52C17A',
        'echo-successLight': '#E8F8ED',
        'echo-cardBg': '#FFFFFF',
        'echo-textMuted': '#5A6C7D',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      // Expanded spacing for generous breathing room
      spacing: {
        '18': '4.5rem',   // 72px
        '22': '5.5rem',   // 88px
      },
      // Larger typography scale for readability
      fontSize: {
        '2xl': '1.75rem',  // 28px
        '3xl': '2rem',     // 32px
        '4xl': '2.5rem',   // 40px
      },
      // Gentle transitions for reassurance
      transitionDuration: {
        '400': '400ms',
      },
      transitionTimingFunction: {
        'gentle': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'bounce-gentle': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      // Larger minimum touch targets
      minWidth: {
        'touch': '3rem',  // 48px minimum
      },
      minHeight: {
        'touch': '3rem',  // 48px minimum
      },
    },
  },
  plugins: [],
}