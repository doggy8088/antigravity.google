實作計畫
應用程式
Antigravity 應用程式
功能
實作計畫 Antigravity App 功能
Antigravity 應用程式
IDE 擴充功能
Antigravity IDE
適用於：
Antigravity 應用程式
IDE 擴充功能
Antigravity IDE
# 實作計畫

「實作計畫」章節

代理使用實作計畫產出物，在您的程式碼庫中架構變更以完成工作。這些計畫包含必要的修訂技術細節，設計供您審查。

下列範例顯示代理生成的計畫：

![Antigravity 應用程式，左側為 /plan 要求與代理的回覆，結尾是附有「Proceed」按鈕的實作計畫卡片；右側側邊面板中開啟了新增 GET /v1/bookmarks/ 端點的實作計畫，顯示其目標說明、提議的變更與差異](/assets/image/docs/artifacts/artifact-implementation-plan.png)

代理會在進行完成工作所需的變更之前，請您檢閱實作計畫，無論您的 [計畫審查政策](#plan-review-policy) 。按一下 **繼續** 在對話中計畫的卡片上，立即繼續執行代理的計畫。

![Antigravity 應用程式中代理的回覆，詢問計畫看起來是否合適，其後是附有藍色「Proceed」按鈕及其鍵盤快速鍵的「Implementation Plan」卡片](/assets/image/docs/artifacts/artifact-implementation-plan-proceed.png)

代理產生的計畫常常與您的想法略有出入。Antigravity 支援在這些產出物上留言，讓您可以因任何原因（例如縮減變更範圍、使用不同技術堆疊，或修正任何差異）向代理提供意見回饋。

![在 Antigravity App 側邊面板中開啟的實作計畫，有兩段文字被醒目提示。第二段醒目提示下方的留言方塊寫著「Use the same 404 body as DELETE so clients only handle one shape」，附有「取消」與「新增留言」按鈕，訊息方塊則顯示「1 則留言」標籤](/assets/image/docs/artifacts/artifact-implementation-plan-comments.png)

您的留言會附加到下一則訊息，並以標籤形式顯示，例如 **2 則註解**，位於訊息方塊上方。將滑鼠停留在標籤上，即可查看所有註解。您仍然可以按一下 **繼續** 繼續執行代理的計畫和您的留言，或傳送訊息提供意見回饋，而非直接繼續。

![Antigravity App 中訊息框上方「2 則留言」標籤上的指標，預覽列出實作計畫上的兩則留言及其各自參照的行](/assets/image/docs/artifacts/artifact-implementation-plan-submit-comments.png)

送出審查後，代理會繼續工作，不是迭代實作計畫並要求再次審查，就是開始實作。

![在 Antigravity App 中點按「繼續」後的對話，顯示「已依實作計畫繼續」、代理新增的端點與測試摘要，以及側邊面板中開啟的「導覽」卡片與實作計畫](/assets/image/docs/artifacts/artifact-implementation-plan-proceeded.png)

## 計畫檢閱政策

標題為「計畫檢閱政策」的區段

使用下列方式自訂 Antigravity 在實作計畫上暫停的方式 **計畫審查政策** 於 **設定** > **一般** （在 Antigravity App 中）或 `artifactReviewPolicy` 於 `~/.gemini/antigravity-cli/settings.json` （在 Antigravity CLI 中）：

### 要求審查（建議）

「要求審查（建議）」章節

顯示為 **一律詢問** 在「設定」中（`asks-for-review` 在 CLI 中）。代理會停止，並在繼續所提變更前要求你明確核准：

- 當代理產生實作計畫時，它會暫停執行並通知你。
- 檢閱提議的變更、新增內嵌留言，並在你的工作區中驗證計畫。
- 核准計畫，讓代理繼續進行。

![Antigravity App 對話中的實作計畫卡片，計畫核准後接著顯示「已依實作計畫執行」](/assets/image/docs/agent/settings-review-policy-manual.png)

### 一律繼續

「一律繼續」章節

顯示為 **一律繼續** 在「設定」中（`always-proceed` 在 CLI 中）。即使有 **一律繼續**，叫用 [`/plan`](/docs/plan) 在修改檔案前一律停止並等待你的核准：

- 如要讓代理在撰寫計畫後繼續執行，請在提示詞中說明。
- 搭配 **一律繼續**，方案卡片可能不會顯示 **繼續** 按鈕。若要核准計畫，請在訊息框回覆（例如，使用 `proceed`).

![「設定」>「一般」中「Agent Behavior」下的「Plan Review Policy」設定，設為「Always Proceed」](/assets/image/docs/agent/settings-review-policy-proceed.png)

上一個
總覽

下一步
導覽

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
