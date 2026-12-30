CLI 指令 - Antigravity CLI
cli
Antigravity CLI
指令
CLI 指令 - Antigravity CLI Antigravity CLI 指令
Antigravity CLI
適用於：
Antigravity CLI
# CLI 指令

「CLI 指令」章節

查閱 Antigravity CLI 互動式斜線指令、鍵盤快速鍵、啟動旗標、Shell 子指令、更新指令、 `settings.json` 鍵與環境變數。輸入 `/` 在提示詞框內以進行互動式自動完成，或執行 `agy help` 從你的終端機。

- **[核心斜線指令](#core-slash-commands)**：互動式 `/` CLI 提示詞框內的指令。
- **[預設快速鍵繫結](#default-keybindings)**：全域、提示詞編輯、導覽與工具確認快速鍵。
- **[命令列旗標](#command-line-flags)**：以下項目的啟動旗標 `agy`，包括執行模式、無頭模式與沙箱化。
- **[更新 CLI](#updating-the-cli)**：升級 `agy` 與 `agy update`，檢查版本，並執行 shell 子指令。
- **[設定鍵（`settings.json`)](#configuration-keys-settingsjson)**: 全部 `~/.gemini/antigravity-cli/settings.json` 鍵、預設值與環境變數。

下載或列印一頁式 CLI 指令卡，適用於 macOS 或 Windows 與 Linux。它會遵循網站的深色或淺色主題：

Antigravity CLI 指令速查表

終端機中的啟動旗標、子指令、斜線指令與預設按鍵綁定

macOSWindows / Linux

啟動旗標與 CLI

Shell
`--mode`設定 plan、accept-edits 或 auto`--model`選取此工作階段的模型`--effort`設定推理強度等級`-c`繼續最近的對話`-p`以無介面方式執行一則提示詞`--sandbox`在 OS 沙箱中執行指令`--project`在專案中開啟工作階段`agy mcp`管理 MCP 伺服器`agy plugin`安裝或切換外掛程式`agy usage`從 shell 檢查模型配額`agy update`將 CLI 更新至最新建置

核心斜線指令

TUI
`/plan`研究 & 先撰寫計畫`/resume`接續先前的 CLI 工作階段`/fork`分支成新的執行緒`/compact`摘要以釋放上下文`/rewind`回復到先前的一輪`/diff`全螢幕差異 & 留言檢視器`/btw`在執行中途提出側邊問題`/agents`切換自訂代理 & 子代理`/permissions`管理工具權限規則`/model`切換預設或本輪模型`/config`開啟互動式設定

預設快速鍵繫結

終端機
停止本輪／關閉面板Esc開啟逐字稿／倒回Esc twice在 $EDITOR 中編輯提示詞Ctrl + G循環切換執行模式Shift + Tab核准等待中的子代理Ctrl + K展開 / 收合步驟Ctrl + O審查產出物Ctrl + R跳至等待中的子代理Option + JAlt + J開啟即時 swarm 看板Option + SAlt + S語音聽寫／即時通話F5 / F6核准／拒絕工具y / n

完整參考：
antigravity.google/docs/cli/reference

## 核心斜線指令

「核心斜線指令」章節

類型 `/` 在提示詞框內以開啟即時輸入指令選單。日常指令先顯示，後接分組的工作區工具、多代理推理，以及帳號或外觀指令章節。

| 指令 | 類別 | 別名 | 目的 |
| --- | --- | --- | --- |
| **[`/btw`](/docs/commands/btw) `<query>`** | 公用程式 | — | 詢問 [在背景執行的旁支問題](/docs/commands/btw) 不中斷主對話。 |
| **`/clear`** | 公用程式 | `/new` | 清除終端機並重設作用中的對話情境。 |
| **[`/compact`](/docs/commands/compact) `[message]`** | 對話 | — | 將對話摘要成 [壓縮檢查點](/docs/commands/compact) 以釋放內容，並可選擇繼續使用 `<message>`. |
| **`/config`** | 設定 | `/settings` | 開啟互動式設定編輯器覆疊層。 |
| **[`/diff`](/docs/cli/commands/diff)** | 公用程式 | — | 開啟 [互動式差異檢視器](/docs/cli/commands/diff) 以檢視變更、輪次與提交。 |
| **[`/effort`](/docs/cli/commands/effort) `[level]`** | 設定 | — | 設定或檢視使用中模型的 [推理強度等級](/docs/cli/commands/effort) (`low` 透過 `max`，視模型而定）。 |
| **`/exit`** | 核心 | `/quit` | 關閉 TUI 工作階段並還原您的主機殼層。 |
| **[`/fork`](/docs/fork?tab=cli)** `[project_id]` | 對話 | `/branch` | [分支目前作用中的對話](/docs/fork?tab=cli) 進入平行工作階段，選用在另一個專案中。 |
| **`/help`** | 公用程式 | — | 開啟顯示指令與快速鍵的說明面板。 |
| **`/mcp`** | 工具與工作 | — | 開啟 Model Context Protocol (MCP) 伺服器管理員。 |
| **`/model`** | 設定 | — | 選擇您偏好的推理模型（跨工作階段保留）。使用 `/model <model> <prompt>` 以在另一個模型上執行一則提示詞，而不變更您的預設模型。 |
| **[`/permissions`](/docs/cli/commands/permissions)** | 設定 | — | 開啟互動式工具權限管理員面板。 |
| **[`/plan`](/docs/plan)** `[task]` | 規劃 | — | 探索程式碼庫、釐清需求，並起草一份可審閱的 [實作計畫](/docs/implementation-plan). |
| **[`/plugin`](/docs/plugins?tab=cli)** | 工具與工作 | `/plugins` | 開啟互動式 [外掛程式管理員](/docs/marketplace?tab=cli) 或內嵌執行 `install`, `uninstall`, `enable`, `disable`，與 `list` 指令。 |
| **[`/resume`](/docs/cli/commands/resume)** | 對話 | `/switch`, `/conversation` | 開啟 [對話選擇器覆蓋層](/docs/cli/commands/resume) 選取並載入先前的執行緒。 |
| **`/rewind`** | 對話 | `/undo` | 將對話歷史記錄回復到先前的訊息。 |

### 工具、工作區與自動化斜線指令

章節標題為「工具、工作區與自動化斜線指令」

| 指令 | 類別 | 別名 | 目的 |
| --- | --- | --- | --- |
| **`/add-dir <path>`** | 公用程式 | — | 將目錄路徑新增至使用中的工作區。 |
| **[`/agents`](/docs/cli/commands/agents)** | 工具與工作 | — | 開啟 [代理管理員面板](/docs/cli/commands/agents) 切換自訂代理並監控背景子代理。 |
| **[`/agy-customizations`](/docs/commands/agy-customizations)** `[request]` | 工具與工作 | — | 載入 [自訂參考資料](/docs/commands/agy-customizations) 讓代理能夠建立、修正或說明規則、技能、外掛程式、掛鉤與 MCP 伺服器。 |
| **`/artifact`** | 工具與工作 | — | 開啟產出物審查面板。 |
| **[`/browser`](/docs/commands/browser)** `<task>` | 工具與工作 | — | 將網頁瀏覽、UI 驗證與瀏覽器內偵錯委派給 [瀏覽器子代理](/docs/commands/browser). |
| **[`/detach`](/docs/cli/agent-view#detach-and-reattach)** | 核心 | — | 從下列項目中斷連接 [共用的本機 CLI 伺服器](/docs/cli/agent-view#shared-local-cli-server)，使啟用中的工作階段在背景繼續執行。 |
| **`/hooks`** | 工具與工作 | — | 瀏覽作用中的前置檢查與格式化後指令碼掛鉤。 |
| **[`/learn`](/docs/commands/learn)** `[instruction]` | 工具與工作 | — | 將工作階段修正擷取為永久性 [規則或技能](/docs/commands/learn) 透過可檢閱的提案。 |
| **`/open <path>`** | 公用程式 | — | 在您的預設系統編輯器中開啟指定路徑。 |
| **[`/schedule`](/docs/commands/schedule)** `<when> <task>` | 工具與工作 | — | 設定 [一次性計時器或重複性 cron 排程](/docs/commands/schedule) 以指令喚醒代理的… |
| **`/skills`** | 工具與工作 | — | 瀏覽已載入的本機與全域代理技能。執行 `/skills reload` 從磁碟重新載入技能。 |
| **`/tasks`** | 工具與工作 | — | 開啟任務管理員面板以監控背景 shell 執行日誌。 |

### 多代理推理與遠端工作流程斜線指令

章節標題為「多代理推理與遠端工作流程斜線指令」

| 指令 | 類別 | 別名 | 目的 |
| --- | --- | --- | --- |
| **[`/boost`](/docs/boost)** `<task>` | 推理 | — | 執行隨選的多代理深度推理循環。 |
| **`/credentials [list|delete <credential-id>]`** | 帳戶 | `/creds` | 在 [遠端代理](/docs/remote-agents?tab=cli) 工作階段中管理雲端認證與密鑰。不帶參數執行，即可以遮罩輸入新增或輪替密鑰。 |
| **[`/goal`](/docs/commands/goal)** `<objective>` | 推理 | — | 自主執行直到 [目標經驗證完成](/docs/commands/goal)，中間無暫停。 |
| **[`/grill-me`](/docs/commands/grill-me)** `[task]` | 規劃 | — | 讓代理 [訪談您](/docs/commands/grill-me) 在開始工作前，一次提出一個問題，並為每個問題提供建議答案。 |
| **`/projects`** | 對話 | — | 建立與編輯本機專案，或在 [遠端代理](/docs/remote-agents?tab=cli) 工作階段。 |
| **[`/remote-control`](/docs/remote-control?tab=cli#interactive-mode) `[on/off]`** | 公用程式 | — | 為使用中的終端機工作階段切換 Remote Control。 |
| **[`/swarm`](/docs/swarm)** `<task>` | 推理 | — | 執行一個 [群組](/docs/swarm) 具名工作者與一位驗證者，在共享訊息板上協調。 |
| **[`/swarm board`](/docs/swarm#live-board)** | 推理 | — | 開啟 [即時群組看板](/docs/swarm#live-board) 全螢幕（Alt + S). |
| **[`/teamwork`](/docs/teamwork)** `<task>` | 推理 | — | 啟動 [協作式多代理團隊](/docs/teamwork) 適用於長期專案（付費方案）。 |

### 帳號、外觀、語音與實用斜線指令

章節標題為「帳號、外觀、語音與實用斜線指令」

| 指令 | 類別 | 別名 | 目的 |
| --- | --- | --- | --- |
| **[`/antigravity-guide`](/docs/commands/antigravity-guide)** `[question]` | 公用程式 | — | 詢問如何使用或設定 Antigravity，並從 取得答案 [官方文件](/docs). |
| **[`/changelog`](/docs/cli/commands/changelog)** | 公用程式 | — | 開啟 [互動式版本說明檢視器](/docs/cli/commands/changelog) 或於無頭模式列印 CLI 變更。 |
| **[`/context`](/docs/cli/commands/context)** | 公用程式 | — | 開啟 [情境用量視覺化面板](/docs/cli/commands/context). |
| **`/copy [n|btw]`** | 公用程式 | — | 複製最近一次代理回應、第 n 近的回應，或最新 [`/btw`](/docs/commands/btw) 答案。 |
| **[`/credits`](/docs/cli/commands/credits)** | 帳戶 | — | 查看剩餘 AI 點數與購買連結。 |
| **`/feedback`** | 公用程式 | — | 開啟意見回饋提交面板。 |
| **`/keybindings`** | 設定 | — | 開啟互動式鍵盤快速鍵編輯器。 |
| **`/logout`** | 帳戶 | — | 中斷您的個人檔案連線，並從安全金鑰圈清除驗證權杖。 |
| **`/migrate-agent-settings`** | 設定 | — | 從 Claude Code、Codex、Cursor 與 Gemini CLI 探索並遷移 MCP 伺服器、技能、斜線指令、子代理與指示檔案，整合為一個 Antigravity 外掛程式。 |
| **`/rename <name>`** | 對話 | — | 重新命名作用中的工作階段執行緒。 |
| **[`/statusline`](/docs/cli/commands/statusline)** | 設定 | — | 開啟狀態列自訂覆疊層。 |
| **[`/theme`](/docs/themes?tab=cli)** `[scheme]` | 設定 | — | 開啟互動式 **色彩配置** 選擇器、切換到具名配色方案，或執行 `import`, `new`，與 `delete` 供 [自訂顏色主題](/docs/themes?tab=cli). |
| **`/thinking [on|off]`** | 設定 | — | 切換在模型思考時於逐字稿中串流其完整思考過程，並在完成後保持展開（儲存為 `showThinking` 於 `settings.json`). |
| **[`/title`](/docs/cli/commands/title) `[on/off]`** | 設定 | — | 切換或設定終端機視窗標題更新。 |
| **[`/usage`](/docs/cli/commands/usage)** | 公用程式 | `/quota` | 顯示模型配額用量。 |
| **[`/voice`](/docs/cli/commands/voice)** | 公用程式 | — | 以語音與代理交談（`/voice live`）或口述提示詞（`/voice dictate`). `/record` 一律聽寫。 |

## 預設快速鍵繫結

「預設按鍵繫結」章節

以互動方式自訂這些快速鍵，使用 `/keybindings`。在 macOS 上， Ctrl 快速鍵維持 Ctrl，與 Alt 快捷鍵對應至 Option 自動進行，而不變更終端機 Option-as-Meta 設定（設定 `AGY_CLI_MAC_OPTION_AS_ALT=0` 即可停用）。

### 全域控制項

「全域控制」章節

無論哪個面板、覆疊層或提示詞具有焦點皆啟用。

| 金鑰 | TUI 指令 | 動作行為 |
| --- | --- | --- |
| Esc | `cli.escape` | 關閉作用中的面板、停止作用中的串流，或清除空白提示詞。 |
| Esc 兩次 | `cli.escape` | 在代理閒置時的空提示詞上，開啟 [逐字稿模式](/docs/cli/conversations#browsing-and-rewinding-with-transcript-mode) 在全螢幕模式，或內嵌模式中僅限聊天的倒帶選擇器。 |
| Ctrl + C | `cli.escape` | 中斷代理目前作用中的一輪。沒有任何項目執行時，按兩次結束 CLI。 |
| Ctrl + D | `cli.exit` | 離開 CLI 工作階段（僅在提示詞方塊為空時）。 |
| Ctrl + Z | `cli.suspend` | 將 CLI 工作階段暫停至終端機背景。 |
| Ctrl + L | `cli.clear_screen` | 重新整理並清除視覺終端機緩衝區。 |
| Alt + [ | `agent_view.focus_left` | 開啟 [Agent View](/docs/cli/agent-view) 或將版面向左移一步，朝僅顯示清單的檢視移動。請參閱 [Agent View 鍵盤快捷鍵](/docs/cli/agent-view#keyboard-shortcuts) 以了解清單動作。 |
| Alt + ] | `agent_view.focus_right` | 步進一個 [Agent View](/docs/cli/agent-view) 版面向右移至單一對話檢視。 |

### 提示詞聚焦按鍵

「提示詞焦點按鍵」章節

在提示詞方塊中輸入時啟用。

| 金鑰 | TUI 指令 | 動作行為 |
| --- | --- | --- |
| Enter | `cli.enter` | 將您的提示詞或目前的選單選項提交給代理。 |
| Alt + M | `prompt.submit_alternate` | 傳送一則與你的相反的訊息 **已排入佇列的訊息** 設定：在目前步驟之後而非等到該輪結束，或排入佇列而非在該輪中途插入。 |
| Alt + Enter / Ctrl + J / Shift + Enter | `prompt.insert_newline` | 插入換行而不送出。 |
| Shift + Tab | `cli.cycle_mode` | 在執行模式之間循環切換 (`default` > `accept-edits` > `auto` > `plan`; `auto` 僅在可用的情況下）。 |
| Ctrl + V / Alt + V | `edit.paste` | 將文字、圖片檔案或剪貼簿區塊貼到提示詞中。 |
| Ctrl + O | `view.toggle_trajectory` | 展開或收合詳細的工具推理輸出。 |
| Ctrl + R | `view.review_artifact` | 開啟產出物審查面板。 |
| Ctrl + G | `edit.open_editor` | 在外部編輯器中開啟您的提示詞（ `editor` 設定；預設為 `$EDITOR`). |
| Alt + J | `subagent.jump_to_waiting` | 將焦點切換到下一個等待確認的子代理。 |
| Ctrl + K | `subagent.approve_fast` | 核准狀態警示中顯示的待處理子代理動作。 |
| Alt + S | `swarm.board` | 開啟 [即時群組看板](/docs/swarm#live-board) 全螢幕。 |
| Alt + X | `swarm.dismiss` | 關閉已完成群組的 [狀態列](/docs/swarm#live-status-line). |
| Ctrl + A | `—` | 將插入游標移至行首。 |
| Ctrl + E | `—` | 將插入游標移至行尾。 |
| Ctrl + _ / Ctrl + Shift + - | `edit.undo` | 還原上一個編輯。 |
| Ctrl + Shift + Z | `edit.redo` | 重做上一個已復原的編輯。 |
| Ctrl + Y | `edit.yank` | 貼上（yank）kill ring 中的文字。 |
| Ctrl + D | `—` | 向前刪除（僅當提示詞方塊非空時）。 |
| F5 | `voice.start_dictation` | 啟動或停止 [語音聽寫](/docs/cli/commands/voice). |
| F6 | `live.toggle` | 開始即時語音通話，或在通話進行中切換靜音。 |
| Shift + F6 | `live.mute` | 將進行中的即時語音通話靜音或取消靜音。 |
| F7 | `live.stop` | 結束進行中的即時語音通話。 |

### 導覽與捲動

「導覽與捲動」章節

在選取面板、選單與可捲動文字檢視中啟用。

| 金鑰 | TUI 指令 | 動作行為 |
| --- | --- | --- |
| ↑ / ↓ | `navigation.up` / `navigation.down` | 將反白選取項目上移或下移一項。 |
| PgUp / Shift + ↑ | `navigation.page_up` / `navigation.half_page_up` | PgUp 向上捲動一頁； Shift + ↑ 向上捲動半頁。 |
| PgDn / Shift + ↓ | `navigation.page_down` / `navigation.half_page_down` | PgDn 向下捲動一頁； Shift + ↓ 向下捲動半頁。 |
| Ctrl + Home / Ctrl + End | `navigation.go_to_top` / `navigation.go_to_bottom` | 將作用中的檢視區跳至頂端或底端。 |
| ← / → | `navigation.left` / `navigation.right` | 在多頁面板（例如 Session Picker）內切換頁面。 |
| Tab | `navigation.tab` | 確認醒目提示的斜線指令自動填入選項。 |
| F2 | `item.rename` | 重新命名對話選擇器中反白的對話。 |
| F4 | `item.delete` | 刪除對話選取器中醒目提示的對話。 |

### 工具確認

「工具確認」章節

在工具與產出物核准提示期間啟用。

| 金鑰 | TUI 指令 | 動作行為 |
| --- | --- | --- |
| y | `confirm.yes` | 授權建議的工具、指令或使用中產出物。 |
| n | `confirm.no` | 拒絕提議的工具、指令或使用中的產出物。 |
| Ctrl + G | `—` | 將待處理的 Shell 指令展開為 CLI 內的完整畫面編輯器，讓您在核准前編輯（固定快捷鍵；不會開啟您的外部編輯器）。 |
| Shift + A | `—` | 在 Review 面板內，以一個動作核准所有產生的產出物（內建快速鍵）。 |

## 命令列旗標

標題為「Command-line flags」的章節

將啟動旗標傳遞給 `agy` 以設定工作階段、非互動式執行，或連接至本機與遠端伺服器。

### 核心工作階段與執行旗標

章節標題為「核心工作階段與執行旗標」

| 旗標 | 預設 | 描述 |
| --- | --- | --- |
| **`--mode`** | `""` | 設定代理 [執行模式](/docs/cli/modes) 用於此工作階段： `accept-edits`, `auto` （需要終端機沙箱；商務或企業帳號無法使用；無法使用時，CLI 會在 `default` 模式並隱藏 `auto` 來自 Shift + Tab 和 `/config`), or `plan`. |
| **`--model`** | — | 選取此 CLI 工作階段的模型（用以下指令列出選項 `agy models`). |
| **`--effort`** | — | 設定 [推理強度](/docs/cli/commands/effort) 適用於此工作階段（`low` 透過 `max`，視模型而定）。 |
| **`--agent`** | — | 選取此工作階段的自訂代理（用以下指令列出選項 `agy agents`). |
| **`--add-dir`** | `[]` | 將目錄新增至啟用中的工作區（可重複）。 |
| **`-c`**, **`--continue`** | `false` | 繼續最近的對話。 |
| **`--conversation`** | — | 依 ID 繼續先前的對話。 |
| **`-i`**, **`--prompt-interactive`** | — | 以互動方式執行初始提示詞，並留在工作階段中。 |
| **`--sandbox`** | `false` | 在已啟用 OS 圍堵限制的終端機沙箱中執行（若你的電腦無法使用沙箱則無效果）。 |
| **`--dangerously-skip-permissions`** | `false` | 自動核准所有工具權限要求，不進行提示。 |

### 無介面列印與結構化輸出旗標

章節標題為「無介面列印與結構化輸出旗標」

| 旗標 | 預設 | 描述 |
| --- | --- | --- |
| **`-p`**, **`--print`**, **`--prompt`** | — | 以非互動方式執行單一提示詞，位於 [無頭模式](/docs/cli/headless) 並印出回應。 |
| **`--output-format`** | `text` | 列印模式的輸出格式（`text`, `json`，或 `stream-json`). |
| **`--input-format`** | `text` | 列印模式的輸入格式 (`text` 或 `stream-json`). |
| **`--json-schema`** | — | JSON schema 字串或 schema 檔案路徑，用於在列印模式中強制結構化輸出。 |
| **`--print-timeout`** | `0s` | 列印模式的選用時間限制（`0` 等到回合完成為止）。 |
| **`--disable-slash-commands`** | `false` | 在列印模式下停用斜線指令和技能展開。 |

### 伺服器、Web UI、遠端、專案與除錯旗標

章節標題為「伺服器、Web UI、遠端、專案與除錯旗標」

| 旗標 | 預設 | 描述 |
| --- | --- | --- |
| **`--settings`** | `""` | 覆寫 `settings.json` 鍵，僅供此工作階段使用（絕不儲存至磁碟）。傳入以 `{` 開頭的內嵌 JSON 物件，或 JSON 檔案路徑。 |
| **`--hub`** | `false` | 提供 [Antigravity Web UI](/docs/cli/hub/) 在本機 HTTP 連接埠上，而不是啟動終端機 UI。 |
| **`--hub-port`** | `0` | 本機的連接埠 [Web UI](/docs/cli/hub/) 中的伺服器 `--hub` 模式； `0` 使用 `4400`. |
| **`--remote-control`** | `false` | 建立 [遠端控制](/docs/remote-control?tab=cli) 在啟動時供 CLI 工作階段使用的連線。 |
| **`--server`** | `false` | 附加到執行中的 [共用的本機 CLI 伺服器](/docs/cli/agent-view#shared-local-cli-server)，若無執行中的項目則失敗。無法與 `--no-server`. |
| **`--no-server`** | `false` | 以內嵌本機伺服器執行，而非附加至或啟動 [共用的本機 CLI 伺服器](/docs/cli/agent-view#shared-local-cli-server)。請在子指令前傳入，例如 `agy --no-server agentview`. |
| **`--remote-agent`** | `false` | 在⋯上執行工作階段的對話 [遠端代理](/docs/remote-agents?tab=cli)。使用 `--project`，開啟該名稱或 ID 的遠端專案；否則開啟這台機器的預設遠端專案。 |
| **`--project`** | — | 此 CLI 工作階段的專案 ID 或專案名稱。 |
| **`--new-project`** | `false` | 為此工作階段建立一個新專案。 |
| **`--log-file`** | — | 覆寫 CLI 記錄檔路徑。 |

## 更新 CLI

章節標題為「更新 CLI」

若要從 shell 將 Antigravity CLI 升級至最新版本，請執行 `agy update`:

```
# Update Antigravity CLI to the latest version
agy update

# Check your installed version and view the changelog
agy --version
agy changelog
```

若您需要設定 Shell 路徑或重新安裝二進位檔，請執行 `agy install` 或參閱 [安裝](/docs/install?tab=cli).

## 命令列子指令

標題為「Command-line subcommands」的章節

獨立執行 `agy <subcommand>` 直接從你的 shell 執行指令：

| 子指令 | 描述 |
| --- | --- |
| **`agy acp`** | 開始 [代理用戶端通訊協定 (ACP)](/docs/ide/extensions/acp/) stdio 伺服器，讓 ACP 編輯器可以執行 Antigravity CLI。 |
| **`agy agents`** (`agent`) | 列出可用的自訂代理。 |
| **`agy agentview`** | 在以下位置開啟互動式 CLI [Agent View](/docs/cli/agent-view)。支援 `--needs-you`, `--remote-agent`, 以及可選的 `[search]` 查詢。 |
| **`agy changelog`** | 顯示 [更新日誌與版本說明](/docs/cli/commands/changelog). |
| **`agy conversations`** | [列出、清理與壓縮已儲存的對話](/docs/cli/conversations#listing-cleaning-and-compacting-saved-conversations) (`list`, `clean`，與 `compact`). |
| **`agy help`** | 顯示子指令的說明。 |
| **`agy install`** | 設定環境路徑與 Shell 設定（[安裝](/docs/install?tab=cli)). |
| **`agy login`** | 登入你的帳號，不啟動 TUI。支援 `--no-browser` （列印登入 URL 並貼上授權碼）與 `--status` （檢查驗證狀態並結束， `0` 表示已登入，或 `1` 表示其他情況）。 |
| **`agy logout`** | 登出並清除鑰匙圈中儲存的認證。 |
| **`agy mcp`** | 管理 [MCP 伺服器](/docs/mcp?tab=cli) (`add`, `remove`, `list`, `enable`，與 `disable`). |
| **`agy mic-serve`** | 將這台電腦的麥克風提供給另一台主機上的 Antigravity CLI 工作階段使用。 |
| **`agy models`** | 列出可用的 [模型](/docs/models). |
| **`agy plugin`** (`plugins`) | 管理 [外掛](/docs/plugins?tab=cli) (`install`, `uninstall`, `list`, `enable`，與 `disable`). |
| **`agy remote-control`** | 管理 [遠端控制](/docs/remote-control?tab=cli) 背景常駐程式（`start`, `status`，與 `stop`). |
| **`agy server`** | 管理 [共用的本機 CLI 伺服器](/docs/cli/agent-view#shared-local-cli-server) (`start`, `status`, `stop`, `restart`，與 `run`). |
| **`agy update`** | 將 Antigravity CLI 更新至最新版本。 |
| **`agy usage`** | 顯示你的 [模型配額](/docs/cli/commands/usage) 而不啟動 TUI。新增 `--json` 或 `--output-format` (`text`, `json`，或 `stream-json`）供指令碼使用。 |

## 設定鍵（`settings.json`)

「設定鍵（settings.json）」章節

您可在下列項目中設定的每個鍵 `~/.gemini/antigravity-cli/settings.json` 會在下方連同其類型與預設值顯示。任何省略的鍵使用其預設值。關於 CLI 如何讀取與儲存檔案，以及物件值設定，請參閱 [CLI 設定](/docs/settings?tab=cli).

### 範例 `settings.json`

「settings.json 範例」章節

```
{
    "agentMode": "auto",
    "colorScheme": "tokyo night",
    "altScreenMode": "always",
    "toolPermission": "proceed-in-sandbox",
    "notifications": true,
    "enableTerminalSandbox": true
}
```

若要啟用編輯器自動完成與結構描述驗證（例如在 VS Code 中），請新增 `"$schema": "https://antigravity.google/schemas/v1/settings.json"` 在檔案頂端。請參閱 [編輯器自動完成與驗證](/docs/settings?tab=cli#editor-autocomplete-and-validation).

### 執行、權限與安全性

章節標題為「執行、權限與安全」

| 金鑰 | 類型 | 預設 | 描述 |
| --- | --- | --- | --- |
| **`agentMode`** | 字串 | `"auto"` 如有提供，否則 `""` （預設模式） | 預設啟動方式 [執行模式](/docs/cli/modes): `""` (`default` 模式）， `"accept-edits"` （自動核准工作區檔案編輯）， `"auto"` （需要終端機沙箱；自動核准工作區編輯、工作區外讀取、其他 VCS 儲存庫中的安全編輯，以及安全、非隱藏、非系統路徑上的非取代式新增；預設在終端機沙箱中執行指令，並自動檢查必須在其外執行的指令，使可逆動作無需提示即可執行，不可逆動作則會提示；商務或企業帳號無法使用——無法使用時，回復至 `default` 並隱藏 `auto` 來自 Shift + Tab 和 `/config`), or `"plan"` （編輯前先研究與規劃）。以 `--mode`. |
| **`toolPermission`** | 字串 | `"request-review"` | 全域安全性預設集： `"request-review"` （寫入、bash、網路與 MCP 工具會提示確認，除非已允許）， `"proceed-in-sandbox"` （無需提示即執行沙箱化終端機指令；符合 `"request-review"` 若沙箱無法使用）， `"always-proceed"` （執行指令、網路要求與 MCP 工具時不提示，除非詢問或拒絕規則相符），或 `"strict"` （在每個工具動作前提示，包括檔案讀取，即使允許規則相符亦然）。拒絕規則適用於每種模式。 |
| **`artifactReviewPolicy`** | 字串 | `"asks-for-review"` | 控制代理在針對實作計畫等產出物要求回饋時，是否等待審查： `"asks-for-review"` （一律等待）， `"agent-decides"` （行為與 `"asks-for-review"`), or `"always-proceed"` （從不等待）。不影響檔案編輯。 |
| **`enableTerminalSandbox`** | boolean | `false` | 將代理啟動的本機指令限制在 OS 圍堵環（containment ring）內（若你的機器沒有沙箱，則無作用）。 |
| **`allowNonWorkspaceAccess`** | boolean | `false` | 允許讀取與編輯工作區資料夾外的檔案，但須遵循 `toolPermission`, `agentMode`，與權限規則。在 `auto` 模式、工作區外讀取、其他 VCS 儲存庫中的安全編輯，以及在安全的非隱藏、非系統路徑上進行不取代既有內容的新增，都已自動核准；其他工作區外寫入會提示核准，除非此設定為 `true` 或 `write_file` allow 規則相符。 |
| **`trustedWorkspaces`** | string[] | `[]` | 您在提示時選擇信任的資料夾。由 CLI 自動管理。 |
| **`model`** | 字串 | `""` | 以此選取的模型已儲存標籤 `/model`. |
| **`modelProvider`** | 字串 | `""` | 設為 `"gemini"` 以使用以下方式直接將模型要求傳送至 Gemini API `GEMINI_API_KEY` ([使用 Gemini API 金鑰](/docs/install#using-a-gemini-api-key)). |

### 外觀、版面配置與通知

章節標題為「外觀、版面與通知」

| 金鑰 | 類型 | 預設 | 描述 |
| --- | --- | --- | --- |
| **`colorScheme`** | 字串 | `"terminal"` | 色彩主題： `"light"`, `"solarized light"`, `"colorblind-friendly light"`, `"dark"`, `"solarized dark"`, `"colorblind-friendly dark"`, `"tokyo night"`, `"terminal"` (繼承原生 Shell 顏色)， `"adaptive"` （在下列項目之間切換 `lightColorScheme` 和 `darkColorScheme` 隨著終端機背景變更），或 [自訂顏色主題](/docs/themes?tab=cli) 於 `~/.gemini/antigravity-cli/themes/`. |
| **`lightColorScheme`** | 字串 | `"light"` | 所用配置 `"adaptive"` 在淺色終端機背景上： `"light"`, `"solarized light"`, `"colorblind-friendly light"`, `"terminal"`，或自訂淺色主題。其他配色方案會忽略此設定。 |
| **`darkColorScheme`** | 字串 | `"dark"` | 所用配置 `"adaptive"` 在深色終端機背景上： `"dark"`, `"solarized dark"`, `"colorblind-friendly dark"`, `"tokyo night"`, `"terminal"`，或自訂深色主題。其他配色方案會忽略此設定。 |
| **`altScreenMode`** | 字串 | `"default"` | 螢幕緩衝區用量： `"default"` （內嵌呈現對話，並在替代畫面開啟全螢幕檢視）， `"always"` （在替代畫面執行整個 TUI），或 `"never"` （永不使用替代畫面； `settings.json` 僅限）。 |
| **`verbosity`** | 字串 | `"medium"` | 視覺詳細程度： `"high"` （完整顯示每次工具呼叫、指令與思考）， `"medium"` （摘要相關工具呼叫與思考，同時保持指令與回應可見），或 `"low"` （僅顯示回應，並將工具活動摺疊為權杖摘要）。 |
| **`showThinking`** | boolean | `false` | 在模型思考時，於逐字稿中串流其完整思考過程，並在完成後保持展開。以 `/thinking [on|off]`. |
| **`runningLightSpeed`** | 字串 | `"medium"` | 進度動畫速度： `"fast"`, `"medium"`, `"slow"`，或 `"off"`. |
| **`usageIndicators`** | string[] | `[]` | 提示詞周圍的選用即時用量指示器（**用量指標** 於 `/config`；以 Space 切換（即時預覽）： `"context"` （與自動壓縮上限對齊的上下文視窗用量，例如 `ctx 42%`，位於底部提示詞分隔線上）、 `"quota"` (內建狀態列中目前使用模型的剩餘配額條與百分比)，以及 `"reset"` (內建狀態列中距離目前使用模型配額重設的時間)。 |
| **`hideActiveItems`** | boolean | `false` | 隱藏提示框下方使用中的子代理與背景工作清單 (**顯示進行中的任務** 於 `/config`). |
| **`notifications`** | boolean | `false` | 當代理需要核准或回覆，或完成該輪時，響起終端機鈴聲並顯示桌面通知。 |
| **`showTips`** | boolean | `true` | 代理產生回覆時顯示使用提示。 |
| **`showFeedbackSurvey`** | boolean | `true` | 在任務完成後顯示定期品質回饋問卷。 |

### 編輯器、輸入、歷程記錄與工作階段行為

章節標題為「編輯器、輸入、歷史記錄與工作階段行為」

| 金鑰 | 類型 | 預設 | 描述 |
| --- | --- | --- | --- |
| **`editor`** | 字串 | `"auto"` | 用於開啟產出物與檔案並撰寫提示詞的外部編輯器（Ctrl + G): `"auto"` （使用 `$EDITOR`, 然後改用 `vim`，或 `edit` 和 `notepad` 在 Windows 上）， `"vim"`, `"emacs"`，或任何編輯器指令。 |
| **`editorMode`** | 字串 | `"default"` | 提示詞編輯模型： `"default"` （扁平編輯）或 `"vim"` （模態編輯）。有別於 `editor`，用以設定外部程式。請參閱 [Vim 編輯器模式](/docs/cli/vim-editor-mode). |
| **`vimInsertFirst`** | boolean | `false` | 以 Insert 模式開始 Vim 編輯，並在單獨按下 Enter。需要 `editorMode` 設為 `"vim"`. |
| **`copyOnSelect`** | boolean | `true` | 在替代畫面模式中，當您放開滑鼠選取時，會將文字複製到剪貼簿。當 `false`，產出物檢視器會使用你的終端機原生文字選取功能。 |
| **`queuedMessages`** | 字串 | `"queue"` | 控制代理工作時傳送的訊息： `"queue"` （保留至目前回合結束）或 `"send-immediately"` （於代理的啟用步驟後傳遞）。 |
| **`pickerGrouping`** | 字串 | `"none"` | 如何 [`/resume`](/docs/cli/commands/resume) 列出對話： `"none"` （單一清單，最近的優先）或 `"grouped"` （依工作區分組）。 |
| **`clearScrollbackOnResize`** | boolean | `true` | 在內嵌呈現中，當 CLI 重繪對話時（例如調整視窗大小後），清除終端機捲動緩衝區。 |
| **`disableSlashCommands`** | boolean | `false` | 於 [無頭模式](/docs/cli/headless) (`-p`），傳送以 `/` 作為字面文字，而不展開斜線指令或技能。與 `--disable-slash-commands`. |
| **`historySize`** | 整數 | `2000` | 儲存在磁碟上並在結束時修剪的提示詞歷程記錄項目： `-1` 保留每個項目； `0` 清除歷史記錄。 |
| **`useTerminalCursor`** | boolean | `false` | 使用終端機的原生游標形狀，而非區塊游標。 |
| **`agentViewOnStart`** | boolean | `false` | 直接在以下位置開啟裸互動式工作階段 [Agent View](/docs/cli/agent-view) 於下次啟動時。本機工作階段會連接至共用的本機 CLI 伺服器或啟動該伺服器，除非 `--no-server` 已傳入。以以下方式啟動 `-c`, `-r`, `--conversation`, `--resume`, `-i`，或 `--remote-control` 保持單一對話檢視。 |
| **`sharedServer`** | 字串 | `"off"` | 預設附加至 [共用的本機 CLI 伺服器](/docs/cli/agent-view#shared-local-cli-server) 適用於本機互動式工作階段： `"off"` (保持獨立運作, 除非 `--server`, `agy agentview`，或 `agentViewOnStart` 已使用）， `"attach"` （若伺服器正在執行則附加，否則保持獨立運作），或 `"auto-start"` （附加至執行中的伺服器，或在背景啟動一個伺服器）。於下次啟動時生效。 |
| **`useG1Credits`** | boolean | `false` | 方案配額用完後，使用 AI 點數進行模型請求。不適用於企業帳號。 |

### 在專用指南中設定的物件設定

章節標題為「在專用指南中設定的物件設定」

| 金鑰 | 類型 | 預設 | 描述 |
| --- | --- | --- | --- |
| **`permissions`** | 物件 | — | 代理工具的允許、詢問與拒絕規則。請參閱 [`permissions`](/docs/settings?tab=cli#permissions). |
| **`statusLine`** | 物件 | — | 自訂狀態列指令碼。請參閱 [`statusLine` 和 `title`](/docs/settings?tab=cli#statusline-and-title). |
| **`title`** | 物件 | — | 自訂終端機標題指令碼。請參閱 [`statusLine` 和 `title`](/docs/settings?tab=cli#statusline-and-title). |
| **`sandboxProxy`** | 物件 | — | 沙箱終端機指令的 HTTP Proxy。請參閱 [`sandboxProxy`](/docs/settings?tab=cli#sandboxproxy). |
| **`customModelsConfig`** | 物件 | — | Gemini API 金鑰設定的額外模型。請參閱 [`customModelsConfig` 和 `gcp`](/docs/settings?tab=cli#custommodelsconfig-and-gcp). |
| **`gcp`** | 物件 | — | 儲存者： **使用 Google Cloud 專案** 登入。請參閱 [`customModelsConfig` 和 `gcp`](/docs/settings?tab=cli#custommodelsconfig-and-gcp). |
| **`orchestrator`** | 物件 | — | 模型覆寫（`planner` 和 `executor`）供 Orchestrator 模式使用。請參閱 [`orchestrator`](/docs/settings?tab=cli#orchestrator). |
| **`voice`** | 物件 | — | 持續性 [`/voice`](/docs/cli/commands/voice) 偏好設定（`voiceMode`, `voice`, `fullDuplex`, `volume`，與 `playbackSpeed`）。讀取舊版 `live` 鍵，當 `voice` 不存在。請參閱 [`voice`](/docs/settings?tab=cli#voice). |

## 環境變數

標題為「環境變數」的章節

以這些環境變數覆寫 Antigravity CLI 的終端機呈現與 macOS 快速鍵行為：

| 變數 | 值 | 描述 |
| --- | --- | --- |
| **`AGY_CLI_GRAPHICS`** | `kitty`, `iterm2`, `off`, `none`, `false`, `0` | 強制使用內嵌終端機圖形協定或停用內嵌圖形（取代 `CLI_GRAPHICS`）。在 `tmux` 3.3+ 中，設定 `AGY_CLI_GRAPHICS=kitty` 與 `set -g allow-passthrough on` 以啟用選用的 Kitty 圖形直通。 |
| **`AGY_CLI_OSC94`** | `on`, `off` | 覆寫以下項目的自動偵測： [OSC 9;4 終端機進度列](/docs/cli/statusline#terminal-progress-bar-osc-94). |
| **`AGY_CLI_MAC_OPTION_AS_ALT`** | `0` | 停用 macOS 自動對應 Option 至 Alt 快捷鍵。 |

## 後續步驟

「後續步驟」章節

- **[CLI 設定](/docs/settings?tab=cli)**: 使用互動式 `/config` 面板，選擇轉譯模式，並查看如何 `settings.json` 載入並儲存。
- **[權限與沙箱](/docs/sandbox?tab=cli)**：強制執行命令列隔離與核准規則。
- **[外掛程式與技能](/docs/plugins?tab=cli)**：安裝外掛程式，或建立自訂技能與斜線指令。
- **[安裝與驗證](/docs/install?tab=cli)**：重新安裝 Antigravity CLI、設定 shell 路徑，或管理驗證。

上一個
總覽

下一步
規劃

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
