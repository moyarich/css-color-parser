import rehypeShiki from "@shikijs/rehype";
import { createMdxOptions } from "@moyarich/moyaforge-mdx";

/** Keep the existing page frontmatter and TOC exports while sharing MDX syntax. */
export const mdxOptions = createMdxOptions({
  exportFrontmatter: true,
  mermaid: true,
  highlightingPlugin: [
    rehypeShiki,
    { theme: "github-light", fallbackLanguage: "text" },
  ],
  componentMappings: {
    "code-group": {
      component: "CodeGroup",
      childType: "tab",
      childComponent: "CodeTab",
    },
    "preview-code-editor": {
      component: "PreviewCodeEditor",
      titleProp: "title",
      editableCode: true,
    },
    preview: { component: "Preview", titleProp: "title" },
    card: { component: "Card", titleProp: "title" },
    tabs: {
      component: "DirectiveTabs",
      childType: "tab",
      childComponent: "DirectiveTab",
    },
    "*": { component: "CustomBlock", typeProp: "type", titleProp: "title" },
  },
});
