import type { ReactNode } from "react";
import "./OutputPanel.css";

export function OutputPanel({
  label,
  children,
  error = false,
  live = false,
}: {
  label: string;
  children: ReactNode;
  error?: boolean;
  live?: boolean;
}) {
  return (
    <div className="output-panel">
      <div className="output-label">{label}</div>
      <pre className={error ? "result-error" : undefined} aria-live={live ? "polite" : undefined}>
        {children}
      </pre>
    </div>
  );
}
