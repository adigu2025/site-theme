// 文章 HTML 加工，給 Astro 7 的 Sätteri 處理器用：
//   import { satteri } from '@astrojs/markdown-satteri';
//   markdown: { processor: satteri({ hastPlugins: [articlePlugin({ cta })] }) }
// 1. skip 裡的 h2（預設「參考文獻」）加 data-nonum，不參與 01、02 編號
// 2. 有 cta 時，在第二個 h2 前面（第一節結束後）插一行文字連結，例如預約
export function articlePlugin({ skip = ['參考文獻'], cta } = {}) {
  const t = (value) => ({ type: 'text', value });
  const ctaNode = () => ({
    type: 'element',
    tagName: 'p',
    properties: { className: ['cta-line'], dataPagefindIgnore: '' },
    children: cta.parts.map((p) =>
      typeof p === 'string' ? t(p) : { type: 'element', tagName: 'a', properties: { href: p[0] }, children: [t(p[1])] },
    ),
  });
  // 每份文件重新計數
  return () => {
    let h2 = 0;
    return {
      name: 'site-theme-article',
      element: {
        filter: ['h2'],
        visit(node, ctx) {
          h2++;
          if (skip.includes(ctx.textContent(node).trim())) ctx.setProperty(node, 'dataNonum', '');
          if (h2 === 2 && cta) ctx.insertBefore(node, ctaNode());
        },
      },
    };
  };
}
