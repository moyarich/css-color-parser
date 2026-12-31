import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import { defineConfig } from "vite";
import { monacoReactTypesPlugin } from "@moyarich/moyaforge-monaco/vite/monacoReactTypesPlugin";
import { mdxOptions } from "./src/mdx/options.js";
import { parserRuntimePlugin } from "./vite/parserRuntimePlugin.js";

export default defineConfig({
  base: "/",
  resolve: {
    alias: {
      "@": "/src",
    },
  },
  plugins: [
    monacoReactTypesPlugin(import.meta.dirname),
    parserRuntimePlugin(),
    mdx(mdxOptions),
    react(),
  ],
});
