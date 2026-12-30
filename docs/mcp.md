MCP
應用程式
Antigravity 應用程式
功能
MCP Antigravity 應用程式功能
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
# Model Context Protocol (MCP)

「模型情境協定（MCP）」章節

## 什麼是 MCP？

「什麼是 MCP？」章節

The [Model Context Protocol (MCP)](https://modelcontextprotocol.io) 是開放標準，將 Antigravity 直接連接至本機工具、資料庫與遠端 API，使代理能查詢即時上下文，並在工作區之外執行操作。使用 MCP 檢視資料庫結構描述（如 Supabase、Cloud SQL 或 AlloyDB）、擷取部署記錄（如 Netlify 或 Heroku）、建立 issue 或搜尋文件（如 Linear、Notion 與 GitHub），或以 [MCP Apps](/docs/mcp-apps) 在 Antigravity App 中（Antigravity CLI 等非 UI 介面接收純文字工具輸出）。

## 連結您的第一台 MCP 伺服器

章節標題為「連接你的第一台 MCP 伺服器」

選擇您的 Antigravity 介面，以安裝預先設定的伺服器或連結自訂伺服器：

[Antigravity 應用程式應用程式](#tab-panel-408)[Antigravity CLICLI](#tab-panel-409)[Antigravity IDEIDE](#tab-panel-410)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1)從目錄安裝[標題為「從目錄安裝」的區段](#install-from-the-catalog) 開啟 **外掛程式** > **已安裝**，捲動至 **MCP 伺服器**，並按一下 **新增 MCP 伺服器** (**+**). 搜尋伺服器並點選 **新增**. 新增自訂遠端伺服器[標題為「新增自訂遠端伺服器」的區段](#add-a-custom-remote-server) 在 **MCP 伺服器**，按一下 **新增 MCP 伺服器** (**+**）然後點選 **+ 自訂** 在搜尋欄位旁邊。 輸入伺服器的 `https://` 端點，位於 **伺服器 URL** 並按一下 **繼續**. 確認 **名稱** (儲存為伺服器 ID，於 `~/.gemini/config/mcp_config.json`）並設定選用的 OAuth 或標頭。 按一下 **新增**。若伺服器需要 OAuth，請點選 **驗證** 在其旁邊，並遵循 [驗證伺服器](#authenticate-a-server). 中的選用設定 **新增自訂 MCP 伺服器** 對話框： **OAuth 用戶端：** 保持開啟 **自動** 適用於大多數伺服器（支援 Dynamic Client Registration、Client ID Metadata Documents，以及沒有 OAuth 的伺服器）。選取 **你自己的 OAuth 用戶端** 僅用於輸入自訂 **Client ID** 以及選用 **Client secret** 與 `https://antigravity.google/oauth-callback` 註冊為重新導向 URI。 **其他選項：** 按一下 **+ 新增額外標頭** 以附加自訂 HTTP 標頭，例如 API 金鑰或 bearer 權杖。 ![Antigravity App 中「新增自訂 MCP 伺服器」對話框，顯示伺服器 URL、名稱、設為「自動」的 OAuth 用戶端，以及「新增額外標頭」](/assets/image/docs/tools/mcp-add-custom-server.png)若要新增本機 `stdio` 伺服器或直接編輯 JSON，請點選 **複製設定檔路徑** 於 **MCP 伺服器** 標頭以開啟 `~/.gemini/config/mcp_config.json` （請參閱 [MCP 設定結構](/docs/mcp#mcp-configuration-structure)）。點選 **更多動作** (**⋮**) 在任一伺服器旁邊以 **重新啟動**, **停用**，或 **刪除** 它。存放庫層級的 `mcp_config.json` 檔案在你信任工作區之前會在受限模式中保持封鎖（[工作區信任](/docs/workspace-trust)).Antigravity CLI[「Antigravity CLI」章節](#sr-tab-2)連結本機 `stdio` 程序或遠端 Streamable HTTP 伺服器，透過您的終端機使用 `agy mcp`，以互動方式管理連線，方式為 `/mcp`，或編輯 `mcp_config.json` 直接執行。從終端機管理 MCP 伺服器（`agy mcp`)[標題為「從終端機管理 MCP 伺服器 (agy mcp)」的章節](#manage-mcp-servers-from-the-terminal-agy-mcp)註冊本機 `stdio` 伺服器或遠端 Streamable HTTP 伺服器，位於 `~/.gemini/config/mcp_config.json`:`# Add a local stdio server (use -- before server arguments that start with -)
agy mcp add -e GITHUB_PERSONAL_ACCESS_TOKEN=ghp_xxx github -- npx -y @modelcontextprotocol/server-github

# Add a remote Streamable HTTP server with a custom header
agy mcp add --type http -H "Authorization: Bearer YOUR_API_TOKEN" my-remote-server https://api.example.com/mcp/` 子指令描述**`agy mcp add [flags] <name> <commandOrUrl> [args...]`**於以下項目中新增或更新 MCP 伺服器 `~/.gemini/config/mcp_config.json`.**`agy mcp remove <name>`**移除已設定的 MCP 伺服器。**`agy mcp list`**列出所有已設定的 MCP 伺服器，含傳輸類型、狀態與指令或 URL。**`agy mcp enable <name>`**啟用已停用的 MCP 伺服器。**`agy mcp disable <name>`**停用 MCP 伺服器（包括外掛程式提供的伺服器），且不刪除其項目。接受的旗標： `agy mcp add` 之前 `<name>`: 旗標描述**`-t`, `--type <stdio|http>`**傳輸類型（`stdio` 預設）。以以下開頭的 URL `http://` 或 `https://` 會被偵測為 `http` 自動執行。**`-e`, `--env <KEY=value>`**為本機…設定環境變數 `stdio` 伺服器（可重複）。**`-H`, `--header <Key: Value>`**將 HTTP 要求標頭附加到遠端 `http` 伺服器（可重複；接受 `Key: Value` 或 `Key=Value`).**`--`**停止旗標剖析，讓以…開頭的指令或引數 `-` 直接傳遞至 `stdio` 可執行檔。互動式 MCP 管理員[「互動式 MCP 管理員」章節](#interactive-mcp-manager)執行 `/mcp` 於提示詞面板內部並按下 Enter 開啟 **MCP 管理員**。它會重新載入你的設定，並將伺服器分組於 **已設定** (`~/.gemini/config/mcp_config.json`）與 **外掛程式** (`~/.gemini/config/plugins`），顯示連線狀態（`✓` 已連線， `initializing...`, `✗` 錯誤，或 `-` 已停用）、驗證徽章（`[Authed]` 或 `[Auth Needed]`），以及已啟用的工具。 金鑰動作↑ / ↓選取已設定的或外掛程式 MCP 伺服器。Enter開啟所選伺服器的內嵌動作選單，或確認反白的動作。← / →循環切換伺服器動作： **重新啟動**, **停用** / **啟用**, **驗證** ([OAuth](/docs/mcp#oauth)), or **登出**.Esc關閉內嵌動作選單或結束 `/mcp` 面板。內的內嵌伺服器動作 `/mcp`: **重新啟動：** 重新連結並重新載入伺服器，或啟用並啟動已停用的伺服器。 **停用** / **啟用：** 切換伺服器的 `disabled` 狀態，位於 `mcp_config.json` 而不刪除其項目。 **驗證身分：** 啟動瀏覽器 [OAuth](/docs/mcp#oauth) 流程（或在遠端終端機複製授權 URL），並直接在 CLI 中貼上授權碼。 **登出：** 清除已驗證伺服器儲存的 OAuth 權杖（以下列方式確認 y 或使用…取消 n). 全域與工作區伺服器設定[「全域與工作區伺服器設定」章節](#global-and-workspace-server-configs)Antigravity CLI 從三個位置載入 MCP 伺服器定義： **全域設定：** `~/.gemini/config/mcp_config.json` 適用於所有專案。 **工作區設定：** `<workspace>/.agents/mcp_config.json` 只適用於該工作區。 **外掛程式：** 已啟用 [外掛](/docs/plugins) 可封裝 `<plugin-root>/mcp_config.json` （請參閱 [建置外掛](/docs/build-plugins#mcp-servers)). 使用下列項目編輯任一設定檔 [MCP 設定結構](/docs/mcp#mcp-configuration-structure)。下列範例會連線至遠端伺服器，並提高其 [逾時](/docs/mcp#mcp-server-timeouts) 至 600 秒（10 分鐘）：`{
  "mcpServers": {
    "my-remote-server": {
      "serverUrl": "https://api.example.com/mcp/",
      "headers": {
        "Authorization": "Bearer YOUR_API_TOKEN"
      },
      "timeoutSeconds": 600
    }
  }
}`Antigravity IDE[「Antigravity IDE」章節](#sr-tab-3)從內建 MCP Store 安裝支援的伺服器，或在下列項目中新增自訂項目 `mcp_config.json`。若你使用 VS Code、JetBrains IDE、Visual Studio、Zed 或 Xcode，而非獨立版 Antigravity IDE，請參閱 [Antigravity IDE 擴充功能](/docs/ide/extensions).從 MCP 商店安裝[章節標題為「從 MCP 商店安裝」](#install-from-the-mcp-store) 按一下 **…** 於編輯器代理側邊面板頂部並選取 **MCP 伺服器**. 將游標停留在支援的伺服器上（或開啟其詳細資料），並點選 **安裝**. 依照畫面上的提示完成設定。 安裝後，伺服器的工具與資源會自動供編輯器使用。連結自訂伺服器[章節標題為「連接自訂伺服器」](#connect-a-custom-server) 按一下 **…** 於編輯器代理側邊面板頂部並選取 **MCP 伺服器**. 按一下 **管理 MCP 伺服器**，然後按一下 **檢視原始設定**. 依照以下說明新增你的伺服器項目 [MCP 設定結構](/docs/mcp#mcp-configuration-structure) 並儲存。 Antigravity IDE 從以下位置讀取全域伺服器 `~/.gemini/config/mcp_config.json` 以及來自以下位置的工作區伺服器 `.agents/mcp_config.json`.

## 支援的 MCP 伺服器

「支援的 MCP 伺服器」章節

透過下列項目，跨資料庫、開發工具、CI/CD、設計、安全性、雲端與生產力服務安裝熱門 MCP 伺服器 [Antigravity Marketplace 外掛程式](/docs/marketplace/#browse-marketplace-plugins)。每個 [外掛](/docs/plugins) 封裝預先設定的 MCP 伺服器以及配套技能與設定提示詞，並在 Antigravity App 與 Antigravity CLI 之間自動同步：

在 Antigravity 中開啟市集

瀏覽所有 Marketplace 外掛程式

### 範例：連線 Firebase

標題為「範例：連接 Firebase」的區段

官方 [Firebase](https://firebase.google.com/docs/cli/mcp-server) 外掛程式整合了 Firebase MCP 伺服器與配套技能，讓 Antigravity 能在本機程式碼旁一併檢視 Firebase 專案、Firestore 資料、安全規則、Authentication 使用者與 Crashlytics 問題。

安裝 **Firebase** 外掛程式，來源為 Antigravity App 中的市集，或複製下方的 CLI 指令：

在 Antigravity 中開啟

連線後，請代理稽核即時設定與你的儲存庫：

```
Inspect the active Firebase project's Firestore security rules and flag any collection that allows unauthenticated writes.
```

## MCP 設定結構

「MCP 設定結構」章節

涵蓋 Antigravity App、Antigravity IDE、Antigravity CLI 與 [外掛](/docs/plugins) (`<plugin-root>/mcp_config.json`), `mcp_config.json` 使用根 `mcpServers` 以唯一伺服器識別碼為鍵的對應表：

```
{
  "mcpServers": {
    "sqlite-explorer": {
      "command": "node",
      "args": ["/usr/local/bin/sqlite-mcp-server.js"],
      "env": {
        "SQLITE_DB_PATH": "/var/data/app.db"
      }
    },
    "my-remote-server": {
      "serverUrl": "https://api.example.com/mcp/",
      "headers": {
        "Authorization": "Bearer YOUR_API_TOKEN"
      }
    }
  }
}
```

### MCP 設定屬性

「MCP 設定屬性」章節

以下每個項目 `mcpServers` 必須指定一項傳輸屬性——`command` 用於本機 `stdio` 伺服器或 `serverUrl` 適用於遠端 Streamable HTTP 伺服器——並接受這些選用屬性：

| 屬性 | 類型 | 預設 | 描述 |
| --- | --- | --- | --- |
| **`command`** | `string` | *必填，適用於 `stdio`* | 啟動本機下列項目的可執行檔路徑或指令名稱 `stdio` MCP 伺服器程序。 |
| **`serverUrl`** | `string` | *遠端必填* | 遠端 Streamable HTTP MCP 伺服器的端點 URL（`url` 也可以）。 |
| **`args`** | `string[]` | `[]` | 傳遞給以下項目的命令列引數： `command` (`stdio` 僅限傳輸）。 |
| **`env`** | `object` | `{}` | 注入至本機的環境變數鍵值對應表 `stdio` 伺服器處理程序。 |
| **`cwd`** | `string` | — | 啟動本機的工作目錄 `stdio` 伺服器處理程序。 |
| **`headers`** | `object` | `{}` | 隨遠端要求傳送的自訂 HTTP 要求標頭 `serverUrl` 要求（例如 `Authorization` 或 API 金鑰）。 |
| **`authProviderType`** | `string` | — | 內建驗證提供者。設定為 `"google_credentials"` 附加 Google Application Default Credentials (ADC)。 |
| **`oauth`** | `object` | — | 手動 OAuth 2.0 用戶端憑證（`clientId` 以及選用 `clientSecret`）供不支援 Client ID Metadata Documents（CIMD）或 Dynamic Client Registration（DCR）的遠端伺服器使用。 |
| **`disabled`** | `boolean` | `false` | 何時 `true`, 會暫停伺服器連線，但不會從以下位置移除其設定: `mcp_config.json`. |
| **`enabledTools`** | `string[]` | — | 此伺服器公開的工具名稱允許清單。設定後，伺服器上所有其他工具仍會隱藏。 |
| **`disabledTools`** | `string[]` | `[]` | 不提供給代理的工具名稱拒絕清單。 |
| **`tools`** | `object` | — | 依工具名稱設定的個別工具設定（`tools.<toolName>`). `eager` （布林值）預先註冊工具，而非延遲載入（[工具載入](/docs/mcp#tool-loading-lazy-vs-eager)). `background` (`"off"` 或 `"always"`）在前景執行呼叫（`"off"`）或作為背景工作（`"always"`). |
| **`timeoutSeconds`** | `integer` | `180` 每次工具呼叫， `300` 連線 | 連接與列出工具，以及每次工具呼叫的逾時秒數。負值如 `-1` 會同時關閉兩者（[MCP 伺服器逾時](/docs/mcp#mcp-server-timeouts)). |

### MCP 伺服器逾時

標題為「MCP server timeouts」的章節

依預設，Antigravity 最多等待 5 分鐘（`300` 秒）以連接並列出工具，最多 3 分鐘（`180` 秒）每次工具呼叫。較長的工具呼叫會失敗，並顯示指出伺服器與上限的錯誤：

```
MCP tool call to server "sqlite-explorer" timed out after 3m0s
```

若要調整伺服器的逾時，請設定 `timeoutSeconds` 在其項目中：

- **正整數：** 取代連結與每工具呼叫限制（例如， `600` 最長允許 10 分鐘）。
- **負整數（例如 `-1`):** 停用兩項限制。
- **`0` 或取消設定：** 保留預設值。

因為 `timeoutSeconds` 同時適用於啟動與工具呼叫，避免為啟動緩慢的伺服器設定太小的值：

```
{
  "mcpServers": {
    "sqlite-explorer": {
      "command": "node",
      "args": ["/usr/local/bin/sqlite-mcp-server.js"],
      "timeoutSeconds": 600
    }
  }
}
```

## MCP 驗證

「MCP 驗證」章節

遠端 MCP 伺服器以 OAuth 2.0、Google Application Default Credentials 或自訂 HTTP 標頭驗證。

### OAuth

「OAuth」章節

Antigravity 會自動處理附 PKCE 的 OAuth 2.0，供支援 Dynamic Client Registration（DCR）或 Client ID Metadata Documents（CIMD）的遠端伺服器使用——無需額外 `oauth` 區塊為必填，位於 `mcp_config.json`:

```
{
  "mcpServers": {
    "oauth-server": {
      "serverUrl": "https://api.example.com/mcp/"
    }
  }
}
```

適用於伺服器端重新導向 URI、Dynamic Client Registration 與 [用戶端 ID 中繼資料文件 (CIMD)](/docs/build-mcp-servers#client-id-metadata-document-cimd)，請參閱 [MCP 伺服器撰寫指南](/docs/build-mcp-servers#oauth-for-remote-mcp-servers).

#### 驗證伺服器

標題為「驗證伺服器」的章節

1. 在 Antigravity App 中，開啟 **外掛程式** > **已安裝**。 (若你使用 **知識工作** [介面版面配置](/docs/settings#interface-layout)，切換 **設定** > **一般** > **介面版面配置** 至 **軟體工程** 以顯示 **MCP 伺服器**.)
2. 在 **MCP 伺服器**，按一下 **驗證** 伺服器旁邊。 ![「外掛程式」頁面的 MCP 伺服器區段，包含 bookmarks-docs 伺服器、紅色狀態點、「驗證」按鈕，以及「未授權」錯誤](/assets/image/docs/tools/mcp-oauth-authenticate.png)
3. 在瀏覽器中完成登入，並複製授權碼。 ![複製授權碼](/assets/image/docs/tools/mcp-oauth-copy-code.png)
4. 將代碼貼到 **輸入授權碼** 並按一下 **提交**. ![「MCP Servers」區段中的 bookmarks-docs 伺服器，附有「Enter authorization code」欄位，以及「Submit」與「Cancel」按鈕](/assets/image/docs/tools/mcp-oauth-paste-code.png)

驗證成功後，伺服器會自動重新連線：

![「MCP Servers」區段中的 bookmarks-docs 伺服器，附有綠色狀態圓點、「Sign out」按鈕，以及 2 個已啟用的工具](/assets/image/docs/tools/mcp-oauth-authenticated.png)

於 **Antigravity CLI**，執行 `/mcp`，選取標示為以下項目的伺服器 `[Auth Needed]`，按下 Enter，然後選擇 **驗證** 以開啟瀏覽器流程，並在終端機中貼上授權碼。

存取權杖儲存於 `~/.gemini/antigravity/mcp_oauth_tokens.json`。Antigravity 會自動重新整理已過期的權杖，並移除無效權杖。

#### 手動用戶端憑證

標題為「手動用戶端憑證」的章節

若遠端伺服器需要您自己的 OAuth 用戶端 ID（設定於 **新增自訂 MCP 伺服器** > **你自己的 OAuth 用戶端** 或直接在 `mcp_config.json`)，新增一個 `oauth` 物件：

```
{
  "mcpServers": {
    "oauth-server": {
      "serverUrl": "https://api.example.com/mcp/",
      "oauth": {
        "clientId": "your-client-id",
        "clientSecret": "your-client-secret"
      }
    }
  }
}
```

在您的 OAuth 用戶端上註冊相符的重新導向 URI（若伺服器也以下列方式執行，則兩者都註冊 [遠端代理](/docs/remote-agents)):

```
# Antigravity App, Antigravity CLI, and Antigravity IDE
https://antigravity.google/oauth-callback

# Antigravity Remote Agents (antigravity.google.com)
https://antigravity.google.com/oauth/callback
```

### Google 憑證

「Google 憑證」章節

若要使用 Application Default Credentials（ADC）對 Google 代管的 MCP 端點驗證，請設定 `authProviderType` 至 `"google_credentials"`:

```
{
  "mcpServers": {
    "my-gcp-service": {
      "serverUrl": "https://example.googleapis.com/mcp/",
      "authProviderType": "google_credentials"
    }
  }
}
```

連結前，先設定本機 ADC 並設定您的配額專案：

```
gcloud auth application-default login
gcloud auth application-default set-quota-project {QUOTA_PROJECT}
```

為了保護你的憑證，Antigravity 只在以下情況下附加 Google ADC `serverUrl` 指向受信任的 Google 網域（例如 `*.googleapis.com` 或 `*.google.com`), `localhost`，或本地 `unix://` 通訊端。

### 自訂標頭

「自訂標頭」章節

若要將靜態 API 金鑰或 bearer <redacted> 傳送至遠端伺服器，請將其新增至 `headers`:

```
{
  "mcpServers": {
    "my-remote-server": {
      "serverUrl": "https://api.example.com/mcp/",
      "headers": {
        "Authorization": "Bearer YOUR_API_TOKEN"
      }
    }
  }
}
```

## MCP 權限與存取控制

「MCP 權限與存取控制」章節

Antigravity 的 [權限系統](/docs/permissions) 控制 MCP 工具與資源執行。未設定的 MCP 工具在以下環境執行 **詢問** 模式，並在執行前提示核准。以這些模式比對權限規則中的工具：

| 模式 | 範圍 |
| --- | --- |
| **`mcp(server/tool)`** | 比對一台伺服器上的一個特定工具。 |
| **`mcp(server/*)`** | 比對指定伺服器上的每個工具。 |
| **`mcp(*)`** | 比對所有已連結伺服器上任何 MCP 工具的全域萬用字元。 |

## 工具載入：延遲與預先

「工具載入：延遲與預先」章節

MCP 伺服器可公開數十項具大型 JSON 結構描述的工具。在每一模型輪次傳送每個結構描述會增加權杖用量與延遲，因此 Antigravity 支援 **延遲載入** （預設）以及 **積極** 工具載入。

### 延遲載入（預設）

「延遲載入（預設）」章節

所有啟用的 MCP 工具皆延遲載入，除非標記為 eager：

1. **磁碟上的結構描述快取：** 伺服器連接時，Antigravity 寫入每個工具的結構描述（`name`, `description`，與 `parameters`）以 `<app-data-dir>/mcp/<serverName>/<toolName>.json` (`~/.gemini/antigravity/mcp/<serverName>/` 在 Antigravity App 與 Antigravity IDE 中，或 `~/.gemini/antigravity-cli/mcp/<serverName>/` 在 Antigravity CLI 中），另加選用的 `instructions.md` 若在初始化期間提供。
2. **精簡系統提示詞：** Antigravity 會傳遞 `<app-data-dir>/mcp/<serverName>` 在系統提示詞中，並在以下標題下列出工具名稱 `Eager` 和 `Lazy` 而非完整結構描述。
3. **依需求呼叫：** 代理需要延遲工具時，會讀取 `<toolName>.json` 適用於參數並呼叫內建 `call_mcp_tool` 工具，使用 `ServerName`, `ToolName`，與 `Arguments`.

### 預先載入

「預先載入」章節

設定 `"eager": true` 在已啟用的工具上，會預先註冊其完整說明與參數結構描述，作為 `mcp_<serverName>_<toolName>` （列於 `Eager` 在系統提示詞中）：

- **直接單輪呼叫：** 代理呼叫 `mcp_<serverName>_<toolName>` 直接進行，而不讀取結構描述檔案或呼叫 `call_mcp_tool`.
- **較高的權杖成本：** 將積極載入保留給經常使用的工具，此時略過結構描述讀取的效益勝過在每一輪傳送完整宣告。

### 設定預先載入的工具

「設定預先載入的工具」章節

新增 `tools` 對應至其中的伺服器項目 `mcp_config.json` 並設定 `"eager": true` 針對你想預先註冊的每個工具：

```
{
  "mcpServers": {
    "sqlite-explorer": {
      "command": "node",
      "args": ["/usr/local/bin/sqlite-mcp-server.js"],
      "env": {
        "SQLITE_DB_PATH": "/var/data/app.db"
      },
      "tools": {
        "read_query": {
          "eager": true
        },
        "list_tables": {
          "eager": true
        }
      }
    }
  }
}
```

未列出的已啟用工具仍維持延遲載入。積極載入在以下之後套用 `enabledTools` 和 `disabledTools` 篩選——帶有 `"eager": true` 位於 `disabledTools` 或不在非空的 `enabledTools` 清單會保持隱藏。

## 後續步驟

「後續步驟」章節

- [建置 MCP 伺服器](/docs/build-mcp-servers)：建置本機 `stdio` 或使用 OAuth（DCR 與 CIMD）的遠端 Streamable HTTP MCP 伺服器。
- [MCP Apps](/docs/mcp-apps)：在 Antigravity App 中將互動式 HTML 檢視附加至 MCP 工具。
- [與 Google 攜手建置](/docs/build-with-google)：啟用精選的 Google 生態系套裝，結合技能與 MCP 伺服器。
- [AI 代理如何運作](/docs/learn/how-agents-work)：了解 MCP 工具呼叫如何與內建工具及群體一起融入代理循環。

上一個
邊車

下一步
MCP Apps（互動式 UI）

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
