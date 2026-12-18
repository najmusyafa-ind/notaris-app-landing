import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://suasanadeveloper.com',
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()]
  }
});
