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
        // 💗 البينك و 🩵 الزيتي — لونين البراند، شغالين مع بعض في كل حتة
        brand: {
          pink: { DEFAULT: '#E2268F', deep: '#A8176A', dark: '#5E123D', soft: '#F59CCB' },
          teal: { DEFAULT: '#22B5AF', deep: '#138A85', dark: '#0B4643', soft: '#9FE3DF' },
          gray: '#8B8E98',
        },
      },
      fontFamily: {
        sans: ['Alexandria', 'system-ui', 'sans-serif'],
        display: ['Alexandria', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        // التدرّج الرسمي: بينك ← زيتي
        duo: 'linear-gradient(110deg, #E2268F 0%, #B4459B 45%, #22B5AF 100%)',
      },
    },
  },
  plugins: [],
};
