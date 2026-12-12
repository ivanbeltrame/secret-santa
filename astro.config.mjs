// @ts-check
import { AstroPWAIntegration } from "@vite-pwa/astro";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://secret-santa.ivanbeltrame.com",
  output: "static",
  trailingSlash: "never",
  build: {
    format: "file",
    assets: "assets",
  },
  integrations: [
    AstroPWAIntegration({
      registerType: "autoUpdate",
      manifest: {
        name: "Secret Santa",
        short_name: "Secret Santa",
        description: "Passa il telefono per scoprire il tuo Secret Santa",
        theme_color: "#F4D6D6",
        background_color: "#F4D6D6",
        display: "standalone",
        lang: "it",
        scope: "/",
        id: ".",
        start_url: "/",
        orientation: "any",
        dir: "ltr",
        categories: ["utilities", "games"],
        icons: [
          {
            src: "pwa-64x64.png",
            sizes: "64x64",
            type: "image/png",
          },
          {
            src: "pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      generateSW: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webmanifest}"],
        globIgnores: ["**/404.html"],
        navigateFallback: null,
      },
    }),
  ],
});
