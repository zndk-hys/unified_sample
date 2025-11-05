import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

const markdown = `
# 20251109

119番の日

## unified

unifiedとはプラグインエコシステムの中心である。
`;

const html = await unified()
  .use(remarkParse)     // Markdownからmastに変換
  .use(remarkRehype)    // mastからhastに変換
  .use(rehypeStringify) // hastからHTML文字列に変換
  .process(markdown);

console.log(String(html));
// <h1>20251109</h1>
// <p>119番の日</p>
// <h2>unified</h2>
// <p>unifiedとはプラグインエコシステムの中心である。</p>
