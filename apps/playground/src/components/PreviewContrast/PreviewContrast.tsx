import { formatCssColor, type RgbaColor } from "@moyarich/css-color-parser";
import "./PreviewContrast.css";

export function PreviewContrast({
  foreground,
  background,
  ratio,
}: {
  foreground: RgbaColor | null;
  background: RgbaColor | null;
  ratio: number | null;
}) {
  return (
    <div className="contrast-preview-panel">
      <div
        className="contrast-preview-panel__sample"
        style={{
          color: foreground ? formatCssColor(foreground) : undefined,
          backgroundColor: background ? formatCssColor(background) : undefined,
        }}
      >
        Aa
      </div>
      {ratio !== null ? (
        <div className="contrast-preview-panel__results">
          <strong>{ratio.toFixed(2)}:1</strong>
          <span>AA normal text: {ratio >= 4.5 ? "Pass" : "Fail"}</span>
          <span>AA large text: {ratio >= 3 ? "Pass" : "Fail"}</span>
        </div>
      ) : (
        <p className="contrast-preview-panel__message">
          {foreground && background
            ? "Use opaque colors to calculate contrast without a backdrop."
            : "Both values must resolve to CSS colors."}
        </p>
      )}
    </div>
  );
}
