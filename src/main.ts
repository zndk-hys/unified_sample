import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import markdown from "./diary.md?raw";
import rehypeShiki from "@shikijs/rehype";

const html = await unified()
  .use(remarkParse)     // Markdownからmastに変換
  .use(remarkRehype)    // mastからhastに変換
  .use(rehypeShiki, {
    theme: 'plastic',
  })
  .use(rehypeStringify) // hastからHTML文字列に変換
  .process(markdown);

document.querySelector('#app')!.innerHTML = String(html);
