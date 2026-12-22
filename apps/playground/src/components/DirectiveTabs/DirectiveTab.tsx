import type { ReactNode } from "react";

export interface DirectiveTabProps {
  label: string;
  children: ReactNode;
}

/** A single authored tab in a Markdown tabs directive. */
export function DirectiveTab({ children }: DirectiveTabProps) {
  return <>{children}</>;
}
