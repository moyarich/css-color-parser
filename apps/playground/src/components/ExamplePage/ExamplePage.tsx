import "./ExamplePage.css";
import { type ReactNode } from "react";
import { type CodeExampleFile } from "../CodeExample/CodeExample";

import { ExampleSource } from "../ExampleSource/ExampleSource";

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
        <ExampleSource
          source={source}
          files={files}
          ariaLabel={`${title} source`}
        />
      </div>
    </>
  );
}
