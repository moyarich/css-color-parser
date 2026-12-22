import "./ExamplePage.css";
import { useState, type ReactNode } from "react";
import { CodeExample, type CodeExampleFile } from "../CodeExample/CodeExample";

export function ExamplePage({
  eyebrow,
  title,
  description,
  source,
  files,
  preview,
  children,
  showPreviewToolbar = true,
  previewToolbar,
}: {
  eyebrow: string;
  title: string;
  description: string;
  source?: string;
  files?: readonly CodeExampleFile[];
  toc?: boolean;
  preview?: ReactNode;
  children: ReactNode;
  showPreviewToolbar?: boolean;
  previewToolbar?: ReactNode;
}) {
  const [showCode, setShowCode] = useState(false);
  const previewContent = preview ?? children;
  const details = preview ? children : null;

  if (showPreviewToolbar && !previewToolbar) {
    previewToolbar = (
      <span>
        <span className="live-dot" /> Interactive preview
      </span>
    );
  }

  return (
    <>
      <div className="example-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="section-description">{description}</p>
      </div>

      {details && <div className="example-details">{details}</div>}

      <div className="example-demo">
        {showPreviewToolbar && (
          <div className="preview-toolbar">{previewToolbar}</div>
        )}
        <div className="example-preview">{previewContent}</div>
        // sub component ExampleSource
        <div className={`example-source${showCode ? " is-expanded" : ""}`}>
          <CodeExample
            value={source}
            files={files}
            ariaLabel={`${title} source`}
          />
          {!showCode && <div className="source-fade" aria-hidden="true" />}
          <button
            className="view-code-button"
            type="button"
            aria-expanded={showCode}
            onClick={() => setShowCode((value) => !value)}
          >
            {showCode ? "Hide Code" : "View Code"}
          </button>
        </div>
      </div>
    </>
  );
}
