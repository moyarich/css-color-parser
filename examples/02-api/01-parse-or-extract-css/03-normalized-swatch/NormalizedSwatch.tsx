import "./NormalizedSwatch.css";
import { ColorSwatch } from "../../../../apps/playground/src/components/ColorSwatch";
import { ColorInput } from "../../../../apps/playground/src/components/ColorInput";
import { useState } from "react";
import { formatCssColor, parseCssColor } from "@moyarich/css-color-parser";

export default function NormalizedSwatch() {
  const [value, setValue] = useState("oklch(60% 0.15 250)");
  const parsed = parseCssColor(value);

  const normalized = parsed ? formatCssColor(parsed.color) : null;

  return (
    <div className="usage-example">
      <ColorInput label="CSS color" value={value} onChange={setValue} />

      <div className="swatch-result">
        <ColorSwatch color={parsed?.color ?? null} variant="preview" label={normalized ? `Preview of ${normalized}` : "Invalid color"} />
        <div>
          <strong>{parsed ? "Resolved color" : "Not resolved"}</strong>
          {parsed ? (
            <>
              <code>{normalized}</code>
              <span>{parsed.format}</span>
            </>
          ) : (
            <span>Enter a supported CSS color value.</span>
          )}
        </div>
      </div>
    </div>
  );
}
