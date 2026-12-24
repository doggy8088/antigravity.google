Antigravity Mobile 總覽
行動版
Antigravity Mobile
開始使用
Antigravity Mobile 總覽 Antigravity Mobile 開始使用
Antigravity Mobile
# Antigravity Mobile 總覽

標題為「Antigravity Mobile 總覽」的章節

**Antigravity Mobile** 將 Antigravity 代理儀表板帶到原生 **Android**, **iOS**，與 **iPadOS** 應用程式，讓你從任何地方啟動、監控、操控與核准代理工作。

不像只提供聊天的行動助理把你丟到空白討論串，Antigravity Mobile 直接開啟依以下分組的即時儀表板： **狀態** (**已釘選**, **未讀**, **執行中**, **閒置**）或 **專案**，具備已標記的 **檢視選項** 選單，用於 **需要你** 和 **已封存** 篩選條件，讓已完成的交付成果與待核准項目隨時容易找到。

Antigravity Mobile 在 Android（Pixel 11 Pro 與 Pixel 11 Pro Fold）以及 iOS 與 iPadOS（iPhone 18 Pro、展開的 iPhone Duo 與 iPad Pro）上的旁白導覽——涵蓋即時雲端執行、Remote Control 的裝置切換器、Review Changes 差異、互動式預覽、自適應分割檢視與外掛程式。此影片有聲音。

---

## 支援的裝置、作業系統版本與方案

標題為「支援的裝置、作業系統版本與方案」的章節

| 類別 | 支援 | 備註 |
| --- | --- | --- |
| **Android** | Android 手機、摺疊式裝置與平板（**Android 14 / API 34 或更新版本**) | 透過 Google Play 發行（`com.google.android.apps.antigravity`), 它會依外型規格自動服務 Android 手機、摺疊裝置和平板電腦, 以及 Googlebook 桌面版. |
| **iOS 與 iPadOS** | iPhone、iPhone Duo 與 iPad（**iOS 26 / iPadOS 26 或更新版本**) | Apple App Store 上的原生 SwiftUI 體驗，包括 iPad 與展開的 iPhone Duo 上的自適應分割檢視版面配置。 |
| **Google 帳戶** | 個人 Google 帳戶與符合資格的 Google Workspace 帳戶（Android、iOS 與 iPadOS） | 支援個人 Google 帳戶以及符合資格的 [Gemini Team](/docs/teams) 和 [Google Workspace pay-as-you-go](/docs/workspace#pay-as-you-go-eligibility) 在以下位置啟用遠端功能的帳戶： [Gemini Admin Console](/docs/business/gemini-admin-console#remote-features) (預設關閉) 於 Android, iOS, 和 iPadOS. **Gemini 企業版** 帳戶不支援行動裝置（使用桌面 [Antigravity 應用程式](/docs/install/), [Antigravity CLI](/docs/install/?tab=cli)，或 [IDE 擴充功能](/docs/install/?tab=ide)). |
| **遠端控制** | 所有個人方案；符合資格的 Google Workspace 帳戶（Android、iOS 與 iPadOS） | 與您的桌面配對 [Antigravity 應用程式](/docs/getting-started/) (`2.11.0+`; `2.40.0+` 適用於工作帳戶）、Googlebook（`2026.11.30+`), or [Antigravity CLI](/docs/cli/using/) (`1.1.18+`; `1.5.28+` 適用於工作帳戶）主機，透過加密的 WebRTC（需要 **遠端控制** 由管理員在工作帳戶上啟用）。 |
| **遠端代理** | 所有個人方案；符合資格的 Google Workspace 帳戶（Android、iOS 與 iPadOS） | 適用於 Free、Google AI Plus、 **Google AI Pro**，與 **Google AI Ultra** (Pro 和 Ultra 上更高的用量上限與擴充的模型存取權), 以及供符合資格且具有以下條件的工作帳戶使用 **託管遠端代理** 已在 Android、iOS 與 iPadOS 上啟用（Remote Agents 上的 GitHub 存放庫連線與 OAuth Marketplace 外掛程式需要個人 Google 帳戶——請參閱 [Remote Agents 可用性](/docs/remote-agents#availability))。在有提供的地方，符合資格的個人帳戶可以升級或點選 **管理訂閱** 在應用程式內的 **設定**. |
| **地區可用性** | 相同 [與 Google Antigravity 相同的國家與地區](/docs/faq/#mobile-regional-availability), 歐洲經濟區 (包括 EU), UK, 和瑞士除外 | Android 與 iOS/iPadOS 行動 App 均可在所有支援 Google Antigravity 的國家與地區使用，但歐洲經濟區（EEA——所有歐盟成員國、冰島、列支敦斯登與挪威）、英國（UK）與瑞士（包括相關地區）除外。在這些地區，Google Antigravity 仍支援桌面版（macOS、Windows、Linux 與 Googlebook）、網頁版、IDE 與 CLI。 |

---

## 從行動裝置執行代理的兩種方式

標題為「從行動裝置執行代理的兩種方式」的章節

Antigravity Mobile 與桌面共享相同的帳戶狀態、對話記錄與代理 harness [Antigravity 應用程式](/docs/overview/?tab=app), [Antigravity CLI](/docs/cli/using/)，以及網頁儀表板。使用下方分頁比較行動 App 內提供的兩種執行模式：

[遠端代理](#tab-panel-457)[遠端控制](#tab-panel-458)遠端代理[標題為「遠端代理」的章節](#sr-tab-1)在隔離且由 Google 管理的雲端沙箱中執行自主任務，無需讓筆電保持喚醒。 直接從您的 Android 手機、摺疊裝置或平板、iPhone、iPhone Duo 或 iPad，針對已連接的 GitHub 儲存庫與分支開始新的執行——或在沒有專案的情況下啟動獨立雲端執行——並繼續現有的雲端專案。 追蹤即時工具呼叫、測試執行、互動式 HTML 與 `localhost` 預覽、瀏覽器子代理畫面與摘要，即使離開辦公桌也能即時掌握。 將即時全端網頁 App 建置並發佈至 Google Cloud Run（每個 Google Cloud Starter Tier 專案最多 10 個免費 App，附 `.cloud.run` 網域）使用 [Antigravity Apps](/docs/apps) 在 Google AI Pro 與 Google AI Ultra 個人帳戶上。 當您回到桌面 Antigravity App、CLI 或網路儀表板時，繼續完全相同的對話。 請參閱 [遠端代理](/docs/remote-agents/?tab=mobile) 以查看方案資格與雲端沙箱詳細資料。遠端控制[「遠端控制」章節](#sr-tab-2)透過加密的 WebRTC，直接從您的行動裝置連線到線上的 Antigravity 桌面、Googlebook，或在您自己工作站上運行的 CLI 主機。 在…之間切換 **遠端** 以及任何配對的電腦（**已連接 · 直接**, **已連接 · 經中繼**, **可用**, **連接中…**, **重新連線中…**, **已鎖定**，或 **離線**) 從 **所有裝置** 和 **裝置** 表單。工作階段預設以生物辨識或裝置螢幕鎖定保護（**要求驗證** 於 **設定**)，你可以使用內建 QR 掃描器或下列方式配對新的主機 `/r/` 或 `/remote/` 連結。 從原生挑選器瀏覽本機存放庫、從 GitHub 複製、開啟或建立主機資料夾、選取分支，或建立隔離的 Git worktree。 檢視差異、開啟互動式 HTML 與 `localhost` 預覽、互動式控制即時瀏覽器子代理、回答釐清問題，並在離開鍵盤時核准本機工具呼叫。 請參閱 [遠端控制](/docs/remote-control/?tab=mobile) 以查看主機配對說明。

![iPhone 深色與淺色模式下的裝置切換器，以及 Android Pixel 在「所有裝置」、Remote 與已配對的 Remote Control 電腦之間切換](/assets/image/docs/mobile-remote-control-devices.jpg)

---

## 跨 Android、iOS 和 iPadOS 的自適應版面

標題為「Android、iOS 與 iPadOS 上的自適應版面配置」的章節

Antigravity Mobile 在每個平台的裝置系列中原生擴展——從單手手機分類，透過裝置、分支、模型與核准的快速底部工作表，到展開摺疊式裝置、Android 平板與 iPad 上的雙窗格並排工作區：

[Android](#tab-panel-459)[iOS 與 iPadOS](#tab-panel-460)Android[標題為「Android」的章節](#sr-tab-3)從 Android 手機（與摺疊後的外螢幕）上的精簡單手工作流程，轉換到展開的 Android 摺疊裝置上的雙窗格 Material 3 工作區，含可拖曳分隔線（`600dp+`, 在 Pixel 11 Pro Fold 等裝置上可感知鉸鏈) 以及 Android 平板電腦, 將即時討論串保留在左側, 互動式產出物預覽或 **檢視變更** 右側的差異。Android 並排顯示：Pixel 11 Pro 捲動 Review Changes 統一差異，旁邊是展開的 Pixel 11 Pro Fold 以雙窗格分割檢視執行即時對話與互動式產出物預覽。iOS 與 iPadOS[標題為「iOS 與 iPadOS」的章節](#sr-tab-4)在 iPhone（或以下裝置的外螢幕）上開始： **iPhone Duo**) 並在你開啟時自動展開為原生的 SwiftUI 雙窗格分割檢視 **iPhone Duo** 至其 7.6 吋內側螢幕，或在下列位置啟動 **iPad**，讓即時對話保持在互動式預覽旁， **檢視變更** 差異與外掛程式。iOS 與 iPadOS 並排：iPhone 18 Pro 以單手預覽產出物，與展開的 iPhone Duo 及橫向 iPad Pro 並列，執行原生雙窗格分割檢視工作區。

---

## 行動裝置與桌面及 CLI 的功能差異

標題為「行動裝置與桌面及 CLI 的功能差異」的章節

Antigravity Mobile 專注於隨時隨地啟動執行、分類處理通知、檢視交付成果並解除代理的阻礙，而更深入的 IDE 編輯與主機設定仍留在桌面與 CLI。

| 功能 | Antigravity Mobile | 桌面與 CLI |
| --- | --- | --- |
| **即時代理儀表板** | 依狀態或專案分組；依 Needs you、已封存或裝置篩選 | 支援 |
| **Remote Agents 與 Remote Control** | GitHub 存放庫、生物辨識鎖定的主機、QR 配對、分支與 worktree 挑選器 | 支援 |
| **核准與推播提醒** | 逐項動作核准、權限預設與私密鎖定畫面提醒 | 支援 |
| **產出物與程式碼差異** | 檢閱變更差異、HTML、SVG、PDF 與影片預覽、內嵌 Markdown 留言 | 支援 |
| **上下文、指令與聽寫** | `@` 提及、 `/` 指令與技能、附件、引用與語音口述 | 支援 |
| **即時瀏覽器與本機預覽** | 即時瀏覽器串流（在 Remote Control 上可接管）與 `localhost` 預覽 | 支援（應用程式） |
| **子代理與 Swarm** | 使用中狀態、唯讀逐字稿、停止控制和 Swarm 看板檢視 | 支援 |
| **外掛程式市集** | 瀏覽、切換並連接外掛程式，供 **遠端** 與配對的電腦 | 支援 |
| **模型與思考程度** | 前沿模型、思考層級與 Orchestrator（透過 Remote Control 的自訂規劃器） | 支援 |
| **檔案樹、終端機與 Git UI** | 不支援（檢視差異並回覆或引用以要求編輯） | 支援 |
| **自訂項目與 Fork** | 叫用已安裝的技能與指令；在桌面或 CLI 上編輯規則、MCP、掛鉤與 Fork | 支援 |
| **Live Voice 模式** | 不支援（僅輸入框聽寫） | 支援 |

---

## 後續步驟

「後續步驟」章節

- 追蹤 [開始使用 Antigravity Mobile](/docs/mobile/getting-started/) 安裝 Android 或 iOS App、配對 Remote Control 主機，並設定推播通知。
- 探索 [行動工作流程與 UI](/docs/mobile/workflows/) 適用於 Android 與 iOS 的雲端代理、Remote Control、核准、diff、即時瀏覽器串流與外掛程式導覽，或在以下位置比較行動功能： [功能總覽](/docs/features/?tab=mobile#antigravity-mobile-features).
- 造訪 [Antigravity Mobile 產品頁面](/product/antigravity-mobile/) 或 [下載頁面](/download/#antigravity-mobile).

上一個
指令速查表

下一步
開始使用

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
