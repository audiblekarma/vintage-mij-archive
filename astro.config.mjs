// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  output: "static",
  // Current live host. Switch to https://vintagemijarchive.com after the custom domain is attached.
  site: "https://vintage-mij-archive.audiblekarma.workers.dev",
  compressHTML: true,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
