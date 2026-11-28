import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#ff0050',
        secondary: '#00f2ea',
        dark: '#0f172a',
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
      boxShadow: {
        soft: '0 30px 80px rgba(15, 23, 42, 0.2)',
      },
    },
  },
  plugins: [],
}
