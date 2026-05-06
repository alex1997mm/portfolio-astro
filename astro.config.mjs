// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://alexmorales.dev',
  server: {
    port: 4321,
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
