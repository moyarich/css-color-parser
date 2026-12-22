import { formatCssColor, type RgbaColor } from "@moyarich/css-color-parser";
import "./ColorSwatch.css";

export function ColorSwatch({
  color,
  label,
  variant = "default",
}: {
  color: RgbaColor | null;
  label?: string;
  variant?: "default" | "small" | "tile" | "preview";
}) {
  const value = color ? formatCssColor(color) : "transparent";
  return (
    <span
      className={`color-swatch color-swatch--${variant}`}
      style={{ backgroundColor: value }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
