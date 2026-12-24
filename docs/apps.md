部署並託管 App
應用程式
Antigravity 應用程式
功能
部署並託管 App Antigravity App 功能
Antigravity 應用程式
Antigravity Mobile
Antigravity CLI
網頁
適用於：
Antigravity 應用程式
Antigravity Mobile
Antigravity CLI
網頁
# 部署並託管 App

標題為「部署與代管應用程式」的章節

將提示詞轉換成即時、可分享的 Web 應用程式——具備專屬 HTTPS 連結、已儲存 資料與 Google 登入——無需設定伺服器或開啟 Google Cloud 主控台。 **Antigravity Apps** 可直接從下列項目發佈網頁應用程式、網站與 API [遠端代理](/docs/remote-agents)，最多可達 **10 個免費即時應用程式** 且符合資格的個人帳戶在 Google AI Pro 或 Google AI Ultra 上無需信用卡。

[預約入口網站](#tab-panel-283)[瀏覽器遊戲](#tab-panel-284)預約入口網站[標題為「預約入口網站」的章節](#sr-tab-1)![Kiln and Clay 陶藝工作室預約 App，顯示工作室主視覺照片、類別與日期篩選、兩張週二課程卡片（含即時剩餘名額），以及「使用 Google 登入」按鈕](/assets/image/docs/apps/apps-example-booking.jpg)*在 Remote Agents 中根據預約入口網站提示詞建置的範例 App，位於 [範例提示詞](#example-prompts).*瀏覽器遊戲[標題為「瀏覽器遊戲」的章節](#sr-tab-2)*在 Remote Agents 中根據軌道彈弓提示詞建置的範例遊戲，位於 [範例提示詞](#example-prompts).*

不要只停留在靜態預覽，你可以發佈多使用者 App，讓它 持續上線並在多次造訪間儲存變更：

- **小型企業工具**: 具有擁有者 排程檢視的課程或預約入口網站、報價與發票建立工具，或訂單與庫存追蹤工具。
- **團隊與社群中心**: 具有 投票功能的客戶意見回饋與產品藍圖看板、志工班次報名表，或具有 互動式地圖的社區指南。
- **與親友共用的應用程式**: 具有共用 行程與分攤費用的團體旅遊規劃工具、活動 RSVP 網站，或家庭食譜盒。
- **網站、API 與互動趣味內容**: 個人作品集、以 Node.js、Python 或 Go 撰寫的 REST API，或具有共用 排行榜的動畫瀏覽器遊戲。

描述您想建置的內容，Antigravity 會在聊天中處理 Google Cloud 設定\n：託管（Google Cloud Run）、自訂 `.cloud.run` 位址、具有範圍存取規則的常駐 資料庫（Cloud Firestore），以及 Google 登入 （Firebase Authentication）。如果應用程式超出 **Google Cloud Starter Tier**、您可以 就地升級，無須重新部署。

---

## 開始使用

標題為「開始使用」的章節

無需手動安裝外掛程式。當你在 Remote Agents 對話中要求 Antigravity 建置並 發佈 Web App 時，代理會在撰寫程式碼前提示你 連接 Google Cloud。

若要建置並部署你的第一個應用程式，請執行以下操作：

1. 開始 [遠端代理](/docs/remote-agents#start-in-the-app-mobile-app-or-cli) 對話。在該 **Antigravity 應用程式**，切換 **這部電腦** 至 **遠端**; 在 CLI 中，執行 `agy --remote-agent`.
2. 請 Antigravity 建置並部署您的 App，或從一個 [範例提示詞](#example-prompts).
3. 出現提示時，連接 **Google Cloud：Antigravity 應用程式** 且已使用相同的 個人 Google 帳戶登入 Antigravity：  **Antigravity App 與 web**：按一下 **新增** （或 **登入**) 於聊天內 卡片上. **Antigravity Mobile**：點選 **連結** 在聊天內卡片上，或開啟 **設定** > **管理外掛程式** (Android) 或 **設定** > **外掛程式** (iOS 和 iPadOS). **Antigravity CLI**：執行 `/plugin` 並登入 **Google Cloud： Antigravity 應用程式**.
4. 若代理未自動繼續，請在同一對話中 傳送後續訊息。
5. 若出現提示，請接受服務條款並在聊天中確認你的專案 （符合資格的帳戶會自動取得免費 Starter Tier 專案）。
6. 開啟傳回的 HTTPS URL 以檢視你的即時 App。

在以下位置可用時 **Antigravity 應用程式** 或在 [antigravity.google.com](https://antigravity.google.com)、您也可以事先透過開啟以下項目來連接 **應用程式** 在右側面板中，並按一下 **連接 Google Cloud**:

![Apps sidecar 新手引導卡片，提示您連接 Google Cloud，以取得即時 HTTPS URL、Cloud Run 代管、資料庫、登入，以及最多 10 個無須信用卡的免費應用程式](/assets/image/docs/apps/apps-connect-google-cloud.png)

---

## 範例提示詞

標題為「提示詞範例」的章節

選擇一個類別，並在新對話中從獨立提示詞開始。按一下 **在應用程式中開啟** (然後切換 **這部電腦** 至 **遠端** 傳送前），或 開啟下拉箭頭並選擇 **網頁應用程式** (在行動裝置上, 點按 **在網頁中開啟** 直接）以直接啟動 [遠端代理](/docs/remote-agents) 工作階段 在您的瀏覽器中。因為 `.cloud.run` 子網域在全域範圍內必須唯一， Antigravity 會要求您在對應前先選擇可用的名稱。

[業務](#tab-panel-280)[團隊與群組](#tab-panel-281)[純屬娛樂](#tab-panel-282)業務[標題為「商務」的章節](#sr-tab-3)**小型企業預約入口網站**: 公開排程、Google Sign-In、已儲存的 預約，以及擁有者檢視（在以下位置預覽 **預約入口網站** 分頁）。`Build a class booking web app for a neighborhood ceramics studio with a weekly schedule, category filters, and live open-spot counts, and seed sample classes. Let visitors browse without signing in, sign in with Google to reserve or cancel spots, and give my Google Account as the studio owner a schedule view to manage bookings and class capacity, saving data in Cloud Firestore. Deploy it live to Google Cloud Run and suggest a custom .cloud.run domain to map.`**報價與發票產生器**: 無需登入或資料庫——發布第一個應用程式的最快方式。`Build an interactive quote and invoice builder for freelancers with editable line items, quantities, tax and discount controls, a live formatted preview, and a print-ready layout, with no sign-in or database required. Deploy it live to Google Cloud Run and share the HTTPS URL.`團隊與群組[標題為「團隊與群組」的章節](#sr-tab-4)**客戶意見回饋與產品藍圖看板**: 公開瀏覽、每位使用者一次投票， 以及擁有者管理的狀態欄。`Build a public customer feedback and roadmap board where visitors can browse and filter feature requests, sign in with Google to submit ideas and upvote items once per user, and let the board owner (my Google Account) move requests across Planned, In progress, and Shipped. Store data in Cloud Firestore, deploy it live to Google Cloud Run, and suggest a custom .cloud.run domain to map.`**共用群組旅行規劃器**: 以電子郵件邀請的成員、共用行程、 打包清單與分攤費用。`Build a collaborative group trip planner where I can create a trip and invite friends by Google Account email. After signing in with Google, invited trip members can join, add stops to a day-by-day itinerary, check off a shared packing list, and log and split expenses with calculated running balances. Save data in Cloud Firestore scoped to signed-in trip members, deploy it live to Google Cloud Run, and suggest a custom .cloud.run domain to map.`純屬娛樂[標題為「純屬好玩」的章節](#sr-tab-5)**動畫軌道彈弓遊戲**: 立即遊玩公開排行榜， 或使用 Google 登入以儲存您每關的最佳成績（在以下位置預覽 **瀏覽器遊戲** 分頁）。`Build an animated orbital slingshot puzzle game on HTML5 Canvas where players drag to aim and launch a probe around glowing planets, gravity wells, and drifting asteroids into a target beacon across six handcrafted levels, with a curved trajectory preview, particle trails, and star ratings. Let visitors play right away and view the public leaderboard without signing in, and sign in with Google to save their own best score per level (display name and score only, no email addresses) in Cloud Firestore. Deploy it live to Google Cloud Run and suggest a custom .cloud.run domain to map.`

---

## 包含什麼

標題為「包含內容」的章節

Antigravity Apps 端到端佈建並管理您的 Google Cloud Run 部署——涵蓋免費 Starter Tier 託管、從聊天即時管理（或 **應用程式** sidecar，若可用）、自訂 `.cloud.run` 網域與全端 後端。

### 級別限制

標題為「層級限制」的章節

符合資格的個人帳戶可獲得一個由 Google 管理的 **No-cost** Starter Tier 專案（跨支援的 Google 工具共用、無固定到期日且無須 信用卡），或者您可以部署至任何現有的付費 Google Cloud 專案：

| 功能 | 免費 Starter Tier | 標準 Google Cloud 計費 |
| --- | --- | --- |
| **即時 App（Cloud Run 服務）** | 最多 **10 個免費應用程式** 每個 Starter Tier 專案（在支援的 Google 工具之間共用，例如 Google AI Studio） | 標準 Google Cloud 專案配額 |
| **需要信用卡** | 否（免費 Starter Tier，無需帳單帳戶） | 是（已連結 Cloud Billing 帳戶） |
| **HTTPS URL 與 `.cloud.run` 網域** | 已包含 | 已包含（另含第三方自訂網域） |
| **擴展與部署** | 單一支援區域、縮減至零、每項服務最多 1 個執行個體、無啟動 CPU 提升、直接上傳預先建置的檔案（`--no-build`) | 多區域、完整自動調整規模、自訂 CPU／記憶體，以及伺服器端容器建置 |
| **Starter Tier 服務** | Cloud Firestore、Firebase Auth（Google 登入）與 Firebase SQL Connect（PostgreSQL） | Cloud Firestore、Firebase Auth 與所有 Google Cloud API（標準配額） |
| **已連接的服務** | Google Maps Platform（Maps Demo Keys）與特定 Google Workspace API（非 Starter Tier 服務；僅受其自身服務條款規範，Google Workspace API 另有獨立使用層級） | 標準 Google Maps Platform 與 Google Workspace API |

若你的帳戶不符合 Starter Tier 資格——或當你需要超過 10 個 App、自動調整規模、第三方網域或其他 Google Cloud API 時——請使用 標準 Google Cloud 專案，或在聊天中請 Antigravity 升級你的 專案（或點按 **升級** 於 **應用程式** sidecar，若可用）以連結 帳單 **就地** 無須重新部署。連結 Cloud Billing 帳戶 不會自動移除 Cloud Firestore 每日配額上限（請透過在 Firebase 控制台中升級資料庫來移除；請參閱 [新增帳單以取得更多 Firestore 配額](https://firebase.google.com/docs/ai-assistance/ai-studio-integration#add-billing)) 或變更 Google Workspace API 用量分級或配額. 如需支援的服務、 資格規則和升級詳細資料, 請參閱 [Google Cloud Starter Tier 總覽](https://docs.cloud.google.com/docs/starter-tier).

### 在 sidecar 中管理即時 App

標題為「在 sidecar 中管理即時應用程式」的章節

該 **應用程式** sidecar 已在下列項目中啟用 **Antigravity 應用程式** (`2.38.0+`, 在 一個 **遠端** 對話）並在 [antigravity.google.com](https://antigravity.google.com), 開啟 **應用程式** 在 右側面板中管理部署，無需執行指令。在 **Antigravity Mobile**, **Antigravity CLI**, 或任何工作階段, 若沒有 **應用程式** sidecar，透過聊天管理部署。

![Apps sidecar 顯示免費 Starter Tier 專案，其中有三個已部署的 Cloud Run 應用程式、Cloud Run 與已對應的 .cloud.run URL、3/10 免費應用程式配額列，以及「升級」按鈕](/assets/image/docs/apps/apps-sidecar-live.png)

The **應用程式** sidecar 包含下列控制項：

- **專案切換器**: 在作用中的 Google Cloud 專案之間切換（Starter Tier 專案會顯示 **No-cost** 標籤）。
- **服務清單**: 查看即時狀態、編輯顯示 **名稱** 或 `.cloud.run` **URL**, 複製或開啟 HTTPS URL, 並按一下服務的齒輪 圖示以查看 Cloud Run 詳細資料和指標.
- **配額與主控台**: 追蹤您的 **10 個免費應用程式** 配額，請按一下 **升級** 在 Starter Tier 上（或 **連結帳單** 在未計費的標準專案上）以在 Google Cloud 主控台中完成，無需重新部署，或按一下 **主控台** 在頁尾開啟 Google Cloud 主控台。

若要更新運作中的應用程式，請在聊天中要求 Antigravity 進行變更並重新部署 到相同服務。若要下線應用程式，請在聊天中要求 Antigravity 刪除該 服務與任何已對應的 `.cloud.run` 網域，或在 Google Cloud 主控台中刪除它們（在主控台中刪除服務不會自動移除其 `.cloud.run` 對應）。

### 自訂 `.cloud.run` 網域

標題為「自訂 .cloud.run 網域」的章節

每個 App 都會獲得一個 HTTPS Cloud Run URL。若要對應自訂 `<subdomain>.cloud.run` 網域且不需額外費用，在聊天中詢問 Antigravity——或在可用時，點選 服務上的編輯（鉛筆）圖示，位於 **應用程式** sidecar，輸入您的 子網域，然後按一下 **儲存**. 您也可以重新命名應用程式的顯示 **名稱** 在 同一個編輯器中，不變更其 Cloud Run 服務 ID；URL 更新大約需要 8–10 秒。如果您在 sidecar 中對應它，且您的應用程式使用 Google 登入，之後請在聊天中要求 Antigravity 授權新網域。

![Apps sidecar 內嵌編輯器，用於重新命名應用程式顯示名稱並對應自訂 .cloud.run 子網域](/assets/image/docs/apps/apps-domain-editor.png)

自訂 `.cloud.run` 子網域必須遵循下列規則：

- **唯一性**: 在 Google Cloud 中必須全域唯一。
- **長度與字元**: 6–63 個小寫字母（`a`–`z`), 數字 (`0`–`9`), 或連字號 (`-`); 必須以字母或數字開頭和結尾 (無 點或路徑, 且不能開頭為 `xn--`).
- **不允許的區段**: 以連字號分隔的 Google Cloud 區域名稱（例 如 `us-central1`）與 `admin`, `api`, `auth`, `cloud`, `gcp`, `google`, `www`.
- **不允許的完整子網域**: `canary`, `development`, `preview`, `production`, `sandbox`, `staging`, `testing` (複合名稱, 例如 `my-sandbox.cloud.run` 允許）。其他受限名稱也可能被 拒絕。

### 後端與 Google Cloud API

標題為「後端與 Google Cloud API」的章節

- **Firebase Auth（Google 登入）**: Antigravity 會建立或重複使用 Firebase Web App、啟用 Google Sign-In，並授權您的 Cloud Run 與 `.cloud.run` 部署或在聊天中對應時產生的重新導向 URI（請預留最多一 分鐘讓其傳播）。如果您對應或變更 `.cloud.run` 該位置的網域 **應用程式** sidecar，請在聊天中要求 Antigravity 授權新網域。
- **Cloud Firestore**: Antigravity 會佈建 Firestore 資料庫並部署 具範圍的 `firestore.rules` (預設為經身分驗證、以使用者為範圍的存取權, 或 在要求時公開讀取).
- **Firebase SQL Connect**: 對於關聯式資料庫，Antigravity 會佈建 由 Cloud SQL for PostgreSQL（developer edition）支援的 PostgreSQL。直接 從 Google AI Studio 匯出的 Cloud SQL 資料庫與 此整合不相容。
- **已連接的服務**: Starter Tier 專案也可以連接至 **Google Maps Platform** (使用自動佈建的 Maps Demo Keys) 並選取終端使用者 **Google Workspace API** (Drive, Docs, Sheets, Slides, Calendar, Gmail, Forms, Tasks, 和 Picker). 連結的服務不是 Starter Tier 服務, 僅受其各自的《服務條款》規範 (Google Workspace API 也遵循另一套用量分級模式); 請參閱 [Starter Tier 已連接的服務](https://docs.cloud.google.com/docs/starter-tier#connected-services).

**要帶入您自己的程式碼嗎？** App 必須監聽 `0.0.0.0:${PORT:-8080}` 在 Cloud Run 中（Antigravity 會自動為它建置的應用程式設定此項）。Starter Tier 直接上傳支援 Node.js（`nodejs24` / `nodejs22`), Python (`python314` / `python313`), 和 Go (`go126`，或 `osonly24` 適用於預先編譯的二進位檔）。

---

## 疑難排解

「疑難排解」章節

| 症狀 | 該怎麼做 |
| --- | --- |
| **找不到 App 或無法連接 Google Cloud** | 確認您位於一個 [遠端代理](/docs/remote-agents) 對話（非本機工作階段）並使用個人帳戶登入 **Google AI Pro** 或 **Google AI Ultra** 帳戶。使用相同的個人 Google 帳戶從聊天內提示詞連接，該 **應用程式** sidecar（若可用），或 `/plugin` 於 **Antigravity CLI** 而非執行 `gcloud auth login`. 如果 **應用程式** sidecar 未顯示在您的工作階段中，請在聊天中連接，或 `/plugin` 並在聊天中管理部署。 |
| **帳戶不符合 Starter Tier 資格** | Starter Tier 資格要求：無進行中或先前的付費 Cloud Billing 帳戶、足夠的帳戶活動，以及支援的地區（請參閱 [Google Cloud Starter Tier 資格](https://docs.cloud.google.com/docs/starter-tier#eligibility)). 改為選取或建立已啟用計費的標準 Google Cloud 專案. |
| **首次部署期間的服務條款提示詞** | 在聊天中檢視並確認接受，讓 Antigravity 完成佈建您的免費 Starter Tier 專案。 |
| **已達到 10 個應用程式的 Starter Tier 上限** | 刪除未使用的 Cloud Run 服務（以及任何附加的 `.cloud.run` 對應）在聊天中或 Google Cloud 主控台中，切換至現有的計費專案，或在聊天中要求 Antigravity 升級您的專案（或按一下 **升級** 於 **應用程式** sidecar，若可用）以就地連結帳單，無須重新部署。 |
| **現有存放庫無法在 Starter Tier 上啟動** | Starter Tier 直接上傳您預先建置的工作區（`--no-build`). 請確認 `.gcloudignore` 不排除執行階段相依性，例如 `node_modules/` 或建置輸出資料夾。 |
| **`.cloud.run` 網域遭拒** | 確認子網域為 6–63 個小寫字母、數字或連字號，且不以以下字元開頭或結尾 `-`, 尚未被其他應用程式佔用, 並遵循保留名稱規則於 [自訂 `.cloud.run` 網域](#custom-cloudrun-domains). |
| **變更以下項目後 Google 登入失敗 `.cloud.run` 網域** | 對應或變更 `.cloud.run` 該位置的網域 **應用程式** sidecar 不會自動更新 Firebase Auth。請在聊天中要求 Antigravity 授權新網域，然後等待最多一分鐘讓其傳播。 |

---

## 後續步驟

「後續步驟」章節

- [Google Cloud Starter Tier 總覽](https://docs.cloud.google.com/docs/starter-tier): 支援的服務、資格條件與升級詳情。
- [遠端代理](/docs/remote-agents): 了解雲端環境、GitHub 資源、環境變數與網路密鑰的運作方式。
- [Antigravity Mobile](/docs/mobile/overview): 從 Android、iOS 與 iPadOS 建置、監控並部署遠端 應用程式。

上一個
遠端代理

下一步
自訂子代理

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
