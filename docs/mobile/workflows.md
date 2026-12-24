行動工作流程與 UI - Antigravity Mobile
行動版
Antigravity Mobile
開始使用
行動工作流程與 UI - Antigravity Mobile Antigravity Mobile 開始使用
Antigravity Mobile
# 行動工作流程與 UI

標題為「行動工作流程與 UI」的章節

Antigravity Mobile 將桌面 Antigravity 代理儀表板調整為原生的 **Android Material 3** 和 **iOS 26** 介面——針對手機上的單手分流，以及展開的 Android 摺疊裝置、Android 平板電腦、iPhone Duo 與 iPad 上的雙窗格並排檢視最佳化。

使用下方分頁查看每個核心工作流程在行動裝置上的行為。

---

## 核心行動工作流程

標題為「核心行動工作流程」的章節

[遠端代理](#tab-panel-461)[遠端控制](#tab-panel-462)[核准](#tab-panel-463)[差異與檔案](#tab-panel-464)[外掛程式](#tab-panel-465)遠端代理[標題為「遠端代理」的章節](#sr-tab-1)遠端執行自主任務[標題為「遠端執行自主任務」的章節](#run-autonomous-tasks-remotely)當您選取 **遠端** 在撰寫器範圍列中，您的工作階段會在隔離、由 Google 管理的雲端沙箱中執行（[遠端代理](/docs/remote-agents/?tab=mobile)). **常駐背景執行**：鎖定你的手機、切換 App，或登上飛機——代理會持續執行，並將每一步同步回你的儀表板。 **GitHub 存放庫與獨立執行**：在個人 Google 帳戶上，以 App 內 OAuth 連結 GitHub 以建立專案 (**從 GitHub 存放庫…**) 並挑選你的目標分支 (GitHub 儲存庫連結在 Google Workspace 帳戶上無法使用；請參閱 [Remote Agents 可用性](/docs/remote-agents#availability))。你也可以啟動不含專案的獨立執行 (**無專案**，或 **空專案** 在 Android 的專案選擇器中）或繼續現有的遠端專案。（Google Drive 選擇器與持久性專案檔案上傳是在桌面或網路版上設定。） **模型、思考程度與權限**：從支援的前沿模型中挑選 (包括方案符合資格的預設 **Orchestrator** 變體），調整思考強度（Low、Medium、High、Extra 或 Max，視支援情況而定），並設定您的 **遠端** 權限預設集（**要求審查** / **要求審查** 或 **Turbo**) 每個對話，或在下列項目下 **設定 > 權限** (新增 **遠端** 對話預設為 **Turbo**，繼承的選項會標記 **來自設定**)。自訂 **Orchestrator** 規劃器與強度控制項——以及 **自動** 主機支援時的權限預設集——可在配對的 Remote Control 工作階段上使用。 **附件**：每個回合附加最多 10 個檔案或相片 (在下列情況下每個上限 8 MiB **遠端**；在已配對的遠端控制主機上每個上限 20 MiB；每個回合總計 80 MiB；內嵌遠端附件支援文字、程式碼和圖片——在啟用時另支援 PDF——不包含音訊、影片和封存檔)。 **步驟檢查清單、即時預覽、排程任務同意與控制**：在撰寫器上方可展開的步驟核對清單中追蹤進度 (例如， `4/5` 至 `5/5 steps` 即時勾選完成），直接在應用程式中開啟互動式 HTML 頁面與 SVG 預覽（**預覽** 和 **程式碼**)，預覽 `http://localhost:<port>` 代理啟動的伺服器，並點按 **即時觀看** 在執行中的 `browser` 子代理卡，檢視即時畫面。當您要求遠端代理在您離線時執行排程任務，請內嵌授權一次性離線存取（**連結** 和 **重試**)，或點選 **停止** 隨時重新導向執行。 ![iPhone 上 Antigravity Mobile 即時產出物預覽，以及 Pixel 上的 Review Changes 統一差異](/assets/image/docs/mobile-live-run-dec6.jpg)遠端控制[「遠端控制」章節](#sr-tab-2)從行動裝置操控你的本機工作站[標題為「從行動裝置操控你的本機工作站」的章節](#steer-your-local-workstation-from-mobile)當你啟用 [遠端控制](/docs/remote-control/?tab=mobile) 在桌面 Antigravity App 中（`2.11.0+`; `2.40.0+` 適用於工作帳戶）、Googlebook（`2026.11.30+`)，或 CLI (`1.1.18+`; `1.5.28+` 適用於工作帳戶），您配對的電腦會與下列項目並列顯示 **遠端** 於 **裝置** 表單： **加密的 WebRTC 傳輸與即時主機狀態**：立即查看每台工作站是否 **已連接 · 直接** (在你的本機網路上點對點)， **已連接 · 經中繼**, **可用** (當兩台以上電腦使用中時在線上待命，依需求連線)， **連接中…**, **重新連線中…**, **已鎖定**，或 **離線**，從下列位置篩選你的首頁儀表板 **所有裝置** Antigravity 標記旁的選擇器（**所有裝置**, **遠端**，任何已配對的電腦，或 **連接電腦…**，依帳戶記住)，如果對話同時在主機上的另一個 App 中開啟，你會收到內嵌通知。 **生物辨識與螢幕鎖定安全性**：遠端控制工作階段在 Android 上預設受 Android 生物辨識或裝置螢幕鎖定保護，在 iOS 和 iPadOS 上則受 Face ID、Touch ID (在 iPhone Duo 上) 或密碼保護。你可以切換 **要求驗證** 依 Google 帳戶，在下列位置 **設定 > 已連接的電腦** (Android) 或 **設定 > 已連接的電腦** (iOS 和 iPadOS)；將其關閉需要重新進行生物辨識、密碼或螢幕鎖定檢查。 **內建 QR 掃描器與即時交接連結**：直接在 Antigravity Mobile 內掃描主機 QR 碼——或開啟 `antigravity.google.com` `/r/` 或 `/remote/` 透過 Android App Links 或 iOS Universal Links 連結（應用程式內解析器也接受 `antigravity.google` 連結）——直接跳入該即時 Remote Control 工作階段。 **原生存放庫、資料夾、分支與 worktree 挑選器**：挑選主機上的任何本機儲存庫，選取 **從 GitHub 複製…** 或 **開啟資料夾…** （包括 **新增資料夾**)，切換分支，或從行動裝置底部工作表建立隔離的 Git 工作樹。 **即時瀏覽器接管與 localhost 預覽**：點選 **即時觀看** 在執行中的 `browser` 子代理卡，即時觀看畫面並點按 **取得控制權** / **交還** (Android) 或 **取得控制權** / **交還** (iOS 和 iPadOS) 以在你已配對的工作站上點選、導覽或以互動方式登入。點選 `http://localhost:<port>` 連結會開啟隔離的應用程式內網路預覽（不支援 WebSockets 與 SSE）。 ![iPhone 深色與淺色模式下的裝置切換器，以及 Android Pixel 在「所有裝置」、Remote 與已配對的 Remote Control 電腦之間切換](/assets/image/docs/mobile-remote-control-devices.jpg)核准[標題為「核准」的章節](#sr-tab-3)從任何地方安全地解除代理卡關[標題為「從任何地方安全地解除代理卡關」的章節](#unblock-agents-safely-from-anywhere)Antigravity Mobile 不必讓您翻找聊天記錄，而是透過儀表板、鎖定畫面提醒與互動式核准卡片呈現待決事項： **即時儀表板分類處理**: 開啟 **檢視選項** (每當有執行等待你處理時會顯示標記) 以依下列條件篩選 **需要你** 或 **已封存** 並切換 **分組依據** (**狀態** — **已釘選**, **未讀**, **執行中**, **閒置** — or **專案**)，加上依標題或專案的即時用戶端搜尋。 **細緻的核准卡片**：以依動作劃分範圍的選項，核准或拒絕終端機指令、檔案存取、工具呼叫和外部瀏覽器 URL： **允許** （或 **允許一次**), **允許用於這次對話**，並已確認 **一律允許** (iOS 和 iPadOS) / **一律允許** (Android) 在有提供時，加上 **拒絕** 或 **拒絕並附上指示…**。你也可以直接回答多選澄清問題；在 Android 上，從主要撰寫器傳送訊息會以你的回覆略過待處理的問題，而內嵌計畫卡片提供一鍵 **繼續** 核准並提交佇列中產出物留言的按鈕。 **私密推播提醒**：分開的 **需要你** 和 **Finished runs** 頻道會遮蔽鎖定畫面上的敏感詳細資訊。在 Android 上，通知會合併為單一群組，你可以直接從通知欄回答釐清問題，或將進行中的討論串彈出為浮動 **氣泡**. ![Antigravity Mobile 首頁儀表板分流處理，在 iOS 和 Android 上顯示「需要你處理」的待核准項目，以及跨 Remote 與已配對電腦的「所有裝置」執行](/assets/image/product/antigravity-mobile/dashboard-needs-you.jpg)差異與檔案[標題為「差異與檔案」的章節](#sr-tab-4)檢視差異、產出物與子代理[標題為「檢查差異、產出物與子代理」的章節](#inspect-diffs-artifacts-and-subagents)Antigravity Mobile 內建原生檢視器，專為在大小螢幕上都能清楚閱讀交付成果而打造： **檢閱變更統一差異檢視器**：檢視目前回合中每個檔案新增與移除的行，或點選 **檢視檔案** 在展開的檔案卡片上，以開啟完整的工作區檔案。在展開的 Android 摺疊裝置與 Android 平板電腦上（`600dp+`)、展開的 iPhone Duo 和 iPad 上，差異檢視器會在即時對話旁的並排檢視窗格中開啟，你可以隨時收合或隱藏側邊欄以全螢幕閱讀。 **互動式 HTML 與 `localhost` 預覽**：點選已產生的 `.html` 或 `.svg` 檔案與頁面產出物，在保留狀態的沙箱檢視器中直接執行自成一體的應用程式、儀表板與圖表，並具備 **預覽** 和 **程式碼** 模式、與對話串中的內嵌 HTML 互動，或開啟 `http://localhost:<port>` 在隔離的應用程式內預覽中的連結。 **豐富的產出物與原生檢視器**：閱讀格式化的 Markdown、語法醒目提示的程式碼區塊、LaTeX 數學式、輪播、內嵌 PDF (Android 上為 Jetpack PDF；iOS 上為 PDFKit)、內嵌影片播放和可縮放圖片——然後透過原生方式匯出 **儲存** 或 **分享**. **行內產出物留言與引用**：選取 Markdown 產出物內的段落以加入編號的內嵌 **評論** (排入審查佇列或切換為 **立即傳送**)，或選取代理回覆中的文字並點選 **引用** 將該段落暫存於撰寫器上方。（如需內嵌 diff 行註解，請在桌面開啟同步的對話 [Antigravity 應用程式](/docs/review-changes/?tab=mobile).) **子代理、Swarm 與即時瀏覽器畫面**：從撰寫器上方常駐的狀態膠囊追蹤執行中或等待中的子代理 (例如， **1 個子代理執行中**, **1 個子代理等待中** 在 iOS 上，或 **1 個子代理需要核准** 在 Android 上），開啟 **子代理** 從對話溢位選單瀏覽 **使用中** 和 **上一個** 子代理，或點按任何內嵌子代理卡，檢視其唯讀逐字稿，並點按 **停止** 中斷它。從 Swarm 協調者訊息開啟 **群組** 表單，以檢視看板貼文並跳入工作者；在執行中的 `browser` 子代理卡，點按 **即時觀看** 串流畫面（或在 Remote Control 主機上取得互動式控制）。 ![iOS 上的 Antigravity Mobile 互動式產出物預覽，以及 iOS 與 Android 上的 Review Changes 統一差異](/assets/image/docs/mobile-diffs-artifacts-dec6.jpg)外掛程式[「外掛」章節](#sr-tab-5)隨時隨地瀏覽並授權外掛程式[標題為「隨時隨地瀏覽並授權外掛程式」的章節](#browse-and-authorize-plugins-on-the-go)開啟 **設定 > 管理外掛程式** (Android) 或 **設定 > 外掛程式** (iOS 和 iPadOS) 以探索並連結整合——包括 **Google Workspace**, **GitHub**, **與 Google 攜手建置** （加上 **Google Cloud：Antigravity 應用程式** 於 **遠端** 適用於 Google AI Pro 與 Google AI Ultra 個人帳戶），以及合作夥伴外掛程式，例如 **Linear**, **Notion**，與 **Sentry**——適用於 **遠端** (**遠端外掛程式** / **遠端外掛程式**) 或任何已配對的遠端控制電腦 (**`<Computer> plugins`** / **`<Computer> Plugins`**). On **遠端**，OAuth Marketplace 外掛程式 (包括 Google Workspace 應用程式和 GitHub) 僅在個人 Google 帳戶上提供 (請參閱 [Remote Agents 可用性](/docs/remote-agents#availability)). **跨環境的「瀏覽」與「已安裝」分頁**：在下列項目之間切換 **遠端** 與配對的電腦，查看哪些外掛程式已 **已連接**, **已安裝**，或已標記的 **需要重新連接**，開啟或關閉已安裝的外掛程式，並在 Android 上以下列方式展開架子 **顯示更多** 和 **顯示較少**。遠端控制對話內的內嵌外掛程式卡片會直接在該已配對的電腦上連結並安裝 (在 Android 上，於主機安裝外掛程式或技能前會顯示明確的確認提示)，並在準備好後繼續該回合。 **應用程式內 OAuth 與憑證登入**：透過安全的系統瀏覽器工作表授權、重新連結或管理多個帳戶 (Android 上為 Chrome Custom Tabs； `ASWebAuthenticationSession` 在 iOS 上），包括貼上代碼 OAuth，以及外掛程式需要時的 API 金鑰或 HTTP Basic 憑證登入。 ![Antigravity Mobile 外掛程式畫面，在 iOS 和 Android 上以深色模式顯示「瀏覽」和「已安裝」分頁，以及 Google Workspace 和 Build with Google 整合](/assets/image/docs/mobile-plugins-dec6.jpg)

---

## 輸入、斜線指令、提及與聽寫

標題為「輸入、斜線指令、提及與口述」的章節

- **斜線指令、技能、工作流程與 MCP 提示詞**：輸入 `/` 在行動版撰寫器中，觸發斜線指令、已安裝的 [技能](/docs/skills/)，工作流程，以及 (在遠端控制工作階段上) 從你的帳戶或主機同步的 MCP 提示詞。
- **情境 `@` 提及**：輸入 `@` 在兩者的撰寫器中 **Android** 和 **iOS** 提及檔案、資料夾、過去的對話與規則。
- **內建語音聽寫與 Live Voice 的比較**:  兩者皆是 **Android** 和 **iOS / iPadOS** 在撰寫器內建麥克風聽寫按鈕，可免手持擷取提示詞（點按 **傳送** 錄製期間會自動完成進行中的語音）。Android 還另外提供 **語音執行** 可從任何地方啟動口述執行的快速設定圖塊。 雙向即時 [語音模式](/docs/voice-mode/) (Gemini Live) 在行動裝置上不受支援。

![Antigravity Mobile @ 提及上下文挑選器，在 iOS 和 Android 上顯示「全部」、「檔案」、「執行」和「規則」篩選器](/assets/image/docs/mobile-mentions-ios-android.jpg)

---

## 平台亮點：Android 與 iOS 比較

標題為「平台亮點：Android 與 iOS 比較」的章節

兩款應用程式都提供相同的核心代理儀表板、雲端代理、生物辨識保護的 Remote Control、內建 QR 掃描器、核准、行內 Markdown 產出物留言、差異、Swarm 面板、即時瀏覽器串流、localhost 預覽、 `@` 提及、語音聽寫與 Plugin Marketplace，同時善用每個平台的原生 OS 優勢：

| 平台能力 | Android (14+) | iOS 與 iPadOS（26+） |
| --- | --- | --- |
| **外觀** | Material 3 UI，具備系統、淺色與深色主題，以及 Full color、Zenith 與 Graphite 應用程式標誌飾面 | iOS 26 UI，具備系統、淺色與深色主題，以及 Full color、Zenith 與 Graphite App 標誌飾面 |
| **大螢幕分割檢視** | 在展開的摺疊裝置（可感知轉軸，例如 Pixel Fold）與 Android 平板電腦上可拖曳的雙窗格分割（`600dp+`) | iPad 與展開的 iPhone Duo 上的雙窗格側邊欄與對話或差異檢查器 |
| **多工處理與快速鍵** | 浮動的 Android Bubbles、 **新增執行** 和 **語音執行** 快速設定圖塊，以及啟動器捷徑 | 分開 **需要你** 和 **Finished runs** 推播警示、Universal Links（`/r/`, `/remote/`），與 `antigravity://` 連結 |
| **安全性與擷取** | 生物辨識或螢幕鎖定主機解鎖、App Links、通知內回覆、分享面板，以及 **詢問 Antigravity** | Face ID、Touch ID（iPhone Duo）或密碼主機解鎖、已遮蔽的鎖定畫面提醒，以及應用程式內 QR 掃描器 |
| **媒體與輸入框** | 行內 PDF 與影片播放、一鍵 **繼續** 關於方案、語音聽寫、 `@` 提及、 `/` 選單，以及 **引用** | 行內 PDF 與影片播放、語音聽寫、 `@` 提及、 `/` 選單，以及 **引用** |

[Android](#tab-panel-466)[iOS 與 iPadOS](#tab-panel-467)Android[標題為「Android」的章節](#sr-tab-6)![Antigravity Mobile 在 Android 上並排運行，涵蓋 Pixel 11 Pro 與展開的 Pixel 11 Pro Fold，採雙窗格分割檢視](/assets/image/product/antigravity-mobile/form-factors-android.jpg)iOS 與 iPadOS[標題為「iOS 與 iPadOS」的章節](#sr-tab-7)![Antigravity Mobile 在 iOS 與 iPadOS 上並排運行，涵蓋 iPhone 18 Pro、展開的 iPhone Duo 與橫向 iPad Pro](/assets/image/product/antigravity-mobile/form-factors-ios.jpg)

---

## 疑難排解

「疑難排解」章節

| 症狀 | 該怎麼做 |
| --- | --- |
| **配對的電腦顯示離線** | 確認桌面 Antigravity App（`2.11.0+`; `2.40.0+` 適用於工作帳戶）、Googlebook（`2026.11.30+`)，或 CLI (`1.1.18+`; `1.5.28+` 適用於工作帳戶）處於喚醒、線上狀態，已登入相同的 Google 帳戶，且已啟用 Remote Control（包括在 [Gemini Admin Console](/docs/business/gemini-admin-console#remote-features) 適用於工作帳戶）。 |
| **已配對的電腦顯示已鎖定** | 點按電腦並以生物辨識、Face ID、Touch ID、密碼或裝置螢幕鎖定進行驗證（由以下控制： **要求驗證** 下方 **設定 > 已連接的電腦** / **已連接的機器**). |
| **已配對的電腦顯示可用** | 當超過兩台配對電腦上線時，待命主機會顯示為 **可用**——點按主機，透過 WebRTC 依需求連線。 |
| **外掛程式顯示需要重新連線** | 開啟 **設定 > 管理外掛程式** (Android) 或 **設定 > 外掛程式** (iOS 和 iPadOS)，選取 **遠端** 或配對的電腦，並透過 OAuth 或憑證重新連線。 |
| **遠端執行無法使用或要求驗證** | 確認您已使用以下帳戶登入 [受支援的帳戶](/docs/mobile/overview/#eligibility) （包括 **託管遠端代理** 已為 Google Workspace 帳戶啟用），完成任何應用程式內驗證提示詞，或在以下位置查看用量與訂閱狀態 **設定**；否則選取已配對的遠端控制電腦。 |
| **本機預覽缺乏即時重新載入** | 隔離 `http://localhost:<port>` 預覽支援標準 HTTP 請求，不會代理 WebSockets 或 Server-Sent Events（SSE）；請重新載入預覽，或開啟主機瀏覽器以使用即時 socket。 |

---

## 後續步驟

「後續步驟」章節

- 安裝並使用以下方式登入 [開始使用 Antigravity Mobile](/docs/mobile/getting-started/) 或開啟 [下載頁面](/download/#antigravity-mobile).
- 在以下位置設定雲端沙箱與存放庫 [遠端代理](/docs/remote-agents/?tab=mobile)，或在下列位置配對你的工作站 [遠端控制](/docs/remote-control/?tab=mobile).
- 在以下位置連接 Google Workspace、GitHub 與合作夥伴工具 [外掛程式](/docs/plugins/?tab=mobile)，在下列位置查看所有行動功能 [功能總覽](/docs/features/?tab=mobile#antigravity-mobile-features)，或在下列位置探索重點 [Antigravity Mobile 產品頁面](/product/antigravity-mobile/).

上一個
開始使用

下一步
總覽

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
