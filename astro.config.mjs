import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://ririv.github.io',
  base: '/eyo-site/',
  trailingSlash: 'always',
  integrations: [svelte()],
  vite: { plugins: [tailwind()] },
});
