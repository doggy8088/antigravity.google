Web UI（--hub）- Antigravity CLI
cli
Antigravity CLI
功能
Web UI（--hub）- Antigravity CLI Antigravity CLI 功能
Antigravity CLI
適用於：
Antigravity CLI
# Web UI（--hub）

標題為「Web UI ()」的章節

執行 `agy --hub` 將 Antigravity CLI 啟動為本機網頁伺服器，並開啟 以瀏覽器為基礎的 Antigravity 工作區——無須安裝桌面應用程式、編輯器 擴充功能或雲端中繼。

`--hub` 是以下項目的啟動模式 [Antigravity CLI](/docs/overview/?tab=cli), 而非 獨立產品. 不開啟終端機 UI, 而是 `agy` 二進位檔透過本機 HTTP 連接埠提供 Antigravity 的視覺工作區（`http://localhost:4400` 預設），類似 VS Code 的 `code serve-web`.

在 checkout-api 中使用 agy --hub 啟動 Antigravity CLI，在 Chrome 中開啟印出的 http://localhost:4400 URL，新增含單元測試的 Idempotency-Key 支援，並在 Review 面板中檢查多檔案差異。

## 何時使用 `agy --hub`

標題為「何時使用 agy --hub」的章節

選擇 `--hub` 模式，當您想要視覺化 diff 檢視、呈現的 Markdown 產出物，以及瀏覽器中的多對話分頁，而不需安裝 桌面版 Antigravity App 時：

- **無介面 Linux、WSL 與容器**：執行 `agy --hub` 在沒有 桌面環境的機器上，並在本機瀏覽器中開啟工作區。
- **任何編輯器工作流程**: 將瀏覽器工作區與 Neovim、Emacs、 JetBrains IDE，或以終端機為主的設定配對，無需切換編輯器。
- **直接私人網路**: 透過以下方式建立至遠端 devbox 的通道 `ssh -L` (包括透過 Tailscale SSH 或企業 VPN), 適用於你想要不經雲端中繼、直接進行本機 存取時.
- **相較於 TUI 的視覺升級**: 保持輕量 `agy` 二進位檔，同時 獲得並排的語法醒目顯示差異、一鍵 **提交**, 以及 轉譯的導覽和實作計畫檢視. 如果你偏好在平行工作階段中完全留在 終端機內, 請參閱 [Agent View](/docs/cli/agent-view/).

## 快速入門

標題為「快速入門」的章節

若要啟動本機 Web 伺服器並登入，請完成以下步驟：

1. 安裝或更新 [Antigravity CLI](/docs/getting-started/?tab=cli) 至 `v1.6.0` 或更新版本： `agy update`
2. 從您的專案目錄啟動網頁 UI 伺服器： `agy --hub` Antigravity CLI 繫結至 `localhost` (loopback) 於連接埠 `4400` 預設 並印出伺服器與 CLI 版本、包含工作階段 啟動權杖的本機 URL，以及一個 `ssh -L` 轉送提醒（它永遠不會自動啟動 瀏覽器）： ![在 checkout-api 中執行 agy --hub 的終端機，列印伺服器版本、CLI 版本、localhost 連接埠 4400 上的本機伺服器 URL（含工作階段啟動權杖），以及僅限本機的 ssh -L 轉送通知](/assets/image/docs/cli/cli-hub-terminal.png)
3. 開啟印出的 URL（包括 `#t=<token>` 片段）在您的瀏覽器中。 `#t=<token>` 片段會在本機驗證您的瀏覽器分頁——保留在 URL 片段中，而非 HTTP 請求標頭中——Antigravity 會在驗證後將其從 網址列清除，讓您的瀏覽器清楚顯示 `http://localhost:4400`. 伺服器執行期間請保持 URL 私密； 在停止伺服器前，您可以在同一台電腦的新分頁中重新開啟它。
4. 以以下方式登入 **使用 Google 繼續** (供個人 Google 帳戶使用, [Google Workspace](/docs/workspace/), 以及標準 [Gemini 企業版](/docs/enterprise/) 帳戶，出現提示時選取你的方案或 專案），或選擇 **使用企業版 SSO** 供 [Workforce Identity Federation (BYOID)](/docs/business/authentication). 伺服器會將您的 OAuth 工作階段儲存在 OS keyring 中（與以下共用 `agy` 以及同一台機器上的 桌面 Antigravity App，改用位於以下位置的憑證 檔案 `~/.gemini/` 在沒有金鑰圈的無介面主機上）並在未來啟動時自動還原它。
5. 按下 Ctrl + C 在終端機中，當您想要停止 伺服器時。

## 命令列旗標

標題為「Command-line flags」的章節

傳入這些旗標以啟動並設定 `--hub` 模式：

| 旗標 | 預設 | 描述 |
| --- | --- | --- |
| **`--hub`** | `false` | 在本機連接埠上提供 Web UI，而非終端機 UI（`v1.6.0+`). |
| **`--hub-port`** | `0` (`4400` 於 `--hub` 模式） | 網頁 UI 的連接埠，位於 `--hub` 模式； `0` 使用 `4400` (`v1.6.0+`). |

若連接埠 `4400` 已在使用中，Antigravity CLI 會立即結束，並顯示 錯誤，告訴您以以下方式重試 `--hub-port <port>`:

```
agy --hub --hub-port 8080
```

### 相容與不相容的旗標

標題為「相容與不相容的旗標」的章節

您可以合併 `--hub` 搭配這些配套旗標：

- **`--add-dir <path>`** *(可重複)*: 在您的專案旁註冊其他工作區資料夾。
- **`--remote-control`**: 提供本機瀏覽器 UI 與 [遠端控制](/docs/remote-control/?tab=cli) 從同一伺服器建立的通道 同時保持預設連接埠 `4400`.
- **`--log-file <path>`**: 覆寫 CLI 記錄檔路徑。
- **`--settings`**: 在啟動時驗證；在 `--hub` 僅模式 `modelProvider` 已套用（其他 `settings.json` 金鑰會被忽略）。
- **`--model`**: 已接受主機相容性，而外部模型則 直接在 Web UI 模型選取器中選取。

正在結合 `--hub` 搭配下列任一項目時，會立即以錯誤結束：

- **列印與無介面旗標**: `-p` / `--print` / `--prompt`, `--output-format`, `--input-format`, `--json-schema`, `--print-timeout`，與 `--disable-slash-commands`.
- **互動式 TUI 與工作階段旗標**: `-i` / `--prompt-interactive`, `-c` / `--continue`, `-r` / `--resume` / `--conversation`, `--mode`, `--sandbox`, `--dangerously-skip-permissions`, `--agent`, `--effort`, `--project`, `--new-project`，與 `--remote-agent`.
- **共用伺服器旗標與子指令**: `--server`, `--no-server`, 以及任何 位置子指令或引數 (例如 `agentview` 或 `server`).

## 透過 SSH 存取遠端電腦

標題為「透過 SSH 存取遠端機器」的章節

因為 `agy --hub` 嚴格綁定到 `localhost` (loopback) 並強制執行 `Host` 和 `Origin` 檢查，它永遠不會暴露在你的 LAN 上，也無法透過 原始遠端或 VPN IP 連到。若要連到遠端 Linux 主機、devbox 或容器，請 透過 OpenSSH 轉送相同連接埠（`ssh -L`):

![圖示顯示本地瀏覽器在 localhost 連接埠 4400 上，透過 SSH 本地連接埠轉送，連接到遠端 Linux 主機上綁定至 loopback 連接埠 4400 的 Antigravity CLI（--hub），且沒有雲端中繼](/assets/image/docs/cli/cli-hub-ssh-flow.png)

若要透過 SSH 從遠端機器轉送 Web UI，請完成以下 步驟：

1. 啟用本地連接埠轉送，連接到您的遠端機器： `ssh -L 4400:localhost:4400 user@remote-host`
2. 在遠端主機上，啟動 `agy --hub` (可選擇位於 `tmux` 或 `screen` 讓伺服器在您的 SSH 連線中斷時仍保持運作）： `agy --hub`
3. 開啟印出的 `http://localhost:4400/#t=<token>` 在本機電腦的瀏覽器中輸入 URL。
4. 首次從遠端主機登入時，獨立模式 `agy --hub` 會以 loopback 回呼模式啟動（使用遠端主機上的隨機連接埠）。按一下 下列項目後 **使用 Google 繼續** （或 **使用企業版 SSO**），選取 **登入遇到問題？輸入授權碼**，按一下 **複製登入連結** 並在本機瀏覽器中開啟它，將一次性 代碼貼到 **授權碼**，並按一下 **提交程式碼** (不需要額外的 回呼連接埠轉送).

## 選擇存取 Antigravity 的方式

標題為「選擇如何存取 Antigravity」的章節

比較 `agy --hub` 搭配終端機 UI、Agent View、桌面 App 與其他 遠端選項：

| 選項 | 代理的執行位置 | 用戶端 | 網路路徑 | 適用於 |
| --- | --- | --- | --- | --- |
| **`agy` (終端機 UI)** | 本機或 SSH shell | 終端機 | 本機或 SSH | 鍵盤優先的終端機工作流程與 `/diff` |
| **[Agent View（`agy agentview`)](/docs/cli/agent-view/)** | 本機或 SSH shell | 終端機分割檢視 | 本機或 SSH（共用本機伺服器） | 不離開終端機即可監控、搜尋與分流平行 CLI 對話 |
| **Web UI（`agy --hub`)** | 本機電腦、WSL 或遠端主機 | 任何網頁瀏覽器 | 直接 `localhost` 或 `ssh -L` (無雲端中繼) | 零桌面安裝、無頭 Linux／WSL 或非 VS Code 編輯器的視覺工作區 |
| **[Antigravity 應用程式](/docs/overview/)** | 本機電腦 | 桌面應用程式 | 本機 | 完整桌面體驗（內建瀏覽器、sidecar、透過 SSH 連接） |
| **[透過 SSH 連線](/docs/ssh/)** | 遠端 64 位元 Linux 主機 | Antigravity 應用程式 | 受管理的 OpenSSH 通道 | VS Code Remote - SSH 模型：由桌面視窗管理的常駐遠端伺服器 |
| **[遠端控制](/docs/remote-control/)** | 你的桌面或伺服器 | [Antigravity Mobile](/docs/mobile/overview/) 或瀏覽器（[antigravity.google.com](https://antigravity.google.com)) | 加密的 WebRTC / 雲端中繼 | 從手機、平板電腦或其他筆記型電腦監控或操作自己的電腦 |
| **[遠端代理](/docs/remote-agents/)** | Google 管理的雲端 | App、行動裝置、CLI 或瀏覽器 | 雲端 | 即使本地機器離線也會執行的背景任務 |

## 共用資料與自訂項目

標題為「共用資料與自訂項目」的章節

`agy --hub` 會在 Antigravity CLI 資料目錄內執行，並自動載入您的 全域與工作區自訂項目：

- **CLI App 資料、對話與記錄**: `~/.gemini/antigravity-cli/` —— 與桌面 Antigravity App 的下列項目分開 `~/.gemini/antigravity/`、因此 CLI 對話歷程記錄與記錄檔會與桌面 App 資料隔離（而同一台電腦上的 OS keyring OAuth 登入則共用）。
- **共用全域自訂項目**: `~/.gemini/config/` (全域 [規則](/docs/rules/), [技能](/docs/skills/), 自訂代理, [外掛](/docs/plugins/), [MCP 伺服器](/docs/mcp/), [生命週期掛鉤](/docs/hooks/), 以及共用設定).
- **工作區自訂項目**: `<workspace>/.agents/` (工作區規則, 技能、掛鉤和 MCP 伺服器).

## 什麼可在以下環境運作 `--hub` 與桌面 Antigravity App 的比較

標題為「--hub 與桌面 Antigravity App 的功能對照」的章節

`agy --hub` 提供瀏覽器中的核心 Antigravity 視覺工作區—— 對話串流、模型與權限控制、並排的 **審查** 具有內嵌留言的差異與 **提交**、渲染後的 Markdown 產出物、 **檔案**, 整合的 **終端機**，與 **外掛程式**.

因為 `--hub` 執行時不使用原生桌面殼層，少數僅限桌面的 功能需要 [Antigravity 應用程式](/docs/overview/):

- **內建側邊面板瀏覽器**: 連結會在您的一般瀏覽器中開啟，而非 內嵌的側邊面板分頁。 [`/browser`](/docs/commands/browser/) 需要 Node.js（`npx` 於 `PATH`) 並附加至本機 Google Chrome (`v144+` 與 `chrome://inspect/#remote-debugging` 已啟用）位於同一個主機上，該主機 `agy --hub` 執行——它無法跨下列項目連接 `ssh -L` 至您本機 電腦上的 Chrome。
- **邊車**: 全部 [sidecars](/docs/sidecars/)——自訂外掛程式 UI sidecar 面板與背景／排程自動化 sidecar——都需要桌面 Antigravity App，且不會在下列項目中啟動 `--hub` 模式。
- **工作區信任（限制模式）**: Restricted Mode 提示專屬於 桌面 Antigravity App； `agy --hub` 將已開啟的工作區視為 受信任。
- **透過 SSH 連線**: 受管理的遠端 SSH 視窗與自動遠端伺服器 佈建需要桌面 Antigravity App（`v2.33.0+`).
- **更新**: 使用以下方式從 shell 更新二進位檔 `agy update` 而非 應用程式內自動更新工具。

## 疑難排解

「疑難排解」章節

| 症狀 | 原因與修正 |
| --- | --- |
| **連接埠 `4400` 已在使用中** | 另一個 `agy --hub` 執行個體或本機服務佔用連接埠 `4400`. 使用以下方式重新啟動 `agy --hub --hub-port 8080` (並比對兩側的 `ssh -L` 如果使用通道）。 |
| **`403 Forbidden Origin` 或透過 SSH 的驗證失敗** | 本機與遠端連接埠不相符，或你透過反向代理伺服器連接，而該代理伺服器變更了 `Origin` 標頭。比對兩個連接埠（`ssh -L 8080:localhost:8080` 與 `--hub-port 8080`). |
| **`401 Unauthorized Host (Localhost only)`** | 你透過 LAN IP、主機名稱或 Tailscale IP 開啟伺服器，而非透過 `localhost`. 透過以下方式建立通道 `ssh -L` 並開啟 `http://localhost:<port>/#t=<token>`. |
| **OAuth 回呼失敗（`ERR_CONNECTION_REFUSED`) 透過 SSH** | 獨立 `agy --hub` 會在遠端主機上使用隨機 loopback 回呼連接埠。按一下 **登入遇到問題？輸入授權碼**，按一下 **複製登入連結** 在本機瀏覽器中完成登入，請將一次性代碼貼到 **授權碼**，並按一下 **提交程式碼**. |
| **SSH 中斷連接時工作階段停止** | `agy --hub` 會在前景執行。在下列項目中啟動它 `tmux` 或 `screen`，或使用 [透過 SSH 連線](/docs/ssh/) 適用於受管理的持續性伺服器。 |
| **`<flag> cannot be used with --hub`** | 與以下項目一併傳入了僅 TUI、列印模式或共用伺服器旗標（或子指令/位置引數） `--hub`. 省略不相容的旗標——僅 `--hub-port`, `--add-dir`, `--remote-control`, `--log-file`, `--settings` (`modelProvider` 僅），與 `--model` 以以下方式接受 `--hub`. |
| **`agy --hub` 改為開啟終端機 UI（或以未知旗標錯誤結束）** | 你的 CLI 二進位檔比以下版本舊 `v1.6.0`。執行 `agy update` 並使用以下方式驗證 `agy --version`. |

關於一般 CLI 金鑰圈、代理伺服器與 PATH 問題，請參閱 [CLI 疑難排解](/docs/cli/troubleshooting/).

## 後續步驟

「後續步驟」章節

- [Agent View](/docs/cli/agent-view/): 在由共用本機伺服器支援的分割終端機工作區中，監控並分類平行 CLI 對話。
- [CLI 指令與旗標](/docs/cli/reference/): 檢閱所有 Antigravity CLI 旗標、子指令與 `settings.json` keys.
- [透過 SSH 連線](/docs/ssh/): 透過 OpenSSH 直接在 專用 Antigravity App 視窗中開啟遠端 Linux 電腦。
- [遠端控制](/docs/remote-control/): 透過 WebRTC 或雲端中繼，從任何裝置監控並驅動桌面或 CLI 工作階段。
- [遠端代理](/docs/remote-agents/): 在 Google 管理的雲端環境中執行背景代理任務。
- [無頭模式](/docs/cli/headless/): 使用以下方式編寫非互動式單一提示詞 與 CI 執行指令碼 `agy -p`.

上一個
無頭模式

下一步
ACP 伺服器 (agy acp)

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
