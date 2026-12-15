# site-theme：診所與醫師網站共用的 Astro 版型

個人網站（drytlin）、李醫師的文章庫、診所官網共用這一套。改這裡，各網站下次建置就一起更新。

## 內容

| 檔案 | 用途 |
|---|---|
| `Shell.astro` | 全站外框：head（canonical、noindex、og／twitter 分享卡片、JSON-LD）、頁首與頁尾插槽、keep-words 詞語不跨行 |
| `Header.astro` | 深藍頁首：站名、副標、選單，目前頁面金色底線 |
| `Title.astro` | 文章大標題，在全形標點後切段，避免詞語跨行（keepWords 不處理 h1） |
| `PostList.astro` | 文章列表卡片，96×120 縮圖 |
| `Pager.astro` | 分頁「第 N 頁／共 M 頁」 |
| `Search.astro` | Pagefind 站內搜尋 |
| `lib.ts` | `url()`、`abs()`、`fmtDate()`、`breadcrumbLd()`、`faqOf()`、`faqLd()` |
| `theme.css` | 品牌色 Teal `#3E6A7C`、Gold `#BC7F30`、Navy `#152831`，字級，h2 金色邊線，按鈕與標籤 |

各網站自己保留：網站設定（站名、醫師、診所、主題）、頁首選單與頁尾內容、網站層級的結構化資料、路由頁面。

## 規則

- 金色只當線條與底線，不當小字顏色。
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
  <Header slot="header" brand="…" sub="消化內科" nav={[['/', '首頁']]} />
  <slot />
  <Fragment slot="footer">…</Fragment>
</Shell>
```

網站的 GitHub Actions 在 `npm ci` 之後跑 `npm update site-theme`，每次建置都拿最新版型。

## 本機一起改版型與網站

在網站資料夾執行 `npm install ../site-theme`（改用本機這一份），改完確認建置正常後，把 `package.json` 改回 `github:adigu2025/site-theme` 再 commit。
