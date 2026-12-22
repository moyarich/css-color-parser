import type { CssColorMatch } from "@moyarich/css-color-parser";
import { ColorSwatch } from "../ColorSwatch";
import "./ColorMatchList.css";

export function ColorMatchList({
  matches,
  onSelect,
  variant = "offsets",
}: {
  matches: readonly CssColorMatch[];
  onSelect?: (match: CssColorMatch) => void;
  variant?: "offsets" | "format" | "editor";
}) {
  return (
    <ol className={`color-match-list color-match-list--${variant}`}>
      {matches.map((match) => {
        const content = (
          <>
            <ColorSwatch color={match.color} variant={variant === "format" ? "tile" : variant === "offsets" ? "small" : "default"} />
            <span className="color-match-list__content">
              <code>{match.value}</code>
              <span className="color-match-list__meta">
                {variant !== "offsets" && match.format}
                {variant === "editor" && " · "}
                {variant !== "format" && `[${match.start}, ${match.end})`}
              </span>
            </span>
          </>
        );
        return (
          <li key={`${match.start}-${match.end}`}>
            {onSelect ? (
              <button className="color-match-list__item" type="button" onClick={() => onSelect(match)}>
                {content}
              </button>
            ) : (
              <div className="color-match-list__item">{content}</div>
            )}
          </li>
        );
      })}
      {!matches.length && variant === "editor" && (
        <li className="color-match-list__empty">No resolvable CSS colors found.</li>
      )}
    </ol>
  );
}
