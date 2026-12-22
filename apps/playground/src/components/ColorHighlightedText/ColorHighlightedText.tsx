import { formatCssColor, type CssColorMatch } from "@moyarich/css-color-parser";
import "./ColorHighlightedText.css";

export function ColorHighlightedText({
  source,
  matches,
}: {
  source: string;
  matches: readonly CssColorMatch[];
}) {
  const parts = [];
  let cursor = 0;

  for (const match of matches) {
    if (match.start < cursor || match.end <= match.start || match.end > source.length) continue;
    if (match.start > cursor) {
      parts.push(<span key={`text-${cursor}`}>{source.slice(cursor, match.start)}</span>);
    }
    parts.push(
      <mark
        className="color-highlighted-text__match"
        key={`color-${match.start}`}
        style={{ boxShadow: `inset 0 -3px 0 ${formatCssColor(match.color)}` }}
      >
        {source.slice(match.start, match.end)}
      </mark>,
    );
    cursor = match.end;
  }
  if (cursor < source.length) {
    parts.push(<span key={`text-${cursor}`}>{source.slice(cursor)}</span>);
  }

  return (
    <div className="color-highlighted-text" aria-label="Highlighted color occurrences">
      {parts}
    </div>
  );
}
