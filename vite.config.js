// ========================================================
// AXIS ▪︎ VITE CONFIGURATION
// Configures the development server, HTML partials and production build
// ========================================================

import { defineConfig } from "vite";
import injectHTML from "vite-plugin-html-inject";

export default defineConfig({
   // PLUGINS
   plugins: [injectHTML()],

   // PROJECT CONFIGURATION
   base: "/",

   root: ".",

   publicDir: "public",

   // HTML ENTRY POINTS
   input: {
      main: "index.html",
   },

   // DEVELOPMENT SERVER
   server: {
      host: true,
      port: 3000,
      open: true,
   },

   // DEVELOPMENT SOURCEMAPS
   dev: {
      sourcemap: {
         css: true,
      },
   },

   // PRODUCTION BUILD
   build: {
      // Output directory
      outDir: "dist",

      // Clears dist/ before each build
      emptyOutDir: true,

      // Disables production sourcemap generation
      sourcemap: false,

      // Customize the production output structure
      rolldownOptions: {
         output: {
            // JavaScript entry files
            entryFileNames: "js/[name]-[hash].js",

            // Dynamically generated chunks
            chunkFileNames: "js/[name]-[hash].js",

            // Generated assets
            assetFileNames: ({ names }) => {
               // CSS files
               const isCss = names.some((name) => name.endsWith(".css"));

               if (isCss) {
                  return "css/[name]-[hash][extname]";
               }

               // Other generated assets
               return "assets/[name]-[hash][extname]";
            },
         },
      },
   },
});
