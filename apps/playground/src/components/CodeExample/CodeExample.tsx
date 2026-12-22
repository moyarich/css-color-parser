import "./CodeExample.css";
import { useMemo, useState } from "react";
import { CopyButton } from "../ui/CopyButton";
import { CssColorEditor } from "../../lib/CssColorEditor";
import type { CssColorEditorFile } from "@moyarich/css-color-parser-monaco";

export type CodeExampleFile = CssColorEditorFile;

export interface CodeExampleProps {
  value?: string;
  files?: readonly CodeExampleFile[];
  ariaLabel: string;
}

export function CodeExample({ value, files, ariaLabel }: CodeExampleProps) {
  const sourceFiles = useMemo<readonly CodeExampleFile[]>(
    () =>
      files?.length
        ? files
        : [{ name: "example.tsx", value: value ?? "", language: "typescript" }],
    [files, value],
  );
  const [activeName, setActiveName] = useState(sourceFiles[0]?.name ?? "");

  const activeFile =
    sourceFiles.find((file) => file.name === activeName) ?? sourceFiles[0];

  return (
    <div className="code-example" role="group" aria-label={ariaLabel}>
      <CopyButton
        className="copy-button"
        value={activeFile?.value}
        disabled={!activeFile}
      />

      <CssColorEditor
        files={sourceFiles}
        activeFile={activeName}
        onActiveFileChange={(name) => setActiveName(name)}
        beforeMount={() => undefined}
        height={Math.max(
          88,
          (activeFile?.value.split("\n").length ?? 3) * 20 + 28,
        )}
        theme="vs"
        options={{
          readOnly: true,
          domReadOnly: true,
          automaticLayout: true,
          minimap: { enabled: false },
          lineNumbers: "on",
          folding: false,
          glyphMargin: false,
          overviewRulerLanes: 0,
          renderLineHighlight: "none",
          scrollBeyondLastLine: false,
          scrollbar: {
            vertical: "hidden",
            horizontal: "auto",
            alwaysConsumeMouseWheel: false,
          },
          wordWrap: "on",
          padding: { top: 14, bottom: 14 },
          fontSize: 13,
          lineHeight: 20,
        }}
      />
    </div>
  );
}
