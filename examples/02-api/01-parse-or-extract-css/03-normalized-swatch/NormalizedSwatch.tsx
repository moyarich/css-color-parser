import { useState } from "react";
import { parseCssColor } from "@moyarich/css-color-parser";
import { ColorInput } from "../../../../apps/playground/src/components/ColorInput";
import { PreviewNormalizedColor } from "../../../../apps/playground/src/components/PreviewNormalizedColor";

export default function NormalizedSwatch() {
  const [value, setValue] = useState("oklch(60% 0.15 250)");
  const parsed = parseCssColor(value);

  return (
    <div className="usage-example">
      <ColorInput label="CSS color" value={value} onChange={setValue} />
      <PreviewNormalizedColor parsed={parsed} />
    </div>
  );
}
