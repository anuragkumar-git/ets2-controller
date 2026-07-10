import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import basicSsl from "@vitejs/plugin-basic-ssl";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  // build: {

  //   outDir: "../controller-backend/client",

  //   emptyOutDir: true

  // },
  plugins: [
    react(),
    tailwindcss(),
    // basicSsl(),

    VitePWA({
      registerType: "autoUpdate",
      devOptions: {
        enabled: true
      },

      includeAssets: [
        "icons/icon-192.png",
        "icons/icon-512.png"
      ],

      manifest: {
        name: "ETS2 Mobile Cockpit",
        short_name: "ETS2 Cockpit",

        description:
          "Professional ETS2 Mobile Dashboard & Controller",

        theme_color: "#020617",
        background_color: "#020617",

        display: "fullscreen",

        orientation: "landscape",

        start_url: "/",

        icons: [
          {
            src: "icons/icon-192.png",
            sizes: "192x192",
            type: "image/png"
          },

          {
            src: "icons/icon-512.png",
            sizes: "512x512",
            type: "image/png"
          },

          {
            src: "icons/maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ]
      },

      workbox: {
        // globPatterns: [
        //   "**/*.{js,css,html,png,svg,ico}"
        // ]
      }
    })
  ],

  server: {
    host: "0.0.0.0",
    port: 5173
  }
});