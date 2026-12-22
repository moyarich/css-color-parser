import assert from "node:assert/strict";
import { test } from "node:test";
import { createServer } from "vite";
import { parserRuntimePlugin } from "../vite/parserRuntimePlugin.ts";

test("runnable TypeScript can import the current parser, but not host modules", async () => {
  const server = await createServer({
    configFile: false,
    plugins: [parserRuntimePlugin()],
    server: { middlewareMode: true },
    appType: "custom",
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const { typescriptRunner } = await server.ssrLoadModule(
      "/src/components/runners/typescript/TypeScriptRunner.ts",
    );
    const output = [];
    const run = (value) => typescriptRunner.run({
      file: { name: "example.ts", language: "typescript", value },
      signal: new AbortController().signal,
      emit: (event) => output.push(event),
    });
    await run('import { parseNamedColor } from "@moyarich/css-color-parser"; const color = parseNamedColor("red"); console.log(color);');
    assert.equal(output.length, 1);
    assert.deepEqual(output[0].data, [{ red: 255, green: 0, blue: 0, alpha: 1 }]);
    await assert.rejects(run('import fs from "node:fs"; console.log(fs);'), /Unsupported module/);
  } finally {
    await server.close();
  }
});
