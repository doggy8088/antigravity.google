邊車
應用程式
Antigravity 應用程式
功能
邊車 Antigravity App 功能
Antigravity 應用程式
適用於：
Antigravity 應用程式
# 邊車

「邊車」章節

Sidecar 是與 Antigravity 並行執行的背景程序。Antigravity 會管理 Sidecar 的生命週期，自動啟動它們，並在它們當機或發生錯誤時重新啟動 它們。它們適用於持續性的背景指令碼、 排程定期任務，以及回應事件。

在 Antigravity App 中，Sidecar 會顯示在 **自動化**.

## 設定

「設定」章節

Antigravity 透過搜尋以下項目來探索 sidecar `sidecar.json` 兩個位置的設定 檔案：

- **全域 sidecar**：在以下項目下 `~/.gemini/config/sidecars/`
- **外掛程式側車**：在以下項目下 `~/.gemini/config/plugins/<plugin-folder>/sidecars/`

每個 Sidecar 都有自己的資料夾，資料夾名稱用作該 Sidecar 的 ID。從外掛程式載入的 Sidecar 具有 ID `<plugin-name>/<sidecar-folder>`。 如需詳細資訊，請見 [外掛程式中的 Sidecar](#sidecars-in-plugins).

Antigravity 不執行工作區外掛程式中的 Sidecar，於 `.agents/plugins/`.

Sidecar 的資料夾必須包含一個 `sidecar.json` 檔案，也可能包含 其他輔助檔案，例如要執行的指令碼。Sidecar 的資料夾也作為 Sidecar 指令的目前工作目錄。

以下範例說明資料夾結構：

```
~/.gemini/config/sidecars/
├── sidecar1/
│   ├── sidecar.json
│   └── script.py
└── sidecar2/
    └── sidecar.json

~/.gemini/config/plugins/
└── my-plugin/
      └── sidecars/
            └── plugin-sidecar/
                  └── sidecar.json
```

### 設定結構描述（`sidecar.json`)

「設定架構（sidecar.json）」章節

The `sidecar.json` 檔案支援以下設定欄位：

- **`command`** （字串）：指令或可執行檔（例如， `python3` 或 `/bin/bash`）。與…互斥 `builtin`.
- **`builtin`** （字串）：要執行的內建指令。目前支援 `schedule`。與…互斥 `command`.
- **`args`** (字串陣列)：選用。傳遞給指令或 內建函式的引數。
- **`restart_policy`** （字串）：選用。重新啟動行為。以下其中之一 `always`, `on-failure`，或 `never`。預設為 `always`.
- **`description`** (字串)：選用。 Sidecar 功能的人類可讀說明。
- **`env`** (物件)：選用。要為 Sidecar 程序設定的環境變數對應表。
- **`display_name`** （字串）：選用。使用者介面中使用的顯示名稱。
- **`agent_permissions`** (物件)：選用。為代理預先核准的存取權限， 該代理由 Sidecar 以以下方式建立 `agentapi new-conversation`。支援：  **`workspace_uris`** (字串陣列)：代理可存取的資料夾 URI。 **`access_grants`** (字串陣列)：範圍限定的 [權限規則](/docs/permissions)， 例如 `command(git log)`, `read_file(/abs/path)`, `write_file(/abs/path)`, `mcp(<server>/<tool>)`，或 `read_url(github.com)`.
- **`arguments`** (物件陣列)：選用。使用者在 Sidecar 執行前輸入的值。每個項目支援：  **`key`** (字串)：值的名稱，顯示為欄位的標籤。以以下方式 參照它 `${KEY}` 在以下項目的其他字串欄位中 `sidecar.json`, 例如 `args`, `env`，或 `agent_permissions`。不能為 `PLUGIN_ROOT` 或 `PLUGIN_DATA`， 這些保留給外掛程式目錄使用。 **`description`** (字串)：選用。顯示在標籤下方的說明文字。 **`string_arg`** (物件)：選用。顯示文字欄位。支援 `default_value` (預填欄位) 以及 `placeholder`. **`workspace_arg`** (物件)：選用。顯示資料夾選擇器，其值為 所選資料夾的 URI。

其中之一 `command` 或 `builtin` 必須設定。

如果 Sidecar 宣告 `agent_permissions` 或 `arguments`，Antigravity App 會在 Sidecar 執行前顯示審查對話框——無論你是在以下位置開啟全域 Sidecar **自動化** 頁面，或當您啟用封裝 sidecar 的外掛程式時。每個引數都必須有值，您才能繼續。Antigravity 會將引數值儲存在 `sidecars.<sidecarId>.argumentValues` 於 `~/.gemini/config/config.json`。如需對話框步驟與 `config.json` 行為， 請參閱 [檢閱並啟用外掛程式](#review-and-enable-a-plugin).

下列範例示範 `sidecar.json` 設定：

```
{
  "description": "Background worker",
  "command": "python3",
  "args": ["worker.py"],
  "restart_policy": "on-failure"
}
```

```
{
  "description": "Hourly agent to triage review requests.",
  "builtin": "schedule",
  "args": [
    "0 * * * *",
    "agentapi",
    "new-conversation",
    "Give me a summary of incoming review requests."
  ]
}
```

### 使用者設定（`config.json`)

「使用者設定（config.json）」章節

全域 Sidecar 會停用，直到你在 Antigravity App 中將其開啟（在 **自動化** 頁面）或在 `~/.gemini/config/config.json`。透過編輯開啟 Sidecar `config.json` 直接略過檢閱對話框（請參閱 [檢閱並啟用外掛程式](#review-and-enable-a-plugin))。打包在 外掛程式中的 Sidecar 遵循外掛程式的啟用狀態，Antigravity 會忽略 它們的 `enabled` 以下位置下的旗標 `sidecars`.

以下每個項目 `sidecars` 支援下列欄位：

- **`enabled`** (布林值)：全域 Sidecar 是否啟用。
- **`projectId`** (字串)：Sidecar 專屬專案的 ID，其中 `agentapi` 建立對話。Antigravity 會建立專案，並在啟用 Sidecar 時寫入 此值。

以下範例啟用一個全域 Sidecar：

```
{
  "sidecars": {
    "sidecar1": {
      "enabled": true
    }
  }
}
```

### 執行階段資料

「執行階段資料」章節

側車產生的執行階段資料儲存在 `~/.gemini/antigravity/sidecar_data/<sidecarId>/`.

此資料夾包含以下子資料夾：

- **`data/`**：用於任何持續性資料的子資料夾。此路徑可透過 以下方式取得 `ANTIGRAVITY_EXECUTABLE_DATA_DIR` 環境變數。
- **`logs/`**：來自 stdout 與 stderr 的自動產生時間戳記日誌。
- **`events/`**：為以下項目記錄的 JSON 檔案 `agentapi` 呼叫。

### `schedule` builtin

「schedule 內建功能」章節

`schedule` 是執行重複性指令的內建排程器：

```
{
  "builtin": "schedule",
  "args": [
    "* * * * *",
    "<command>",
    "<arg1>",
    "<arg2>"
  ]
}
```

第一個引數是標準的五欄位 cron 運算式。其餘 引數是要依指定排程執行的指令與引數。若要將 排程固定至時區，請在運算式前加上 `CRON_TZ=<IANA zone>` （例如， `CRON_TZ=America/Los_Angeles 0 9 * * 1`).

為 `"builtin": "schedule"`，保留 `restart_policy` 於 `always` (預設值)。 `on-failure` 和 `never` 僅適用於一次性 `command` 側邊面板。

### 自動化

標題為「Automations」的章節

自動化是排程的 Sidecar，會依排程執行代理提示詞， 延續該自動化最新未封存的對話，或在每次執行時開始 新對話。該 [`/automation`](/docs/commands/automation) 指令會在該處建立它們。 `~/.gemini/config/sidecars/<automation-id>/sidecar.json`， 且它們會出現在 **自動化** 分頁。

自動化結合了 `schedule` 內建，搭配 `agentapi new-conversation` 並可選擇使用 `arguments` 和 `agent_permissions` (說明於 [設定結構描述（`sidecar.json`)](#config-schema-sidecarjson)) 以提示輸入 並預先核准無人值守的代理動作。

以下範例會在你開啟時選擇的工作區中，每週一太平洋時間 上午 9:00 檢查開啟的提取要求：

```
{
  "display_name": "Weekly PR check",
  "description": "Lists open pull requests with failing checks every Monday at 9:00 AM.",
  "builtin": "schedule",
  "args": [
    "CRON_TZ=America/Los_Angeles 0 9 * * 1",
    "agentapi",
    "new-conversation",
    "--",
    "In ${repo_dir}, list my open pull requests with failing checks and summarize what's failing."
  ],
  "arguments": [
    {
      "key": "repo_dir",
      "description": "Repository to check",
      "workspace_arg": {}
    }
  ],
  "agent_permissions": {
    "workspace_uris": ["${repo_dir}"],
    "access_grants": ["command(gh pr list)", "command(gh pr checks)"]
  }
}
```

### `agentapi`

「agentapi」章節

Sidecar 可以使用 `agentapi` CLI 以程式方式與 Antigravity 互動。該執行檔會自動加入 Sidecar 的路徑，並 可作為以下方式使用 `agentapi` 搭配下列子命令：

- **`agentapi new-conversation <prompt>`**：在 Sidecar 的專屬專案中建立新對話。
- **`agentapi send-message <conversation_id> <prompt>`**：傳送訊息至 現有對話。

## 外掛程式中的 Sidecar

標題為「外掛程式中的 Sidecar」的區段

A [外掛](/docs/plugins) 可在其以下位置封裝 Sidecar `sidecars/` 資料夾，每個 Sidecar 一個 資料夾，每個都包含一個 `sidecar.json` 檔案。在 Antigravity App 中， 封裝的 Sidecar 會顯示在外掛程式的 **自動化** 分頁，位於下列項目下 **外掛程式 > 已安裝**。Antigravity CLI 不執行 Sidecar。

封裝 Sidecar 時，請記住這些規則：

- **僅限全域外掛程式**：Antigravity 僅為以下外掛程式執行打包的 Sidecar `~/.gemini/config/plugins/<plugin-folder>/`。工作區外掛程式中的 Sidecar (`.agents/plugins/`) 永不執行。在 Antigravity App 中，若工作區外掛程式 打包了需要審查的 Sidecar，該工作區外掛程式會維持停用， 且 **已安裝** 分頁不會列出工作區外掛程式。
- **Sidecar 遵循其外掛程式**：打包的 Sidecar 會在其外掛程式 啟用期間執行，並在你停用外掛程式時停止。其 ID 為 `<plugin-name>/<sidecar-folder>`，其中 `<plugin-name>` 是 `name` 來自 `plugin.json` (或外掛程式的資料夾名稱，若 `name` 未設定）。
- **宣告會讓外掛程式等待審查**：若任何打包的 `sidecar.json` 設定 `agent_permissions` (`workspace_uris` 或 `access_grants`) 或宣告 `arguments`，外掛程式會啟動 **已停用** 當在 Antigravity App 中新安裝時（就如同 MCP 伺服器需要設定值時一樣）。在您 檢閱並啟用外掛程式之前，其任何元件都不會執行——包括技能、 代理、規則、MCP 伺服器、掛鉤與 sidecar。由於從 Antigravity App 進行的 Marketplace 安裝 會將外掛程式記錄為在下列項目中停用 `config.json`，它 在 CLI 中也維持停用，直到你啟用它。
- **`agent_permissions` 僅涵蓋代理，不涵蓋 sidecar**: `agent_permissions` 適用於 Sidecar 使用以下方式建立的代理 `agentapi new-conversation`，而非 Sidecar 程序本身。

### 檢閱並啟用外掛程式

標題為「檢閱並啟用外掛程式」的區段

若要在 Antigravity App 中檢閱並啟用等待檢閱的外掛程式：

1. 按一下 **外掛程式** ，位於左側邊欄（標示為 **自訂項目** 在較早的 2.x 版本中），然後開啟 **已安裝** 分頁。外掛程式會顯示 **已停用** 標籤。
2. 按一下 **更多動作** (**⋮**) 在外掛程式上並選取 **啟用** (也可在外掛程式的詳細資料頁面 取得)。
3. Antigravity 會為每個需要審查的 Sidecar 開啟對話框，一次一個， 使用該 Sidecar 的 `display_name` (或其 ID，若 `display_name` 未設定）：  如果該 Sidecar 宣告 `arguments`, a **設定** 對話框會先要求提供它們的 值。填寫每個欄位，然後按一下 **下一步：檢閱權限**. 在 **檢閱權限** 對話框中，檢查 Sidecar 要求的存取權。按一下 **儲存 & 繼續** 前進至下一個 sidecar，或 **啟用** 在最後一個上。

Antigravity 僅在你確認最後一個對話框後才啟用外掛程式。點選 **取消** 在任何對話框中都會讓外掛程式保持停用。如果外掛程式也有需要設定值的 MCP 伺服器，Antigravity 會在 Sidecar 對話框之前提示輸入這些值。

The **檢閱權限** 對話框說明 Sidecar 的代理在以下環境中執行 [專用專案](/docs/projects) 其權限之後可在 該專案的設定中變更。它僅顯示 sidecar 宣告的區段：

- **工作區**：列在以下位置的資料夾 `workspace_uris`.
- **存取授權**：列在以下位置的規則 `access_grants`，依動作分組 並以標題呈現，例如 **指令**, **讀取檔案**, **寫入檔案**, **讀取 URL**, **瀏覽器動作**，與 **MCP 工具**.

以下範例對話框顯示一個自訂外掛程式，其 Drive Digest Sidecar 宣告一個工作區、一個 URL 授權與一個 MCP 工具授權：

![Drive Digest Sidecar 的檢閱權限對話框，列出一個工作區、一個 URL 授權與一個 MCP 工具授權](/assets/image/docs/plugins/plugin-sidecar-permissions-review.png)

當你啟用外掛程式時，Antigravity 會將選擇儲存在 `plugins` 於 `~/.gemini/config/config.json`，以該外掛程式的資料夾名稱為鍵 (例如， `"plugins": { "google-drive-digest": { "enabled": true } }`)。若你透過編輯啟用 外掛程式或全域 Sidecar `config.json` 直接執行時，Antigravity 會略過 檢閱對話框，但仍強制執行宣告的權限，且缺少必要引數（且沒有 `default_value`) 無法啟動。

上一個
生命週期掛鉤

下一步
MCP 伺服器

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
