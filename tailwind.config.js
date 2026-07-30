/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#1e293b',
        canvas: '#f8fafc',
      },
      maxWidth: {
        content: '1120px',
      },
    },
  },
  plugins: [],
}
