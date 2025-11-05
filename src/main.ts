import rehypeStringify from "rehype-stringify";
import { unified } from "unified";
import originalHtml from "./diary.html?raw";
import rehypeShiki from "@shikijs/rehype";
import rehypeParse from "rehype-parse";

const html = await unified()
  .use(rehypeParse, {   // HTMLからhastに変換
    fragment: true        // HTMLを断片として処理
  })
  .use(rehypeShiki, {   // シンタックスハイライト
    theme: 'plastic',
  })
  .use(rehypeStringify) // hastからHTML文字列に変換
  .process(originalHtml);

document.querySelector('#app')!.innerHTML = String(html);
