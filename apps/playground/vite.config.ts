import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import { createMdxOptions } from "@moyarich/moyaforge-mdx";
import { defineConfig, type Plugin } from "vite";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { monacoReactTypesPlugin } from "@moyarich/moyaforge-monaco/vite/monacoReactTypesPlugin";

const parserModuleId = "virtual:css-color-parser-source";

// Bundle the workspace parser and its dependencies as a self-contained ES module
// for QuickJS; only this module is available to edited programs.
function parserSourcePlugin(): Plugin {
  return {
    name: "css-color-parser:example-source",
    resolveId(id) {
      if (id === parserModuleId) return "\0" + id;
    },
    async load(id) {
      if (id !== "\0" + parserModuleId) return;
      const result = await build({
        entryPoints: [
          fileURLToPath(
            new URL(
              "../../packages/css-color-parser/src/index.ts",
              import.meta.url,
            ),
          ),
        ],
        bundle: true,
        platform: "browser",
        format: "esm",
        target: "es2020",
        write: false,
        metafile: true,
      });
      for (const input of Object.keys(result.metafile.inputs))
        this.addWatchFile(input);
      return `export default ${JSON.stringify(result.outputFiles[0].text)};`;
    },
  };
}

export default defineConfig(({ command, isPreview }) => ({
  base: command === "serve" && !isPreview ? "/" : "/css-color-parser/",
  plugins: [
    monacoReactTypesPlugin(fileURLToPath(new URL(".", import.meta.url))),
    parserSourcePlugin(),
    {
      ...mdx(
        createMdxOptions({
          exportFrontmatter: true,
          componentMappings: {
            "preview-code-editor": {
              component: "PreviewCodeEditor",
              titleProp: "title",
              editableCode: true,
            },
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
}));
