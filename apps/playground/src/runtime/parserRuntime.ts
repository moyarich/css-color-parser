import type { ComponentProps } from "react";
import type { RuntimeProvider } from "@moyarich/moyaforge-ui/components/RuntimeProvider";
import parserModule from "virtual:css-color-parser-source";

type CodeRuntime = ComponentProps<typeof RuntimeProvider>["runtimes"][number];

/** Run editable examples in a bounded VM, not in the playground's browser context. */
export const parserRuntime: CodeRuntime = {
  languages: ["javascript", "js", "mjs", "typescript", "ts"],
  async run({ file, signal, emit }) {
    const [{ getQuickJS }, { transform }] = await Promise.all([
      import("quickjs-emscripten"),
      import("sucrase"),
    ]);
    const QuickJS = await getQuickJS();
    signal.throwIfAborted();
    const source =
      /^(typescript|ts)$/i.test(file.language ?? "") ||
      file.name.endsWith(".ts")
        ? transform(file.value, {
            transforms: ["typescript"],
            disableESTransforms: true,
            filePath: file.name,
          }).code
        : file.value;
    const runtime = QuickJS.newRuntime();
    runtime.setMemoryLimit(32 * 1024 * 1024);
    runtime.setMaxStackSize(512 * 1024);
    const deadline = Date.now() + 1000;
    runtime.setInterruptHandler(() => signal.aborted || Date.now() >= deadline);
    runtime.setModuleLoader((name) =>
      name === "@moyarich/css-color-parser"
        ? parserModule
        : { error: new Error(`Unsupported example import: ${name}`) },
    );

    const vm = runtime.newContext();
    let count = 0;
    try {
      const consoleObject = vm.newObject();
      try {
        for (const method of [
          "log",
          "info",
          "warn",
          "error",
          "debug",
        ] as const) {
          const log = vm.newFunction(method, (...args) => {
            if (++count <= 500 && !signal.aborted) {
              emit({ method, data: args.map((arg) => vm.dump(arg)) });
            }
          });
          try {
            vm.setProp(consoleObject, method, log);
          } finally {
            log.dispose();
          }
        }
        vm.setProp(vm.global, "console", consoleObject);
      } finally {
        consoleObject.dispose();
      }
      vm.unwrapResult(
        vm.evalCode(source, file.name, { type: "module" }),
      ).dispose();
      vm.unwrapResult(runtime.executePendingJobs(1000));
      signal.throwIfAborted();
      if (Date.now() >= deadline)
        throw new Error("Execution time limit exceeded");
    } finally {
      vm.dispose();
      runtime.dispose();
    }
  },
};
