import { ColorMatchList } from "../../../../apps/playground/src/components/ColorMatchList";
import { SourceInput } from "../../../../apps/playground/src/components/SourceInput";
import { useMemo, useState } from "react";
import { extractCssColors } from "@moyarich/css-color-parser";

const initialSvg = `<svg viewBox="0 0 120 60">
  <rect width="120" height="60" fill="#0f172a" />
  <circle cx="30" cy="30" r="18" fill="oklch(72% 0.16 210)" />
  <circle cx="72" cy="30" r="18" fill="rebeccapurple" />
  <path d="M92 12 L112 30 L92 48 Z" fill="rgb(255 120 80)" />
</svg>`;

export default function SvgColorInventory() {
  const [source, setSource] = useState(initialSvg);
  const matches = useMemo(() => extractCssColors(source), [source]);

  return (
    <div className="usage-example">
      <SourceInput label="SVG markup" value={source} onChange={setSource} />

      <ColorMatchList matches={matches} variant="format" />
    </div>
  );
}
