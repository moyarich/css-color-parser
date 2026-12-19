import type { ReactNode } from "react";
import { PreviewCode } from "@moyarich/moyaforge-ui/components/PreviewCode";

export function ExamplePage({
  eyebrow,
  title,
  description,
  source,
  files,
  preview,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  source?: string;
  files?: readonly { name: string; value: string; language?: string }[];
  toc?: boolean;
  preview?: ReactNode;
  children: ReactNode;
}) {
  const sourceFiles = files?.length
    ? files.map(({ name, value, language }) => ({
        label: name,
        code: value,
        language,
      }))
    : [{ label: "example.tsx", code: source ?? "", language: "tsx" }];

  return (
    <>
      <div className="example-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="section-description">{description}</p>
      </div>

      {preview && <div className="example-details">{children}</div>}

      <PreviewCode title="Interactive preview" files={sourceFiles}>
        <div className="example-preview">{preview ?? children}</div>
      </PreviewCode>
    </>
  );
}
