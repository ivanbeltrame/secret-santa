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
        shortcuts: [
          {
            name: "Home page",
            url: "/",
            description: "Genera le coppie per il vostro Secret Santa.",
            icons: [
              {
                src: "/pwa-192x192.png",
                sizes: "192x192",
                type: "image/png",
                purpose: "any",
              },
            ],
          },
        ],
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
            purpose: "any",
          },
        ],
        screenshots: [
          {
            src: "/img/screenshots/mobile/home.jpg",
            sizes: "1080x2400",
            type: "image/jpeg",
            form_factor: "narrow",
            label: "Home page",
          },
          {
            src: "/img/screenshots/mobile/home_names.jpg",
            sizes: "1080x2400",
            type: "image/jpeg",
            form_factor: "narrow",
            label: "Home page con i nomi dei partecipanti",
          },
          {
            src: "/img/screenshots/mobile/phase1.jpg",
            sizes: "1080x2400",
            type: "image/jpeg",
            form_factor: "narrow",
            label: "Schermata per il Secret Santa",
          },
          {
            src: "/img/screenshots/mobile/phase2.jpg",
            sizes: "1080x2400",
            type: "image/jpeg",
            form_factor: "narrow",
            label: "Schermata della tua persona",
          },
          {
            src: "/img/screenshots/mobile/final.jpg",
            sizes: "1080x2400",
            type: "image/jpeg",
            form_factor: "narrow",
            label: "Schermata finale",
          },
          {
            src: "/img/screenshots/desktop/home.png",
            sizes: "1750x875",
            type: "image/png",
            form_factor: "wide",
            label: "Home page",
          },
          {
            src: "/img/screenshots/desktop/home_names.png",
            sizes: "1750x875",
            type: "image/png",
            form_factor: "wide",
            label: "Home page con i nomi dei partecipanti",
          },
          {
            src: "/img/screenshots/desktop/phase1.png",
            sizes: "1750x875",
            type: "image/png",
            form_factor: "wide",
            label: "Schermata per il Secret Santa",
          },
          {
            src: "/img/screenshots/desktop/phase2.png",
            sizes: "1750x875",
            type: "image/png",
            form_factor: "wide",
            label: "Schermata della tua persona",
          },
          {
            src: "/img/screenshots/desktop/final.png",
            sizes: "1750x875",
            type: "image/png",
            form_factor: "wide",
            label: "Schermata finale",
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
