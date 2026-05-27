module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#38bdf8',
          600: '#0ea5e9',
          700: '#0284c7',
        },
      },
      boxShadow: {
        glow: '0 30px 90px rgba(56, 189, 248, 0.18)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
