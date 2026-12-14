import { defineConfig } from 'tailwindcss';

export default defineConfig({
  content: ['./src/**/*.{js,ts,jsx,tsx,astro}', './public/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        secondary: '#64748b',
      },
    },
  },
  plugins: [],
});