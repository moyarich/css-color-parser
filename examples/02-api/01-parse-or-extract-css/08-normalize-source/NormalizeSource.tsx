import { OutputPanel } from "../../../../apps/playground/src/components/OutputPanel";
import { SourceInput } from "../../../../apps/playground/src/components/SourceInput";
import { useMemo, useState } from "react";
import { formatCssColor, extractCssColors } from "@moyarich/css-color-parser";

const initialSource = `.card {
  color: rebeccapurple;
  border-color: #06c;
  background: linear-gradient(oklch(72% 0.16 210), rgb(255 120 80 / 85%));
}`;

export default function NormalizeSource() {
  const [source, setSource] = useState(initialSource);

  const normalized = useMemo(() => {
    const matches = extractCssColors(source);
    let output = source;

    for (const match of [...matches].reverse()) {
      output =
        output.slice(0, match.start) +
        formatCssColor(match.color) +
        output.slice(match.end);
    }

    return { output, count: matches.length };
  }, [source]);

  return (
    <div className="usage-example">
      <SourceInput label="CSS source" value={source} onChange={setSource} />

      <OutputPanel label={`Normalized source · ${normalized.count} replacement${normalized.count === 1 ? "" : "s"}`}>
        {normalized.output}
      </OutputPanel>
    </div>
  );
}
