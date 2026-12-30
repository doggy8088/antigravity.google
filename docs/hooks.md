掛鉤
應用程式
Antigravity 應用程式
功能
掛鉤 Antigravity 應用程式功能
Antigravity 應用程式
Antigravity CLI
IDE 擴充功能
Antigravity IDE
適用於：
Antigravity 應用程式
應用程式
Antigravity CLI
CLI
IDE
# 掛鉤

「掛鉤」章節

掛鉤在 Antigravity 執行迴圈的確定性檢查點執行自訂指令碼或 Shell 指令， 讓您把關高風險指令、執行 Linter、遮蔽 工具輸出，或自動注入內容。如需何時使用掛鉤相對於下列項目的指引 [規則](/docs/rules) 或 [技能](/docs/skills)，請參閱 [擴充 Antigravity](/docs/learn/extending-antigravity/).

## 新增你的第一個掛鉤

章節標題為「新增你的第一個掛鉤」

掛鉤從下列項目讀取 JSON 事件資料 `stdin` 並將 JSON 回覆列印至 `stdout`。 若要在代理執行 shell 指令後執行格式化工具或 linter：

1. 建立 `.agents/hooks.json` 在你的工作區根目錄： `{
  "my-linter-hook": {
    "PostToolUse": [
      {
        "matcher": "run_command",
        "hooks": [
          {
            "type": "command",
            "command": "node ./scripts/lint.js",
            "timeout": 10
          }
        ]
      }
    ]
  }
}`
2. 建立 `.agents/scripts/lint.js` （相對 `command` 路徑會相對於包含以下項目的目錄解析 `hooks.json`, 也就是 `.agents/` 此處）以讀取 `stdin` JSON 承載與列印 `{}` （或事件專屬 JSON 回應）至 `stdout`: `// .agents/scripts/lint.js
let raw = '';
process.stdin.on('data', (chunk) => {
  raw += chunk;
});
process.stdin.on('end', () => {
  const event = JSON.parse(raw);
  // Inspect event.toolCall.name, event.toolCall.args, or event.result here.
  console.log(JSON.stringify({}));
});`

使用跨平台指令，如 `node ./scripts/lint.js` 確保掛鉤 在 macOS、Linux 與 Windows 上運作。

## 一覽生命週期事件

章節標題為「生命週期事件概覽」

Antigravity 會在執行迴圈的六個時點觸發掛鉤：

| 事件 | 執行時 | 比對器目標 | 關鍵 stdout 欄位 |
| --- | --- | --- | --- |
| [`SessionStart`](#sessionstart) | 在工作階段開始時執行一次，於第一次模型呼叫之前。 | 已忽略 | `injectSteps` |
| [`PreToolUse`](#pretooluse) | 在工具執行之前。 | 工具名稱正規表示式（例如 `run_command`) | `decision`, `reason`, `overwrite`, `permissionOverrides` |
| [`PostToolUse`](#posttooluse) | 工具完成後。 | 工具名稱正規表示式 | `overwriteResult` |
| [`PreInvocation`](#preinvocation) | 在每次模型呼叫之前。 | 已忽略 | `injectSteps`, `terminationBehavior` |
| [`PostInvocation`](#postinvocation) | 在每次模型呼叫後立即。 | 已忽略 | `injectSteps`, `terminationBehavior` |
| [`Stop`](#stop) | 執行迴圈終止時。 | 已忽略 | `decision` (`"continue"`), `reason` |

## 掛鉤的設定位置

章節標題為「掛鉤的設定位置」

選取你的介面，查看 Antigravity 載入的位置 `hooks.json` 以及如何 `<app_data_dir>` 在掛鉤酬載中解析：

[Antigravity 應用程式應用程式](#tab-panel-337)[Antigravity CLICLI](#tab-panel-338)[Antigravity IDEIDE](#tab-panel-339)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1) **工作區層級**: `.agents/hooks.json` 在你的工作區根目錄。在 Restricted Mode 中會被封鎖，直到你信任專案中的每個資料夾（請參閱 [工作區信任](/docs/workspace-trust)). **全域層級**: `~/.gemini/config/hooks.json`. **外掛程式層級**：封裝於已安裝外掛程式的以下項目內 `hooks.json` 檔案 （管理自 **外掛程式** > **已安裝**). **`<app_data_dir>`**：解析為 `~/.gemini/antigravity`. Antigravity CLI[「Antigravity CLI」章節](#sr-tab-2) **工作區層級**: `.agents/hooks.json` 於您的專案根目錄。 **全域層級**: `~/.gemini/config/hooks.json`. 位於以下位置的掛鉤 `~/.gemini/antigravity-cli/settings.json` 不會載入。 **外掛程式層級**：封裝於已安裝外掛程式的以下項目內 `hooks.json` 檔案。 **檢查作用中的掛鉤**：執行 `/hooks` 在互動式 TUI 中。 **`<app_data_dir>`**：解析為 `~/.gemini/antigravity-cli`. 以 ACP 為基礎的 IDE 整合（JetBrains IDE、Android Studio、Zed 與自訂 `agy acp` 用戶端）使用相同的掛鉤位置與執行模型；請參閱 [ACP 掛鉤](/docs/ide/extensions/acp#hooks).Antigravity IDE[「Antigravity IDE」章節](#sr-tab-3) **工作區層級**: `.agents/hooks.json` 於您開啟的專案。 **全域層級**: `~/.gemini/config/hooks.json`. **管理作用中的掛鉤**: 開啟 **…** > **自訂項目** > **掛鉤** 在 代理側邊面板中。 **`<app_data_dir>`**：解析為 `~/.gemini/antigravity-ide`.

## 結構描述與檔案格式

「架構與檔案格式」章節

A `hooks.json` 檔案將命名的掛鉤定義對應至一個或多個生命週期事件。 `PreToolUse` 和 `PostToolUse` 將處理常式包裝在 `{ "matcher", "hooks" }` 群組； `SessionStart`, `PreInvocation`, `PostInvocation`，與 `Stop` 清單處理常式 物件直接放在事件鍵下方：

```
{
  "my-linter-hook": {
    "PostToolUse": [
      {
        "matcher": "run_command",
        "hooks": [
          {
            "type": "command",
            "command": "./scripts/lint.sh",
            "timeout": 10
          }
        ]
      }
    ]
  },
  "safety-gate": {
    "enabled": false,
    "PreToolUse": [
      {
        "matcher": "run_command",
        "hooks": [
          {
            "command": "./scripts/safety-check.sh"
          }
        ]
      }
    ]
  },
  "reminder": {
    "PreInvocation": [
      {
        "type": "command",
        "command": "./scripts/reminder.sh"
      }
    ]
  },
  "session-init": {
    "SessionStart": [
      {
        "type": "command",
        "command": "./scripts/init-env.sh"
      }
    ]
  }
}
```

### 掛鉤定義欄位

「掛鉤定義欄位」章節

中每個頂層項目 `hooks.json` 支援以下欄位：

| 欄位 | 類型 | 描述 |
| --- | --- | --- |
| `enabled` | boolean | 選用。設定為 `false` 停用掛鉤而不移除它。預設為 `true`. |
| `SessionStart` | 陣列 | 在對話工作階段開始時執行一次、於第一次模型呼叫前的處理常式物件。 |
| `PreToolUse` | 陣列 | 工具執行前執行的比對器群組。 |
| `PostToolUse` | 陣列 | 工具完成後執行的比對器群組。 |
| `PreInvocation` | 陣列 | 在 Antigravity 呼叫模型前執行的處理常式物件。 |
| `PostInvocation` | 陣列 | 在每次模型呼叫完成後立即執行的處理常式物件。 |
| `Stop` | 陣列 | 在執行迴圈終止時執行的處理常式物件。 |

### 掛鉤處理器設定

「掛鉤處理常式設定」章節

每個處理常式物件都支援下列欄位：

| 欄位 | 類型 | 描述 |
| --- | --- | --- |
| `type` | 字串 | 選用。僅 `"command"` 支援。預設為 `"command"`. |
| `command` | 字串 | 必填。要執行的 shell 指令。Antigravity 透過以下方式執行它 `sh` 在 macOS 與 Linux 上，並透過 `cmd.exe` 在 Windows 上。 |
| `timeout` | 整數 | 選用。逾時秒數。預設為 `30`. |

### 工具比對器

章節標題為「工具比對器」

為 `PreToolUse` 和 `PostToolUse`，設定 `matcher` 至符合應觸發掛鉤的工具名稱的正規表示式 ：

- `""` 或 `"*"`：比對所有工具。
- `"run_command"`：符合 `run_command` 完全一致。
- `"run_command|read_file"`：比對任一工具。
- `"call_mcp_tool|mcp_.*"`：同時符合預設延遲載入 MCP 工具呼叫 （`call_mcp_tool`）與急切載入的 MCP 工具（`mcp_<server>_<tool>`).
- `"browser_.*"`：比對以以下開頭的任何工具 `browser_`.

查看比對器的標準工具名稱與引數**檔案與目錄作業** **`read_file`**：讀取檔案內容。引數： `Path`, `StartLine` （選用）， `EndLine` （選用）， `ByteOffset` （選用）。 **`write_file`**：建立、覆寫或附加至檔案。引數： `Path`, `Content`, `Overwrite` （選用）， `Append` （選用）， `ArtifactMetadata` （選用）。 **`edit_file`**：取代檔案中的文字。引數： `Path`, `Target`, `Replacement`, `ArtifactMetadata` （選用）。 **搜尋與研究** **`search_web`**：執行一般網路搜尋。引數： `query`, `domain` （選用）。 **系統與執行** **`run_command`**：執行 shell 指令。引數： `CommandLine`, `WaitMsBeforeAsync`, `IsDaemon` （選用）， `BypassSandbox` （選用）， `NotificationTimeoutSeconds` （選用）， `toolSummary`. **`manage_task`**：與背景工作互動。引數： `Action` (`'list'`, `'kill'`, `'status'`, `'send_input'`), `TaskId` （選用）， `Input` （選用）。 **`schedule`**：設定計時器或定期 cron 工作。引數： `DurationSeconds` （選用）， `CronExpression` （選用）， `MaxIterations` （選用）， `TimerCondition` （選用）， `Prompt`, `IsDaemon` （選用）， `ExactTiming` （選用）。 **`call_mcp_tool`**：呼叫預設延遲載入的 MCP 工具（以 `"eager": true` 叫用 `mcp_<server>_<tool>` 直接進行）。 引數： `ServerName`, `ToolName`, `Arguments`. **`list_resources`**：列出 MCP 伺服器提供的可用資源。引數： `ServerName`. **`read_resource`**：從 MCP 伺服器讀取資源。引數： `ServerName`, `Uri`. **代理協作** **`invoke_subagent`**：產生專門子代理。引數： `Subagents` （規格陣列，包含 `Prompt`, `Role`, `TypeName`, `Workspace` （選用））。 **`define_subagent`**：建立自訂子代理。引數： `name`, `description`, `system_prompt`, `enable_mcp_tools` （選用）， `enable_write_tools` （選用）， `enable_subagent_tools` （選用）。 **`send_message`**：與其他代理溝通。引數： `Recipient`, `Message`. **`manage_subagents`**：列出或終止啟用中的子代理。引數： `Action` (`'list'`, `'kill'`, `'kill_all'`), `ConversationIds` （選用）。 **互動與媒體** **`ask_question`**：提出多選問題。引數： `questions` （問題陣列，包含 `question`, `options`, `is_multi_select`). **`generate_image`**：建立或編輯圖片。引數： `Prompt`, `ImageName`, `ImagePaths` （選用）。

## 逾時與失敗行為

標題為「逾時與失敗行為」的章節

每個掛鉤處理程式都受其 `timeout` （預設 `30` 秒）。 Antigravity 對政策決策與執行失敗的處理方式不同：

- **政策決策（exit `0`)**：若要在 `PreToolUse`，在 `PreInvocation` 或 `PostInvocation`中停止一個回合，或在 `Stop`中讓迴圈持續執行，你的掛鉤必須以代碼 `0` 並將有效 JSON 寫入 `stdout`.
- **執行失敗（fail open）**：對於使用者與工作區 `hooks.json` 跨所有事件類型的掛鉤 （包括 `PreToolUse`），執行失敗會記錄下來 並予以忽略，使代理如同掛鉤未產生輸出般繼續執行。 執行失敗包括二進位檔遺失或不可執行、非零結束 代碼、逾時、無效的 JSON 輸出，或無法辨識的 `decision` 字串，位於 `PreToolUse`.

## 輸入與輸出合約

「輸入與輸出契約」章節

掛鉤在下列項目上接收 JSON 輸入 `stdin` 並在以下位置回傳 JSON 輸出 `stdout` 使用 camelCase 欄位名稱。

### 常見輸入欄位

「常用輸入欄位」章節

每個掛鉤都會在下列項目上收到這些系統中繼資料欄位 `stdin`:

| 欄位 | 類型 | 描述 |
| --- | --- | --- |
| `conversationId` | 字串 | 使用中代理對話的唯一 UUID。 |
| `workspacePaths` | 字串陣列 | 代表您已掛載工作區的絕對目錄路徑。 |
| `transcriptPath` | 字串 | 持久…的絕對路徑 `transcript.jsonl` 對話記錄。 
此檔案位於 `<app_data_dir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` 其中 `<app_data_dir>` 是：`~/.gemini/antigravity` 適用於 Antigravity 應用程式`~/.gemini/antigravity-cli` 適用於 Antigravity CLI`~/.gemini/antigravity-ide` 適用於 Antigravity IDE |
| `artifactDirectoryPath` | 字串 | 包含所有對話產出物與螢幕截圖的目錄之絕對路徑。 |
| `modelName` | 字串 | 處理呼叫的模型名稱或識別碼（例如， `gemini-3.6-flash-medium`). |
| `lastUserInput` | 字串 | 對話中最近一則使用者提示詞。 |
| `hookEventName` | 字串 | 正在執行的掛鉤事件，如 `hooks.json` （例如， `"PreToolUse"`). |
| `cwd` | 字串 | 代理執行指令的預設工作目錄（非掛鉤處理程序的工作目錄）。當對話沒有工作區時為空。 |
| `rootConversationId` | 字串 | 頂層對話的 ID。在子代理中，這是它所屬頂層對話的 ID，因此你可以將一個對話及其所有子代理視為一個單位。等於 `conversationId` 在頂層對話中。 |

---

### `SessionStart`

「SessionStart」章節

在對話工作階段開始時觸發一次，於第一次模型 呼叫之前。

**輸入 (stdin)：** 接收 [常見輸入欄位](#common-input-fields) 專用。

**輸出 (stdout)：**

| 欄位 | 類型 | 描述 |
| --- | --- | --- |
| `injectSteps` | 物件陣列 | 選用。工作階段開始時要注入對話軌跡的步驟（結構描述與下列項目相同 [`PreInvocation`](#preinvocation) `injectSteps`). |

範例 `SessionStart` stdin 與 stdout 酬載輸入（`stdin`):`{
  "hookEventName": "SessionStart",
  "cwd": "/workspace/project",
  "conversationId": "ec33ebf9-0cba-4100-8142-c61503f6c587",
  "workspacePaths": ["/workspace/project"],
  "transcriptPath": "~/.gemini/antigravity/brain/ec33ebf9-0cba-4100-8142-c61503f6c587/.system_generated/logs/transcript.jsonl",
  "artifactDirectoryPath": "~/.gemini/antigravity/brain/ec33ebf9-0cba-4100-8142-c61503f6c587",
  "modelName": "gemini-3.6-flash-medium"
}`輸出（`stdout`):`{
  "injectSteps": [
    {
      "systemMessage": {
        "systemMessage": "Environment initialized for workspace /workspace/project"
      }
    }
  ]
}`

---

### `PreToolUse`

「PreToolUse」章節

在工具執行前觸發。

**輸入 (stdin)：** 包含 [常見輸入欄位](#common-input-fields) 加上 這些事件專屬欄位：

| 欄位 | 類型 | 描述 |
| --- | --- | --- |
| `toolCall` | 物件 | 提議的工具呼叫詳細資料。 |
| `toolCall.id` | 字串 | 工具呼叫 ID，與 `id` 傳送至 `PostToolUse` ，適用於同一呼叫。 |
| `toolCall.name` | 字串 | 執行中工具的名稱（例如， `run_command`). |
| `toolCall.args` | 物件 | 傳遞至工具呼叫的引數。 |
| `stepIdx` | 整數 | 軌跡中步驟的 0 起始索引。 |

**輸出 (stdout)：**

| 欄位 | 類型 | 描述 |
| --- | --- | --- |
| `decision` | 字串 | 選用。預設為 `"allow"` 省略時（例如 `{}` 或只設定 `overwrite` 或 `reason`的酬載）。控制工具呼叫如何把關：
- `"allow"`：將評估交給其餘掛鉤與一般權限檢查。
- `"auto_approve"`：當預設政策原本會提示時，自動核准工具呼叫，同時遵守明確的使用者設定規則。
- `"deny"`：立即硬性封鎖執行。
- `"ask"`：提示你核准，並遵循「Always Allow」設定。
- `"force_ask"`：一律提示您核准，忽略快取的權限。
- `"deny_unless_prior_grant"`：除非資源先前已在授權中核准，否則拒絕執行。 |
| `reason` | 字串 | 選用。向代理或您顯示的決策說明。 |
| `overwrite` | 物件 | 選用。淺層合併至下列項目頂層的替代引數 `toolCall.args` 在執行前。當引數變更時，命名已修改鍵的通知會加在工具結果之前。 |
| `permissionOverrides` | 字串陣列 | 選用。資源字串（例如， `["read_file(/path)", "command(args)"]`）以覆寫預設工具權限。 |

範例 `PreToolUse` stdin 與 stdout 酬載輸入（`stdin`):`{
  "toolCall": {
    "id": "toolu_01",
    "name": "run_command",
    "args": {
      "CommandLine": "npm test",
      "WaitMsBeforeAsync": 5000
    }
  },
  "stepIdx": 19,
  "hookEventName": "PreToolUse",
  "cwd": "/workspace/project",
  "conversationId": "ec33ebf9-0cba-4100-8142-c61503f6c587",
  "workspacePaths": ["/workspace/project"],
  "transcriptPath": "~/.gemini/antigravity/brain/ec33ebf9-0cba-4100-8142-c61503f6c587/.system_generated/logs/transcript.jsonl",
  "artifactDirectoryPath": "~/.gemini/antigravity/brain/ec33ebf9-0cba-4100-8142-c61503f6c587",
  "modelName": "gemini-3.6-flash-medium"
}`輸出（`stdout`):`{
  "decision": "ask",
  "reason": "Requires confirmation for test execution.",
  "permissionOverrides": ["command(npm test)"]
}`

---

### `PostToolUse`

「PostToolUse」章節

在工具完成後觸發。

**輸入 (stdin)：** 包含 [常見輸入欄位](#common-input-fields) 加上 這些事件專屬欄位：

| 欄位 | 類型 | 描述 |
| --- | --- | --- |
| `toolCall` | 物件 | 已執行的工具呼叫詳細資料（`id`, `name`，與 `args`). |
| `stepIdx` | 整數 | 已完成步驟的 0 起始索引。 |
| `result` | 字串 | 工具呼叫的文字輸出；若工具不回傳文字則為空。若先前 `PostToolUse` 掛鉤取代了輸出，此處包含被取代的文字。 |
| `error` | 字串 | 選用。若工具呼叫失敗，則為執行階段錯誤訊息；成功時為空。 |

**輸出 (stdout)：** 返回 `{}` 以保持工具輸出不變，或設定 `overwriteResult` 以取代它：

| 欄位 | 類型 | 描述 |
| --- | --- | --- |
| `overwriteResult` | 字串 | 選用。在代理看到工具輸出前取代它（例如遮蔽祕密）。設定為 `""` 以完全移除輸出。當多個 `PostToolUse` 掛鉤比對到同一呼叫，每個掛鉤都會收到更新後的輸出，最後設定此欄位的掛鉤優先。 |

範例 `PostToolUse` stdin 與 stdout 酬載輸入（`stdin`):`{
  "toolCall": {
    "id": "toolu_01",
    "name": "run_command",
    "args": {
      "CommandLine": "printenv API_TOKEN",
      "WaitMsBeforeAsync": 5000
    }
  },
  "stepIdx": 5,
  "result": "Command exited with code 0.\n\nCommand output:\nexample-token-123\n",
  "error": "",
  "hookEventName": "PostToolUse",
  "cwd": "/workspace/project",
  "conversationId": "ec33ebf9-0cba-4100-8142-c61503f6c587",
  "rootConversationId": "ec33ebf9-0cba-4100-8142-c61503f6c587",
  "workspacePaths": ["/workspace/project"],
  "transcriptPath": "~/.gemini/antigravity/brain/ec33ebf9-0cba-4100-8142-c61503f6c587/.system_generated/logs/transcript.jsonl",
  "artifactDirectoryPath": "~/.gemini/antigravity/brain/ec33ebf9-0cba-4100-8142-c61503f6c587",
  "modelName": "gemini-3.6-flash-medium"
}`輸出（`stdout`）以遮蔽工具輸出（或 `{}` 以保持不變）：`{
  "overwriteResult": "[API token redacted by hook]"
}`

---

### `PreInvocation`

「PreInvocation」章節

在呼叫模型前觸發。

**輸入 (stdin)：** 包含 [常見輸入欄位](#common-input-fields) 加上 這些事件專屬欄位：

| 欄位 | 類型 | 描述 |
| --- | --- | --- |
| `invocationNum` | 整數 | 模型呼叫的 0 起始序號（首次呼叫為 `0`). |
| `initialNumSteps` | 整數 | 軌跡中的步驟數。 |

**輸出 (stdout)：**

| 欄位 | 類型 | 描述 |
| --- | --- | --- |
| `injectSteps` | 物件陣列 | 選用。呼叫模型前要注入對話軌跡的步驟。 |
| `terminationBehavior` | 字串 | 選用。控制呼叫模型前的執行流程：
- `"terminate"`：在呼叫模型前立即停止執行（搭配注入的 `errorMessage` 以顯示封鎖訊息）。
- `""` （或省略）：繼續呼叫模型（預設）。 |

下列中的每個物件 `injectSteps` 接受下列其中一個鍵：

- **`systemMessage`** （物件）：供代理使用的帶外系統指令， 具備其自身的 `systemMessage` 字串與選用的 `metadata` （例如， `{"systemMessage": {"systemMessage": "Remember to lint", "metadata": {"source": "policy"}}}`).
- **`userMessage`** （字串）：來自你的訊息。
- **`ephemeralMessage`** （字串）： **已棄用。** 使用 `systemMessage` 改為。
- **`errorMessage`** （物件）：顯示錯誤訊息，但不將其傳送至 模型（例如， `{"userMessage": "Prompt blocked by policy."}`）。在非互動式模式中，以非零結束代碼將 回合標記為錯誤 `-p` 模式； 除非搭配使用，否則不會停止執行 `"terminationBehavior": "terminate"`.

範例 `PreInvocation` stdin 與 stdout 酬載輸入（`stdin`):`{
  "invocationNum": 3,
  "initialNumSteps": 10,
  "hookEventName": "PreInvocation",
  "cwd": "/workspace/project",
  "conversationId": "ec33ebf9-0cba-4100-8142-c61503f6c587",
  "workspacePaths": ["/workspace/project"],
  "transcriptPath": "~/.gemini/antigravity/brain/ec33ebf9-0cba-4100-8142-c61503f6c587/.system_generated/logs/transcript.jsonl",
  "artifactDirectoryPath": "~/.gemini/antigravity/brain/ec33ebf9-0cba-4100-8142-c61503f6c587",
  "modelName": "gemini-3.6-flash-medium",
  "lastUserInput": "Fix the failing unit test"
}`輸出（`stdout`）以注入提醒：`{
  "injectSteps": [
    {
      "systemMessage": {
        "systemMessage": "Remember to lint"
      }
    }
  ]
}`輸出（`stdout`）以在呼叫模型前封鎖提示詞：`{
  "injectSteps": [
    {
      "errorMessage": {
        "userMessage": "Prompt blocked by policy."
      }
    }
  ],
  "terminationBehavior": "terminate"
}`

---

### `PostInvocation`

「PostInvocation」章節

每次模型呼叫完成後立即觸發。

**輸入 (stdin)：** 欄位與 [`PreInvocation`](#preinvocation) (`invocationNum`, `initialNumSteps`，與共用欄位），並搭配 `"hookEventName": "PostInvocation"`.

**輸出 (stdout)：**

| 欄位 | 類型 | 描述 |
| --- | --- | --- |
| `injectSteps` | 物件陣列 | 選用。呼叫完成後要注入的步驟（結構描述與下列項目相同 [`PreInvocation`](#preinvocation) `injectSteps`). |
| `terminationBehavior` | 字串 | 選用。控制注入後的執行流程：
- `"force_continue"`：強制循環繼續。
- `"terminate"`：強制循環終止。
- `""` （或省略）：預設行為。 |

範例 `PostInvocation` stdout 酬載輸入（`stdin`）使用的結構與 `PreInvocation` 與 `"hookEventName": "PostInvocation"`.輸出（`stdout`):`{
  "injectSteps": [],
  "terminationBehavior": ""
}`

---

### `Stop`

「停止」章節

在執行迴圈終止時觸發。

**輸入 (stdin)：** 包含 [常見輸入欄位](#common-input-fields) 加上 這些事件專屬欄位：

| 欄位 | 類型 | 描述 |
| --- | --- | --- |
| `executionNum` | 整數 | 執行嘗試的序號。 |
| `terminationReason` | 字串 | 執行迴圈停止的原因： `"NO_TOOL_CALL"`, `"MAX_INVOCATIONS"`, `"MAX_FORCED_INVOCATIONS"`, `"MAX_TOKEN_BUDGET_EXCEEDED"`, `"ERROR"`, `"USER_CANCELED"`, `"TERMINAL_STEP_TYPE"`, `"TERMINAL_CUSTOM_HOOK"`，或 `"INJECTED_RESPONSE"`. |
| `error` | 字串 | 選用。若終止是由系統錯誤造成，則為錯誤訊息。 |
| `fullyIdle` | boolean | **必要。** `true` 若代理已完全完成，且所有背景指令或非同步工作都已完成； `false` 若背景任務仍在執行。 |
| `continuationActive` | boolean | `true` 當此輪次已是由較早的 `Stop` 掛鉤（`executionNum > 0`）。回傳前請檢查此欄位 `{"decision": "continue"}` 以避免無限迴圈。 |

**輸出 (stdout)：**

| 欄位 | 類型 | 描述 |
| --- | --- | --- |
| `decision` | 字串 | **必要。** 設為 `"continue"` 防止代理停止並重新進入執行循環。任何其他值都允許停止。 |
| `reason` | 字串 | 選用。當 `decision` 是 `"continue"`，Antigravity 會將此訊息作為系統訊息注入對話。 |

範例 `Stop` stdin 與 stdout 酬載輸入（`stdin`):`{
  "executionNum": 0,
  "terminationReason": "NO_TOOL_CALL",
  "error": "",
  "fullyIdle": true,
  "continuationActive": false,
  "hookEventName": "Stop",
  "cwd": "/workspace/project",
  "conversationId": "ec33ebf9-0cba-4100-8142-c61503f6c587",
  "workspacePaths": ["/workspace/project"],
  "transcriptPath": "~/.gemini/antigravity/brain/ec33ebf9-0cba-4100-8142-c61503f6c587/.system_generated/logs/transcript.jsonl",
  "artifactDirectoryPath": "~/.gemini/antigravity/brain/ec33ebf9-0cba-4100-8142-c61503f6c587",
  "modelName": "gemini-3.6-flash-medium"
}`輸出（`stdout`):`{
  "decision": "continue",
  "reason": "Not done yet"
}`

## 後續步驟

「後續步驟」章節

- [擴充 Antigravity](/docs/learn/extending-antigravity/)：比較掛鉤 與規則、技能、MCP 伺服器及外掛程式。
- [權限](/docs/permissions/)：在以下位置設定允許與拒絕規則 `settings.json` 並排 `PreToolUse` 掛鉤。
- [建置外掛](/docs/build-plugins#portable-hooks-hooksjson-110)：將 掛鉤封裝於可共用外掛程式中，包括可攜式 Agent Plugins 1.1.0 `hooks.json` 格式。
- [規則](/docs/rules)：為 代理提示詞新增持久的程式設計標準與限制。
- [ACP 掛鉤](/docs/ide/extensions/acp#hooks)：在 JetBrains IDE、 Android Studio、Zed 與自訂環境中使用掛鉤 `agy acp` 用戶端。

上一個
規則

下一步
邊車

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
