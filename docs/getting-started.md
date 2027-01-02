開始使用
應用程式
Antigravity 應用程式
開始使用
開始使用 Antigravity App 開始使用
Antigravity 應用程式
# 開始使用

「開始使用」章節

歡迎使用 Google Antigravity！請依照本指南的指示，在您偏好的介面上開始使用。

使用一個 `@yourcompany.com` Google Workspace 或工作帳戶？請參閱 [Google Workspace 導入](/docs/workspace#sign-in-with-a-workspace-account) 或 [企業設定](/docs/business).

## 設定

標題為“設定”的章節

1. 為您的作業系統下載 Google Antigravity 安裝程式（或前往 查看所有版本 [antigravity.google/download](/download)): [v2.43.1](/docs/changelog/?tab=app)[下載 Apple Silicon 版](https://storage.googleapis.com/antigravity-public/antigravity-hub/2.43.1-4643048328658944/darwin-arm/Antigravity.dmg)[下載 Intel 版](https://storage.googleapis.com/antigravity-public/antigravity-hub/2.43.1-4643048328658944/darwin-x64/Antigravity.dmg)**需求：** macOS 13 (Ventura) 或更新版本（Apple Silicon 或 64 位元 Intel）開啟下載的 `Antigravity.dmg` 磁碟映像並拖曳 **Antigravity** 進入您的 **應用程式** 資料夾。若您要升級現有安裝，請選擇 **取代** 在提示時，而非 **兩者皆保留**.[下載 x64 版](https://storage.googleapis.com/antigravity-public/antigravity-hub/2.43.1-4643048328658944/windows-x64/Antigravity-x64.exe)[下載 ARM64 版](https://storage.googleapis.com/antigravity-public/antigravity-hub/2.43.1-4643048328658944/windows-arm/Antigravity-arm64.exe)**需求：** Windows 10 (64 位元) 或 Windows 11執行下載的 `.exe` 安裝程式並依循引導設定精靈。[下載 .deb (x64)](https://storage.googleapis.com/antigravity-public/antigravity-hub/2.43.1-4643048328658944/linux-x64/Antigravity.deb)[下載 .deb (ARM64)](https://storage.googleapis.com/antigravity-public/antigravity-hub/2.43.1-4643048328658944/linux-arm/Antigravity.deb)安裝 **Antigravity 應用程式** (`antigravity-app`) 並在 Debian, Ubuntu, 和 ChromeOS 上設定自動 APT 更新.或透過終端機中的 APT 存放庫安裝`sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://us-central1-apt.pkg.dev/doc/repo-signing-key.gpg | \
  sudo gpg --dearmor --yes -o /etc/apt/keyrings/antigravity-repo-key.gpg
echo "deb [signed-by=/etc/apt/keyrings/antigravity-repo-key.gpg] https://us-central1-apt.pkg.dev/projects/antigravity-auto-updater-dev/ antigravity-app-debian main" | \
  sudo tee /etc/apt/sources.list.d/antigravity-app.list > /dev/null
sudo apt update && sudo apt install antigravity-app`[下載 .AppImage (x64)](https://storage.googleapis.com/antigravity-public/antigravity-hub/2.43.1-4643048328658944/linux-x64/Antigravity.AppImage)[下載 .AppImage (ARM64)](https://storage.googleapis.com/antigravity-public/antigravity-hub/2.43.1-4643048328658944/linux-arm/Antigravity.AppImage)具備內建自動更新的通用套件，適用於 Fedora、Arch 與其他 Linux 發行版。`chmod +x Antigravity.AppImage && ./Antigravity.AppImage`[下載 .tar.gz (x64)](https://storage.googleapis.com/antigravity-public/antigravity-hub/2.43.1-4643048328658944/linux-x64/Antigravity.tar.gz)[下載 .tar.gz (ARM64)](https://storage.googleapis.com/antigravity-public/antigravity-hub/2.43.1-4643048328658944/linux-arm/Antigravity.tar.gz)獨立封存檔，手動更新。`tar -xzf Antigravity.tar.gz && ./Antigravity-*/antigravity-app`**需求：** Linux（glibc >= 2.28、glibcxx >= 3.4.25）或 ChromeOS（[設定指南](/docs/getting-started/#chromeos))[在 Google Play 下載](https://play.google.com/store/apps/details?id=com.google.android.apps.antigravity)**需求：** Googlebook OS（已預先安裝於 Googlebooks；請透過 Google Play 更新或重新安裝）Google Antigravity 已預先安裝於 Googlebooks。請開啟 Google Play 安裝更新或重新安裝應用程式。[開啟網頁應用程式](https://antigravity.google.com)[遠端代理指南](/docs/remote-agents/)**需求：** 任何現代桌面或行動瀏覽器 (任何方案的個人 Google 帳戶，或在管理員啟用時，符合資格的 Gemini Team 方案或 Google Workspace 隨用隨付帳戶，適用於雲端 Remote Agents)開啟 [antigravity.google.com](https://antigravity.google.com) 以開始雲端 [遠端代理](/docs/remote-agents/) 無需本機安裝，或連接你的桌面與 CLI 工作階段，透過 [遠端控制](/docs/remote-control/). 在 ChromeOS 上安裝（Chromebook）  開啟 [Linux 開發環境](https://support.google.com/chromebook/answer/9145439) 在 ChromeOS 中 **設定** > **關於 ChromeOS** > **開發人員**、然後開啟 **終端機**.   查看您的架構（`x86_64` 供 **x64**, `aarch64` 供 **ARM64**): `uname -m`   下載相符的 `.deb` 安裝程式（`x64` 或 `ARM64`) 從 [Linux 下載頁面](/download/?os=linux).   移動 `Antigravity.deb` 來自 **下載** 進入 **Linux 檔案** 在 ChromeOS 中 **檔案** 應用程式，然後在以下位置安裝它 **終端機**: `sudo apt install ./Antigravity.deb`   開啟 **Antigravity 應用程式** 來自 **Linux App** 在 ChromeOS 中 **啟動器** (或執行 `antigravity-app` 於 **終端機**).  安裝 `.deb` 處理所需的 Linux 相依性，並新增 `antigravity-app-debian` APT 存放區，讓未來更新隨以下項目送達 `sudo apt update && sudo apt upgrade`.**替代方案（無需本機設定）：** 開啟 [antigravity.google.com](https://antigravity.google.com) 在 Chrome 中——如果受管理的 Chromebook 已停用 Linux，這會很有用。 *(Google Play 應用程式不適用於 Chromebook.)*偏好終端機？請遵循 [CLI 安裝步驟](/docs/getting-started/?tab=cli). 遇到顯示錯誤？請參閱 [ChromeOS 顯示疑難排解](/docs/troubleshooting/#chromeos-display-errors). 從較舊的 Linux 安裝升級  **Debian 與 Ubuntu：** 下載 `.deb` 上方並安裝一次，以透過以下方式開啟自動 APT 更新 `antigravity-app-debian` (乾淨地取代較舊的 Antigravity App `.deb` 安裝並留下 **Antigravity IDE** (`antigravity`) 並排保持原樣; 刪除你舊的 `.tar.gz` 資料夾（如果您之前使用過）： `sudo apt install ./Antigravity.deb`   **Fedora、Arch 與其他 Linux：** 切換至自動更新的 `.AppImage`: `chmod +x Antigravity.AppImage && ./Antigravity.AppImage`
2. 啟動 **Google Antigravity** 從您的應用程式啟動器或選單（在 Linux 上，尋找 **Antigravity 應用程式** 或執行 `antigravity-app` 在終端機中）。
3. 登入並選擇您的工作區設定：  **個人 Google 帳戶**：透過瀏覽器登入，選取最能描述您工作的選項（**軟體工程**, **知識工作**, **資料 & 分析**, **科學**, **設計**，或 **其他**——或按一下 **略過** 供 **軟體工程**), 並確認 **條款 & 資料使用**. **Business、Google Workspace 與 Gemini Enterprise**：按一下 **使用 Google 繼續** （或 **使用企業 SSO (Workforce Identity Federation)**) 在 [登入](/docs/install) 並在以下位置確認你的方案 **選取方案**，或選擇 **使用 Google Cloud 專案 ID**。請參閱 [Google Workspace 帳號](/docs/workspace).

![Antigravity App 首次啟動時的角色選擇畫面，詢問「最能描述你工作的是什麼？」，並已選取「知識工作」與「繼續」按鈕](/assets/image/docs/onboarding-role-selection.png)

| 角色設定 | 它設定什麼 |
| --- | --- |
| **初始版面** | **知識工作** (*知識工作*, *科學*, *設計*, *其他*；請參閱 [Knowledge Work 指南](/docs/learn/knowledge-work)）或 **軟體工程** (*軟體工程*, *資料 & 分析*). 隨時變更於 **設定** > **一般** > **[介面版面配置](/docs/settings#interface-layout)**. |
| **起始提示詞** | 最多顯示 3 個可關閉的提示詞，於 **首頁**. 點選其中一個即可安裝其 [市集](/docs/marketplace) 外掛程式（依需求），並預先填入可編輯的提示詞（已連接的應用程式會在首次執行時提示登入）。 |
| **匯入設定** | 正在選擇 **軟體工程** 提供從以下位置匯入 MCP 伺服器、技能、規則與指示 [Claude Code](/docs/migration/claude-code), [Codex](/docs/migration/codex), [游標](/docs/migration/cursor)，與 [Gemini CLI](/docs/cli/gcli-migration). |

![Antigravity App 首頁訊息方塊，提供 Google 日曆、Google 雲端硬碟與 Google 簡報的三個入門提示詞](/assets/image/docs/onboarding-starter-suggestions.png)

1. 安裝 **Google Antigravity** 在 Android 或 iOS 與 iPadOS 上（或在下列位置探索所有行動功能 [Antigravity Mobile](/docs/mobile/overview/)): [產品導覽](/product/antigravity-mobile/)[在 Google Play 下載](https://play.google.com/store/apps/details?id=com.google.android.apps.antigravity)以您的手機掃描AndroidGoogle Play[您所在的地區無法使用→](/docs/faq/#mobile-regional-availability)[行動設定指南](/docs/mobile/getting-started/)**需求：** Android 14 或更新版本（手機、摺疊式裝置與平板；個人 Google 帳戶或符合資格的 Google Workspace 帳戶）支援 Android 手機、摺疊裝置與平板（包括 600dp 以上展開的摺疊裝置與平板顯示器上的自適應雙窗格分割檢視）。Google Play 也從同一清單提供 Googlebook 桌面版。[在 App Store 下載](https://apps.apple.com/app/google-antigravity/id6825611661)以您的手機掃描iOS 與 iPadOSApp Store[您所在的地區無法使用→](/docs/faq/#mobile-regional-availability)[行動設定指南](/docs/mobile/getting-started/?os=ios)**需求：** iOS 26 或更新版本 / iPadOS 26 或更新版本（iPhone、iPhone Duo 與 iPad；個人 Google 帳戶或符合資格的 Google Workspace 帳戶）適用於 iPhone、iPhone Duo 與 iPad 的原生 SwiftUI 體驗——具備 Face ID / Touch ID 保護的 Remote Control、私密的 Needs you 與 Finished runs 推播提醒，以及 iPad 與展開的 iPhone Duo 上的自適應雙窗格分割檢視。
2. 開啟 **Google Antigravity**、使用您的個人 Google 帳戶或符合資格的帳戶登入 [Google Workspace](/docs/workspace) 帳戶，並開啟通知，以便分開的 **需要你** 和 **Finished runs** 頻道可以提醒你（預設在鎖定畫面上遮蔽敏感詳細資訊），同時執行在背景繼續： ![iPhone 與 Android Pixel 並排的 Google Antigravity 歡迎畫面，準備使用 Google 帳戶登入](/assets/image/docs/mobile-welcome-ios-android-dec6.jpg)
3. 選擇您希望如何從行動裝置執行工作階段（或隨時切換）：  **遠端代理（雲端）**: 在隔離的 Google 管理雲端環境中執行，即使您鎖定手機或切換裝置也會持續進展。所有個人 Google 帳戶方案皆可使用（在以下位置享有更高限制與擴展模型 **Google AI Pro** 和 **Google AI Ultra**、含應用程式內 **管理訂閱** 升級），以及符合資格且具備下列項目的 Google Workspace 帳戶 **託管遠端代理** 已啟用（[可用性](/docs/remote-agents#availability)). **Remote Control（已連線機器）**: 與以下配對 **Antigravity 應用程式** (`2.40.0+` 適用於工作帳戶）， **Antigravity CLI** (`1.5.28+` 適用於工作帳戶），或 **Googlebook 上的 Antigravity** 與 [遠端控制](/docs/remote-control/?tab=mobile) 已啟用。登入同一個個人帳戶或由管理員啟用的 Google Workspace 帳戶的機器會自動出現（或從以下位置配對 **所有裝置**, QR 掃描器, 或 **設定** > **已連接的機器** / **已連接的機器**), 預設受裝置生物辨識或螢幕鎖定保護.

1. 開啟 **[antigravity.google.com](https://antigravity.google.com)** 在任何現代桌面或行動瀏覽器中——無需本機安裝： [開啟網頁應用程式](https://antigravity.google.com) **需求：** 任何現代桌面或行動瀏覽器。 [遠端代理](/docs/remote-agents#availability) 雲端工作階段適用於所有個人 Google 帳戶方案（包括 Free）與符合資格的 [Gemini Team 方案](/docs/teams) 或 [Google Workspace pay-as-you-go](/docs/workspace#pay-as-you-go-eligibility) 當管理員啟用時的帳戶（預設關閉）； [遠端控制](/docs/remote-control) 連接至任何本機 Antigravity App 或 CLI 工作階段。
2. 使用你的 Google 帳戶登入以開啟 Antigravity Web 工作區： ![Antigravity Web 工作區，顯示左側導覽列、雲端專案選取器、Set up my environment 捷徑，以及訊息框中的 Gemini 4 Neon Medium](/assets/image/docs/getting-started-redesign/web-cloud-workspace.webp)
3. 選擇你想如何從瀏覽器執行工作階段：  **遠端代理（雲端環境）**：立即開始提示詞或建立雲端專案——即使你關閉瀏覽器分頁或切換裝置，工作階段仍會在隔離、由 Google 管理的雲端環境中持續執行。 **Remote Control（已連線機器）**：如果你已經執行桌面版 **Antigravity 應用程式** 或 **Antigravity CLI**，使用執行個體切換器（位於以下項目下方 **設定** 在桌面側邊欄，或行動裝置的頂部列中），以切換 **遠端對話** 以及你已連接的本機機器。在行動裝置上，你也可以將 Web 應用程式安裝至主畫面，以接收推播通知。

1. 安裝 Antigravity CLI（`agy`）二進位檔，使用適用於您作業系統的自動安裝程式： [macOS / Linux / ChromeOS / Googlebook](#tab-panel-326)[Windows (PowerShell)](#tab-panel-327)[Windows (CMD)](#tab-panel-328)`curl -fsSL https://antigravity.google/cli/install.sh | bash`預設二進位檔案位置： `~/.local/bin/agy`. 在 ChromeOS 上，啟用以下項目後，在 Linux Terminal 中執行此指令 [Linux 開發環境](https://support.google.com/chromebook/answer/9145439).`irm https://antigravity.google/cli/install.ps1 | iex`預設二進位檔案位置： `C:\Users\<username>\AppData\Local\agy\bin``curl -fsSL https://antigravity.google/cli/install.cmd -o install.cmd && install.cmd && del install.cmd`預設二進位檔案位置： `C:\Users\<username>\AppData\Local\agy\bin`
2. 開啟終端機視窗並驗證安裝： `agy --version`
3. 在首次啟動時完成互動式終端機設定：  **色彩配置**：選取您的視覺偏好（Dark、Solarized Dark、Solarized Light 或終端機預設）。 **轉譯模式**：選擇 **Alt-Screen** 模式 (full-screen buffer) 或 **內嵌** 模式（終端機紀錄中的循序輸出）。 **工作區信任**：在代理開始檔案索引前，確認您信任該儲存庫目錄。

1. 安裝您偏好編輯器的官方 Google Antigravity 擴充功能，或下載獨立 **Antigravity IDE**: [VS Code](#tab-panel-329)[JetBrains](#tab-panel-330)[Android Studio](#tab-panel-331)[Visual Studio](#tab-panel-332)[Zed](#tab-panel-333)[Xcode](#tab-panel-334)[Eclipse](#tab-panel-335)[Antigravity IDE](#tab-panel-336)[從 VS Code Marketplace 安裝](https://marketplace.visualstudio.com/items?itemName=Google.google-antigravity)**需求：** macOS、Linux 或 Windows 上的 Visual Studio Code 1.90 或更高版本。開啟擴充功能側邊欄（Cmd + Shift + X 於 macOS 或 Ctrl + Shift + X 於 Windows/Linux），搜尋 **Google Antigravity**，並按一下 **安裝**。請參閱 [VS Code 擴充功能指南](/docs/ide/extensions/vscode).**需求：** 任何 IntelliJ 系 IDE（IntelliJ IDEA、PyCharm、WebStorm、GoLand、CLion、Rider）2026.2.1 或更新版本。開啟 **JetBrains AI** > **設定** > **代理**，搜尋 **Antigravity**，並按一下 **安裝**。請參閱 [IntelliJ 架構 IDE 指南](/docs/ide/extensions/jetbrains).**需求：** 包含 [自備代理](https://developer.android.com/studio/releases#bring-your-own-agent) （ACP）支援。開啟 **代理** 工具視窗，按一下面板頂端的代理選取器，然後選擇 **Google Antigravity** （或從以下位置安裝： **設定** > **工具** > **AI** > **代理** 上的 **市集** 分頁）。請參閱 [Android Studio 指南](/docs/ide/extensions/android-studio).[從 Visual Studio Marketplace 下載](https://marketplace.visualstudio.com/items?itemName=Google.GoogleAntigravity)**需求：** Windows 10/11 上的 Visual Studio 2026（版本 17.8 或更高版本）。導覽至 **擴充功能** > **管理擴充功能**，搜尋 **Google Antigravity**，按一下 **下載**，並重新啟動 Visual Studio 以完成 VSIX 安裝。請參閱 [Visual Studio 指南](/docs/ide/extensions/visual-studio).**需求：** macOS 或 Linux 上的 Zed 0.140.0 或更新版本。開啟指令面板（Cmd + Shift + P / Ctrl + Shift + P），執行 `agent: open settings`，並導覽至 **外部代理** > **新增** > **從註冊表安裝** 安裝 **Antigravity**。請參閱 [Zed 指南](/docs/ide/extensions/zed).**需求：** macOS 上的 Xcode 27 beta 6 或更新版本。開啟 **Xcode** > **設定** (Cmd + ,），選取 **智慧** 面板，並按一下 **取得** 旁邊 **Antigravity**。請參閱 [Xcode 指南](/docs/ide/extensions/xcode).[從 Eclipse Marketplace 安裝](https://marketplace.eclipse.org/content/google-antigravity)**需求：** macOS、Linux 或 Windows 上的 Eclipse 2026-06 或更新版本。選取 **說明** > **Eclipse Marketplace…**，搜尋 **Google Antigravity**，按一下 **安裝**，並在提示時重新啟動 Eclipse。請查看 [Eclipse 指南](/docs/ide/extensions/eclipse).[下載 Antigravity IDE](/download#antigravity-ide)**需求：** macOS 12 (Monterey)+、Windows 10 (64 位元)+，或 Linux / ChromeOS（Linux 開發環境）/ Googlebook（glibc >= 2.28、glibcxx >= 3.4.25）。下載獨立版 **Antigravity IDE** 適用於您平台的安裝程式，來自 [antigravity.google/download](/download)。當 macOS 或 Windows 上有新版本時，Antigravity IDE 會在背景下載，並提示您按一下 **重新啟動以更新** （全系統 Windows 安裝會顯示 **安裝更新** ）。在 Linux 上， **有可用的更新** 按鈕會顯示在標題列中，徽章則會顯示在您的帳戶圖示上。請按一下 **有可用的更新** 相關說明：如果您是使用 apt 等套件管理員安裝 Antigravity IDE，請透過系統的更新程序進行更新；如果您是從 tarball 安裝，請自行下載新的 tarball：![Linux 上的 Antigravity IDE 標題列，帳戶圖示上有 1 個徽章，旁邊有「Update Available」按鈕](/assets/image/docs/ide-update-badge-linux.png)**基本導覽（編輯器 & 代理面板）：** 代理會在⋯執行 **代理** 編輯器右側的側邊面板。按下 Cmd + L (Ctrl + L 在 Windows/Linux 上）移至面板。在編輯器中，這也會將選取的行（或目前的行）新增至您的提示詞，作為內容脈絡。按下 Cmd + Shift + L (Ctrl + Shift + L）開始新的對話。若要顯示或隱藏面板，請按一下 **切換代理** 在標題列中：![Antigravity IDE 編輯器，右側開啟代理側邊面板，顯示新對話，模型選擇器中已選取 Gemini 4 Argon Medium](/assets/image/docs/editor-open-agent-manager.png)
2. 使用你的個人 Google 帳戶登入， [Google Workspace 帳戶](/docs/workspace#sign-in-with-a-workspace-account)，或 **Gemini 企業版** 憑證（商務與企業版登入可在 VS Code、Visual Studio、JetBrains、Android Studio、Zed、Xcode 與 Eclipse 的 IDE 擴充功能中使用），在 Antigravity 面板或設定中出現提示時提供。

1. 安裝 `google-antigravity` 從 PyPI 於 Python 3.10 以上虛擬環境中安裝。請一律從 PyPI 安裝，而非直接複製存放區，因為適用於 macOS、Linux 與 Windows 的平台 wheel 已捆綁編譯後的本地執行階段二進位檔： `pip install google-antigravity` 若要使用 Poetry 或 uv，或納入選用的 OpenTelemetry 追蹤相依性： `# Poetry
poetry add google-antigravity

# uv
uv add google-antigravity

# Optional OpenTelemetry extra
pip install "google-antigravity[otel]"`
2. 在啟動代理之前設定驗證（請參閱 [SDK 驗證](/docs/sdk/authentication)): 針對 Gemini Developer API，請匯出 `GEMINI_API_KEY` （或傳入 `LocalAgentConfig(api_key="...")`): `export GEMINI_API_KEY="your_api_key_here"` 在 Windows PowerShell 上，執行 `$env:GEMINI_API_KEY = "your_api_key_here"`.

## 開始專案

「啟動專案」章節

代理在以下範圍內運作 **專案**，定義儲存庫邊界、檔案範圍與工作區的安全性權限。

1. 按一下 **新專案** 圖示（左側邊欄中含加號的資料夾）。
2. 按一下 **新增資料夾** 選取一或多個本機 Git 存放庫或工作目錄。
3. 按一下 **建立**.
4. 在提示詞輸入中輸入您的指示（例如： `Add unit tests for the authentication handlers`）並按下 Enter.
5. 選擇 **模式** 在設定對話方塊中啟動您的代理（位於 **軟體工程** [介面版面配置](/docs/settings#interface-layout)):  **本機模式**：代理直接在您的作用中資料夾中運作。 **新 worktree 模式**：代理在隔離的 Git worktree 中運作。  在 **知識工作** [介面版面配置](/docs/settings#interface-layout)，對話會直接在您的專案資料夾中執行，不會提示建立 Git 工作樹——或者您可以直接從以下位置開始對話 **首頁** 無須先建立專案。

直接從以下位置啟動新的雲端執行，或操控已連接電腦上的存放庫： **首頁** 儀表板：

1. 點按訊息列（**詢問任何問題，或開始一次執行**) 在下列項目底部 **首頁**.
2. 選擇 **遠端** 適用於 [遠端代理](/docs/remote-agents/?tab=mobile) 工作階段，或選擇配對的 [遠端控制](/docs/remote-control/?tab=mobile) 電腦。在 **遠端**，選取既有專案 (包括在桌面或網頁上設定了 Google 雲端硬碟或已上傳檔案的專案)，從下列位置建立一個 **GitHub** (在個人 Google 帳戶上)，或啟動不含專案的獨立執行；在已配對的電腦上，開啟或複製儲存庫，並選擇 Git 分支或工作樹。
3. *（選用）* 附加相片或檔案，並使用以下方式提及工作區檔案、資料夾、執行或規則 `@`，以下列方式觸發指令、技能和工作流程 `/`，或以麥克風按鈕聽寫 (會在下列情況下自動完成 **傳送**)。開啟 **外掛程式** 隨時連接 Google Workspace、Build with Google、GitHub 與合作夥伴開發者外掛程式。
4. 選擇你的模型並 [權限預設](/docs/permissions/?tab=mobile) (**Turbo** 預設或 **要求審查** 在新的雲端執行上；Remote Control 工作階段會繼承主機電腦的預設值，也支援 **自動** （如有提供）並點按 **傳送**.
5. 追蹤即時工具呼叫、作用中的子代理，以及 **即時觀看** 代理工作時的瀏覽器卡片，然後開啟互動式 HTML 預覽（**預覽** 和 **程式碼**)，預覽 `localhost` 伺服器，並檢視統一的 **檢視變更** 差異——在展開的摺疊裝置、Android 平板、iPhone Duo 與 iPad 上自動並排排列： ![iPhone 與 Android Pixel 上的 Antigravity Mobile，顯示即時互動式 API 狀態與延遲監控產出物預覽，以及 Review Changes 統一差異](/assets/image/docs/mobile-live-run-dec6.jpg)

Antigravity Web 中的專案會掛載外部 **資源** 直接進入你隔離的雲端工作區：

1. 開啟訊息框上方的專案選擇器並選擇 **建立專案**.
2. 按一下 **＋ 新增資源** 連線 **GitHub** 存放區， **Google 雲端硬碟** 檔案，或 **上傳檔案** 從你的裝置（或點擊 **略過** 以空的雲端環境開始）： ![Antigravity Web Create Project 對話框，Add Resource 已開啟，顯示 Google Drive、Upload Files 與 GitHub 連線](/assets/image/docs/getting-started-redesign/web-create-project.webp)
3. 輸入專案名稱並點擊 **建立**.
4. *（選用）* 按一下 **設定我的環境** (或執行 `/env-setup`) 以自動設定專案套件、執行階段與 `.agents/environment.json`，或瀏覽 **外掛程式** 在左側邊欄中，以新增 Google Workspace 與 Build with Google 整合： ![Antigravity Web Customizations Marketplace，顯示 Featured Firebase，以及 Google Workspace 與 Build with Google 外掛程式](/assets/image/docs/getting-started-redesign/web-plugins-marketplace.webp)
5. 在訊息框中輸入你的指令，確認你的模型（例如 **Gemini Neon**) 與權限預設，然後按下 Enter.

在終端機中導覽至任何程式碼庫目錄並開始工作階段：

1. 建立或前往專案目錄並啟動 TUI： `mkdir agy-demo
cd agy-demo
agy`
2. 輸入您的第一個任務提示詞，然後按下 Enter: `Write a simple python script to fetch web page text` 代理會為工作區建立索引並建立 `main.py` 在您的工作區中。按下 Y 系統提示核准檔案建立時（在 `auto` 模式，工作區編輯和沙箱命令會自動執行）。
3. 隨時檢查差異或審查產出物：  執行 `/diff` 開啟互動式差異檢視器並檢查每個回合所做的變更，或按下 Ctrl + R 收到通知要審查產生的產出物（例如實作計畫）時（按下 Esc 返回提示詞）。 按下 Shift + Tab 在提示詞方塊內部，如果您想在以下兩者之間切換 `auto`, `plan`, `default`，與 `accept-edits` [執行模式](/docs/cli/modes).
4. 與代理一起執行測試指令以驗證輸出： `Run the python script and show me the output` 按下 Y 確認並執行 `python3 main.py` (in `auto` 模式，代理會自動在終端機沙箱內執行它）。完成後，按下 Ctrl + D （或輸入 `/exit`）以關閉 TUI 工作階段。

1. 在慣用編輯器中開啟您的工作區資料夾、儲存庫或解決方案。
2. 在 IDE 中開啟 Antigravity 面板或代理檢視（例如，按一下 VS Code 活動列中的 Antigravity 圖示，按 Ctrl + \, Ctrl + Alt + L 在 Visual Studio 中，選取 **Antigravity** > **切換聊天** 在 Eclipse 中，或在 JetBrains AI、Android Studio 的以下選取 Antigravity **代理** 工具視窗、Zed External Agents 或 Xcode Intelligence）。
3. 在對話面板中輸入任務提示詞，啟動共享情境的代理工作階段 [自訂](/docs/skills) 與 Antigravity 生態系的其他部分。
4. 在編輯器中直接檢查互動式實作計畫、審查細緻的內嵌 diff，並執行多步驟工程工作。

1. 建立名為以下項目的檔案 `hello_agent.py` 至初始化 `LocalAgentConfig` 並執行一個 `Agent` 工作階段（請參閱 [SDK 快速入門](/docs/sdk/quickstart)): `import asyncio
from google.antigravity import Agent, LocalAgentConfig

async def main():
    config = LocalAgentConfig()
    async with Agent(config) as agent:
        response = await agent.chat(
            "Summarize README.md and highlight the main entry points."
        )
        print(await response.text())

if __name__ == "__main__":
    asyncio.run(main())`
2. 在終端機中執行代理指令碼： `python hello_agent.py`
3. 設定宣告式工具政策： 預設情況下， `LocalAgentConfig` 適用 `policy.confirm_run_command()`，其允許內建工具，除了 `run_command` （除非您傳入核准處理常式，否則拒絕）。使用 `from google.antigravity import policy` 至收緊或自訂存取權： `from google.antigravity import LocalAgentConfig, policy

config = LocalAgentConfig(
    policies=[
        policy.deny_all(),
        policy.allow("view_file"),
    ]
)`

## 快速鍵與指令

「快速鍵與指令」章節

### 導覽快速鍵

「導覽快速鍵」章節

| 動作 | 快速鍵 | 描述 |
| --- | --- | --- |
| **對話選擇器** | Cmd + KCtrl + K | 依標題或全文搜尋過去的對話並切換至其中一個 |
| **檔案搜尋** | Cmd + PCtrl + P | 依名稱在目前專案中搜尋檔案並開啟其中一個 |
| **指令** | Cmd + Shift + PCtrl + Shift + P | 搜尋並執行 App 指令 |
| **尋找** | Cmd + FCtrl + F | 在目前的對話或開啟的檔案中尋找文字 |
| **聚焦輸入** | Cmd + LCtrl + L | 將游標焦點直接移至訊息框 |
| **新對話** | Cmd + NCtrl + N | 開始新的自主代理工作階段 |
| **上一個或下一個對話** | 選項 + ↑ / ↓Alt + ↑ / ↓ | 移至側邊欄中的上一個或下一個對話 |

如需搜尋對話、檔案與指令的更多資訊，請參閱 [搜尋與指令面板](/docs/search).

### 核心斜線指令

「核心斜線指令」章節

| 指令 | 描述 |
| --- | --- |
| [`/goal`](/docs/commands/goal) | 自主執行任務直到完成，不會因中間輸入而暫停。 |
| [`/grill-me`](/docs/commands/grill-me) | 在開始實作之前，提示代理就需求對您進行訪談。 |
| [`/schedule`](/docs/commands/schedule) | 將指令作為一次性延遲任務或定期 cron 排程執行。 |
| [`/browser`](/docs/commands/browser) | 將即時 UI 測試、螢幕截圖與網頁檢查委派給 [瀏覽器子代理](/docs/browser) (符合資格 App 帳戶上的內建瀏覽器, 或 Google Chrome). |
| [`/plugin`](/docs/plugins) | 管理已安裝的 [市集](/docs/marketplace) 外掛或建立並設定自訂外掛套件。 |

### 行動控制項與快速動作

標題為「行動控制項與快速動作」的章節

| 控制 / 功能 | 描述 |
| --- | --- |
| **需要你** 篩選與警示 | 篩選 **首頁** 至等待核准或輸入的執行，透過獨立的下列管道接收私人警示 **需要你** 和 **Finished runs** 推播管道，並內嵌回覆或將執行彈出至浮動 **氣泡** 在 Android 上。 |
| **所有裝置** 切換器 | 在…之間切換 **所有裝置**，雲端 [遠端代理](/docs/remote-agents/?tab=mobile)，以及受生物辨識保護的 [遠端控制](/docs/remote-control/?tab=mobile) 桌面應用程式、CLI 或 Googlebook 主機（或點按 **連接電腦…**). |
| `@` 提及、 `/` 選單與附件 | 透過以下方式參照檔案、資料夾、過去的執行與規則： `@`，使用下列方式瀏覽指令、技能和工作流程 `/`，附加相機相片或檔案，或以內建語音聽寫擷取提示詞。 |
| **外掛程式** | 瀏覽並連接 Google Workspace、Build with Google、GitHub 與合作夥伴外掛程式，透過應用程式內 OAuth 供 **遠端** (在個人 Google 帳戶上) 和已配對的遠端控制電腦。 |
| **檢視變更** 與產出物預覽 | 檢視具語法醒目提示的統一差異，在以下項目之間切換互動式產出物 **預覽** 和 **程式碼**，並將引言或留言意見直接回饋到執行中。 |
| **即時觀看** 和 **取得控制權** | 在雲端與遠端控制上即時串流進行中的瀏覽器子代理步驟，並在配對的遠端控制主機上取得互動控制權（用於登入或手動步驟），之後再交回控制權。 |
| 快速啟動與交接連結 | 開啟 `antigravity.google.com` `/r/` 和 `/remote/` 交接連結，或在 Android 與 iOS 上掃描配對 QR 碼（以及 `antigravity://open` 和 `antigravity://plugin/<id>` 在 iOS 與 iPadOS 上）；在 Android 上，從分享表單、啟動器捷徑擷取， **新增執行** 和 **語音執行** 快速設定圖塊，以及 **詢問 Antigravity** 文字動作。 |

在下列位置探索所有手勢、雙窗格摺疊裝置、平板電腦與 iPad 版面配置，以及通知控制項 [行動工作流程](/docs/mobile/workflows/).

### 核心網頁指令與控制項

標題為“核心網頁指令與控制”的章節

| 功能 / 指令 | 描述 |
| --- | --- |
| [`/env-setup`](/docs/remote-agents#setup-scripts-and-env-setup) | 檢查附加的存放庫或檔案，並設定 `.agents/environment.json` 或你的雲端專案設定指令碼。 |
| [`/automation`](/docs/commands/automation) | 設定一個在雲端定期執行的排程自動化，於 **自動化**. |
| [`/swarm`](/docs/swarm) | 在雲端環境的共用訊息看板上，將複雜任務拆分給一支協調好的平行代理團隊。 |
| **外掛程式** | 直接從左側邊欄瀏覽並新增精選的 Google Workspace 與 Build with Google 整合。 |
| **執行個體切換器** | 在雲端之間切換 **遠端對話** 以及透過以下方式連接的本機桌面 App 或 CLI 機器 [遠端控制](/docs/remote-control). |

### 常見 CLI 指令

「常用 CLI 指令」章節

| 指令 | 描述 |
| --- | --- |
| `agy` | 在目前目錄中啟動互動式 TUI。 |
| `agy --hub` | 提供 [Antigravity Web UI](/docs/cli/hub/) 於 `http://localhost:4400` (`v1.6.0+`; 使用以下方式覆寫 `--hub-port`). |
| `agy -i "prompt"` | 使用初始提示詞啟動互動式工作階段。 |
| `agy -p "prompt"` | 以非互動方式執行單一提示詞並列印回應。 |
| `/agents` | 在使用中的背景子代理之間切換。 |
| `/statusline` | 切換或設定終端機狀態列顯示。 |
| `/usage` | 顯示目前的模型點數消耗量與配額上限。 |
| `/exit` | 關閉 TUI 並還原您原本的殼層工作階段。 |

### 鍵盤快速鍵

「鍵盤快速鍵」章節

| 快速鍵 | 動作 |
| --- | --- |
| Ctrl + R | 開啟 **產出物審查** 畫面以檢視計畫與差異 |
| Tab | 檢查檔案 diff 與工具執行詳細資訊 |
| Ctrl + C | 中斷目前代理的產生 |
| Ctrl + O | 展開或收合作用中工具執行藥丸 |
| Ctrl + D | 離開作用中的 Antigravity CLI 工作階段 |
| Esc | 離開差異檢查器或關閉作用中覆蓋層 |

### 編輯器指令與快速鍵

「編輯器指令與快速鍵」章節

| IDE | 快速鍵／指令 | 動作 |
| --- | --- | --- |
| **VS Code** | Cmd + Shift + X / Ctrl + Shift + X | 開啟擴充功能側邊欄以安裝或管理 **Google Antigravity** |
| **Visual Studio** | Ctrl + \, Ctrl + Alt + L | 開啟 Antigravity 工具視窗 |
| **Zed** | Cmd + Shift + P / Ctrl + Shift + P → `agent: open settings` | 開啟代理設定以設定 **外部代理** |
| **JetBrains** | **JetBrains AI** > **設定** > **代理** | 安裝或設定 **Antigravity** 代理 |
| **Android Studio** | **代理** 工具視窗 | 選取 **Google Antigravity** 從代理選擇器 |
| **Xcode** | Cmd + , → **智慧** | 管理與驗證 **Antigravity** 於 Xcode 設定 |
| **Eclipse** | Cmd + Option + E / Ctrl + Alt + K | 切換 **Antigravity** 對話檢視 |

### 驗證設定

「驗證設定」章節

直接從編輯器的 Antigravity 面板或 AI 代理設定，使用個人 Google 帳戶登入， [Google Workspace 或 Gemini Team 方案帳戶](/docs/workspace#sign-in-with-a-workspace-account)，或 **Gemini 企業版** 憑證。如需編輯器專屬設定與企業登入步驟，請參閱 [驗證與授權](/docs/ide/extensions#authentication-and-licensing) 和 [企業驗證](/docs/business/authentication).

### 常見 SDK 方法與設定

「常用 SDK 方法與設定」章節

| 方法／設定 | 描述 |
| --- | --- |
| `await agent.chat(prompt)` | 啟動回合並傳回可串流的 `ChatResponse` (`async for token in response` 或 `await response.text()`). |
| `LocalAgentConfig(model=..., workspaces=...)` | 設定目標模型（`str` 或 `ModelTarget`）以及工作區目錄（預設為目前目錄）。 |
| `LocalAgentConfig(policies=...)` | 使用…設定宣告式工具政策 `google.antigravity.policy` （預設為 `policy.confirm_run_command()`). |
| `LocalAgentConfig(system_instructions=...)` | 設定純字串、 `TemplatedSystemInstructions`，或 `CustomSystemInstructions` 角色。 |
| `LocalAgentConfig(vertex=True, ...)` | 使用以下項目連接到 Gemini Platform API `api_key` （Express 模式）或 `project` 和 `location` （使用 ADC 的標準模式）。 |
| `LiteRTAgentConfig` / `LocalOpenAIAgentConfig` | 使用裝置端…離線執行代理 `.litertlm` 檢查點或本機 OpenAI 相容伺服器。 |

繼續使用 [SDK 快速入門](/docs/sdk/quickstart), [驗證](/docs/sdk/authentication), [模型與設定](/docs/sdk/models)，以及 [API 參考資料](/docs/sdk/reference).

## 其他資源

「其他資源」章節

學習搭配 Antigravity 學習AI 工程基礎與附有可執行提示詞的實作建置指南。

核心功能指南自主子代理、視覺產出物與工具整合。

安全性權限本機安全邊界、沙箱與執行閘道。

模型選擇模型推理投入層級、思考預算與支援的前沿模型。

行動裝置行動總覽探索支援的 Android、iOS 與 iPadOS 裝置、外形規格與行動功能。

工作流程行動工作流程分流核准、檢閱差異與即時預覽、連接外掛程式，並操控瀏覽器執行。

雲端遠端代理啟動隔離的雲端執行，搭配已連接的 GitHub 存放庫、即時預覽與既有雲端專案。

遠端遠端控制配對桌面 App、CLI 與 Googlebook 機器，具備生物辨識保護與即時交接。

雲端遠端代理執行具備 GitHub 儲存庫、Google Drive 檔案與即時預覽的雲端代理工作階段。

遠端遠端控制從桌面或行動瀏覽器連接到使用中的本機 App 與 CLI 工作階段。

外掛程式外掛程式市集在 Antigravity Web 中加入 Google Workspace 與 Build with Google 整合。

模型選擇模型比較 Gemini 模型、推理等級與方案可用性。

學習搭配 Antigravity 學習提示詞、脈絡管理，以及可在 CLI 中執行的實作建置指南。

工作流程最佳實務驗證迴圈、規則檔案與工作階段檢查點。

偵錯CLI 疑難排解路徑解析、金鑰圈驗證與 SSH 轉送。

參考CLI 參考資料指令、快速鍵與 JSON 結構描述的目錄。

擴充功能IDE 擴充功能總覽支援的編輯器、統一驗證，以及跨 IDE 的企業授權。

VS CodeVisual Studio Code從 VS Code Marketplace 安裝並設定本機工作區。

JetBrainsIntelliJ 架構 IDE在 IntelliJ IDEA、PyCharm、WebStorm、GoLand 與 Rider 中設定 Antigravity 代理。

業務商務與企業設定 Gemini Team 方案、Google Workspace、Gemini Enterprise 登入、IAM 政策與 VPC Service Controls。

由此開始SDK 快速入門安裝 google-antigravity，並執行您的第一個單回合、串流或互動式代理。

驗證驗證設定 Gemini API 金鑰、Gemini Enterprise Express 與 Standard 模式，或離線執行。

設定模型與設定選取模型、端點、思考層級、服務層級與 LocalAgentConfig 選項。

參考API 參考資料查詢匯出的類別、設定類型、工具、政策、掛鉤、觸發器與錯誤。

## 依使用案例探索

從設定直接進入跨 Antigravity App、Mobile、Web、CLI、IDE 與 SDK 的端到端工程、研究與團隊工作流程。

全部 21 個使用案例→

- 應用程式CLIIDE前端與即時瀏覽器 QA建置響應式 UI，然後讓瀏覽器子代理點擊操作流程、擷取截圖並回報主控台錯誤。使用瀏覽器子代理[檢視使用案例→](/use-cases/frontend/)[瀏覽器使用指南](/docs/browser/)
- 應用程式CLIIDESDK全端與實作計畫透過可審查的實作計畫與內嵌差異審查，協調多檔案的後端與前端變更。使用實作計畫[檢視使用案例→](/use-cases/fullstack/)[實作計畫指南](/docs/implementation-plan/)
- 應用程式CLISDK舊版遷移與代理群組將框架升級與多模組重構拆分給具名的 swarm 工作者，並由驗證者執行你的測試。使用/swarm[檢視使用案例→](/use-cases/legacy-migrations/)[群體指南](/docs/swarm/)
- 應用程式CLIIDE自動化測試與沙箱化在作業系統層級的終端機沙箱中執行測試套件，讓代理指令遠離你的敏感檔案。使用終端機沙箱/goal[檢視使用案例→](/use-cases/automated-testing/)[終端機沙箱指南](/docs/sandbox/)
- 應用程式CLISDK資料管線與 SQL 工程使用 Data Agent Kit 套件撰寫 BigQuery SQL 與 dbt 轉換，然後在 Jupyter 筆記本中分析結果。使用筆記本MCP[檢視使用案例→](/use-cases/data-pipelines/)[以 Google 建置指南](/docs/build-with-google/)
- 應用程式CLIIDESDK企業治理與團隊工作流程透過 Gemini Enterprise 授權、集中式管理員控制，以及 Google Cloud 上的 VPC Service Controls，推廣至各團隊。使用Google Cloud[檢視使用案例→](/business/)[企業版指南](/docs/enterprise/)

上一個
總覽

下一步
驗證

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
