視窗標題指令（/title）- Antigravity CLI
cli
Antigravity CLI
指令
視窗標題指令（/title）- Antigravity CLI Antigravity CLI 指令
Antigravity CLI
適用於：
Antigravity CLI
# 視窗標題指令（/title）

「視窗標題指令（/title）」章節

以互動方式切換動態終端機視窗標題，使用 `/title`，或將即時代理狀態透過管線傳入自訂 shell 指令碼，以格式化您的終端機標頭。

## 總覽

「總覽」章節

當您設定 `title` 指令，Antigravity CLI 會依指令碼輸出設定你的終端機視窗標題，讓你即使在終端機視窗最小化或未聚焦時，也能追蹤目前的模型、工作區與代理狀態。若沒有 `title` 在以下中的指令 `settings.json`，CLI 不會變更視窗標題。

## 互動式切換

「互動式切換」章節

使用下列方式從 TUI 控制終端機視窗標題更新 `/title`:

若要切換此功能的開關，請執行：

```
/title
```

若要明確啟用它，請執行：

```
/title on
```

若要明確停用它，請執行：

```
/title off
```

## 自訂標題指令碼

「自訂標題指令碼」章節

若要自訂視窗標題格式，請將使用中的 TUI 狀態詳細資料路由到自訂 Shell 指令碼。

### 設定

「設定」章節

新增 `title` 設定區塊到 `~/.gemini/antigravity-cli/settings.json`:

```
{
    "title": {
        "type": "command",
        "command": "~/.gemini/antigravity-cli/title.sh"
    }
}
```

每當代理狀態變更時，CLI 都會以下列方式執行您的指令： `sh -c` (`cmd /c` 在 Windows 上），會將工作階段狀態以 JSON 管道傳送至其 `stdin`，並從指令列印至下列位置的內容設定您的終端機視窗標題： `stdout`。若指令印出多行，CLI 會以空格將它們連接。CLI 會移除控制字元，包括定位字元與跳脫字元，且不會解讀 ANSI 色碼，因此請印出單行純文字。

The `title` 區塊接受以下屬性：

- **`command`** （string）：列印視窗標題的 Shell 指令。
- **`type`** （string，預設 `"command"`）：選用。 `"command"` 是唯一支援的類型。
- **`enabled`** （boolean，預設 `true`）：設定為 `false` 以停止更新標題，同時將指令保留在 `settings.json`.

設定 `title` 至物件，而非至 `true` 或 `false`. CLI 會將布林值讀取為不含以下內容的物件 `command`, 因此不會執行任何指令碼.

### JSON 狀態承載結構描述

「JSON 狀態承載架構」章節

JSON 狀態酬載與傳送至自訂狀態列指令碼的酬載相符，包括 `cwd`, `conversation_id`, `agent_state`，與 `vcs` 詳細資訊。請參閱 **[狀態列結構描述](/docs/cli/statusline#available-json-fields)** 瞭解完整屬性清單。

### 範例指令碼

「指令碼範例」章節

從官方下列位置下載可適應版面的指令碼 [GitHub 上的 title.sh 範例](https://github.com/google-antigravity/antigravity-cli/blob/main/examples/title/title.sh)。此指令碼會將標題設為代理狀態，附上相符的表情符號，後接您的工作區資料夾名稱。

將指令碼儲存至 `~/.gemini/antigravity-cli/title.sh` 並使其可執行：

```
chmod +x ~/.gemini/antigravity-cli/title.sh
```

## 後續步驟

「後續步驟」章節

探索相關指南，自訂您的終端機顯示：

- **[狀態列自訂](/docs/cli/statusline)**：自訂動態 TUI 狀態列，並閱讀完整的 JSON 承載結構描述。
- **[狀態列指令](/docs/cli/commands/statusline)**：以互動方式切換狀態列更新。
- **[設定](/docs/settings?tab=cli)**：設定 CLI `settings.json` 選項與按鍵綁定。
- **[CLI 參考資料](/docs/cli/reference)**：查看所有可用的斜線指令、旗標與設定鍵。

上一個
/statusline

下一步
/usage

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
