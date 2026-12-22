import { formatCssColor, parseCssColor } from "@moyarich/css-color-parser";

export const blendModes = [
  "normal",
  "multiply",
  "screen",
  "overlay",
  "darken",
  "lighten",
  "color-dodge",
  "color-burn",
  "hard-light",
  "soft-light",
  "difference",
  "exclusion",
  "hue",
  "saturation",
  "color",
  "luminosity",
] as const;

export type BlendLayer = "foreground" | "background";
export type BlendMode = (typeof blendModes)[number];

export function parseBlendColors(
  foreground: string,
  background: string,
  canvas: string,
) {
  const foregroundResult = parseCssColor(foreground);
  const backgroundResult = parseCssColor(background);
  const canvasResult = parseCssColor(canvas);

  if (!foregroundResult || !backgroundResult || !canvasResult) return null;

  return {
    foreground: formatCssColor(foregroundResult.color),
    background: formatCssColor(backgroundResult.color),
    canvas: formatCssColor(canvasResult.color),
    foregroundFormat: foregroundResult.format,
    backgroundFormat: backgroundResult.format,
    canvasFormat: canvasResult.format,
  };
}

export function createBlendCss(
  parsed: NonNullable<ReturnType<typeof parseBlendColors>>,
  mode: BlendMode,
  topLayer: BlendLayer,
) {
  return `.blend-demo {
  --blend-foreground: ${parsed.foreground};
  --blend-background: ${parsed.background};
  --blend-canvas: ${parsed.canvas};
  --blend-mode: ${mode};
  --foreground-z: ${topLayer === "foreground" ? 2 : 1};
  --background-z: ${topLayer === "background" ? 2 : 1};

  position: relative;
  isolation: isolate;
  background: var(--blend-canvas);
}

.blend-demo__foreground,
.blend-demo__background {
  position: absolute;
  border-radius: 50%;
}

.blend-demo__foreground {
  z-index: var(--foreground-z);
  background: var(--blend-foreground);
  ${topLayer === "foreground" ? "mix-blend-mode: var(--blend-mode);" : ""}
}

.blend-demo__background {
  z-index: var(--background-z);
  background: var(--blend-background);
  ${topLayer === "background" ? "mix-blend-mode: var(--blend-mode);" : ""}
}`;
}
