# Changelog

## Unreleased

### Added

- Add MoyaForge edit links to each example's MDX source on GitHub.

### Changed

- Use editable MoyaForge preview-code-editor directives for API examples, with the output panel open for console logging. Run JavaScript and TypeScript against the actual workspace parser in a bounded QuickJS runtime.
- Use MoyaForge MDX 0.1.4 for Markdown and MDX compilation, and MoyaForge UI 0.3.0 for interactive previews, source tabs, code blocks, and page outlines.
- Preserve existing example routes and the live parser-backed Monaco examples while replacing duplicate playground UI and compiler code.
- Upgrade the playground to Vite 8 and Monaco 0.58 to match the MoyaForge editor integration.
- Use standard npm version ranges for MoyaForge dependencies instead of direct tarball URLs.

### Fixed

- Resolve parser imports and their declaration dependencies in the embedded Monaco TypeScript editor.

The playground is private and is not included in the published parser packages.
