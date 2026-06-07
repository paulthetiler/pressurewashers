/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07111f',
        navy: '#0b1f3a',
        steel: '#163b63',
        bolt: '#facc15',
        mist: '#eef6ff',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(7,17,31,.12)',
      },
    },
  },
  plugins: [],
};
