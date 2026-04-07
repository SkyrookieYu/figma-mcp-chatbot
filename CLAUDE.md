# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 專案概述

智能客服 ChatBot — 手機尺寸 (375×812) 的 AI 聊天機器人介面，使用 React 19 + TypeScript + Vite + Tailwind CSS v4 構建。

Figma 設計稿：`https://www.figma.com/design/hUNmWRFBT3CoOj5m9JrtFr/Chat-Bot--Copy-`

## 常用指令

```bash
npm run dev        # 啟動開發伺服器 (localhost:5173)
npm run build      # TypeScript 型別檢查 + Vite 打包 (tsc -b && vite build)
npm run lint       # ESLint 檢查
npm run preview    # 預覽 production 打包結果
```

## 技術架構

- **框架**: React 19 + TypeScript (strict mode)
- **建置**: Vite 8 + @vitejs/plugin-react (Oxc)
- **樣式**: Tailwind CSS v4 (透過 @tailwindcss/vite 整合，無獨立 config 檔)
- **Linting**: ESLint 9 flat config + typescript-eslint + react-hooks + react-refresh

## 元件架構

所有 UI 元件放在 `src/components/`。目前只有一個主要元件 `ChatBot.tsx`，內含：

- `StatusBar` — iPhone 狀態列 (inline SVG)
- `AiChatBubble` — AI 訊息氣泡 (機器人頭像 + 白色圓角框)
- `UserChatBubble` — 使用者訊息氣泡 (藍紫色圓角框)
- `SourceCard` — 來源引用卡片 (帶連結)
- `ChatBot` — 主元件，管理訊息列表與輸入狀態

狀態管理僅使用 `useState`，無 Context 或外部狀態庫。

## 設計色彩系統 (來自 Figma)

| Token | 色碼 | 用途 |
|-------|------|------|
| deep | #4765BF | 標題、連結 |
| primary | #738EDE | 使用者氣泡 |
| second | #A1BEFF | 發送按鈕底色 |
| text | #333333 | AI 文字 |
| grey | #A5A5A5 | placeholder |
| 背景漸層 | #E1F1FF → #DFDCFF | 頁面背景 |

## 資源檔案

聊天機器人相關圖片放在 `src/assets/chatbot/`（robot.png、logo.png、send-button.svg、click.svg），皆從 Figma 設計稿下載。

## Figma 整合注意事項

- 此專案運行在 WSL2 環境，`generate_figma_design` capture 時應使用 Windows Chrome（`powershell.exe -Command "Start-Process ..."`）以確保中文字型正確渲染
- 不要使用 Chrome DevTools MCP 的 Linux Chrome 做 capture，會因缺少中文字型導致寬度計算錯誤
- Figma Code Connect 需要 Organization/Enterprise 方案的 Developer 席位，目前帳號不支援
