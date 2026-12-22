import "./mdx/components.css";
import { lazy, Suspense } from "react";
import { ExamplePage } from "./components/ExamplePage/ExamplePage";
import { Card } from "./components/ui/Card";
import { CodeBlock } from "./components/ui/CodeBlock/CodeBlock";
import { CodeGroup, CodeTab } from "./components/ui/CodeGroup";
import { CustomBlock } from "./components/ui/CustomBlock";
import { DirectiveTabs } from "./components/DirectiveTabs/DirectiveTabs";
import { DirectiveTab } from "./components/DirectiveTabs/DirectiveTab";
import type { PreviewProps } from "./components/ui/Preview";
import type { PreviewCodeEditorProps } from "./components/ui/PreviewCodeEditor";
import type { MermaidDiagramProps } from "./components/ui/MermaidDiagram";

const RunnableEditor = lazy(async () => {
  await import("./lib/monaco");
  const { PreviewCodeEditor } = await import("./components/ui/PreviewCodeEditor");
  return { default: PreviewCodeEditor };
});
const PreviewComponent = lazy(() =>
  import("./components/ui/Preview").then(({ Preview }) => ({ default: Preview })),
);
const Diagram = lazy(() =>
  import("./components/ui/MermaidDiagram").then(({ MermaidDiagram }) => ({
    default: MermaidDiagram,
  })),
);

function Preview(props: PreviewProps) {
  return (
    <Suspense fallback={<p role="status">Loading preview…</p>}>
      <PreviewComponent {...props} />
    </Suspense>
  );
}

function PreviewCodeEditor(props: PreviewCodeEditorProps) {
  return (
    <Suspense fallback={<p role="status">Loading editor…</p>}>
      <RunnableEditor {...props} />
    </Suspense>
  );
}

function MermaidDiagram(props: MermaidDiagramProps) {
  return (
    <Suspense fallback={<p role="status">Loading diagram…</p>}>
      <Diagram {...props} />
    </Suspense>
  );
}

export const mdxComponents = {
  ExamplePage,
  Card,
  CodeGroup,
  CodeTab,
  CodeBlock,
  CustomBlock,
  DirectiveTabs,
  DirectiveTab,
  Preview,
  PreviewCodeEditor,
  MermaidDiagram,
  pre: CodeBlock,
};
