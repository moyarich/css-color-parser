# Changelog

## 0.1.0

Initial release.

### Added

- Reusable `CssColorEditor` React component wrapping `@monaco-editor/react`, forwarding standard editor props and enabling parser-backed CSS color support.
- Standalone `registerCssColorProvider(monaco)` for applications that manage their own editor lifecycle, with idempotent registration per Monaco instance.
- Color decorations for supported classic and modern CSS expressions, using the core parser's exact source ranges.
- Resolve document-local CSS custom properties in color expressions, including `color-mix()`, using a flat last-declaration-wins map (not a full CSS cascade).
- Export `extractMonacoCssColors(source)` for standalone extraction with document-local custom properties.
- Color presentations that serialize edited colors through the core parser, replacing the built-in CSS color provider.
- Optional multi-file editing with file tabs, language and path metadata, controlled or uncontrolled active file selection, and change callbacks.
- Public TypeScript types for editor props, file metadata, and Monaco lifecycle callbacks.

### Migration from pre-release source builds

- Replace `ensureCssColorProvider()` imports and calls with `registerCssColorProvider()`.

### Packaging

- Independent ESM and CommonJS builds with matching TypeScript declarations; requires Node.js 24 or newer.
- React, Monaco and the React editor wrapper remain peer dependencies; CSS parsing and serialization are delegated to `@moyarich/css-color-parser` `^0.2.0`.
- GitHub Packages publishing configuration and documented host-owned worker setup.

### Usage

```tsx
import { CssColorEditor } from "@moyarich/css-color-parser-monaco";

export function ColorEditor() {
  return (
    <CssColorEditor
      height="320px"
      defaultLanguage="css"
      defaultValue="a { color: rebeccapurple; }"
    />
  );
}
```
