/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366F1',
        'primary-dark': '#4F46E5',
        'primary-light': '#818CF8',
        secondary: '#06B6D4',
        'secondary-dark': '#0891B2',
        'secondary-light': '#22D3EE',
        accent: '#8B5CF6',
        'accent-bright': '#A78BFA',
        'accent-orange': '#F59E0B',
      },
      fontFamily: {
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
