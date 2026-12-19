import { configureReactWorkers } from "@moyarich/moyaforge-monaco/workers/configureReactWorkers";
import parserDeclarations from "../../../../packages/css-color-parser/dist/index.d.ts?raw";

configureReactWorkers({
  typescript: {
    declarationLibraries: {
      "file:///node_modules/@moyarich/css-color-parser/index.d.ts":
        parserDeclarations,
    },
  },
});
