import "./ContrastChecker.css";
import { useState } from "react";
import { parseCssColor } from "@moyarich/css-color-parser";
import { ColorInput } from "../../../../apps/playground/src/components/ColorInput";
import { ContrastPreview } from "../../../../apps/playground/src/components/ContrastPreview";
import { contrastRatio } from "./contrastRatio";

export default function ContrastChecker() {
  const [foreground, setForeground] = useState("oklch(25% 0.03 260)");
  const [background, setBackground] = useState("#ffffff");
  const fg = parseCssColor(foreground)?.color ?? null;
  const bg = parseCssColor(background)?.color ?? null;

  // Without a known backdrop, translucent colors have no single contrast ratio.
  const ratio = fg && bg && fg.alpha === 1 && bg.alpha === 1
    ? contrastRatio(fg, bg)
    : null;

  return (
    <div className="usage-example">
      <div className="contrast-inputs">
        <ColorInput label="Foreground" value={foreground} onChange={setForeground} />
        <ColorInput label="Background" value={background} onChange={setBackground} />
      </div>
      <ContrastPreview foreground={fg} background={bg} ratio={ratio} />
    </div>
  );
}
