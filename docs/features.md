功能概覽
應用程式
Antigravity 應用程式
功能
功能概覽 Antigravity 應用程式功能
Antigravity 應用程式
Antigravity Mobile
Antigravity CLI
網頁
適用於：
Antigravity 應用程式
應用程式
Antigravity Mobile
行動裝置
Antigravity CLI
CLI
網頁
# Antigravity 功能

標題為「Antigravity features」的章節

Antigravity App、Antigravity Mobile、Antigravity Web、Antigravity CLI 與 IDE 擴充功能在同一代理執行框架上運作，因此核心功能可跨介面使用。用下表直接跳至某個介面章節，或開啟其主要指南。

| 介面 | 重點 | 重要指南 |
| --- | --- | --- |
| **[跨介面共用](#shared-features-across-surfaces)** | 專案、分支、權限與沙箱、Orchestrator、子代理、Dynamic Workflows、瀏覽器使用、語音轉錄、Remote Control、Remote Agents、外掛程式與 App 代管。 | [專案](/docs/projects), [權限](/docs/permissions), [斜線指令](/docs/slash-commands), [外掛程式](/docs/plugins) |
| **[Antigravity 應用程式](#antigravity-app-features)** | 具備 Knowledge Work 版面配置、SSH 主機、側邊面板、分割檢視、內建瀏覽器、PDF 檢視器、筆記本、VCS 審查、語音模式、MCP Apps 與自動化的桌面工作區。 | [App 面板與分割檢視](/docs/side-panel), [審查變更](/docs/review-changes), [語音模式](/docs/voice-mode), [SSH](/docs/ssh) |
| **[Antigravity Mobile](#antigravity-mobile-features)** | 原生 Android 14+、iOS 26+ 與 iPadOS 26+ 儀表板，適用於 Remote Agents 與 Remote Control，具備雙窗格分割檢視、推送分流與即時瀏覽器串流。 | [行動總覽](/docs/mobile/overview), [行動工作流程](/docs/mobile/workflows) |
| **[Antigravity CLI](#antigravity-cli-features)** | 終端機 UI（`agy`），Agent View 與共用伺服器， `/diff`，無頭模式（`agy -p`），瀏覽器網路 UI（`agy --hub`），與 `settings.json`. | [CLI 參考資料](/docs/cli/reference), [Agent View](/docs/cli/agent-view), [無頭模式](/docs/cli/headless), [瀏覽器網頁介面](/docs/cli/hub) |
| **[IDE 擴充功能與 Antigravity IDE](#ide-extensions-and-antigravity-ide-features)** | VS Code、Visual Studio、Eclipse、JetBrains、Android Studio、Zed 與 Xcode 中的代理面板與內嵌差異檢閱，加上獨立版 Antigravity IDE Tab 補全。 | [IDE 擴充功能](/docs/ide/extensions), [代理側欄](/docs/ide/agent-side-panel), [Tab 補全](/docs/ide/tab) |

## 跨介面的共用功能

標題為「跨介面的共用功能」的章節

這些核心功能可在 Antigravity App、Antigravity Mobile、Antigravity Web 與 Antigravity CLI 中運作。

| 功能 | 你可以做什麼 | 指南 |
| --- | --- | --- |
| **專案** | 以具範圍權限與 Git worktree 的資料夾分組（App）、啟動遠端存放庫或配對 worktree（Mobile），或以下列方式限定 CLI 工作階段範圍 `--project` 和 `default-cli-project`. | [專案](/docs/projects) |
| **分叉對話** | 在 App 或 CLI 中，從最新回覆或較早的一輪分支執行緒（`/fork`）而不改變原始對話。 | [分叉對話](/docs/fork) |
| **預設安全** | 以核准、作業系統終端機沙箱（App **自動** 預設；CLI `--sandbox` 或 `auto` 模式）、針對不受信任儲存庫的受限模式，以及遮蔽過的行動推播提醒。 | [權限](/docs/permissions), [終端機沙箱](/docs/sandbox), [工作區信任](/docs/workspace-trust) |
| **Orchestrator** | 將規劃工具模型與更快的執行器配對（**Gemini Helium** 預設； **Gemini Hydrogen** 後備）在模型選取器中，或 `/model`，並在符合資格的付費與商務方案上提供可自訂的本機角色。 | [Orchestrator](/docs/models#orchestrator) |
| **子代理** | 將平行任務委派給內容乾淨的子代理。在 App 中追蹤它們 **總覽** > **子代理**，Mobile 的狀態標籤，或 CLI `/agents` (Alt + J 跳至核准； Ctrl + K 行內核准）。 | [子代理](/docs/subagents) |
| **瀏覽器子代理** | 在 App 內建瀏覽器（平行分頁與交接）、Mobile Remote Control 串流，或本機 Chrome 144+ 中自動化導覽、主控台與網路檢查及視覺檢查，並搭配 [`/browser`](/docs/commands/browser). | [瀏覽器使用](/docs/browser) |
| **產出物與檢視** | 審查 [實作計畫](/docs/implementation-plan), [導覽](/docs/walkthrough), [螢幕截圖](/docs/screenshots)，程式碼差異，以及里程碑處的互動式小工具。 | [產出物](/docs/artifacts), [審查變更](/docs/review-changes) |
| **斜線指令** | 類型 `/` 適用於結構化與多代理工作流程： [`/plan`](/docs/plan), [`/grill-me`](/docs/commands/grill-me), [`/goal`](/docs/commands/goal), [`/swarm`](/docs/swarm), [`/teamwork`](/docs/teamwork), [`/boost`](/docs/boost), [`/automation`](/docs/commands/automation)，與 [`/schedule`](/docs/commands/schedule). | [斜線指令](/docs/slash-commands) |
| **提及與引用** | 類型 `@` 以附加檔案、資料夾、規則、過去的討論串或 CLI `@<subagent>` 目標，或在 App 與 Mobile 中選取文字以 **引用** 將其放入你的提示詞。 | [提及與引用](/docs/at-mentions) |
| **部署並託管 App** | 從下列項目在 Google Cloud Run 上代管全端網頁 App [遠端代理](/docs/remote-agents) （個人 Google AI Pro 與 Ultra），並提供最多 10 個免費用 Starter Tier 應用程式， `.cloud.run` 網域、Firestore 與 Firebase Auth。 | [部署並託管 App](/docs/apps) |

### 動態工作流程

標題為「Dynamic Workflows」的章節

執行 `/run-workflow <task>` 讓代理撰寫一支簡短的 Python 指令碼，協調多個代理，例如每個變更檔案一位審閱者，或先測試再修復的管線。核准該指令碼、即時追蹤其階段與代理，並儲存起來以便日後重複使用。請參閱 [動態工作流程](/docs/dynamic-workflows).

### 語音轉錄

「語音轉錄」章節

以自然語音聽寫提示詞與內嵌回饋。選取下方的介面；您的選擇將套用於整份文件。

[Antigravity 應用程式應用程式](#tab-panel-311)[Antigravity Mobile行動裝置](#tab-panel-312)[Antigravity CLICLI](#tab-panel-313)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1) **啟動或停止**：點選訊息方塊旁的麥克風，或按下 Ctrl + M. **即時內容**：語音會即時轉錄至訊息方塊，並使用近期回合與游標上下文處理專案詞彙。 **適用位置**：聽寫提示詞或內嵌產出物留言；若要進行語音雙向回覆，請使用 [語音模式](/docs/voice-mode). Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-2) **撰寫區聽寫**：在 Android 與 iOS／iPadOS 上點按編輯器麥克風，即可直接將提示詞聽寫至執行項目。 **Android 快速擷取**：新增 **語音執行** Android 上的快速設定圖塊，可從任何地方啟動口述執行。 **雙向語音模式**：即時 Gemini Live 語音模式在行動裝置上不受支援。 Antigravity CLI[「Antigravity CLI」章節](#sr-tab-3) **開始聽寫**：執行 `/voice dictate` 或 `/record`，或按下 F5，以在傳送前轉錄至提示詞方塊。 **雙向語音**：執行 `/voice live` 或按下 F6 供 [語音模式](/docs/voice-mode). **透過 SSH 與可用性**：執行 `agy mic-serve` 在本機透過 SSH 串流傳輸音訊。商業或企業帳號不提供 CLI 聽寫功能。 請參閱 [CLI 中的語音聽寫](/docs/cli/commands/voice).

### 遠端工作與擴充性

章節標題為「遠端工作與擴充性」

連結遠端機器，並以可重複使用的設定基本元素與外掛程式擴充代理行為：

遠端控制

從 Mobile 或任何瀏覽器引導本機 App 與 CLI 工作階段（--remote-control、agy remote-control start）。
遠端代理

使用 GitHub、Drive、/env-setup、密鑰與預覽執行 Google 代管的遠端工作階段（Gemini Enterprise 不適用）。
技能

封裝可重複使用的 SKILL.md 指示資料夾，依特定任務需求載入。
規則

在每段對話中套用持續性的程式撰寫標準與架構限制。
生命週期掛鉤

在工具呼叫前、回覆後或停止點執行以 JSON 設定 shell 指令碼。
MCP 伺服器與 MCP Apps

以 Model Context Protocol (MCP) 連結本機工具、資料庫與 API，或呈現互動式 HTML 檢視。
外掛程式與市集

安裝技能、代理、規則、MCP 伺服器與掛鉤的具命名空間套件 (/plugin)。
設定路徑與優先順序

查看 Antigravity 在何處探索自訂設定，以及哪個範圍優先。
另請參閱 [市集](/docs/marketplace), [建置外掛](/docs/build-plugins), [建置 MCP 伺服器](/docs/build-mcp-servers), [MCP Apps](/docs/mcp-apps), [邊車](/docs/sidecars)，與 [自訂主題 (`/theme`)](/docs/themes).

## Antigravity 應用程式功能

「Antigravity App 功能」章節

這些功能為桌面版 Antigravity App 專屬。

| 功能 | 其功能 | 指南 |
| --- | --- | --- |
| **Knowledge Work 版面配置** | 在…之間切換 **知識工作** （文件、產出物、資料夾輸出）與 **軟體工程** （工作樹、差異、終端機、子代理），於 **設定** > **一般** > **介面版面配置** （個人 Google 帳戶）。 | [知識工作](/docs/learn/knowledge-work), [介面版面配置](/docs/settings#interface-layout) |
| **專案之外的對話** | 在具有自身設定與權限、並繼承全域權限的本機暫存資料夾中，開始一次性討論串。 | — |
| **透過 SSH 連線** | 開啟 64 位元 Linux 主機，於 `(SSH: <host>)` 視窗，使用 `~/.ssh/config`，金鑰，以及 `ProxyJump`；即使關閉視窗，代理仍會繼續執行，直到你執行 **停止 SSH 伺服器…**. | [透過 SSH 連線](/docs/ssh) |
| **搜尋與指令面板** | 按下 Cmd + K （macOS）或 Ctrl + K （Windows 與 Linux）以全文搜尋執行緒、尋找檔案、執行指令，並切換專案。 | [搜尋](/docs/search) |
| **App 面板與分割檢視** | 將輸出開啟為側邊面板分頁，從下列項目跳轉 **總覽**，以浮動編輯器標籤最大化，或分割窗格（**向右分割** / **向下分割**). | [App 面板](/docs/side-panel) |
| **MCP Apps** | 在嚴格的 CSP iframe 中，內嵌、於側邊面板、從側邊欄全頁呈現 SEP-1865 互動式 HTML 檢視，或作為自訂檔案檢視器。 | [MCP Apps](/docs/mcp-apps) |
| **語音模式** | 按一下 **啟動語音模式** 在空白訊息框中，以進行雙向 **Gemini Live** 對話，支援非破壞性提示詞的語音核准與選用語音更新。 | [語音模式](/docs/voice-mode) |
| **自動化** | 在 App 與 Web 中跨專案排程週期性提示詞（Flash Lite、Flash 或 Pro；時間分散最高 10%、最長 15 分鐘； **立即執行** 或 **使用提示詞建立**）。使用 [`/schedule`](/docs/commands/schedule) 適用於單執行緒計時器。 | [自動化](/docs/commands/automation) |
| **Jupyter 筆記本** | 檢查 `.ipynb` Markdown、語法反白的程式碼儲存格、執行計數與內嵌輸出；切換 **預覽** / **原始** 並留言於儲存格。 | [Jupyter 筆記本](/docs/jupyter-notebooks) |
| **VCS 檢閱面板** | 開啟 **審查** () in **總覽** 以比較 **未提交**, **分支**，與 **代理編輯**，暫存或捨棄檔案、 **提交**, **修訂**, **推送**，並在差異行上留言。 | [審查變更](/docs/review-changes) |

### 左側邊欄與對話導覽

標題為「左側邊欄與對話導覽」的章節

- **左側欄**：依狀態將執行緒分組、釘選工作區與對話，包括內嵌 **外掛程式**，並提供 **自訂側邊欄** (**自動釘選**，排序、活動篩選器、 **Pull Requests** 徽章）。用以下方式重新排序已聚焦的列 Option + Shift + ↑ / ↓ （macOS）或 Alt + Shift + ↑ / ↓ （Windows 與 Linux）。
- **對話導覽器**：多回合執行緒會顯示導覽列，附 AI 產生的章節標題與 **捲動至頂部** 按鈕。
- **僅還原對話**：回復至較早回合，同時保持你的工作區檔案編輯完整。
- **提示詞深層連結**：使用預先填入的提示詞開啟 App，方式為 `antigravity://open?prompt=<text>`.

### 內建瀏覽器

標題為「Built-in browser」的章節

在聊天旁預覽執行中的 App 或閱讀文件，並將代理直接指向頁面內容。

![Antigravity 應用程式，左側對話中代理摘要了 Gemini 4 Argon 公告並附上連結；右側側邊面板中的內建瀏覽器顯示 antigravity.google 上的該篇部落格文章及其主圖](/assets/image/docs/browser/built-in-browser.png)

- **開啟並導覽**：點選聊天連結或 **+** > **瀏覽器** （包括 `http://` 適用於本機伺服器，如 `http://localhost:3000`）。使用工具列按鈕進行導覽， **下載**, **將螢幕截圖加入對話**, **在外部瀏覽器中開啟**, **儲存圖片**，與各網站的憑證和 Cookie。
- **分開的登入設定檔**：Cookie 會依 Antigravity 帳號劃分範圍，與 Chrome 分開；在以下位置設定預設值與執行規則 **設定** > **瀏覽器**.

| 動作 | 快速鍵 |
| --- | --- |
| 在背景分頁中開啟連結 | Cmd + 按一下 (或按一下滑鼠中鍵)Ctrl + 按一下 (或按一下滑鼠中鍵) |
| 在前景分頁中開啟連結 | Cmd + Shift + 按一下Ctrl + Shift + 按一下 |
| 在外部瀏覽器中開啟連結 | Shift + 按一下 |
| 新的空白瀏覽器分頁 | Cmd + TCtrl + T |
| 在頁面中尋找 | Cmd + FCtrl + F |
| 評論 / 引用所選文字 | C / Cmd + LC / Ctrl + L |

符合資格的個人、Workspace 隨用隨付、Gemini Team、Gemini Enterprise（搭配 **瀏覽器存取** 已啟用），以及 Google Cloud 隨用隨付帳號也直接以 [`/browser`](/docs/commands/browser)；其他 Workspace 帳戶會連線至 `/browser` 至本機 Chrome。請參閱 [瀏覽器使用](/docs/browser).

### PDF 檢視器

標題為「PDF viewer」的章節

從聊天開啟本機 PDF，或 **+** > **開啟檔案** （網路 PDF 會在內建瀏覽器中開啟）。

![在 Antigravity App 側邊面板中開啟的 Bookmarks API 指南 PDF，底部有工具列，提供頁面縮圖、頁面導覽、縮放與符合模式](/assets/image/docs/pdf/pdf-viewer.png)

- **導覽與搜尋**：使用底部工具列處理縮圖、頁面、縮放與符合模式，並 **更多動作** 以搜尋、下載或複製路徑。
- **留言或引用**：選取文字並選擇 **留言** (c）或 **引用** (Cmd + L 於 macOS， Ctrl + L 在 Windows 與 Linux 上）。

### 整合終端機

「整合式終端機」章節

從下列項目開啟側邊面板終端機 **+** > **終端機**，或以 Cmd + J （macOS）或 Ctrl + J （Windows 與 Linux）。

## Antigravity Mobile 功能

標題為「Antigravity Mobile 功能」的章節

原生 **Android 14+**, **iOS 26+**，與 **iPadOS 26+** 應用程式將 Remote Agents 與 Remote Control 帶到手機、摺疊裝置、平板與 iPad：

- **儀表板與推送分流**：依 **狀態** (**已釘選**, **未讀**, **執行中**, **閒置**）或 **專案**，以 **檢視選項** (**需要你**, **已封存**），依裝置劃分範圍，並取得經鎖定畫面遮蔽的 **需要你** 和 **Finished runs** 推播提醒。
- **適應式分割檢視**：展開的 Android 摺疊裝置（`600dp+`），Android 平板、展開的 iPhone Duo 與 iPad 將進行中的回合置於左側，並搭配 **檢視變更** 右側的差異、產出物、PDF 或 HTML 嵌入。
- **即時瀏覽器串流與 `localhost` 預覽**：觀看 `browser` 即時查看子代理（使用 **取得控制權** / **交還** 在 Remote Control 上）並開啟 `http://localhost:<port>` 在隔離預覽中的連結。
- **原生作業系統整合**：Android 支援內嵌通知 **回覆**, **Android Bubbles**, **新增執行** 和 **語音執行** 快速設定磚、分享工作表 / **詢問 Antigravity**，與聽寫。iOS 與 iPadOS 另有經遮蔽的推播警示、Universal Links（`/r/`, `/remote/`), `antigravity://` 深層連結、聽寫，以及行內 PDFKit 與影片檢視器。

[Android](#tab-panel-314)[iOS 與 iPadOS](#tab-panel-315)Android[標題為「Android」的章節](#sr-tab-4)![Antigravity Mobile 在 Android 上並排運行，涵蓋 Pixel 11 Pro 與展開的 Pixel 11 Pro Fold，採雙窗格分割檢視](/assets/image/product/antigravity-mobile/form-factors-android.jpg)iOS 與 iPadOS[標題為「iOS 與 iPadOS」的章節](#sr-tab-5)![Antigravity Mobile 在 iOS 與 iPadOS 上並排運行，涵蓋 iPhone 18 Pro、展開的 iPhone Duo 與橫向 iPad Pro](/assets/image/product/antigravity-mobile/form-factors-ios.jpg)

探索 [Antigravity Mobile 總覽](/docs/mobile/overview) 和 [行動工作流程與 UI](/docs/mobile/workflows).

## Antigravity CLI 功能

「Antigravity CLI 功能」章節

執行 `agy` 適用於互動式終端機編碼、平行工作階段分流、CI 指令碼與本機 Web 工作區：

終端機 UI 與指令

在終端機中使用 /resume、/rewind、/model、/context、/tasks、/usage 與 /keybindings。
Agent View 與共用伺服器

用 agy agentview 分流平行執行，背後有持久 agy 伺服器與 /detach。
差異檢視器 (/diff)

檢閱工作區變更、commit 與每輪編輯，並附加逐行留言。
無頭模式

用 agy -p（--print 或 --prompt）編寫單次執行與 CI 管線指令碼。
瀏覽器網頁介面 (agy --hub)

在 Linux、WSL、容器或 ssh -L 上，透過連接埠 4400（--hub-port）於本機提供視覺工作區。
CLI 設定與狀態列

在 ~/.gemini/antigravity-cli/settings.json 中設定 allow 與 deny 規則，並以管線傳輸即時 JSON 狀態。
另請參閱 [CLI 最佳實務](/docs/cli/best-practices), [提示](/docs/cli/prompting), [對話](/docs/cli/conversations), [CLI 產出物](/docs/artifacts?tab=cli), [Vim 編輯器模式](/docs/cli/vim-editor-mode), [執行模式](/docs/cli/modes), [狀態列](/docs/cli/statusline), [自訂視窗標題](/docs/cli/commands/title#custom-title-scripting)，與 [代理用戶端通訊協定 (ACP)](/docs/ide/extensions/acp) (`agy acp`).

## IDE 擴充功能與 Antigravity IDE 功能

標題為「IDE 擴充功能與 Antigravity IDE 功能」的區段

**IDE 擴充功能** 將 Antigravity 嵌入 VS Code、Visual Studio、Eclipse，以及（使用 [代理用戶端通訊協定 (ACP)](/docs/ide/extensions/acp)）JetBrains IDE、Android Studio、Zed 與 Xcode。獨立版 **Antigravity IDE** 封裝 VS Code 擴充功能與 Tab 補全，供個人帳號使用；企業帳號使用 App、CLI 或 [IDE 擴充功能](/docs/ide/extensions).

編輯器代理側邊面板

在 VS Code、Visual Studio、Eclipse 與 Antigravity IDE 中，於程式碼旁聊天，並附加選取內容或 @terminal 輸出。
在編輯器中檢視變更

逐項接受或拒絕內嵌編輯變更，並直接在編輯器邊欄留言。
Tab 補全

獨立 Antigravity IDE 中的內嵌 Supercomplete 與 Tab-to-Jump 導覽。
IDE 擴充功能設定

在您的編輯器中安裝 Antigravity，並設定個人或企業版登入。
## 後續步驟

「後續步驟」章節

- [開始使用](/docs/getting-started)：安裝 Antigravity 並執行你的第一項工作。
- [選擇使用介面](/docs/learn/choosing-a-surface)：比較何時使用 App、Mobile、CLI、IDE 擴充功能或 Remote Agents。
- [斜線指令](/docs/slash-commands)：瀏覽規劃、檢閱、自動化與多代理指令。
- [鍵盤快速鍵速查表](/docs/cheatsheet)：查詢 App、CLI 與 IDE 擴充功能中的快速鍵。

下一步
專案

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
