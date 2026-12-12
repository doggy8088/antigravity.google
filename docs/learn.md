學習總覽
全部
全部
學習
學習總覽 學習
全部
Antigravity 應用程式
Antigravity CLI
Antigravity IDE
IDE 擴充功能
Antigravity SDK
# 搭配 Antigravity 學習

標題為「與 Antigravity 一起學習」的章節

有效的代理式開發始於您如何界定問題、管理 情境並驗證輸出。使用 **學習** 建立實用的 AI 工程 基礎、為你的任務選擇合適的 Antigravity 工作流程，並在你可以 直接在 Google Antigravity 中啟動的逐步建置指南中套用兩者。

## 選擇你的路徑

標題為「選擇您的路徑」的章節

| 您的目標 | 由此開始 | 您將獲得的內容 |
| --- | --- | --- |
| **程式碼代理新手入門** | [AI 基礎](#ai-foundations) 依序 | 提示詞、情境衛生、工具與驗證的核心心智模型。 |
| **依任務配對功能** | [選擇你的工作流程](#choosing-your-workflow) | 並排指南，協助挑選工作地點、加入擴充功能、使用多個代理、遠端工作與設定權限。 |
| **邊做邊學** | [建置指南](#build-guides) | 從空資料夾以可執行提示詞建置的可玩 3D 世界與即時瀏覽器遊戲。 |
| **擴展現有工作流程** | [情境視窗與權杖](/docs/learn/context-and-tokens) 和 [驗證與防護機制](/docs/learn/verification-and-guardrails) | Antigravity 上下文命令 （`/compact`, `/btw`）、沙箱、掛鉤與審查關卡。 |

---

## AI 基礎

標題為「AI 基礎」的章節

從這裡開始，磨練您對提示詞、脈絡管理、 多代理協調與驗證防護機制的思維模型。這些基礎原則適用於 每個 Antigravity 介面與任何前沿模型。

基礎提示與指示運用目標、限制條件、規則與範例，將模糊的請求轉化為明確的規格。

基礎情境視窗與權杖了解模型如何讀取權杖、保持作用中上下文聚焦，並避免上下文膨脹。

代理AI 代理如何運作看看代理如何規劃、呼叫工具、透過 MCP 連線，並將工作分配給平行群組。

品質驗證與防護機制搭配自動化測試、即時瀏覽器檢查、權限、掛鉤與沙箱機制，交付可靠的程式碼。

---

## 選擇你的工作流程

標題為“選擇你的工作流程”的章節

為眼前的任務挑選最簡單的設定：在哪裡工作、如何 擴充 Antigravity、何時使用多個代理、如何遠端工作，以及什麼 可以不經詢問就執行。

工作流程選擇介面比較桌面 App、終端機 CLI、程式碼編輯器擴充功能與 Python 程式庫（SDK），並了解切換時哪些內容會延續。

工作流程擴充 Antigravity先使用內建工具，再只加入你需要的：技能、外部連接（MCP）、互動面板、背景助手或外掛程式。

工作流程選擇代理模式依任務挑選單一聊天、Orchestrator（規劃模型 + 快速模型）、用於一個棘手問題的 /boost、用於協作幫手的 /swarm，或用於可重複多步驟執行的 /run-workflow。

工作流程遠端工作依據你在哪裡輸入、Antigravity 在哪裡工作，在 Connect over SSH、Remote Control 與 Remote Agents 之間選擇。

工作流程權限與無人值守執行設定 Antigravity 不經詢問能做多少，並在聊天內計時器 (/schedule)、背景工作 (/automation) 與一次性終端機執行 (agy -p) 之間挑選。

---

## 建置指南

標題為「建置指南」的章節

從概念邁向可運作的軟體。每份指南都會使用 Google Antigravity 中可執行的提示詞，從空白資料夾開始建立完整專案。

![金色夕陽下的 Skycrest Archipelago，呈現低多邊形松樹島嶼、漂浮著發光水晶的天空島，以及一架飛行滑翔翼。](/assets/image/docs/learn/build-3d-browser-world-poster.webp)建置指南建置可遊玩的 3D 瀏覽器世界從空白資料夾開始，使用一個 /swarm 提示詞建置具有滑翔機物理效果與三種天空預設的可遊玩 Three.js 群島，然後使用 /browser 即時驗證。1 個提示詞/swarm + /browser應用程式 & CLI開啟建置指南

![BounceOdds 深色玻璃釘板遊戲，顯示發光的彈跳球、即時左對右賠率走勢圖、50 股交易控制與自動機器人交易紀錄。](/assets/image/docs/learn/build-live-bouncing-ball-odds-game-poster.webp)建置指南建置即時彈跳球賠率遊戲建置 BounceOdds，一款零相依性的 Node.js 與 HTML5 Canvas 預測市場遊戲，具即時 SSE 賠率與三個對手機器人，使用 /plan 鎖定架構，並以 /browser 進行針對性煙霧檢查。1 個提示詞/plan + /browser應用程式 & CLI開啟建置指南

![京都暮色海報，以 Ambient Dark 背景為中心，位於霧面深色玻璃的 1 平面海報轉 3D 立體彈出標題膠囊下，展示朱紅色鳥居、石階、燈籠與三花貓。](/assets/image/docs/learn/build-3d-pop-out-poster-studio-poster.webp)建置指南建立 3D 立體彈出海報工作室建立一個零相依性的 Node.js 工作室，由 Nano Banana 3 驅動，將平面海報拆成可編輯的漂浮 3D 圖層，使用 /rewind 俐落地還原大膽的視覺實驗，並用 /copy btw 貼上量身打造的圖層替換提示詞。1 個提示詞/rewind + /copy應用程式 & CLI開啟建置指南

---

## 準備好深入探索了嗎？

標題為「準備好深入探索了嗎？」的章節

設定開始使用安裝 Antigravity 應用程式、CLI 或 IDE 擴充功能，並執行您的第一個任務。

模型選擇模型比較各方案的前沿模型、Orchestrator 模式與推理投入程度控制項。

工作流程斜線指令探索內建工作流程指令，包括 /plan、/swarm、/browser、/btw 與 /compact。

下一步
提示與指示

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
