---
title: "AI William Astro 文章及 Cloudflare 自動部署指南"
description: "教你在 Astro content collection 新增文章、建立分類與標籤頁，並使用 GitHub 和 Cloudflare Workers 自動部署。"
pubDate: 2026-12-09
category: "網站部署"
tags:
  - Astro
  - Cloudflare
  - GitHub
  - 網站建立
---

# AI William Astro 文章及 Cloudflare 自動部署指南

本網站已使用 Astro content collection 管理文章。文章放在 `src/content/blog/`，文章列表和文章詳情頁會自動讀取這個資料夾。Cloudflare Workers Builds 則負責監察 GitHub 的 `master` 分支；每次推送新 commit 後，Cloudflare 會執行建置及部署。

## 一、在 Astro 新增文章

### 方法 A：直接在 GitHub 網頁新增

1. 開啟 GitHub repository：<https://github.com/Softfree38/AI-William-site>。
2. 進入 `src/content/blog/`。
3. 按 **Add file → Create new file**。
4. 檔名使用英文小寫和連字符，例如 `ai-agent-workflow.md`。
5. 貼上以下格式：

```md
---
title: "文章標題"
description: "文章摘要，會顯示在文章列表及搜尋描述。"
pubDate: 2026-12-10
category: "AI 工具"
tags:
  - AI 工具
  - 教學
---

## 第一個段落標題

在這裡輸入文章內容。

## 第二個段落標題

可以使用 Markdown：

- 項目列表
- **粗體文字**
- [外部連結](https://example.com)
```

6. 先按 **Preview** 檢查 Markdown 顯示效果。
7. 按 **Commit changes**，提交到 `master` 分支。

檔名會成為網址的一部分。例如 `ai-agent-workflow.md` 會產生：

```text
https://ai-william-site.softfree38.workers.dev/blog/ai-agent-workflow/
```

### 方法 B：在本機編輯後推送

```bash
cd /path/to/ubuntu
git pull origin master

# 建立或編輯文章
nano src/content/blog/ai-agent-workflow.md

# 建置檢查
git diff --check
npm run build

# 提交及推送
git add src/content/blog/ai-agent-workflow.md
git commit -m "Add AI agent workflow article"
git push origin master
```

如果是修改現有文章，直接編輯相同的 `.md` 檔案，然後執行同一套 `git diff --check`、`npm run build`、`git add`、`git commit` 和 `git push` 流程。

## 二、文章必須使用的欄位

目前網站的文章 schema 要求每篇文章都有以下欄位：

```yaml
title: "文章標題"
description: "文章摘要"
pubDate: 2026-12-10
category: "分類名稱"
tags:
  - 標籤一
  - 標籤二
```

`pubDate` 使用 `YYYY-MM-DD` 格式。`title`、`description` 和 `category` 使用文字。`tags` 是可選的文字陣列，用來建立交叉篩選頁。欄位名稱要完全正確，不能寫成 `date` 或 `description_text`，否則 Astro 建置會失敗。

文章正文使用標準 GitHub Flavored Markdown。可以使用標題、段落、列表、粗體、程式碼區塊和連結。文章檔案不要放入 `src/pages/`；本網站的文章 collection 會由 `src/pages/blog/[...slug].astro` 自動產生文章頁。

## 三、連接 GitHub 到 Cloudflare Workers

### 1. 開啟 Workers Builds

在 Cloudflare Dashboard：

1. 進入 **Workers & Pages**。
2. 選擇 Worker：`ai-william-site`。
3. 進入 **Settings → Build**。
4. 按連接 Git repository 的選項。
5. 選擇 GitHub，並授權 **Cloudflare Workers and Pages** GitHub App。
6. 如果 GitHub App 要求選擇 repository，選擇 **Only select repositories**，只勾選 `Softfree38/AI-William-site`。
7. 選擇 repository：`Softfree38/AI-William-site`。
8. Production branch 選擇 **master**。本 repository 使用 `master`，不是 Cloudflare 常見的預設 `main`。

GitHub App 的「安裝」和「授權」是兩個不同步驟。Cloudflare 文件指出，第一次連接時需要授權；如果 Cloudflare 看不到 repository，請到 GitHub 的 **Settings → Applications → Installed GitHub Apps** 檢查 Cloudflare Workers and Pages 的 repository access。

### 2. 設定建置及部署指令

在同一個 **Settings → Build** 頁面，使用以下設定：

```text
Root directory: 留空
Build command: npm run build
Deploy command: npx wrangler deploy
Preview command: npx wrangler preview
```

`npm run build` 會把 Astro 網站建置到 `dist/`。`npx wrangler deploy` 會按照 repository 內的 `wrangler.jsonc` 部署 Worker 和 `dist/` assets。Deploy command 不要使用 `npm run deploy`，因為目前 package.json 的 `npm run deploy` 已經包含一次 `astro build`；如果 Build command 也設定 `npm run build`，會造成重複建置。

### 3. 加入 Web3Forms build variable

因為目前聯絡表格使用 `import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY`，Astro 會在 build time 將它放入前端表格。因此在 Cloudflare 的 **Settings → Build → Build variables and secrets** 新增：

```text
Name: PUBLIC_WEB3FORMS_ACCESS_KEY
Value: 你的 Web3Forms access key
```

可以選擇 Secret 來隱藏建置紀錄中的值。設定後按 **Save**。這個設定會在下一次 Cloudflare build 生效。

這個 build variable 和 Worker runtime 的 **Settings → Variables and Secrets** 是不同位置。對目前 Astro 表格來說，最重要的是 Build variables and secrets，因為 key 需要在 `npm run build` 時被 Astro 讀取。

### 4. 測試第一次自動部署

完成設定後，在本機或 GitHub 網頁提交一篇測試文章。Cloudflare Dashboard 的 **Deployments** 會顯示建置狀態。成功後，在瀏覽器開啟：

```text
https://ai-william-site.softfree38.workers.dev/blog/ai-agent-workflow/
```

之後每次向 `master` 推送 commit，Cloudflare Workers Builds 都會自動執行：

```text
GitHub push → npm run build → npx wrangler deploy → 更新 workers.dev 網站
```

Pull request 可以使用 Preview command 產生預覽版本。確認內容後合併到 `master`，才會更新正式的 `workers.dev` 網址。

## 四、日常更新文章的最簡單流程

日後只需要重複以下流程：

1. 在 `src/content/blog/` 新增或修改 `.md` 檔案。
2. 確認 frontmatter 有 `title`、`description`、`pubDate`、`category` 和（如需要）`tags`。
3. 在 GitHub Preview 或本機 `npm run build` 檢查內容。
4. Commit 到 `master`。
5. 等待 Cloudflare Workers Builds 完成。
6. 開啟新的文章網址檢查結果。

如果 Cloudflare 建置失敗，先到 Cloudflare Worker 的 **Deployments** 查看 build log。最常見原因是 frontmatter 欄位拼錯、日期格式錯誤、Markdown YAML 引號不完整，或 `PUBLIC_WEB3FORMS_ACCESS_KEY` 尚未加入 Build variables and secrets。

## 參考文件

- [Cloudflare Workers GitHub integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/)
- [Cloudflare Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
- [Astro content collections](https://docs.astro.build/en/guides/content-collections/)
- [Astro Markdown content](https://docs.astro.build/en/guides/markdown-content/)
