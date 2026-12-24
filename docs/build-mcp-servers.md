建置 MCP 伺服器
應用程式
Antigravity 應用程式
功能
建置 MCP 伺服器 Antigravity App 功能
Antigravity 應用程式
Antigravity CLI
IDE 擴充功能
Antigravity IDE
適用於：
Antigravity 應用程式
Antigravity CLI
IDE 擴充功能
Antigravity IDE
# 建置 MCP 伺服器

標題為「建置 MCP 伺服器」的區段

建置自訂 [Model Context Protocol (MCP)](https://modelcontextprotocol.io) 伺服器，適用於您希望 Antigravity 連接到尚未包含在下列項目中的內部 API、資料庫或開發人員工具時 [市集](/docs/marketplace).

- 如果你想要 **連接並使用** 現有 MCP 伺服器，請參閱 [MCP 指南](/docs/mcp).
- 如果你想要 **附加互動式 HTML 檢視** 至您的 MCP 工具，請參閱 [MCP Apps](/docs/mcp-apps).
- 如果你想要 **封裝與散布** 您的 MCP 伺服器以及技能、規則或自訂代理，請參閱 [建置外掛](/docs/build-plugins).

## 支援的傳輸方式

標題為「支援的傳輸方式」的區段

Antigravity 支援兩種 MCP 傳輸方式：

| 傳輸方式 | 何時使用 | Antigravity 設定鍵 | 備註 |
| --- | --- | --- | --- |
| **本機 (`stdio`)** | CLI 包裝器、本機資料庫，或在使用者機器上執行的工作區工具。 | `command` (+ 選用 `args`, `env`, `cwd`) | 將所有記錄寫入 `stderr`，永不 `stdout`——上的非 JSON-RPC 輸出 `stdout` 會損壞通訊協定串流。 |
| **遠端 (`Streamable HTTP`)** | 共用團隊服務、SaaS API，或由以下使用的伺服器 [遠端代理](/docs/remote-agents). | `serverUrl` (`url` 也可運作） | 舊版 HTTP+SSE (`httpUrl` / `sseUrl`) 不受支援。遠端端點請使用 HTTPS。 |

如需完整通訊協定規格與官方 TypeScript 與 Python SDK，請見 [在 modelcontextprotocol.io 上建置 MCP 伺服器](https://modelcontextprotocol.io/docs/develop/build-server).

## 遠端 MCP 伺服器的 OAuth

標題為「遠端 MCP 伺服器的 OAuth」的區段

Antigravity 會自動處理附 PKCE 的 OAuth 2.0 (`S256`) 適用於遠端 MCP 伺服器。

連線至受 OAuth 保護的 MCP 伺服器時，Antigravity 會探索伺服器的 Protected Resource Metadata（`/.well-known/oauth-protected-resource`，其 `resource` 值必須與 MCP 伺服器網址相符），以及以下位置的第一個項目： `authorization_servers` (`/.well-known/oauth-authorization-server` 或 `/.well-known/openid-configuration`），然後依下列順序解析用戶端憑證：

1. **手動或預先註冊的用戶端憑證**：使用 `oauth.clientId` （以及選用的 `oauth.clientSecret`）如果在 `mcp_config.json`，或為內建或市集整合設定的預先註冊 OAuth 用戶端。
2. **用戶端 ID 中繼資料文件 (CIMD)** *（僅限本機介面）*：使用 Antigravity 代管的中繼資料 URL 作為 `client_id` 如果授權伺服器的中繼資料包含 `"client_id_metadata_document_supported": true` （Antigravity App、Antigravity CLI 與 Antigravity IDE 2.6.0 以上版本支援；以下介面不使用 [遠端代理](/docs/remote-agents)).
3. **動態用戶端註冊 (DCR)**：透過以下方式動態註冊用戶端 [RFC 7591](https://datatracker.ietf.org/doc/html/rfc7591) 如果授權伺服器中繼資料包含 `registration_endpoint`.

### 重新導向 URI 與動態用戶端註冊

標題為「Redirect URIs and Dynamic Client Registration」的章節

Antigravity 在本機介面與以下介面使用不同的 OAuth 重新導向 URI 與 DCR 用戶端名稱 [遠端代理](/docs/remote-agents):

| Antigravity 介面 | OAuth 重新導向 URI | DCR `client_name` | 支援的用戶端註冊 |
| --- | --- | --- | --- |
| **Antigravity App、CLI 與 IDE** （本機） | `https://antigravity.google/oauth-callback` | `Google Antigravity` | 手動 `oauth` 憑證、CIMD 或 DCR |
| **[遠端代理](/docs/remote-agents)** (`antigravity.google.com`) | `https://antigravity.google.com/oauth/callback` | `Google Antigravity Remote` | 預先註冊的 OAuth 用戶端或 DCR |

根據授權伺服器處理用戶端註冊與重新導向 URI 的方式，設定您的 OAuth 授權伺服器：

- **開啟動態用戶端註冊（RFC 7591）**：若您的授權伺服器提供 `registration_endpoint` 並接受任何 `https://` 重新導向 URI，無須手動加入允許清單項目或預先註冊用戶端。Antigravity 會動態註冊自己的用戶端（`Google Antigravity` 在本機，且 `Google Antigravity Remote` 在 Remote Agents 上），並自動傳送相符的回呼 URI。
- **使用重新導向 URI 允許清單的動態用戶端註冊**：若您的授權伺服器限制 `redirect_uris` 在註冊期間，將以下內容加入允許清單 **兩者** `https://antigravity.google/oauth-callback` （本機介面）與 `https://antigravity.google.com/oauth/callback` （Remote Agents），使登入在每個介面都能成功。
- **無動態用戶端註冊**：註冊 **兩者** 重新導向 URI（`https://antigravity.google/oauth-callback` 和 `https://antigravity.google.com/oauth/callback`）於您的 OAuth 用戶端上。在本機介面，您也可以改為支援 [CIMD](#client-id-metadata-document-cimd) 或讓使用者提供手動 `oauth` 憑證，位於 `mcp_config.json`。由於 Remote Agents 不使用 CIMD，沒有 DCR 的伺服器需要為 Remote Agents 提供預先註冊的 OAuth 用戶端（已發佈的市集外掛程式請參閱 [本機介面與遠端代理的 OAuth](/docs/build-plugins#oauth-for-local-surfaces-and-remote-agents)).

### 用戶端 ID 中繼資料文件 (CIMD)

標題為「Client ID Metadata Document (CIMD)」的章節

Antigravity 發佈其 [OAuth 用戶端 ID 中繼資料文件](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document) 適用於本機介面（Antigravity App、Antigravity CLI 與 Antigravity IDE 2.6.0 或更新版本），網址如下（Remote Agents 使用 Dynamic Client Registration 或預先註冊的 OAuth 用戶端，而非 CIMD）：

```
https://antigravity.google/oauth/client-metadata.json
```

MCP 伺服器與 OAuth 授權伺服器可以使用 CIMD 驗證本機 Antigravity 用戶端，無須動態用戶端註冊或手動逐一使用者 `clientId` 設定：

1. 廣告 `"client_id_metadata_document_supported": true`, `"code_challenge_methods_supported": ["S256"]` （須使用 PKCE），以及非空白的 `issuer` 在您的授權伺服器中繼資料中（`/.well-known/oauth-authorization-server` 或 `/.well-known/openid-configuration`).
2. 啟動 OAuth 流程時，Antigravity 會傳送 `client_id=https://antigravity.google/oauth/client-metadata.json`, `redirect_uri=https://antigravity.google/oauth-callback`，一個 `S256` PKCE 質詢，以及 RFC 8707 `resource` 參數（位於授權和權杖要求中）。
3. 您的授權伺服器可以從以下位置擷取並驗證 JSON 文件 `https://antigravity.google/oauth/client-metadata.json` 動態設定，或透過以下方式將該網址預先列入允許清單，作為公開用戶端 ID `https://antigravity.google/oauth-callback` 作為重新導向 URI。

檢視已提供的 `client-metadata.json``{
  "client_id": "https://antigravity.google/oauth/client-metadata.json",
  "client_name": "Google Antigravity",
  "client_uri": "https://antigravity.google",
  "logo_uri": "https://antigravity.google/assets/image/brand/antigravity-icon__full-color.png",
  "redirect_uris": [
    "https://antigravity.google/oauth-callback"
  ],
  "grant_types": [
    "authorization_code",
    "refresh_token"
  ],
  "response_types": [
    "code"
  ],
  "token_endpoint_auth_method": "none"
}`

## 工具設計與執行階段行為

標題為「工具設計與執行階段行為」的區段

設計伺服器的工具時，請記住這些 Antigravity 執行階段行為：

- **預設延遲載入：** Antigravity 會將每個工具的結構描述快取到磁碟，且僅在系統提示詞中傳送工具名稱，直到代理需要工具為止。為每個工具取一個清晰、具描述性的名稱，讓代理在第一次嘗試時就選對工具 (請見 [工具載入：延遲與預先](/docs/mcp#tool-loading-lazy-vs-eager)).
- **動態工具更新：** 如果你的伺服器在執行階段新增、移除或更新工具，請發出 `notifications/tools/list_changed`——Antigravity 會自動重新擷取 `tools/list` 無須重新啟動。
- **逾時：** 預設情況下，Antigravity 最多等待 5 分鐘以連線，每次工具呼叫最多 3 分鐘。對於執行時間較長的操作，請回報進度或記錄更高的 `timeoutSeconds` 值（請參閱 [MCP 伺服器逾時](/docs/mcp#mcp-server-timeouts)).
- **UI 工具的純文字備援：** 如果你的工具回傳 [MCP App](/docs/mcp-apps) `ui://` 檢視，也會傳回清楚的純文字 `content` 讓 Antigravity CLI 等非 UI 介面能順暢運作。

## 測試與散布你的伺服器

標題為「測試與散布你的伺服器」的區段

- **在 Antigravity App 中本機測試：** 開啟 **外掛程式** > **已安裝** > **MCP 伺服器** > **新增 MCP 伺服器** (**+**) > **+ 自訂** 適用於遠端伺服器，或編輯 `~/.gemini/config/mcp_config.json` 適用於本機 `stdio` 伺服器。
- **在 Antigravity CLI 中本機測試：** 執行 `agy mcp add <name> <commandOrUrl>` 並以互動方式使用以下工具檢查連接狀態與工具呼叫 `/mcp`.
- **封裝為外掛程式：** 打包 `mcp_config.json` 搭配技能、規則與掛鉤，讓隊友或 Marketplace 使用者可一鍵安裝您的伺服器。請參閱 [建置外掛](/docs/build-plugins#mcp-servers).

## 後續步驟

「後續步驟」章節

- [Model Context Protocol (MCP)](/docs/mcp)：在 Antigravity 各介面連線、驗證與設定 MCP 伺服器。
- [MCP Apps](/docs/mcp-apps)：在 Antigravity App 中將互動式 HTML 檢視附加至 MCP 工具。
- [建置外掛](/docs/build-plugins)：將你的 MCP 伺服器打包成可分享或 Marketplace 外掛程式。

上一個
技能

下一步
建置外掛

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
