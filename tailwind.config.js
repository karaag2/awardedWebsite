/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        fontFamily: {
          zentry: ['zentry', 'sans-serif'],
          general: ['general', 'sans-serif'],
          'circular-web': ['circular-web', 'sans-serif'],
          'rober-medium': ['robert-medium', 'sans-serif'],
          'rober-regular': ['robert-regular', 'sans-serif'],
        },
      },
    },
    plugins: [],
  }
  