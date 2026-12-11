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
      includeAssets: ["favicon.png", "pwa-192x192.png", "pwa-512x512.png"],
      manifest: {
        name: "Secret Santa",
        short_name: "Secret Santa",
        description: "Passa il telefono per scoprire il tuo Secret Santa",
        theme_color: "#ffffff",
        background_color: "#F4D6D6",
        display: "standalone",
        lang: "it",
        scope: "/",
        id: ".",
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
          {
            src: "maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      generateSW: {
        globPatterns: ["**/*.{js,css,ico,png,svg,webmanifest}"],

        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === "navigate",
            handler: "NetworkFirst",
            options: {
              cacheName: "pages",
              plugins: [
                {
                  cacheWillUpdate: async ({ response }) => {
                    return response.status === 200 ? response : null;
                  },
                },
              ],
            },
          },
        ],
      },
    }),
  ],
});
