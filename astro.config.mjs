// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://yourname.pages.dev',
  compress: true,
  headers: {
    '/*': {
      'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
    },
  },
});