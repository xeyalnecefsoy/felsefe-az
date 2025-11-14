import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf6f1',
          100: '#efe6da',
          200: '#ddc9b0',
          300: '#c8a77f',
          400: '#b48857',
          500: '#976a3a',
          600: '#7b532e',
          700: '#624225',
          800: '#503721',
          900: '#3e2f1c'
        },
        surface: '#1c1712',
        accent: '#b68c5a'
      },
      boxShadow: {
        soft: '0 2px 10px rgba(0,0,0,0.06)'
      },
      borderRadius: {
        xl: '1rem'
      }
    },
  },
  plugins: [typography],
};

export default config;
