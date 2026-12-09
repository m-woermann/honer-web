import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";

const base = process.env.BASE_PATH || '/';
const site = process.env.SITE_URL;

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  output: 'static',
  base,
  ...(site ? { site } : {}),
  vite: {
    // Configure Vite for handling Three.js imports
    ssr: {
      noExternal: ['three']
    }
  }
});