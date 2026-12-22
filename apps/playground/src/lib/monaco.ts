import { configureReactWorkers, monaco } from "@moyarich/moyaforge-monaco/workers/configureReactWorkers";
import parserTypes from "../../../../packages/css-color-parser/dist/index.d.ts?raw";

configureReactWorkers({
  typescript: {
    declarationLibraries: {
      "file:///types/css-color-parser.d.ts":
        'declare module "@moyarich/css-color-parser" {\n' + parserTypes + "\n}",
    },
  },
});

export { monaco };
