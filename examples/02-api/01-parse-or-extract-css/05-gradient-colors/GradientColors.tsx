import "./GradientColors.css";
import { ColorMatchList } from "../../../../apps/playground/src/components/ColorMatchList";
import { SourceInput } from "../../../../apps/playground/src/components/SourceInput";
import { useMemo, useState } from "react";
import { extractCssColors } from "@moyarich/css-color-parser";

const initialGradient =
  "linear-gradient(135deg, #635bff, oklch(72% 0.16 210), rgb(255 120 80 / 85%), rebeccapurple)";

export default function GradientColors() {
  const [value, setValue] = useState(initialGradient);
  const matches = useMemo(() => extractCssColors(value), [value]);

  return (
    <div className="usage-example">
      <SourceInput label="Gradient or CSS expression" value={value} onChange={setValue} compact />

      <div className="gradient-preview" style={{ background: value }} />

      <ColorMatchList matches={matches} />
    </div>
  );
}
