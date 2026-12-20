# site-theme：診所與醫師網站共用的 Astro 版型

個人網站（drytlin）、李醫師的文章庫、診所官網共用這一套。改這裡，各網站下次建置就一起更新。

## 內容

| 檔案 | 用途 |
|---|---|
| `Shell.astro` | 全站外框（加 `wide` 改電腦版寬版）：head（canonical、noindex、og／twitter 分享卡片、JSON-LD）、頁首與頁尾插槽、keep-words 詞語不跨行 |
| `Header.astro` | 頁首：站名、頁首搜尋框（`search`，即時列出結果）、預約與社群按鈕列（`actions`，第一顆琥珀色主要按鈕，排在搜尋框正下方）、選單、深色模式切換鈕。目前頁面只換底線顏色、不加粗，換頁時不位移 |
| `Title.astro` | 大標題，在全形標點後切段，避免詞語跨行（keepWords 不處理 h1）。給 `sub` 變雙色標題：主句之後換行接較小的黑體第二層；`sub` 給陣列時照陣列分段，手機上才不會斷在詞中間 |
| `PostList.astro` | 文章列表，預設純文字清單（標題、摘要、一行 meta）；加 `cards` 改 16:9 封面卡片格線 |
| `Toc.astro` | 文章「本頁內容」錨點列，h2 達 3 個才出現，編號 01、02 與內文一致；加 `side` 改成電腦版側欄目錄 |
| `Share.astro` | 文末分享：LINE、Facebook、複製連結（不用 alert） |
| `Fab.astro` | 手機版右下固定按鈕（最多 2 顆），桌機與列印隱藏 |
| `Pager.astro` | 分頁「第 N 頁／共 M 頁」 |
| `Search.astro` | Pagefind 站內搜尋 |
| `rehype.mjs` | `articlePlugin()`：Sätteri 文章外掛，參考文獻不編號、第一節後插一行預約連結 |
| `lib.ts` | `url()`、`abs()`、`fmtDate()`、`readMinutes()`、`breadcrumbLd()`、`faqOf()`、`faqLd()` |
| `theme.css` | 顏色變數（淺色、深色兩套）、字級、h1 與 h2 標點擠壓（halt）、h2 邊線、膠囊按鈕（`.btn` 主色、`.btn.cta` 琥珀色預約鈕、`.btn-line` 細框，點擊高度 44px）、標籤、`.num-h2` 編號、`.note-box`、`.cta-line`；`scrollbar-gutter: stable` 與換頁淡入，換頁時頁首不跳動 |

各網站自己保留：網站設定（站名、醫師、診所、主題）、頁首選單與頁尾內容、網站層級的結構化資料、路由頁面。

## 規則

- 金色只當線條與底線，不當小字顏色。
- 顏色一律用 `theme.css` 的變數，不寫死 `#fff` 或 `var(--navy)` 當字色，深色模式才會跟著換：
  - 底色：`--bg` 頁面、`--surface` 卡片與頁首、`--teal-50` 淺色區塊、`--line` 線條。
  - 文字：`--ink` 標題、`--text` 內文、`--muted` 次要字、`--link` 連結。
  - 按鈕：`--primary`／`--on-primary`／`--primary-hover`；預約鈕 `--cta`／`--on-cta`／`--cta-hover`，全站只給預約用。
  - 線條強調：`--accent`。舊名稱 `--teal`、`--gold` 仍可用，是別名。
- 每個頁面主欄寬度要一致（網站用同一個主欄加側欄的外框），換頁時內容才不會左右跳。
- 內文字級 18px（手機 17px），任何字不小於 14px。
- 新元件不放灰色說明字；版面上看得到的中文用正體台灣用法、全形標點。

## 網站怎麼用

```json
"dependencies": { "site-theme": "github:adigu2025/site-theme" }
```

```astro
---
import Shell from 'site-theme/Shell.astro';
import Header from 'site-theme/Header.astro';
---
<Shell siteName="…" siteShort="…" description="…" graph={[…]} noindex>
  <Header slot="header" brand="…" nav={[['/', '首頁']]} search="/search/"
    actions={[[預約網址, '線上預約'], [LINE 網址, '診所 LINE']]} />
  <slot />
  <Fragment slot="footer">…</Fragment>
</Shell>
```

文章外掛接在 `astro.config.mjs`（Astro 7 預設 Sätteri，舊的 `rehypePlugins` 不能用）：

```js
import { satteri } from '@astrojs/markdown-satteri';
import { articlePlugin } from 'site-theme/rehype';
markdown: { processor: satteri({ hastPlugins: [articlePlugin({ cta: { parts: ['想討論：', [預約網址, '線上預約'], '。'] } })] }) }
```

網站的 GitHub Actions 在 `npm ci` 之後跑 `npm update site-theme`，每次建置都拿最新版型。

## 本機一起改版型與網站

在網站資料夾執行 `npm install ../site-theme`（改用本機這一份），改完確認建置正常後，把 `package.json` 改回 `github:adigu2025/site-theme` 再 commit。
