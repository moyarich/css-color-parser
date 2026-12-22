import "./DesignTokenExtraction.css";
import { colorKey } from "../../../../apps/playground/src/utils/colorIdentity";
import { OutputPanel } from "../../../../apps/playground/src/components/OutputPanel";
import { ColorPalette } from "../../../../apps/playground/src/components/ColorPalette";
import { SourceInput } from "../../../../apps/playground/src/components/SourceInput";
import { useMemo, useState } from "react";
import { formatCssColor, extractCssColors, type RgbaColor } from "@moyarich/css-color-parser";

const initialSource = `:root {
  --brand: #635bff;
  --brand-alias: rgb(99 91 255);
  --brand-muted: color-mix(in srgb, #635bff 35%, white);
  --surface: oklch(98% 0.01 250);
  --text: rebeccapurple;
  --danger: rgb(220 38 38);
}

.card {
  border-color: hwb(210 12% 20%);
}`;

function findCustomProperty(source: string, start: number) {
  const before = source.slice(0, start);
  const declarationStart =
    Math.max(before.lastIndexOf(";"), before.lastIndexOf("{")) + 1;
  const declarationPrefix = before.slice(declarationStart);
  const match = declarationPrefix.match(/(--[\w-]+)\s*:\s*[^;]*$/);

  return match?.[1] ?? null;
}

export default function DesignTokenExtraction() {
  const [source, setSource] = useState(initialSource);

  const { palette, generatedCss } = useMemo(() => {
    const groups = new Map<
      string,
      {
        color: RgbaColor;
        format: string;
        values: Set<string>;
        names: Set<string>;
      }
    >();

    for (const match of extractCssColors(source)) {
      const key = colorKey(match.color);
      const group = groups.get(key) ?? {
        color: match.color,
        format: match.format,
        values: new Set<string>(),
        names: new Set<string>(),
      };

      group.values.add(match.value);

      const name = findCustomProperty(source, match.start);
      if (name) group.names.add(name);

      groups.set(key, group);
    }

    const palette = [...groups.values()].map((group, index) => ({
      ...group,
      names: [...group.names],
      values: [...group.values],
      normalized: formatCssColor(group.color),
      fallbackName: `--color-${index + 1}`,
    }));

    const declarations = palette.flatMap((item) => {
      const names = item.names.length ? item.names : [item.fallbackName];

      return names.map((name) => `  ${name}: ${item.normalized};`);
    });

    return {
      palette,
      generatedCss: [":root {", ...declarations, "}"].join("\n"),
    };
  }, [source]);

  return (
    <div className="usage-example">
      <SourceInput label="Stylesheet or :root block" value={source} onChange={setSource} />

      <div className="palette-summary">
        <strong>{palette.length} unique colors</strong>
        <span>Equivalent syntaxes are grouped by resolved RGBA.</span>
      </div>

      <ColorPalette items={palette.map((item) => ({
        id: colorKey(item.color),
        color: item.color,
        content: (
          <>
            <strong>{item.names.length ? item.names.join(", ") : item.fallbackName}</strong>
            <code>{item.normalized}</code>
            <span>{item.format} · {item.values.join(" · ")}</span>
          </>
        ),
      }))} />

      <OutputPanel label="Generated normalized theme CSS">{generatedCss}</OutputPanel>
    </div>
  );
}
