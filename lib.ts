// 共用小工具：站內網址、日期、結構化資料
// 站內連結一律經過 url()，自動加上 astro.config 的 base
export const url = (p = '/') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${p}`;

// 絕對網址，給 canonical、分享圖、結構化資料用
export const abs = (p: string, site: URL | undefined) => new URL(url(p), site).href;

export const fmtDate = (d: Date) => `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`;

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

// 麵包屑：最後一層不給網址
export const breadcrumbLd = (items: [string, string?][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, ...(item ? { item } : {}) })),
});

// 從文章 HTML 的「常見問題」段落抓出問答，給 FAQPage 結構化資料用
export function faqOf(html = ''): { q: string; a: string }[] {
  const m = html.match(/<h2[^>]*>常見問題<\/h2>([\s\S]*?)(?=<h2|$)/);
  if (!m) return [];
  const strip = (s: string) => s.replace(/<[^>]+>/g, '').trim();
  return [...m[1].matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3|$)/g)].map((x) => ({ q: strip(x[1]), a: strip(x[2]) }));
}

export const faqLd = (faq: { q: string; a: string }[]) =>
  faq.length
    ? [{ '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
    : [];

// 列表卡片用的資料
export interface ListItem {
  href: string;
  title: string;
  description?: string;
  meta: string;
  cover?: ImageMetadata;
}

// 閱讀時間：去掉 markdown 語法與網址後算字數，中文一分鐘約 400 字
export function readMinutes(md = ''): number {
  const text = md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/[#>*`|-]/g, '')
    .replace(/\s+/g, '');
  return Math.max(1, Math.round(text.length / 400));
}
