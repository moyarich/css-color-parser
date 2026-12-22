import type { RgbaColor } from "@moyarich/css-color-parser";

export function colorKey(color: RgbaColor) {
  return [
    Math.round(color.red),
    Math.round(color.green),
    Math.round(color.blue),
    Number(color.alpha.toFixed(4)),
  ].join(",");
}
