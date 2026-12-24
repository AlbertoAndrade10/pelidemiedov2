// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import netlify from "@astrojs/netlify";

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: netlify(),
  vite: {
      plugins: [tailwindcss()],
      server: {
        watch: {
          ignored: ["**/.netlify/**", "**/dist/**"],
        },
      },
  },
  integrations: [icon()],
  devToolbar: { enabled: false },
});