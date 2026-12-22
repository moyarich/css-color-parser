import { formatCssColor, type ParsedCssColor } from "@moyarich/css-color-parser";
import { ColorSwatch } from "../ColorSwatch";
import "./NormalizedColorPreview.css";

export function NormalizedColorPreview({ parsed }: { parsed: ParsedCssColor | null }) {
  const normalized = parsed ? formatCssColor(parsed.color) : null;

  return (
    <div className="normalized-color-preview">
      <ColorSwatch
        color={parsed?.color ?? null}
        variant="preview"
        label={normalized ? `Preview of ${normalized}` : "Invalid color"}
      />
      <div className="normalized-color-preview__details">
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
  );
}
