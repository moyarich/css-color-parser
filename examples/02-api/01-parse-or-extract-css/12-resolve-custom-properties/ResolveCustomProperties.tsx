import "./ResolveCustomProperties.css";
import { OutputPanel } from "../../../../apps/playground/src/components/OutputPanel";
import { SourceInput } from "../../../../apps/playground/src/components/SourceInput";
import { useMemo, useState } from "react";
import { formatCssColor, parseCssColor } from "@moyarich/css-color-parser";

const initialSource = `:root {
  --brand: oklch(60% 0.15 250);
  --accent: rebeccapurple;
  --surface: var(--brand);
}

.toy {
  color: var(--brand);
  border-color: var(--accent);
  background: var(--surface);
}

.unknown {
  color: var(--missing);
}`;

function collectCustomProperties(source: string) {
  const declarations = new Map<string, string>();

  for (const match of source.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+)\s*;/g)) {
    const [, name, value] = match;
    if (name && value) declarations.set(name, value.trim());
  }

  return declarations;
}

export default function ResolveCustomProperties() {
  const [source, setSource] = useState(initialSource);

  const result = useMemo(() => {
    const declarations = collectCustomProperties(source);
    const customProperties = Object.fromEntries(declarations);
    const resolved = new Map<string, string>();

    for (const name of declarations.keys()) {
      const parsed = parseCssColor(`var(${name})`, { customProperties });
      if (parsed) resolved.set(name, formatCssColor(parsed.color));
    }

    const output = source.replace(
      /var\((--[\w-]+)\)/g,
      (fullMatch, name: string) => resolved.get(name) ?? fullMatch,
    );

    return {
      output,
      resolved: [...resolved.entries()],
    };
  }, [source]);

  return (
    <div className="usage-example">
      <SourceInput label="CSS source" value={source} onChange={setSource} />

      <div className="resolved-properties">
        {result.resolved.map(([name, value]) => (
          <div className="resolved-property-row" key={name}>
            <code>{name}</code>
            <span>→</span>
            <code>{value}</code>
          </div>
        ))}
      </div>

      <OutputPanel label="CSS with resolvable variables inlined">{result.output}</OutputPanel>
    </div>
  );
}
