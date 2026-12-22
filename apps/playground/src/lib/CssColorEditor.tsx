import { lazy, Suspense, type ComponentProps } from "react";
import { CssColorEditor as Editor } from "@moyarich/css-color-parser-monaco";

const EditorWithRuntime = lazy(async () => {
  await import("./monaco");
  return { default: Editor };
});

/** Load local Monaco before mounting the existing color-aware editor. */
export function CssColorEditor(props: ComponentProps<typeof Editor>) {
  return (
    <Suspense
      fallback={
        <div role="status" style={{ height: props.height }}>
          Loading editor…
        </div>
      }
    >
      <EditorWithRuntime {...props} />
    </Suspense>
  );
}
