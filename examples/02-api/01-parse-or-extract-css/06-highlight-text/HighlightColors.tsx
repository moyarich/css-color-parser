import { useMemo, useState } from "react";
import { extractCssColors } from "@moyarich/css-color-parser";
import { SourceInput } from "../../../../apps/playground/src/components/SourceInput";
import { ColorHighlightedText } from "../../../../apps/playground/src/components/ColorHighlightedText";

const initialText = `The brand color is #635bff.
Use rebeccapurple for headings and rgb(220 38 38) for errors.
A softer accent can be oklch(72% 0.16 210).`;

export default function HighlightColors() {
  const [text, setText] = useState(initialText);
  const matches = useMemo(() => extractCssColors(text), [text]);

  return (
    <div className="usage-example">
      <SourceInput label="Arbitrary text" value={text} onChange={setText} />
      <ColorHighlightedText source={text} matches={matches} />
    </div>
  );
}
