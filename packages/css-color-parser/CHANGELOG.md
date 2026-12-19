# Changelog

## 0.2.0

### Added

- Mix one or more colors with `color-mix()`, with optional percentages before or after each color.
- Use OKLab as the default interpolation space when none is specified.
- Omit individual weights to share the remaining percentage automatically. Weights above 100% are normalized; explicit totals below 100% reduce opacity.

```css
color-mix(red, blue)
color-mix(in srgb, red)
color-mix(in srgb, 20% red, lime 30%, blue)
color-mix(in hsl longer hue, red, blue, lime)
```

### Fixed

- Improve color accuracy when mixing multiple colors in rectangular color spaces by avoiding intermediate rounding.

### Changed

- Require Node.js 24 or newer for package consumers.
- Provide separate TypeScript declaration entry points for ESM and CommonJS consumers.
- Update the shared CSS custom-property resolver dependency to `@moyarich/css-expand-collapse` `^0.1.1`.

### Limitations

- Calculated weights and custom interpolation spaces are not supported.
- Mixes with all-zero weights are invalid.
- Advanced colors and nested mixes use 8-bit sRGB, which can introduce rounding and clip wide-gamut colors.

## 0.1.0

### Added

- Parse hexadecimal colors (with or without alpha), named colors, `transparent`, RGB, RGBA, HSL, and HSLA.
- Parse modern CSS colors, including HWB, Lab, LCH, OKLab, OKLCH, and predefined `color()` spaces such as Display-P3.
- Resolve two-color `color-mix()` expressions with explicit interpolation spaces, percentage weights, alpha handling, hue interpolation, and nested mixes.
- Resolve relative color expressions and supported `calc()` channels.
- Resolve CSS custom properties, including nested references and fallbacks, using an explicit custom-property map.
- Extract complete color expressions from arbitrary source text with precise UTF-16 offsets, without overlapping nested matches.
- Format RGBA colors as normalized RGB or hexadecimal CSS, including alpha.
- Use the package in JavaScript and TypeScript with ESM or CommonJS, without requiring a browser DOM or editor.

### Usage

```ts
import {
  parseCssColor,
  extractCssColors,
  formatCssColor,
} from "@moyarich/css-color-parser";

const parsed = parseCssColor("color-mix(in srgb, red 25%, blue)");

if (parsed) {
  formatCssColor(parsed.color, { format: "hex" });
}

extractCssColors("a { color: var(--brand); }", {
  customProperties: { "--brand": "#06c" },
});
```

The package also exports `resolveCssVariables()`, `CSS_NAMED_COLORS`, public TypeScript types, and low-level parsing and conversion helpers.

### Behavior and limitations

- Parsing returns `null` for invalid or unresolved colors, including circular custom-property references without a usable fallback.
- Context-dependent colors such as `currentColor` cannot be resolved without CSS cascade information.
- Unresolved color mixes are not returned as computed colors during extraction.
- Simple RGB and HSL values retain floating-point precision. Advanced colors are converted to 8-bit sRGB, which may clip wide-gamut colors.

[Interactive playground and documentation](https://moyarich.github.io/css-color-parser/)
