/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#f6f3ee',
        ink: '#101114',
        accent: '#7c5cff',
        accentDeep: '#6647f0',
        night: '#090b11',
        slateGlass: '#111827',
        pearl: '#fffcf7',
        sand: '#e7dfd2',
        mist: '#d6dde7',
        champagne: '#e7d0b4'
      },
      fontFamily: {
        sans: ['"Manrope"', 'sans-serif'],
        display: ['"Fraunces"', 'serif']
      },
      boxShadow: {
        soft: '0 24px 80px rgba(16, 17, 20, 0.08)',
        glow: '0 30px 90px rgba(124, 92, 255, 0.20)',
        panel: '0 16px 40px rgba(15, 23, 42, 0.08)'
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at top left, rgba(124, 92, 255, 0.22), transparent 34%), radial-gradient(circle at bottom right, rgba(231, 208, 180, 0.45), transparent 30%), linear-gradient(135deg, rgba(255,255,255,0.92), rgba(244,240,234,0.76))',
        aurora:
          'radial-gradient(circle at top, rgba(124,92,255,0.24), transparent 24%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.75), transparent 18%), linear-gradient(135deg, rgba(255,255,255,0.68), rgba(255,255,255,0.18))'
      }
    }
  },
  plugins: []
};
