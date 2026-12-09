---
title: "用 AI Agent 由零建立 Astro 網站：完整教學"
description: "了解如何由 AI Agent 協助建立 Astro 公司網站，以及 Cloudflare Workers、GitHub 自動部署和聯絡表格設定時需要注意的事項。"
pubDate: 2026-12-08
category: "網站建立"
tags:
  - AI Agent
  - Astro
  - Cloudflare
  - GitHub
---

## 這份教學會帶你做甚麼

完成這份教學之後，你可以建立一個自己的公司網站：

- 網站使用 Astro 建立。Astro 適合建立輕量的內容網站，實際載入速度仍會受到圖片大小、第三方腳本、字體、快取及頁面內容影響，因此完成後應使用實際工具測試。
- 網站可以部署到 Cloudflare Workers。在符合 Cloudflare Workers 免費方案額度及服務限制的情況下，可以不用支付固定的寄存月費。Workers Free Plan 的使用量有限制；例如官方目前列出 Worker requests 每日 100,000 次，而靜態資產請求免費且不限量。詳情應以 Cloudflare 最新定價文件為準。
- 網站可以加入聯絡表格。不過，表格內容要寄到電郵，需要另外設定表格處理程式、Cloudflare Email Service、寄件網域、收件地址及相關驗證，並不是 Astro 或 Cloudflare 建站後自動提供的功能。Cloudflare Email Service 需要使用 Cloudflare DNS；在 Workers 免費方案下，寄送目的地亦有已驗證地址的限制。
- AI Agent 可以協助完成大部分程式碼工作，因此你不一定需要親自撰寫 code。不過，你仍然需要提供清楚的要求，在預覽中檢查效果，並在需要時處理錯誤、權限、網域及環境變數設定。

## 你需要準備甚麼

一般情況下，這個流程會用到兩個主要帳戶：

1. **GitHub**：儲存網站程式碼及版本記錄。
2. **Cloudflare**：連接 GitHub repository，建立及部署 Cloudflare Worker。

如果網站要使用自訂網域或聯絡表格寄電郵，還需要完成網域 DNS、Email Service 及收件地址驗證。這些設定可能涉及額外服務限制，不能只以「開兩個免費帳戶」概括全部要求。

## 由 AI Agent 協助建立網站

你可以將網站目標、頁面內容、設計方向及技術要求交給 AI Agent，讓它協助建立 Astro 專案、製作頁面及加入功能。實際流程未必一次完成；AI Agent 可能需要你補充資料，或要求你確認登入、權限、環境變數及服務設定。

建議每次修改後都先在預覽環境檢查，包括手機版排版、表格驗證、錯誤訊息、連結及文章內容。不要只根據程式碼已經產生，就假設功能一定可以正常運作。

## 連接 Cloudflare Workers

Astro 官方提供 Cloudflare 部署方式。使用 Cloudflare Workers 時，可以透過 Wrangler 建置及部署；也可以在 Cloudflare Workers Builds 中匯入 GitHub repository，設定建置指令 `npx astro build` 及部署指令 `npx wrangler deploy`。

首次設定通常需要登入 Cloudflare，連接 GitHub，安裝或授權 Cloudflare Workers and Pages GitHub App，選擇要讓 Cloudflare 存取的 repository，並設定建置及部署選項。這些步驟並非只需要在後台按幾個按鈕就必定完成，實際畫面會按帳戶及 repository 權限而不同。

## 日後更新網站

完成首次連接後，日後可以由 AI Agent 修改網站程式碼，提交並 push 到 GitHub。Cloudflare GitHub integration 可以在偵測到 push 後自動建置及部署網站，因此一般更新不需要每次再次登入 Cloudflare。

不過，部署時間不是固定一兩分鐘。實際時間會受到修改內容、GitHub push、Cloudflare build queue、建置時間及錯誤影響。較穩妥的說法是：一般更新可能需要數分鐘，實際時間應以該次部署狀態為準。

## 重要提醒

「不需要寫 code」、「不需要登入 Cloudflare」及「一兩分鐘完成」都不應理解成毫無例外的保證。較準確的理解是：AI Agent 可以減少親自撰寫程式碼的需要；首次連接 GitHub、設定網域、Email Service 或部署時仍可能需要登入及人工確認；日後已完成設定的普通內容更新，才通常不需要再次登入 Cloudflare。

開始前，請先確認你使用的 Cloudflare 方案、Workers 額度、Email Service 寄送限制、網域 DNS 狀態，以及 GitHub repository 的存取權限。Cloudflare 和 Astro 的官方文件會隨時間更新，部署前應再次查看最新要求。

## 參考資料

- [Astro：部署網站到 Cloudflare](https://docs.astro.build/en/guides/deploy/cloudflare/)
- [Cloudflare Workers：定價](https://developers.cloudflare.com/workers/platform/pricing/)
- [Cloudflare Email Service：寄送電郵](https://developers.cloudflare.com/email-service/get-started/send-emails/)
- [Cloudflare Workers：GitHub integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/)
