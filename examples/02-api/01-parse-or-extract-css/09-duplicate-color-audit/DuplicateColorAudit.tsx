import "./DuplicateColorAudit.css";
import { colorKey } from "../../../../apps/playground/src/utils/colorIdentity";
import { ColorPalette } from "../../../../apps/playground/src/components/ColorPalette";
import { SourceInput } from "../../../../apps/playground/src/components/SourceInput";
import { useMemo, useState } from "react";
import { extractCssColors } from "@moyarich/css-color-parser";

const initialSource = `:root {
  --brand: #663399;
  --brand-name: rebeccapurple;
  --brand-rgb: rgb(102 51 153);
  --white-a: #fff;
  --white-b: rgb(255 255 255);
  --accent: #06c;
}`;

export default function DuplicateColorAudit() {
  const [source, setSource] = useState(initialSource);

  const groups = useMemo(() => {
    const grouped = new Map<string, ReturnType<typeof extractCssColors>>();

    for (const match of extractCssColors(source)) {
      const key = colorKey(match.color);
      const entries = grouped.get(key) ?? [];
      entries.push(match);
      grouped.set(key, entries);
    }

    return [...grouped.entries()]
      .filter(([, entries]) => entries.length > 1)
      .map(([key, entries]) => ({ key, entries }));
  }, [source]);

  return (
    <div className="usage-example">
      <SourceInput label="CSS source" value={source} onChange={setSource} />

      {groups.length ? (
        <ColorPalette variant="list" items={groups.map(({ key, entries }) => ({
          id: key,
          color: entries[0]!.color,
          content: (
            <>
              <strong>{entries.length} syntaxes resolve to one color</strong>
              <div className="duplicate-values">
                {entries.map((entry) => (
                  <code key={`${entry.start}-${entry.end}`}>{entry.value}</code>
                ))}
              </div>
            </>
          ),
        }))} />
      ) : (
        <p className="usage-message">No duplicate resolved colors found.</p>
      )}
    </div>
  );
}
