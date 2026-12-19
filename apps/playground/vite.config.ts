import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import { createMdxOptions } from "@moyarich/moyaforge-mdx";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/css-color-parser/",
  plugins: [
    {
      ...mdx(
        createMdxOptions({
          exportFrontmatter: true,
          componentMappings: {
            "code-group": {
              component: "CodeGroup",
              childType: "tab",
              childComponent: "CodeTab",
            },
          },
        }),
      ),
      enforce: "pre",
    },
    react({ include: /\.(?:js|jsx|md|mdx|ts|tsx)$/ }),
  ],
});
