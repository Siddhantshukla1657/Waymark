import { marked } from "marked";

const renderer = new marked.Renderer();

// Ensure code blocks are keyboard-focusable when horizontally scrollable (design.md §6)
renderer.code = ({ text, lang }) => {
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const langAttr = lang ? ` data-lang="${lang.replace(/"/g, "&quot;")}"` : "";
  return `<pre tabindex="0"${langAttr}><code>${escaped}</code></pre>\n`;
};

// Disallow raster images in notes (design.md §8)
renderer.image = () => "";

marked.setOptions({
  gfm: true,
  breaks: false,
});

export function renderQuickNoteHtml(markdown: string): string {
  const rawHtml = marked.parse(markdown, { renderer, async: false }) as string;
  return rawHtml.replace(
    /<h3>Recap<\/h3>\s*(<ul>[\s\S]*?<\/ul>)\s*$/i,
    '<div class="waymark-recap"><h3>Recap</h3>$1</div>'
  );
}

export function countNoteWords(markdown: string): number {
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, (block) =>
      block.replace(/```[^\n]*\n?/, "").replace(/```$/, "")
    )
    .replace(/[#>*`|_\-\[\]()]/g, " ")
    .trim();

  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

export function countVisualBlocks(markdown: string): {
  codeBlocks: number;
  tables: number;
} {
  const codeMatches = markdown.match(/```[\s\S]*?```/g) ?? [];
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, "");
  // Markdown GFM tables: header line with | followed by separator line |---|
  const tableMatches =
    withoutCode.match(/^\|.+\|\r?\n\|[\s:|-]+\|/gm) ?? [];
  return {
    codeBlocks: codeMatches.length,
    tables: tableMatches.length,
  };
}
