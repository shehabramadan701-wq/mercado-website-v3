/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // 🎨 ink = الخلفية، paper = الكلام (القيم في src/index.css)
      colors: {
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          800: 'rgb(var(--ink-800) / <alpha-value>)',
          700: 'rgb(var(--ink-700) / <alpha-value>)',
          600: 'rgb(var(--ink-600) / <alpha-value>)',
        },
        paper: {
          DEFAULT: 'rgb(var(--paper) / <alpha-value>)',
          200: 'rgb(var(--paper-200) / <alpha-value>)',
        },
        night: { DEFAULT: '#101519', 800: '#161D23' },
        // 💗 البينك و 🩵 الزيتي — من كارت الشركة بالظبط، شغالين مع بعض في كل حتة
        brand: {
          pink: { DEFAULT: '#EC2987', deep: '#BF2061', dark: '#6E1240', soft: '#F79CC6' },
          teal: { DEFAULT: '#1496A2', deep: '#0B7480', dark: '#0A3D47', soft: '#7FCED6' },
          gray: '#8B8E98',
        },
      },
      fontFamily: {
        sans: ['Alexandria', 'system-ui', 'sans-serif'],
        display: ['Alexandria', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        // التدرّج الرسمي: بينك ← زيتي
        duo: 'linear-gradient(110deg, #EC2987 0%, #9B3B90 48%, #1496A2 100%)',
      },
    },
  },
  plugins: [],
};
