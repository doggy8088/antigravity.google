CLI 設定與快速提示 - Antigravity CLI
cli
Antigravity CLI
開始使用
CLI 設定與快速提示 - Antigravity CLI Antigravity CLI 開始使用
Antigravity CLI
# CLI 設定與快速提示

標題為「CLI 設定與快速提示」的區段

設定 Antigravity CLI 偏好設定，並在不離開終端機的情況下使用日常 TUI 快捷鍵。

## 設定

「設定」章節

Antigravity CLI 將偏好設定儲存在 JSON 設定檔中，並在 TUI 內提供互動式設定選單：

- **設定檔**：編輯 `~/.gemini/antigravity-cli/settings.json` 直接（完整金鑰參考在 **[CLI 設定](/docs/settings?tab=cli)** 和 **[CLI 參考資料](/docs/cli/reference/#configuration-keys-settingsjson)**).
- **設定面板**：輸入 `/config` 或 `/settings` 在提示詞方塊中，開啟全螢幕覆蓋選單、變更選項，並立即儲存到磁碟。
- **命令列覆寫**：例如下列旗標 `--sandbox`, `--mode`，或 `--dangerously-skip-permissions` 覆寫目前工作階段已儲存的設定，且不修改 `settings.json`。設定面板會醒目提示作用中的旗標覆寫。

## 快速提示

「快速技巧」章節

下表彙整常見的日常指令與快速鍵：

| 動作或功能 | 提示或指令 |
| --- | --- |
| **自動完成檔案路徑** | `@` 觸發路徑建議 |
| **清除提示詞或開啟逐字稿** | 按下 Esc 按兩次以清除你的提示詞方塊（當沒有串流進行中時）。在代理閒置時的空提示詞上，這會開啟 [逐字稿模式](/docs/cli/conversations#browsing-and-rewinding-with-transcript-mode) 在全螢幕模式，或內嵌模式中僅限聊天的倒帶選擇器 |
| **終端機指令** | 使用 `!` 於提示詞開頭，直接執行終端機指令 |
| **說明** | 類型 `?` 在空白提示詞方塊中，列出目前的鍵盤快速鍵與斜線指令 |
| **減少工具呼叫的雜訊** | 設定 `verbosity` 至 **低** 於 `/config` 以盡量減少工具呼叫的輸出 |
| **管理權限** | 使用以下項目控制權限 `/config` 或 [`/permissions`](/docs/cli/commands/permissions) |
| **返回對話** | 使用 `/rewind` 或 `/undo` 以倒回對話記錄與檔案，或按下 Esc 在空白提示詞上按兩次，僅倒回對話 |
| **分叉對話** | 使用 [`/fork`](/docs/fork?tab=cli) 在目前的時間點分岔對話，同時保留現有的工作區 |
| **清除對話** | 使用 `/clear` 清除提示詞並開始新的對話工作階段 |
| **恢復對話** | 使用 [`/resume`](/docs/cli/commands/resume) 列出並恢復先前的對話記錄 |
| **監控平行工作階段** | 執行 `agy agentview` 以開啟 [Agent View](/docs/cli/agent-view) 並並排分類處理、搜尋與核准對話（`v1.6.0+`) |
| **開啟瀏覽器工作區** | 執行 `agy --hub` 以啟動 [瀏覽器網頁介面 (`--hub`)](/docs/cli/hub/) 於 `localhost:4400` (`v1.6.0+`) |
| **從共用伺服器中斷連接** | 執行 `/detach` 當連接到該 [共用的本機 CLI 伺服器](/docs/cli/agent-view#shared-local-cli-server) 讓進行中的回合在背景繼續執行（`v1.6.0+`) |
| **自動儲存履歷** | 當你關閉 CLI 時，它會印出恢復該工作階段所需的確切指令 |

## 按鍵綁定

「按鍵繫結」章節

Antigravity CLI 透過以下方式支援自訂按鍵綁定 `/keybindings` 或 `~/.gemini/antigravity-cli/keybindings.json`。若要重設為預設值，請刪除 `keybindings.json` （請注意 `cli.exit`, `cli.escape`，與 `cli.enter` 無法停用）。

- **[CLI 參考文件（預設按鍵綁定）](/docs/cli/reference/#default-keybindings)**：預設 TUI 快速鍵、動作 ID、旗標與下列項目的完整表格 `settings.json` 金鑰。
- **[指令速查表](/docs/cheatsheet/?tab=cli)**：可列印的單頁 CLI 快速鍵與啟動指令卡。
- **[按鍵綁定設定](/docs/settings?tab=cli#keybindings-configuration)**：下列項目的 JSON 結構描述與重新對應範例 `~/.gemini/antigravity-cli/keybindings.json`.

## 後續步驟

「後續步驟」章節

- **[CLI 設定](/docs/settings?tab=cli)**：設定呈現模式、安全預設組、狀態列與 `settings.json` 物件。
- **[CLI 參考資料](/docs/cli/reference/)**：查詢每個 CLI 斜線指令、旗標、子指令與環境變數。
- **[CLI 疑難排解](/docs/cli/troubleshooting/)**：解決 PATH、keyring、SSH 剪貼簿與更新程式問題。

上一個
代理用戶端通訊協定 (ACP)

下一步
疑難排解

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
