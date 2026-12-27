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
Antigravity CLI
IDE 擴充功能
Antigravity IDE
# Model Context Protocol (MCP)

「模型情境協定（MCP）」章節

Antigravity 支援 [Model Context Protocol (MCP)](https://modelcontextprotocol.io)，開放標準，讓 AI 代理與編輯器能安全連接本機開發者工具、資料庫、檔案解析器與外部遠端 API。此整合為 AI 模型提供超越您目前工作區的即時內容與執行能力。

在本指南中，您將學會如何在 Antigravity 產品間連線與設定 MCP 伺服器。

## 什麼是 MCP？

「什麼是 MCP？」章節

MCP 將 Antigravity 直接連接到你的資料庫、API 與工具，讓你不必將上下文複製貼上到聊天中：

- **即時上下文：** 在撰寫 SQL 時檢查 Supabase、Cloud SQL 或 AlloyDB 結構描述，或從 Netlify 或 Heroku 拉取建置記錄。
- **自訂動作：** 建立 Linear 問題，或在 Notion 與 GitHub 中搜尋模式。
- **互動式 UI ([MCP Apps](/docs/mcp-apps)):** 在聊天中內嵌、側邊面板、從側邊欄全頁，或作為 Antigravity App 中的自訂檔案檢視器，呈現豐富的 HTML 檢視（CLI 等非 UI 介面使用純文字工具輸出）。

## 依介面開始使用

「依介面開始使用」章節

[Antigravity 應用程式應用程式](#tab-panel-456)[Antigravity CLICLI](#tab-panel-457)[Antigravity IDEIDE](#tab-panel-458)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1)在以下位置管理 MCP 伺服器 **外掛程式** > **已安裝** > **MCP 伺服器** (標示為 **自訂項目** 在較早的 2.x 版本中）。從目錄安裝[標題為「從目錄安裝」的區段](#install-from-the-catalog) 開啟 **外掛程式** > **已安裝**，捲動至 **MCP 伺服器**，並按一下 **新增 MCP 伺服器** (**+**). 搜尋或捲動至伺服器，然後按一下 **新增**. 新增自訂遠端伺服器[標題為「新增自訂遠端伺服器」的區段](#add-a-custom-remote-server) 在 **MCP 伺服器**，按一下 **新增 MCP 伺服器** (**+**)，然後點選 **+ 自訂** 在搜尋欄位旁邊。 輸入伺服器的 `https://` 中的 **伺服器 URL** 並按一下 **繼續**. 確認或編輯 **名稱** (儲存為伺服器 ID，於 `~/.gemini/config/mcp_config.json`)，然後選擇性地調整：  **OAuth 用戶端**：保持開啟 **自動** 適用於大多數伺服器（支援 Dynamic Client Registration、CIMD，以及沒有 OAuth 的伺服器）。選擇 **你自己的 OAuth 用戶端** 僅當您需要輸入 **Client ID** 以及選用 **Client secret** (註冊 `https://antigravity.google/oauth-callback` 作為重新導向 URI）。 **其他選項**：按一下 **+ 新增額外標頭** 傳送自訂 HTTP 標頭，例如 API 金鑰或 bearer 權杖。   按一下 **新增**。若伺服器需要 OAuth，它會在以下位置顯示為未驗證 **MCP 伺服器**——按一下 **驗證** 在其旁邊，並遵循 [驗證伺服器](#authenticate-a-server). ![Antigravity App 中「新增自訂 MCP 伺服器」對話框，顯示伺服器 URL、名稱、設為「自動」的 OAuth 用戶端，以及「新增額外標頭」](/assets/image/docs/tools/mcp-add-custom-server.png)對於本機 `stdio` 伺服器（或直接編輯 JSON），請按一下 **複製設定檔路徑** 於 **MCP 伺服器** 標頭以開啟 `~/.gemini/config/mcp_config.json`. 按一下 **更多動作** (**⋮**) 在任一伺服器旁邊以 **重新啟動**, **停用**，或 **刪除** 它。存放庫層級的 `mcp_config.json` 檔案在你信任工作區之前會在受限模式中保持封鎖（[工作區信任](/docs/workspace-trust)).Antigravity CLI[「Antigravity CLI」章節](#sr-tab-2)Antigravity CLI 同時支援本機 `stdio` 處理程序與遠端 Streamable HTTP MCP 伺服器。您可以使用…互動式管理 MCP 伺服器 `/mcp`，從您的終端機搭配 `agy mcp`，或透過編輯您的全域或工作區 `mcp_config.json` 直接執行。互動式 MCP 管理員[「互動式 MCP 管理員」章節](#interactive-mcp-manager)類型 `/mcp` 於提示詞面板內部並按下 Enter 開啟互動式 **MCP 管理員** 面板。該面板會重新載入您的設定，並列出依…分組的伺服器 **已設定** (`~/.gemini/config/mcp_config.json`）與 **外掛程式** (`~/.gemini/config/plugins`），顯示每個伺服器的連線狀態（`✓` 已連線， `initializing...`, `✗` 錯誤，或 `-` 已停用）、驗證徽章（`[Authed]` 或 `[Auth Needed]`），以及已啟用的工具。在以下位置使用下列鍵盤控制 `/mcp`: ↑ / ↓：選取已設定或外掛程式 MCP 伺服器。 Enter：開啟所選伺服器的內嵌動作選單，或確認醒目顯示的動作。 ← / →：循環切換所選伺服器的可用動作：  **重新啟動**：重新連接並重新載入伺服器（或啟用並啟動已停用的伺服器）。 **停用** / **啟用**：切換伺服器的 `disabled` 狀態，位於 `mcp_config.json` 不移除其設定。 **驗證**：啟動互動式 [OAuth](/docs/mcp#oauth) 在瀏覽器中進行登入流程（或在遠端終端機中複製授權 URL），並將授權碼直接貼到 CLI。 **登出**：清除已驗證伺服器的已儲存 OAuth 權杖（請與以下項目確認 y 或使用…取消 n).   Esc：關閉內嵌動作選單或結束 `/mcp` 面板。 從終端機管理 MCP 伺服器（`agy mcp`)[標題為「從終端機管理 MCP 伺服器 (agy mcp)」的章節](#manage-mcp-servers-from-the-terminal-agy-mcp)您也可以在以下位置新增、檢查、啟用、停用或移除 MCP 伺服器 `~/.gemini/config/mcp_config.json` 直接從您的殼層，使用 `agy mcp`: 子指令描述**`agy mcp add [flags] <name> <commandOrUrl> [args...]`**於以下項目中新增或更新 MCP 伺服器 `~/.gemini/config/mcp_config.json`.**`agy mcp remove <name>`**移除已設定的 MCP 伺服器。**`agy mcp list`**列出所有已設定的 MCP 伺服器及其傳輸類型、狀態與指令或 URL。**`agy mcp enable <name>`**啟用已停用的 MCP 伺服器。**`agy mcp disable <name>`**停用 MCP 伺服器（包括外掛程式提供的伺服器），且不刪除其項目。`agy mcp add` 在以下內容之前接受下列旗標 `<name>`: 旗標描述**`-t`, `--type <stdio|http>`**傳輸類型（`stdio` 依預設）。以……開頭的目標 `http://` 或 `https://` 會被偵測為 `http` 自動執行。**`-e`, `--env <KEY=value>`**為本機…設定環境變數 `stdio` 伺服器（可重複）。**`-H`, `--header <Key: Value>`**將 HTTP 要求標頭附加到遠端 `http` 伺服器（可重複；接受 `Key: Value` 或 `Key=Value`).**`--`**停止旗標剖析，讓以…開頭的指令或引數 `-` 會傳遞給 `stdio` 伺服器可執行檔。例如，若要註冊本機 `stdio` 具有環境變數與旗標的伺服器，或具有不記名權杖的遠端 Streamable HTTP 伺服器：`# Add a local stdio server (use -- before server arguments that start with -)
agy mcp add -e GITHUB_PERSONAL_ACCESS_TOKEN=ghp_xxx github -- npx -y @modelcontextprotocol/server-github

# Add a remote Streamable HTTP server with a custom header
agy mcp add --type http -H "Authorization: Bearer YOUR_API_TOKEN" my-remote-server https://api.example.com/mcp/`全域與工作區伺服器設定[「全域與工作區伺服器設定」章節](#global-and-workspace-server-configs)Antigravity CLI 從兩個設定檔載入 MCP 伺服器定義： **全域設定**: `~/.gemini/config/mcp_config.json`, 適用於您的所有專案. **工作區設定**: `<workspace>/.agents/mcp_config.json`, 僅適用於該工作區. 已啟用 [外掛](/docs/plugins) 也可以新增 MCP 伺服器（定義於外掛程式的 `<plugin-root>/mcp_config.json` 檔案；請參閱 [建置外掛](/docs/build-plugins#mcp-servers)).直接使用標準方式編輯任一檔案 [MCP 伺服器設定結構](/docs/mcp#mcp-configuration-structure). 例如，下方的條目會連線到遠端伺服器，並提高其 [逾時](/docs/mcp#mcp-server-timeouts) 至 600 秒（10 分鐘），適用於長時間執行的工具：`{
  "mcpServers": {
    "my-remote-server": {
      "serverUrl": "https://api.example.com/mcp/",
      "headers": {
        "Authorization": "Bearer YOUR_API_TOKEN"
      },
      "timeoutSeconds": 600
    }
  }
}`Antigravity IDE[「Antigravity IDE」章節](#sr-tab-3)在 Antigravity IDE 中，管理 MCP 伺服器最簡單的方式是透過內建的 MCP 商店。在 MCP 商店中，您可以瀏覽、探索並安裝支援的 MCP 伺服器。您也可以透過更新您的來安裝自訂伺服器 `mcp_config.json`.若要使用 MCP 商店： 按一下 **…** 於編輯器代理側邊面板頂部並選取 **MCP 伺服器**. 將游標停留在任何支援的伺服器上並點選 **安裝** （或按一下伺服器以檢視詳細資訊，然後按一下 **安裝**). 依照螢幕上的提示操作。 安裝後，來自伺服器的資源與工具會自動提供給編輯器使用。若要連接商店中未列出的自訂 MCP 伺服器： 按一下 **…** 於編輯器代理側邊面板頂部並選取 **MCP 伺服器**. 按一下 **管理 MCP 伺服器**. 按一下 **檢視原始設定**. 修改 `mcp_config.json` 檔案含您的自訂 [MCP 伺服器設定](/docs/mcp#mcp-configuration-structure). 設定檔全域位於 `~/.gemini/config/mcp_config.json` （或在本機工作區中的 `.agents/mcp_config.json`).

## 支援的 MCP 伺服器

「支援的 MCP 伺服器」章節

在資料庫、開發人員工具、CI/CD、設計、安全性、雲端與生產力服務中新增熱門 MCP 伺服器的最簡單方式是透過 [Antigravity Marketplace 外掛程式](/docs/marketplace/#browse-marketplace-plugins)——每個 [外掛](/docs/plugins) 將預先設定的 MCP 伺服器與配套技能及設定提示詞一同封裝，並在 Antigravity App 與 CLI 之間自動同步：

在 Antigravity 中開啟市集

瀏覽所有 Marketplace 外掛程式

### 範例：連線 Firebase

標題為「範例：連接 Firebase」的區段

官方 [Firebase](https://firebase.google.com/docs/cli/mcp-server) 外掛程式會封裝 Firebase MCP 伺服器與配套技能，讓 Antigravity 無須離開工作區，即可檢視您的 Firebase 專案、Firestore 資料、安全性規則、Authentication 使用者與 Crashlytics 問題。

安裝 **Firebase** 外掛程式，來源為 Antigravity App 中的 Marketplace，或執行下方的 CLI 安裝指令——外掛程式會自動設定 MCP 伺服器：

在 Antigravity 中開啟

連接後，你可以要求代理在檢查本機程式碼的同時，檢查即時專案設定。例如：

```
Inspect the active Firebase project's Firestore security rules and flag any collection that allows unauthenticated writes.
```

## MCP 驗證

「MCP 驗證」章節

已連線的 MCP 伺服器可以使用 OAuth、Google 憑證或自訂 HTTP 標頭，向外部服務驗證身分。

### OAuth

「OAuth」章節

Antigravity 會自動為支援的遠端 MCP 伺服器處理附 PKCE 的 OAuth 2.0——在以下位置無需額外的 OAuth 用戶端設定 `mcp_config.json`:

```
{
  "mcpServers": {
    "oauth-server": {
      "serverUrl": "https://api.example.com/mcp/"
    }
  }
}
```

*(正在為 Antigravity 建置受 OAuth 保護的 MCP 伺服器？請見 [建置 MCP 伺服器](/docs/build-mcp-servers#oauth-for-remote-mcp-servers) 用於重新導向 URI、Dynamic Client Registration 與 Client ID Metadata Documents。）*

#### 驗證伺服器

標題為「驗證伺服器」的章節

若要連接啟用 OAuth 的伺服器：

1. 在 Antigravity App 中，按一下 **外掛程式** 在側邊欄中，然後按一下 **已安裝**。 (若你使用 **知識工作** [介面版面配置](/docs/settings#interface-layout)，切換 **設定 > 一般 > 介面版面配置** 至 **軟體工程** 因此 **MCP 伺服器** 區段為可見。）
2. 在 **MCP 伺服器**，按一下 **驗證** 伺服器旁邊。 ![「外掛程式」頁面的 MCP 伺服器區段，包含 bookmarks-docs 伺服器、紅色狀態點、「驗證」按鈕，以及「未授權」錯誤](/assets/image/docs/tools/mcp-oauth-authenticate.png)
3. 在瀏覽器中完成驗證並複製授權碼。 ![複製授權碼](/assets/image/docs/tools/mcp-oauth-copy-code.png)
4. 將程式碼貼到 **輸入授權碼** 欄位，然後按一下 **提交**. ![「MCP Servers」區段中的 bookmarks-docs 伺服器，附有「Enter authorization code」欄位，以及「Submit」與「Cancel」按鈕](/assets/image/docs/tools/mcp-oauth-paste-code.png)

驗證後，伺服器會自動重新連線。

![「MCP Servers」區段中的 bookmarks-docs 伺服器，附有綠色狀態圓點、「Sign out」按鈕，以及 2 個已啟用的工具](/assets/image/docs/tools/mcp-oauth-authenticated.png)

於 **Antigravity CLI**，執行 `/mcp`，選取標示為以下項目的伺服器 `[Auth Needed]`，按下 Enter，然後選擇 **驗證** 至啟動瀏覽器流程並將授權碼直接貼到終端機。

存取權杖儲存於 `~/.gemini/antigravity/mcp_oauth_tokens.json`。過期的權杖會自動重新整理，無效的權杖會被移除。

#### 手動用戶端憑證

標題為「手動用戶端憑證」的章節

如果遠端伺服器要求你提供自己的 OAuth 用戶端 ID（例如，在 **新增自訂 MCP 伺服器** > **你自己的 OAuth 用戶端**，或直接在 `mcp_config.json`)，新增一個 `oauth` 區塊：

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

確保相符的重新導向 URI 已在你的 OAuth 用戶端上註冊 (若該伺服器也與以下項目搭配使用，請註冊兩者 [遠端代理](/docs/remote-agents)):

```
# Antigravity App, Antigravity CLI, and Antigravity IDE
https://antigravity.google/oauth-callback

# Antigravity Remote Agents (antigravity.google.com)
https://antigravity.google.com/oauth/callback
```

### Google 憑證

「Google 憑證」章節

設定 `authProviderType` 至 `"google_credentials"` 使用 Google 應用程式預設憑證（ADC）：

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

這需要先在本機設定 Application Default Credentials。若要設定，請執行：

```
gcloud auth application-default login
```

若您先前已登入，請執行下列指令確認已設定配額專案：

```
gcloud auth application-default set-quota-project {QUOTA_PROJECT}
```

為了保護您的憑證，Antigravity 只有在以下情況才會附加 Google 應用程式預設憑證 `serverUrl` 指向受信任的 Google 網域（例如 `*.googleapis.com` 或 `*.google.com`), `localhost`，或本地 `unix://` 通訊端。

### 自訂標頭

「自訂標頭」章節

對於需要自訂 HTTP 標頭（如 API 金鑰或 bearer 權杖）的遠端伺服器，將其加入 `headers` 物件。例如：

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

Model Context Protocol 工具與資源的存取受 Antigravity 的下列項目規範 [權限系統](/docs/permissions)。預設情況下，未設定的 MCP 工具在…中執行 **詢問** 模式，執行前需要您的核准。您可在政策組態中允許特定工具或整個伺服器：

- **`mcp(server/tool)`**：比對特定伺服器上的特定工具。
- **`mcp(server/*)`**：比對指定伺服器上的所有工具。
- **`mcp(*)`**：比對所有已連接伺服器上任何 MCP 工具的全域萬用字元。

## MCP 設定結構

「MCP 設定結構」章節

無論是為 Antigravity App、Antigravity IDE、Antigravity CLI 或 [外掛](/docs/plugins) (`<plugin-root>/mcp_config.json`), `mcp_config.json` 遵循標準化的 JSON 結構描述。根物件包含一個 `mcpServers` 對應表，其中每個鍵都是唯一的伺服器識別碼：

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

每個伺服器項目，位於 `mcpServers` 必須指定 **一個傳輸屬性** (`command` 用於本機 `stdio` 伺服器，或 `serverUrl` 用於遠端 Streamable HTTP 伺服器），且可包含以下任何選用屬性：

| 屬性 | 類型 | 預設 | 描述 |
| --- | --- | --- | --- |
| **`command`** | `string` | *必填，適用於 `stdio`* | 用來啟動本機的可執行檔路徑或命令名稱 `stdio` MCP 伺服器程序。 |
| **`serverUrl`** | `string` | *遠端必填* | 使用 Streamable HTTP 傳輸之遠端 MCP 伺服器的端點 URL。你也可以使用 `url`. |
| **`args`** | `string[]` | `[]` | 傳遞至下列項目的命令列引數 `command` 可執行檔 (`stdio` 僅限傳輸）。 |
| **`env`** | `object` | `{}` | 注入至本機的環境變數鍵值對應表 `stdio` 伺服器處理程序。 |
| **`cwd`** | `string` | — | 本機啟動時使用的工作目錄 `stdio` 伺服器處理程序。 |
| **`headers`** | `object` | `{}` | 隨遠端要求傳送的自訂 HTTP 要求標頭 `serverUrl` 連線（例如， `Authorization` 或 API 金鑰標頭）。 |
| **`authProviderType`** | `string` | — | 內建驗證提供者。設定為 `"google_credentials"` 附加 Google Application Default Credentials (ADC)。 |
| **`oauth`** | `object` | — | 手動 OAuth 2.0 用戶端憑證（`clientId` 以及選用 `clientSecret`）適用於不支援用戶端 ID 中繼資料文件（CIMD）或動態用戶端註冊（DCR）的遠端伺服器。 |
| **`disabled`** | `boolean` | `false` | 何時 `true`, 會暫停伺服器連線，但不會從以下位置移除其設定: `mcp_config.json`. |
| **`enabledTools`** | `string[]` | — | 從此伺服器向代理公開的工具名稱允許清單。設定後，伺服器上的所有其他工具都會隱藏。 |
| **`disabledTools`** | `string[]` | `[]` | 不提供給代理的工具名稱拒絕清單。 |
| **`tools`** | `object` | — | 依工具名稱設定的個別工具設定（`tools.<toolName>`). `eager` (boolean) 會預先註冊工具，而非延遲載入（請參閱 [工具載入](/docs/mcp#tool-loading-lazy-vs-eager)). `background` (`"off"` 或 `"always"`）控制背景執行： `"always"` 會將工具的呼叫作為背景任務執行，而且 `"off"` 會在前景執行它們。 |
| **`timeoutSeconds`** | `integer` | `180` 每次工具呼叫， `300` 連線 | 連線至伺服器並列出其工具，以及每次工具呼叫的逾時時間（以秒為單位）。負值，例如 `-1`, 會同時關閉兩者。請參閱 [MCP 伺服器逾時](/docs/mcp#mcp-server-timeouts). |

### MCP 伺服器逾時

標題為「MCP server timeouts」的章節

依預設，Antigravity 最多等待 5 分鐘讓 MCP 伺服器連線並列出其工具，每次工具呼叫最多 3 分鐘。執行時間過長的工具呼叫會失敗，並顯示指出伺服器與時間上限的錯誤，例如：

```
MCP tool call to server "sqlite-explorer" timed out after 3m0s
```

若伺服器的工具需要更多時間，請設定 `timeoutSeconds` 在該伺服器的項目中：

- 正值（以秒為單位）會取代這兩個限制。例如， `600` 讓每次工具呼叫最長可執行 10 分鐘。
- 負值，例如 `-1`, 會關閉這兩項限制.
- `0`, 或離開 `timeoutSeconds` 未設定時，保留預設值。

由於同一個值也限制了伺服器的連線時間，太小的值可能會讓啟動緩慢的伺服器無法連線。

下列範例讓每個工具呼叫都能在 `sqlite-explorer` 伺服器執行最長 10 分鐘：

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

## 工具載入：延遲與預先

「工具載入：延遲與預先」章節

已連線的 MCP 伺服器可能提供數十個工具，且 JSON 結構描述龐大。每一輪都將每個工具定義載入模型的上下文視窗會消耗權杖並增加延遲，即使這些工具並未使用。為了降低上下文用量，Antigravity 同時支援 **延遲載入** 和 **積極** 工具載入。

### 延遲載入（預設）

「延遲載入（預設）」章節

預設情況下，所有已啟用的 MCP 工具都是 **延遲載入**:

1. **磁碟上的結構描述快取**：當 MCP 伺服器連線時，Antigravity 會寫入每個工具的 JSON 結構描述（`name`, `description`，與 `parameters`）以 `<app-data-dir>/mcp/<serverName>/<toolName>.json` (`~/.gemini/antigravity/mcp/<serverName>/` 在 Antigravity App 和 Antigravity IDE 中，或 `~/.gemini/antigravity-cli/mcp/<serverName>/` 在 Antigravity CLI 中），以及選用的 `instructions.md` 檔案（如果伺服器在初始化期間提供說明）。
2. **精簡的系統提示詞**：Antigravity 包含確切的 `<app-data-dir>/mcp/<serverName>` 代理系統提示詞中的目錄路徑（因此代理不需要你知道路徑即可運作），並列出每個伺服器的工具名稱，依以下項目分組： `Eager` 和 `Lazy`，而非完整宣告。
3. **隨需呼叫**：當代理需要延遲載入的工具時，它會讀取 `<app-data-dir>/mcp/<serverName>/<toolName>.json` 以檢查工具的參數，然後透過內建的以下項目呼叫工具： `call_mcp_tool` 工具（傳遞 `ServerName`, `ToolName`，與 `Arguments`).

### 預先載入

「預先載入」章節

當已啟用的工具設定為 `"eager": true`，Antigravity 會在模型的原生工具宣告中預先註冊完整說明與參數結構描述，作為 `mcp_<serverName>_<toolName>` （列於 `Eager` 在系統提示詞中）。

- **直接呼叫**：代理會呼叫 `mcp_<serverName>_<toolName>` 直接在單一輪次中執行，而不需要從磁碟讀取結構描述檔案或呼叫 `call_mcp_tool`.
- **較高的權杖用量**：由於工具的完整結構描述會在每一輪都傳送給模型，因此請將預先載入保留給經常使用的核心工具，這類工具省下額外檔案讀取步驟的效益，超過每輪權杖成本。

### 設定預先載入的工具

「設定預先載入的工具」章節

若要從 MCP 伺服器預先載入特定工具，請新增 `tools` 對應至伺服器在以下項目中的項目： `mcp_config.json` 並設定 `"eager": true` 針對你想預先註冊的每個工具：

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

伺服器上未列出、已啟用的任何工具 `"eager": true` 預設仍維持延遲載入。預先載入與延遲載入的評估是在以下項目之後進行： `enabledTools` 和 `disabledTools` 已套用，因此 `"eager": true` 僅影響已啟用的工具；標示為 `"eager": true` 也在 `disabledTools`，或不在非空白的 `enabledTools` 清單，保持隱藏。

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
