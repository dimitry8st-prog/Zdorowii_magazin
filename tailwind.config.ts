import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef5fb',
          100: '#d9e9f7',
          200: '#b8d5ee',
          300: '#88b8e1',
          400: '#5195cf',
          500: '#2d73b5',
          600: '#1f5b94',
          700: '#194a79',
          800: '#163f66',
          900: '#123b6d',
        },
        secondary: {
          50: '#eefaf4',
          100: '#d7f2e4',
          200: '#b2e4cc',
          300: '#80cfaa',
          400: '#4db784',
          500: '#2e9b63',
          600: '#247f50',
          700: '#206541',
          800: '#1d5136',
          900: '#19432e',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffead5',
          200: '#fed0aa',
          300: '#fcae74',
          400: '#fa8b3c',
          500: '#f47c20',
          600: '#dd5f10',
          700: '#b8450d',
          800: '#923712',
          900: '#762f12',
        },
      },
      fontFamily: {
        serif: ['PT Serif', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
