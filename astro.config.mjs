import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://kuraryu405.github.io',
  base: '/soundgarden-web',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
