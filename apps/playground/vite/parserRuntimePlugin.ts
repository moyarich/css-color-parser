import { build } from "esbuild";
import { resolve } from "node:path";
import type { Plugin } from "vite";

const moduleId = "virtual:css-color-parser-runtime";
const resolvedId = "\0" + moduleId;

/** Bundle the current workspace parser and its dependencies for the isolated VM. */
export function parserRuntimePlugin(): Plugin {
  const root = resolve(import.meta.dirname, "../../..");
  return {
    name: "css-color-parser-runtime",
    resolveId(id) {
      if (id === moduleId) return resolvedId;
    },
    async load(id) {
      if (id !== resolvedId) return;
      const bundle = await build({
        absWorkingDir: root,
        entryPoints: ["packages/css-color-parser/src/index.ts"],
        bundle: true,
        format: "esm",
        platform: "browser",
        target: "es2022",
        write: false,
        metafile: true,
      });
      for (const input of Object.keys(bundle.metafile.inputs)) {
        this.addWatchFile(resolve(root, input));
      }
      return "export default " + JSON.stringify(bundle.outputFiles[0].text);
    },
  };
}
