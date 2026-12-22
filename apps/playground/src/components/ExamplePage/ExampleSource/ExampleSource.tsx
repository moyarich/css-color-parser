import { useState } from "react";
import { CodeExample, type CodeExampleFile } from "../../CodeExample/CodeExample";
import "./ExampleSource.css";

export interface ExampleSourceProps {
  source?: string;
  files?: readonly CodeExampleFile[];
  ariaLabel: string;
}

export function ExampleSource({ source, files, ariaLabel }: ExampleSourceProps) {
  const [showCode, setShowCode] = useState(false);

  return (
    <div className={`example-source${showCode ? " is-expanded" : ""}`}>
      <CodeExample
        value={source}
        files={files}
        ariaLabel={ariaLabel}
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
  );
}
