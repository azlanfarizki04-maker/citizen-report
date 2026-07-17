/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef5f2',
          100: '#d6e8e0',
          200: '#adcfc0',
          300: '#7fb39d',
          400: '#4f9179',
          500: '#2f7a5f', // primary teal — identitas balai desa
          600: '#236049',
          700: '#1c4c3a',
          800: '#173c2f',
          900: '#123024',
        },
        gold: {
          400: '#d8b24c',
          500: '#c9a227', // aksen plakat/segel desa
          600: '#a8841c',
        },
        paper: '#faf7f0', // kertas pengumuman warga
        ink: '#20261f',
        status: {
          pending: '#dc2626',
          pendingBg: '#fee2e2',
          progress: '#d97706',
          progressBg: '#fef3c7',
          resolved: '#16a34a',
          resolvedBg: '#dcfce7',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'dot-grid': 'radial-gradient(circle, rgba(32,38,31,0.08) 1px, transparent 1px)',
      },
      backgroundSize: {
        'dot-grid': '18px 18px',
      },
    },
  },
  plugins: [],
}
