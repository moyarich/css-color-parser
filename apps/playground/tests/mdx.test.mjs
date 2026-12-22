import assert from "node:assert/strict";
import { test } from "node:test";
import { compile } from "@mdx-js/mdx";
import { mdxOptions } from "../src/mdx/options.ts";

test("MoyaForge directives compile while preserving playground metadata", async () => {
  const result = String(await compile(
    `---
id: example
label: Example
---

## Usage

::::code-group

:::tab[Install]

\`\`\`sh
npm install @moyarich/css-color-parser
\`\`\`

:::

:::tab[Parse]

\`\`\`ts
parseNamedColor("red")
\`\`\`

:::

::::

:::preview[Preview]
Preview content
:::

:::card[Card]
Card content
:::

:::warning[Warning]
Warning content
:::

::::tabs

:::tab[First]

First content

:::

:::tab[Second]

Second content

:::

::::

:::preview-code-editor[Runnable]{showOutput=true}

\`\`\`ts filename="example.ts"
import { parseNamedColor } from "@moyarich/css-color-parser";
console.log(parseNamedColor("red"));
\`\`\`

:::

\`\`\`mermaid
graph TD
A --> B
\`\`\`
`,
    mdxOptions,
  ));

  for (const component of [
    "CodeGroup", "CodeTab", "Preview", "Card", "CustomBlock",
    "DirectiveTabs", "DirectiveTab", "PreviewCodeEditor", "MermaidDiagram",
  ]) {
    assert.match(result, new RegExp("\\b" + component + "\\b"));
  }
  assert.match(result, /label: "Install"/);
  assert.match(result, /label: "Second"/);
  assert.match(result, /showOutput: true/);
  assert.match(result, /example\.ts/);
  assert.match(result, /parseNamedColor/);
  assert.match(result, /export const frontmatter/);
  assert.match(result, /export const tableOfContents/);
});
