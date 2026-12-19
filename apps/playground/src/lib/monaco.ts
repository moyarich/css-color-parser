import { configureReactWorkers } from "@moyarich/moyaforge-monaco/workers/configureReactWorkers";
import parserDeclarations from "../../../../packages/css-color-parser/dist/index.d.ts?raw";
import resolverDeclarations from "../../../../node_modules/@moyarich/css-expand-collapse/dist/index.d.ts?raw";

const parserDeclarationUri = "file:///node_modules/@moyarich/css-color-parser/index.d.ts";
const resolverDeclarationUri = "file:///node_modules/@moyarich/css-expand-collapse/index.d.ts";

configureReactWorkers({
  typescript: {
    // Example models have inmemory:// URIs, so resolve their imports explicitly.
    compilerOptions: {
      paths: {
        "@moyarich/css-color-parser": [parserDeclarationUri],
        "@moyarich/css-expand-collapse": [resolverDeclarationUri],
      },
    },
    declarationLibraries: {
      [parserDeclarationUri]: parserDeclarations,
      [resolverDeclarationUri]: resolverDeclarations,
    },
  },
});
