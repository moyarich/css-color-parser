import type { ReactNode } from "react";
import type { RgbaColor } from "@moyarich/css-color-parser";
import { ColorSwatch } from "../ColorSwatch";
import "./ColorPalette.css";

export interface ColorPaletteItem {
  id: string;
  color: RgbaColor;
  content: ReactNode;
}

export function ColorPalette({
  items,
  variant = "grid",
}: {
  items: readonly ColorPaletteItem[];
  variant?: "grid" | "list";
}) {
  return (
    <div className={`color-palette color-palette--${variant}`}>
      {items.map(({ id, color, content }) => (
        <article className="color-palette__item" key={id}>
          <ColorSwatch color={color} />
          <div className="color-palette__content">{content}</div>
        </article>
      ))}
    </div>
  );
}
