Agent View - Antigravity CLI
cli
Antigravity CLI
功能
Agent View - Antigravity CLI Antigravity CLI 功能
Antigravity CLI
適用於：
Antigravity CLI
# Agent View

標題為「Agent View」的章節

Agent View 是 Antigravity CLI 中以鍵盤驅動的分割工作區，將您對話的 即時、依緊急程度排序清單放在作用中聊天旁。使用它 監控跨存放區的平行工作階段、預覽最新回合、 內嵌核准或拒絕待處理請求，並搜尋完整對話 歷程記錄，無需來回切換終端機分頁。

Agent View 與持久的以下項目配對 [共用的本機 CLI 伺服器](#shared-local-cli-server) (`agy server`) 讓多個終端機能共用即時狀態, 且作用中的工作在你中斷連接或失去 SSH 連線後仍持續 執行.

Antigravity CLI 中的 Agent View：檢視平行對話、內嵌核准待處理指令、執行全文搜尋、切換版面配置，並從共用本機伺服器中斷連接。

## 何時使用 Agent View

標題為「何時使用 Agent View」的章節

Antigravity CLI 包含三種處理對話與代理的檢視。 選擇符合您任務的一種：

| 檢視 | 如何開啟 | 適用於 |
| --- | --- | --- |
| **Agent View** | `agy agentview` 或 Alt + [ (Option + [ 在 macOS 上） | 並排監控平行對話、內嵌回答核准，並搜尋完整對話文字 |
| **[`/resume`](/docs/cli/commands/resume)** | `/resume` 在工作階段內 | 挑選單一過去的對話重新開啟、依工作區分組，或從 Antigravity App 匯入對話 |
| **[`/agents`](/docs/cli/commands/agents)** | `/agents` 在工作階段內 | 在您進行中的對話內切換自訂代理，以及檢查或停止背景子代理 |

## 快速入門

標題為「快速入門」的章節

若要在你的終端機中試用核心 Agent View 工作流程，請執行以下操作：

1. 從專案目錄啟動 Agent View： `agy agentview` 它會以分割檢視開啟，左側聚焦對話清單，右側為 聊天窗格。它也會連接共用的本機 CLI 伺服器；若沒有伺服器在執行，則會 在背景啟動一個。
2. 使用方向鍵在清單中移動，並按下 Space 以 在下列項目中預覽反白對話的最新回合 **摘要 Dock** 在 清單底部。
3. 按下 Enter 在聊天窗格中開啟反白的對話， 或按下 n 在目前工作區中開始新對話。 若要在不同儲存庫中開始共用工作階段，請在該處開啟另一個終端機 並執行 `agy --server` （或 `agy agentview`).
4. 以以下方式將焦點返回清單 Option + [ 於 macOS 或 Alt + [ 在 Windows 與 Linux 上。
5. 當你想暫時離開時，執行 `/detach` 在聊天提示詞中（或關閉 終端機）。進行中的回合會繼續在共用伺服器上執行；執行 `agy agentview` 稍後重新連結。

按下 ? 當清單已聚焦時，用於檢視所有進行中的快捷鍵，或 按下 Esc (且無作用中的搜尋) 以關閉 Agent View 並返回 單一對話.

### 啟動選項

標題為「啟動選項」的章節

傳入旗標或初始查詢，直接以篩選檢視開啟 Agent View：

```
# Jump straight to conversations waiting on your input or approval
agy agentview --needs-you

# Open Agent View with an initial search query or filter
agy agentview webhook
agy agentview "s:unread w:payments-api"

# Open Agent View on your cloud Remote Agents sessions
agy agentview --remote-agent

# Run in an isolated standalone session without the shared server
agy --no-server agentview
```

The `agy agentview` 子指令接受下列引數與旗標：

| 旗標或引數 | 預設 | 描述 |
| --- | --- | --- |
| **`--needs-you`** | `false` | 僅顯示等待您核准、選擇或輸入的對話。 |
| **`--remote-agent`** | `false` | 在你的裝置上開啟 Agent View [遠端代理](/docs/remote-agents?tab=cli) 雲端對話而非本機工作階段。 |
| **`[search]`** | — | 選用的初始 [搜尋查詢或篩選條件](#search-and-filter)。傳入 `--` 在以以下內容開頭的搜尋詞之前 `-`. |

若要不離開現有工作階段就開啟 Agent View，請按下 Option + [ 於 macOS 或 Alt + [ 在 Windows 與 Linux 上。如果該快速鍵會輸入彎引號（`“`) 於 macOS, 請參閱 [鍵盤快速鍵](#keyboard-shortcuts) 啟用將 Option 作為 Meta/Alt。

## 版面與顯示

標題為「版面配置與顯示」的章節

Agent View 沿單一軌道排列四種版面配置，從左側全寬 對話清單到右側單一對話：

```
list only ⇄ split (list) ⇄ split (chat) ⇄ conversation only
```

在 CLI 的任何位置使用這些快捷鍵沿著軌道移動：

| 動作 | macOS | Windows 與 Linux |
| --- | --- | --- |
| 向左步進一個版面配置（或開啟 Agent View） | Option + [ | Alt + [ |
| 向右步進一個版面配置（朝向單一聊天） | Option + ] | Alt + ] |
| 在沒有文字游標移動時向左步進 | Option + ← | Alt + ← |
| 在沒有文字游標移動時向右步進 | Option + → | Alt + → |

括號快捷鍵一律在版面配置之間步進。從 **僅限對話**, 向左逐步移動會直接跳至 **分割（清單已聚焦）** 讓您可以立即瀏覽。從 **僅清單**、向右移動會一次一站地往回經過 **分割（清單已聚焦）**, **分割（聊天已聚焦）**，與 **僅限對話**. 按下 Esc 當清單已聚焦時（且沒有進行中的搜尋），會直接關閉 Agent View 並返回 **僅限對話**.

方向鍵快捷鍵會先在文字輸入（ 提示詞、搜尋列與頁尾提示詞）內將游標移動一個字，僅在輸入為空 或游標已位於文字該端時才步進。在提示詞中按住方向鍵快捷鍵 不會意外切換版面配置；Agent View 會在字詞移動後等待短暫 停頓才步進。在 [Vim 編輯器模式](/docs/cli/vim-editor-mode), Normal 模式會忽略文字移動 按鍵, 因此方向鍵快速鍵會立即逐步移動.

在至少符合以下條件的終端機上 **110 欄** 寬度下，分割檢視會將 對話清單放在左側（預設為寬度的 30%，介於 48 至 60 欄之間），並將進行中的對話窗格放在右側。在較窄的終端機上， 對話窗格會堆疊在清單下方。在對話之間切換時， 會保留每個對話所選的模型，並將未傳送的提示詞草稿保留在 記憶體中（最多 64 個對話），同時 Agent View 保持開啟。

![全寬僅清單版面配置中的 Agent View，在展開的摘要 dock 上方顯示 Pinned、Needs you、Working、Unread 與 Recent 區段，頁尾含分割檢視快捷鍵提示](/assets/image/docs/cli/agent-view-list-only.png)

**滑鼠控制：** Agent View 也支援滑鼠輸入與鍵盤 導航並行：

- **選取或開啟一列：** 按一下對話列以選取它並聚焦\n清單。按兩下某列，在對話窗格中開啟它。
- **摺疊區段：** 按一下區段標題以摺疊或展開。
- **捲動清單：** 在清單欄上使用滑鼠滾輪。
- **調整窗格大小：** 拖曳分割分隔線或摘要停駐區的頂端邊框以\n調整其大小（在並排檢視中，清單寬度最小為 40 欄）。\n按兩下任一邊框，將其重設為預設大小。
- **回應核准或關閉通知：** 按一下\n摘要停駐區中的內嵌核准按鈕，或按一下 `×` 在共用伺服器更新條上。

### 全螢幕模式

標題為「全螢幕模式」的章節

只要您的終端機支援，Agent View 就會使用終端機的替代畫面（全螢幕模式），即使 `altScreenMode` 設為 `"default"` (**原生終端機（行內）**）或 `"never"`. Agent View 開啟時，內嵌 模式會在以下位置停用 `/settings`. 當您返回 **僅限對話** 版面配置，CLI 會還原您已儲存的 **渲染模式**.

由於全螢幕模式會擷取滑鼠事件以進行捲動、調整大小與 **選取時複製** (`copyOnSelect`), 視需要調整文字選取範圍:

- **使用原生終端機選取：** 保留 Shift （或 Option 在 macOS 上）同時用滑鼠拖曳。
- **關閉拖曳時自動複製：** 設定 **選取時複製** 至 `off` 於 `/settings` （或 `"copyOnSelect": false` 於 `settings.json`).
- **在單一聊天中保持全螢幕模式：** 設定 **渲染模式** 至 **全螢幕（altscreen）** (`"altScreenMode": "always"`) in `/settings` 以實現無閃爍的長時間工作階段，並在串流時鎖定捲動位置。

## 章節與狀態

標題為「章節與狀態」的章節

Agent View 將您的對話分為六個區段，依最需要您注意的順序排列：

| 區段 | 它保存什麼 |
| --- | --- |
| **已釘選** | 您已釘選的對話，不論狀態或時間長短，依緊急程度排序。在本地 CLI 工作階段之間共用（並與 Antigravity App 及網頁版共用，適用於 [遠端代理](#remote-agents-sessions) 工作階段）。 |
| **需要你** | 等待您核准、選擇或輸入的對話（包括來自其子代理的請求）。未回覆的請求會離開 **需要你** 7 天後。 |
| **工作中** | 有作用中回合正在執行的對話。 |
| **未讀** | 自您上次檢視後已完成，或您標記為未讀的對話。您已讀的列會留在原位（讓清單在您瀏覽時不會跳動），直到您聚焦聊天窗格、摺疊 **未讀**, 或關閉 Agent View. |
| **最近** | 過去 3 天內進行中的其他對話。顯示前 10 列，含 **顯示更多** / **顯示較少** toggle. |
| **較舊** | 超過 3 天的對話，在您捲動到底部或按下下列按鍵時，每次載入 20 則 Enter 載入更多，以及搜尋中的較舊相符項目。 |

每列顯示狀態圖示、對話標題，以及任何等待中的提示詞標籤\n（`Approve`, `Choose`, `Input`，或 `Error`、在子代理等待時以子代理名稱為前綴），以及其相對時間：

| 字形 | 含義 |
| --- | --- |
| `◆` | 等待你處理（需要核准、選擇或輸入）。 |
| `●` | 運作中或未讀，以你的配色區分。運作中列的圓點會在以下兩者之間閃爍 `●` 和 `○`. |
| `○` | 穩定的空心圓點：在另一個獨立終端機中開啟（唯讀；顯示 `open in another terminal`). |
| *（無）* | 閒置且已讀取。 |

已封存的對話會從預設清單中隱藏；搜尋 `s:archived` 檢視或還原它們。 [無頭模式](/docs/cli/headless) 工作階段（`-p` 和 `--input-format stream-json`) 在 Agent View 中保持可見.

**摺疊時的警示：** 即使您返回單一對話，\nCLI 仍會讓您留意已封鎖的工作階段：

- **狀態列：** 顯示即時計數（例如 `⚑ 2 need you`) 以及用來在至少有一個對話等待你時開啟 Agent View 的 快速鍵提示.
- **終端機視窗標題：** 在您的視窗標題前加上等待數量 （包括自訂 [`title`](/docs/cli/title) 指令碼），並在結束時還原您的 原始標題，除非您已關閉標題更新。
- **通知：** 何時 **通知** (`notifications`) 已啟用於 `/settings`、CLI 會在終端機未聚焦時，針對每個新的等待請求響一次終端機鈴聲並傳送桌面通知。

## 預覽並核准內嵌內容

標題為「預覽並核准內嵌內容」的章節

The **摘要 Dock** 在清單欄底部顯示選取 對話的最新一輪——你的提示詞、最新結果或進行中步驟、任何 待處理核准，以及工作區與步驟數——無需切換出你 進行中的聊天。

按下 Space 當清單已聚焦時，用於循環切換停駐區：

- **第一次按下（開啟）：** 以預設高度開啟 dock。
- **第二次按下（放大或關閉）：** 當摘要溢出且可以容納更多行時，展開停駐區（最多至清單\n欄的一半）。若所有內容\n已可容納，則改為關閉停駐區。
- **第三次按下（關閉）：** 關閉展開的停駐區。

讀取摘要會直接檢查已儲存的回合步驟，並 **永遠不會呼叫模型 或使用配額**. 它也適用於未在其他獨立終端機中開啟的閒置本機歷程對話， 且當選取的列已是聊天窗格中您目前的對話時會保持隱藏 （即使在僅清單版面配置中）。 檢視未讀對話摘要達 1 秒後，當您離開、關閉 dock、聚焦聊天窗格， 或關閉 Agent View 時，即會標記為已讀。當 dock 顯示列於 **工作中**, 它會每 2 秒 自動重新整理本機工作階段 (雲端 [遠端代理](#remote-agents-sessions) 工作階段）。

**核准或拒絕待處理的請求：** 若要不開啟對話，直接從清單回應待處理的指令或工具 權限請求，請執行以下操作：

1. 反白顯示以下項目中的一列 **需要你** (或等待列位於 **已釘選**）並按下 Space 開啟摘要停駐區。
2. 若請求遭到截斷，請按下 Space 再次（或將 Dock 的上邊框向上拖曳），直到完整請求與該 `[1] allow once` 和 `[2] deny…` 動作出現。如果請求仍不符合，請按下 Enter 在聊天窗格中檢閱並回答它。
3. 按下 1 允許該要求一次，或按下 2 拒絕 它。
4. 若你按下了 2、在以下位置輸入選填的原因 `Deny · reason:` 頁尾中的提示詞，然後按下 Enter，或按下 Esc 取消並保持核准開啟。將原因留空 即可在不傳送訊息的情況下拒絕；當您提供原因時，CLI 會在拒絕成功後將其作為後續訊息傳送至 對話。

內嵌核准包含內建安全防護：

- **需要完整請求：** CLI 啟用 1 和 2 僅 當整個指令或權限目標能在 dock 內的畫面上完整顯示時。
- **檔案編輯與問題會在聊天中開啟：** 檔案編輯與寫入不會在停駐區顯示\n差異，互動式問題或選擇需要您的完整\n回覆。按下 Enter 改為在聊天窗格中開啟那些對話。
- **400 ms 啟動延遲且無按鍵重複：** 每當 Dock 開啟、 游標移動或待處理請求變更時， 1 和 2 在啟動前等待 400 ms。提早按下與按住按鍵的重複輸入會重設 計時器，因此按住按鍵永遠不會核准要求。
- **單次使用且完全相符：** 每次按下僅回覆停駐區中顯示的確切步驟與\n請求，且僅回覆一次。若另一個已附加的終端機\n已回覆，頁尾會顯示 `Already answered in another terminal`.

## 搜尋與篩選

標題為「搜尋與篩選」的章節

按下 / 當清單已聚焦時，用於在 標題下方開啟搜尋列。Agent View 會在您輸入時立即篩選可見列，並在短暫停頓後搜尋 過去對話訊息的全文，在標題中反白 相符的字詞，並在每列下方顯示相符段落（以及 在摘要停駐區的 **比對** 行）。

![Agent View 以 Search: webhook 篩選對話，在 Pinned、Needs you、Working 與 Unread 的列下方顯示醒目提示的相符段落，並在摘要 dock 中顯示 Match 行](/assets/image/docs/cli/agent-view-search.png)

**篩選語法：** 結合自由文字詞彙、 `"exact phrases"`, 以及搜尋列中的篩選 前置詞 (或在 `agy agentview "<query>"`):

| 篩選 | 別名 | 相符 |
| --- | --- | --- |
| `s:needs` | `s:blocked` | 等待您核准、選擇或輸入的對話。 |
| `s:running` | `s:working` | 有作用中回合正在執行的對話。 |
| `s:unread` | — | 未讀對話。 |
| `s:idle` | — | 未在等待、執行或未讀狀態的對話。 |
| `s:pinned` | — | 已釘選的對話。 |
| `s:archived` | — | 已封存的對話（預設隱藏；列於 **最近** 和 **較舊**). |
| `w:<workspace>` | — | 工作區路徑符合下列條件的對話 `<workspace>` （例如， `w:payments-api`). |
| `title:<text>` | — | 標題符合下列條件的對話 `<text>`. 與自由文字合併時，請將多個詞的值加上引號（例如 `webhook title:"store test"`). |

當查詢以以下內容開頭時 `title:` (在任何 `s:` 或 `w:` 篩選器），Agent View 會將其餘文字視為單一僅標題片語，並略過全文 訊息搜尋（例如， `s:needs title: auth bug`). 若要將標題 篩選與全文訊息搜尋合併, 請將自由文字詞彙放在 `title:` （例如， `webhook title:"store test"`). 將字面查詢用引號括住 (例 如, `"title: foo"`) 以改為搜尋該文字.

**搜尋列動作：** 在搜尋列輸入時，你可以瀏覽結果 並對選取的列採取動作，無需離開搜尋：

- **移動游標：** 使用方向鍵、Page 鍵與 Tab 按鍵以在 相符的列與區段之間移動。
- **開啟比對：** 按下 Enter 在聊天窗格中開啟所選對話， 同時讓篩選條件在清單中保持啟用（或摺疊 區段標題）。當您返回清單時，請按下 Esc 清除 篩選條件。
- **管理比對：** 以其功能鍵重新命名、封存、還原或刪除所選列（請參閱 [管理對話](#manage-conversations)).
- **執行斜線指令：** 搜尋列開啟時為空，因此請輸入內建斜線 指令，包括其前導 `/` 並按下 Enter. 輸入 `/new` 或 `/clear` 在 Agent View 窗格內開啟全新對話；其他內建 斜線指令（例如 `/detach`) 關閉 Agent View, 並如同從 提示詞執行般運作 (技能提示詞不會從搜尋列執行).
- **清除搜尋：** 按下 Esc 清除查詢並返回 完整清單。

## 管理對話

標題為「管理對話」的章節

當清單處於焦點狀態時，你可以直接從鍵盤管理任何對話（在另一個獨立終端機中開啟的唯讀 列除外）：

| 動作 | 金鑰 | 行為 |
| --- | --- | --- |
| **開始對話** | n | 在目前工作區中開啟新對話（類似 `/new`) 並聚焦其提示詞. |
| **釘選或取消釘選** | p | 將對話移入或移出 **已釘選** (在各本機 CLI 工作階段間共用, 或與 Antigravity App 和網頁版於 `--remote-agent` 工作階段）。 |
| **標示為未讀或已讀** | u | 切換閒置對話的未讀狀態。 |
| **停止進行中的工作** | s | 立即停止所選執行中或等待中的對話，不顯示確認提示詞，包括其子代理與背景工作。 |
| **重新命名** | F2 | 在頁尾開啟內嵌重新命名提示詞。按下 Enter 儲存或 Esc 取消。 |
| **封存或還原** | F3 | 封存該對話（在本地 CLI 工作階段之間共用，或與 Antigravity App 及網頁版在 `--remote-agent` 工作階段。如果它有進行中的工作，頁尾會要求確認 **停止 & 封存**。於 `s:archived`、還原對話。 |
| **復原封存** | z | 還原最近封存的對話，同時 `Archived · z undo` 頁尾通知可見（8 秒）。 |
| **刪除** | F4 | 在頁尾提示確認，然後永久刪除該對話。 |

若要在以下位置開始平行對話 **不同** 儲存庫，並讓它 可從 Agent View 控制，請在該儲存庫中開啟終端機並執行 `agy --server` 或 `agy agentview` (一個單獨的 `agy` 預設會以獨立模式啟動）。 如果您封存或刪除聊天窗格中開啟的對話，Agent View 會以全新對話取代該窗格。如需大量磁碟空間清理 與離線資料庫壓縮，請參閱 [列出、清理與壓縮已儲存的對話](/docs/cli/conversations#listing-cleaning-and-compacting-saved-conversations).

## 共用本機 CLI 伺服器

標題為「共用本機 CLI 伺服器」的章節

預設情況下，一個裸的 `agy` 指令會啟動具有自身 內嵌本機伺服器的獨立程序，因此關閉終端機或中斷 SSH 連線會 停止任何進行中的輪次。該 **共用的本機 CLI 伺服器** (`agy server`) 執行 一個綁定至 loopback 的持續性背景伺服器 (`127.0.0.1`) 於 macOS, Linux, 和 Windows, 讓多個終端機和 Agent View 共用即時狀態, 並 讓背景工作持續運作. 它使用 CLI 自己的資料目錄 (`~/.gemini/antigravity-cli`) 並與 Antigravity App 分開執行.

當 Agent View 連接到共用伺服器時，其標頭會顯示 `● server` 旁邊的徽章 **Agent View** （或 `● remote-control` 當連接到 [遠端控制](#remote-control-integration) 常駐程式）。

工作階段如何在獨立模式與共用模式之間選擇，取決於你如何 啟動它：

| 啟動指令或設定 | 行為 |
| --- | --- |
| `agy` (使用預設 `sharedServer: "off"`) | 啟動獨立工作階段。 |
| `agy agentview` （或 `agy` 與 `agentViewOnStart: true`) | 附加到執行中的共用伺服器，或在沒有伺服器執行時於背景啟動一個。若啟動失敗，則以警告退回獨立模式（除非在一個 [不相容的通訊協定版本](#update-a-running-server)). |
| `agy --server` | 附加到已在執行的共用伺服器。若沒有伺服器在執行，或伺服器無法連線或未通過驗證，則以錯誤結束。 |
| `agy --no-server` 或 `agy --no-server agentview` | 強制使用獨立工作階段，不連接或啟動共用伺服器。不可與以下項目併用 `--server`. |
| `agy` 與 `sharedServer: "attach"` | 當共用伺服器已在執行時附加；否則以獨立模式啟動。 |
| `agy` 與 `sharedServer: "auto-start"` | 附加到執行中的共用伺服器，或在未啟用時於背景啟動一個（發生錯誤時退回獨立模式）。 |

共用伺服器支援使用已儲存的 CLI 憑證登入的互動式本機工作階段（執行 `agy login` 先執行（如果您尚未登入或 憑證已過期）。CLI 仍保持獨立——並會拒絕 `--server`——在這些 情況下：

- **非互動式或遠端模式：** [無頭模式](/docs/cli/headless) (`-p`), `--remote-agent`, 以及工作階段範圍的 `--remote-control`.
- **替代驗證或後端：** `GEMINI_API_KEY`, [Application Default Credentials](/docs/install?tab=cli), 以及自訂 模型後端覆寫.
- **公用程式子指令：** `agy models`, `agy agents`，與 `agy usage`.

### 中斷連接並重新附加

標題為「中斷附加與重新附加」的章節

當你的終端機連接到共用伺服器時，執行 `/detach` 在聊天 提示詞中，以離開 TUI 而不停止正在執行的回合、子代理或 [`/swarm`](/docs/swarm) 工作者。關閉已連接的終端機或使用下列項目結束 `/exit` 也會中斷連線而不停止共用伺服器上的進行中工作。結束 時，CLI 會印出有多少工作階段繼續在背景執行，以及 如何重新連接：

```
# Reattach to Agent View to see all running and waiting sessions
agy agentview

# Reattach directly to your most recent conversation in this workspace
agy --server -c
```

若要停止工作而不是中斷連線，請按下 s 在 Agent View 中進行中的對話上，或執行 `agy server stop` 關閉伺服器並結束所有 進行中的回合。如果您執行 `/detach` 在獨立工作階段中，CLI 會保持開啟 並顯示一個 **未連接共用伺服器** 警告；使用 `/exit` 結束 獨立工作階段。

### 管理伺服器

標題為「管理伺服器」的章節

使用 `agy server` 啟動、檢視、停止或重新啟動共用本機伺服器。 傳入任何全域旗標（例如 `--add-dir`) 在 `server`:

| 子指令 | 旗標 | 描述 |
| --- | --- | --- |
| **`agy server start`** | — | 在背景啟動共用伺服器。若已有一個在執行，則保持不動，並在安裝了較新 CLI 版本時發出警告。 |
| **`agy server status`** | — | 列印狀態（`running`, `inactive`，或 `unreachable`), PID, loopback 位址, 模式 (`local` 或 `remote-control`), 版本、記錄路徑、驗證狀態、更新通知和作用中的輪次. |
| **`agy server stop`** | — | 立即停止執行中的本機共用伺服器而不提示，中斷任何進行中的回合。 |
| **`agy server restart`** | `--wait`, `--force` | 安全地重新啟動伺服器（若未啟用則啟動一個）。列出進行中的對話並提示 `[y/N]` 以互動方式；在非互動式 shell 中，會拒絕中斷進行中的工作，除非您傳入 `--wait` 或 `--force`. |
| **`agy server run`** | — | 在前景執行共用伺服器（與執行下列指令相同 `agy server` 不使用子指令）。 |

為 `agy server restart`, `--wait` 和 `--force` 無法組合。 `--wait` 會持續輪詢，直到所有進行中的對話完成為止，沒有硬性逾時；按下 Ctrl + C 在等待期間取消重新啟動。重新啟動 完成後，已開啟且已連接的終端機會自動重新連接到新的伺服器執行個體。

請留意以下伺服器詳細資訊：

- **無閒置自動停止：** 伺服器會持續執行，直到您執行 `agy server stop`. 在 Windows 上， `stop` 會立即終止伺服器程序， 而非傳送正常關閉訊號。
- **額外目錄（`--add-dir`):** 自動從下列位置啟動伺服器 `agy agentview` 或 `sharedServer: "auto-start"` 不轉送 `--add-dir` 進入背景伺服器。傳入 `--add-dir` 之前 `server` （例如， `agy --add-dir ../shared server start`) 以註冊共用目錄.
- **Daemon 檔案：** 伺服器儲存其探索檔案（`cli-server.json`), 鎖定檔 (`cli-server.lock`), 和記錄檔 (`cli-server.log`) 位於 `~/.gemini/antigravity-cli/daemon/` (macOS 和 Linux 上僅限擁有者的權限).

#### 更新運作中的伺服器

標題為「更新執行中的伺服器」的章節

更新 Antigravity CLI（例如使用 `agy update`) 不會 自動重新啟動執行中的共用伺服器, 因此進行中的工作保持安全:

- **相容的更新：** 新的 CLI 工作階段仍會連接並印出警告 （也會由以下項目顯示 `agy server status`). 過時的伺服器執行 3 天或更久後, Agent View 會在頁尾上方顯示一行更新通知 (7 天後升級為警告). 按下 x (或點選 `×`) 以在該工作階段中關閉通知, 並執行 `agy server restart --wait` 當您準備好升級時。
- **不相容的通訊協定版本：** CLI 拒絕附加並提示您 執行 `agy server restart` （或傳入 `--no-server` 以獨立模式執行）。

### 遠端控制整合

標題為「遠端控制整合」的章節

若你已執行常駐的 [遠端控制](/docs/remote-control?tab=cli) 常駐程式（`agy remote-control start`), 它同時也是你的共用本機 CLI 伺服器 (`Mode: remote-control` 於 `agy server status`). 啟動 `agy agentview`, `agy --server`，或 `agy` 與 `sharedServer` 設為 `"attach"` 或 `"auto-start"` 連接到該常駐程式，而不是啟動第二個伺服器。

由於 Remote Control 會管理該程序及其通道， `agy server stop` 和 `agy server restart` 拒絕停止它。使用下列項目管理它 `agy remote-control` 改為：

```
agy remote-control stop && agy remote-control start
```

請留意另外兩種互動方式：

- **在下列之後啟動遠端控制 `agy server`:** 若本機 `agy server` 已持有 `cli-server.lock`, `agy remote-control start` 不會取代它 作為共用伺服器。執行 `agy server stop` 先執行，讓 Remote Control 同時提供 遠端與本機 CLI 工作階段服務。
- **Session-scoped `/remote-control`:** 當終端機連接到任何 共用伺服器時，該 `/remote-control` 斜線指令已停用。

## 遠端代理工作階段

標題為「遠端代理工作階段」的章節

若要監控並分類處理雲端 [遠端代理](/docs/remote-agents?tab=cli) Agent View 中的對話，傳入 `--remote-agent`:

```
agy agentview --remote-agent
```

你也可以使用以下方式開啟 Agent View Option + [ （macOS）或 Alt + [ (Windows 和 Linux) 位於任何 `agy --remote-agent` session.

使用雲端工作階段時，請留意以下差異：

- **僅限雲端的清單：** A `--remote-agent` 工作階段會連接到您的遠端 對話（顯示 `● remote` 標頭中的徽章），且不連接到 本機共用伺服器。啟動 `agy agentview` 無 `--remote-agent` 以 檢視本機工作階段。
- **未讀行為：** 為避免大量湧入 **未讀** 搭配較舊的遠端記錄時， 您尚未在此 CLI 中開啟或看過其執行的雲端對話會以 已讀狀態開始。它們會移至 **未讀** 當它們在您已檢視或 看過它們在此執行後完成新工作時，或當您使用下列項目將它們標記為未讀時 u.
- **摘要重新整理速率：** 當摘要 Dock 在運作中的雲端 對話上開啟時，它每 10 秒重新整理一次（本機對話則為每 2 秒）。
- **已同步的釘選與封存：** 釘選與封存會與 Antigravity App 及網頁版保持同步。

## 設定

「設定」章節

在下列位置設定 Agent View 與共用伺服器預設值 `/settings` （別名 `/config`）或在 `~/.gemini/antigravity-cli/settings.json`:

| 設定與金鑰 | 類型 | 預設 | 描述 |
| --- | --- | --- | --- |
| **啟動時開啟 Agent View** (`agentViewOnStart`) | boolean | `false` | 開啟裸互動式 `agy` 直接在 Agent View 中啟動（於下次啟動時生效）。以以下方式啟動 `-c`, `-r`, `--conversation`, `--resume`, `-i`，或 `--remote-control` 保持單一對話檢視； `--remote-agent` 開啟 Agent View，而不啟動本機共用伺服器。 |
| **共用伺服器** (`sharedServer`) | 字串 | `"off"` | 本地互動式工作階段的預設共用伺服器行為： `"off"`, `"attach"`，或 `"auto-start"` (於下次啟動時生效; 隱藏於 `--remote-agent` 工作階段）。 |
| **渲染模式** (`altScreenMode`) | 字串 | `"default"` | `"default"` 會以內嵌方式呈現單一聊天，並在 Agent View 開啟時使用全螢幕模式； `"always"` 在所有地方使用全螢幕模式。 |
| **選取時複製** (`copyOnSelect`) | boolean | `true` | 在全螢幕模式中，當您放開滑鼠拖曳時，將文字複製到剪貼簿。 |
| **通知** (`notifications`) | boolean | `false` | 當工作階段需要輸入或在未聚焦時完成，會響起終端機鈴聲並顯示桌面通知。 |
| **色彩配置** (`colorScheme`) | 字串 | `"terminal"` | 設定 Agent View 與單一對話檢視共用的色彩配置。請參閱 [自訂主題](/docs/themes?tab=cli). |

範例 `~/.gemini/antigravity-cli/settings.json` 會啟動單獨的 `agy` Agent View 中的工作階段、連接單一對話啟動（例如 `agy -c` 或 `agy -i`) 連接至執行中的共用伺服器, 並啟用通知:

```
{
  "$schema": "https://antigravity.google/schemas/v1/settings.json",
  "agentViewOnStart": true,
  "sharedServer": "attach",
  "notifications": true
}
```

CLI 設定鍵的完整清單，請參閱 [CLI 設定](/docs/settings?tab=cli).

## 鍵盤快速鍵

「鍵盤快速鍵」章節

在 macOS 上， Alt 快速鍵使用 Option 金鑰（設定 `AGY_CLI_MAC_OPTION_AS_ALT=0` 停用自動將 Option 視為 Alt 的 正規化）。在不支援 Kitty 鍵盤通訊協定的終端機中，如果 Option + [ 輸入彎引號（`“`) 不要逐步切換 版面配置, 請開啟 **將 Option 鍵作為 Meta 鍵** （或 **Option 作為 Alt**) 在你的 終端機設定中, 或重新對應 `agent_view.focus_left` 和 `agent_view.focus_right` 於 `keybindings.json`. 當對話窗格具有 焦點時，按鍵會如單一對話檢視般傳送至對話。

**版面快捷鍵** 在 CLI 中隨處工作：

| 動作 | 預設按鍵 | `keybindings.json` 金鑰 |
| --- | --- | --- |
| 向左步進一個版面配置 / 開啟 Agent View | Alt + [ / Alt + ← | `agent_view.focus_left` |
| 向右步進一個版面配置 | Alt + ] / Alt + → | `agent_view.focus_right` |
| 直接跳至僅清單版面 | *(未綁定)* | `agent_view.only` |
| 直接跳至僅對話版面 | *(未綁定)* | `agent_view.conversation_only` |

**清單快捷鍵** 在對話清單處於焦點狀態時適用：

| 動作 | 預設按鍵 | `keybindings.json` 金鑰 |
| --- | --- | --- |
| 游標上移 | ↑ / k | `agent_view.up` (重新對應 `"k"`; ↑ 使用 `navigation.up`) |
| 游標下移 | ↓ / j | `agent_view.down` (重新對應 `"j"`; ↓ 使用 `navigation.down`) |
| 上／下移動一頁 | PgUp / PgDn | `navigation.page_up`, `navigation.page_down` |
| 上／下移動半頁 | Shift + ↑ / Shift + ↓ | `navigation.half_page_up`, `navigation.half_page_down` |
| 跳至第一列 | g | `agent_view.top` |
| 跳至最後一列 | Shift + G | `agent_view.bottom` |
| 上一節 | [ / { / Shift + Tab | `agent_view.prev_section` |
| 下一區段 | ] / } / Tab | `agent_view.next_section` |
| 摺疊 / 展開區段 | ← / → | `navigation.left`, `navigation.right` |
| 開啟列、切換標題、切換 **顯示更多**、或載入較舊的 | Enter | `cli.enter` |
| 開啟、放大或關閉摘要 dock | Space | `agent_view.digest` |
| 允許一次 dock 核准 | 1 | *(無法重新對應)* |
| 拒絕停駐的核准（可選擇填寫原因） | 2 | *(無法重新對應)* |
| 在窗格中開始新對話 | n | `agent_view.new` |
| 釘選或取消釘選對話 | p | `agent_view.pin` |
| 將閒置對話標示為未讀或已讀 | u | `agent_view.unread` |
| 停止執行中或等待中的對話 | s | `agent_view.stop` |
| 重新命名對話 | F2 | `item.rename` |
| 封存或還原對話 | F3 | `agent_view.archive` |
| 復原上次封存 | z | `agent_view.undo` |
| 刪除對話 | F4 | `item.delete` |
| 關閉共用伺服器更新通知 | x | `agent_view.dismiss_notice` |
| 開啟搜尋列 | / | `agent_view.search` |
| 顯示即時快捷鍵清單 | ? | `agent_view.help` |
| 清除搜尋，或返回對話 | Esc | `cli.escape` |

### 重新對應快捷鍵

標題為「重新對應快捷鍵」的章節

若要覆寫或綁定 Agent View 動作，請將其動作名稱加入 `~/.gemini/antigravity-cli/keybindings.json`. 預設 `agent_view.*` 綁定 不會自動寫入檔案；只儲存你新增的項目。 將動作設為 `[]` 解除其繫結：

```
{
  "agent_view.digest": ["q"],
  "agent_view.only": ["alt+shift+left"],
  "agent_view.conversation_only": ["alt+shift+right"]
}
```

自訂 Agent View 按鍵時，請記住以下規則：

- **清單按鍵僅適用於清單範圍：** `agent_view.*` 清單動作只會取代 該動作的清單預設按鍵，不會影響在 聊天窗格中輸入。它們不能重複使用 Agent View 已使用的版面配置快速鍵或全域導覽按鍵。
- **版面按鍵無法輸入文字：** 由於版面配置動作會在提示詞\n或清單看到該按鍵之前執行，CLI 會忽略綁定至一般可列印字元\n或 `space` (單獨或搭配 `shift`), 以及已綁定至 未移動清單動作的按鍵.
- **核准按鍵為固定：** 1 和 2 無法重新對應。 按下 ? 隨時在清單中查看您目前的繫結。

## 疑難排解

「疑難排解」章節

| 症狀 | 原因 | 解析度 |
| --- | --- | --- |
| Option + [ 類型 `“` 在 macOS 上，而非開啟 Agent View | 你的終端機未使用 Kitty 鍵盤協定，也未傳送 Option 作為 Meta/Alt。 | 開啟 **將 Option 鍵作為 Meta 鍵** （或 **Option 作為 Alt**) 在你的終端機設定中, 或 [重新對應 `agent_view.focus_left` 和 `agent_view.focus_right`](#remap-shortcuts). |
| `flags provided but not defined` 供 `--no-server` 或 `--server` | 在以下項目之後傳入了全域旗標 `agentview`. | 將全域旗標放在子指令之前： `agy --no-server agentview`. |
| `no shared CLI server is running` | 你執行了 `agy --server` 當沒有共用伺服器或 Remote Control 精靈在執行時。 | 執行 `agy server start` （或 `agy remote-control start`), 或啟動並使用 `agy agentview` 自動啟動一個。 |
| `shared CLI server requires saved CLI credentials` | 未儲存有效的 OAuth 工作階段，或你的憑證已過期。 | 執行 `agy login` 登入，然後重試 `agy server start` 或 `agy agentview`. |
| `Status: unreachable` 於 `agy server status` | 程序持有 `cli-server.lock` 但未回應健康檢查。 | 執行 `agy server restart --force` (或檢查 `~/.gemini/antigravity-cli/daemon/cli-server.log`). 如果由 Remote Control 管理, 請執行 `agy remote-control stop && agy remote-control start`. |
| `shared server (pid <pid>) is managed by remote-control` | 你執行了 `agy server stop` 或 `agy server restart` 對抗 Remote Control 常駐程式。 | 使用 `agy remote-control stop` 和 `agy remote-control start` 讓您不會遺失 Remote Control 通道。 |
| 列顯示 `○` 和 `open in another terminal` | 該對話正在另一個獨立 CLI 程序中進行。 | 在所屬終端機中與它互動，或關閉該工作階段，並讓兩個終端機都連向共用伺服器（`agy agentview` 或 `agy --server`). |
| 1 和 2 不要在摘要 Dock 中回應 | 該請求被截斷、是檔案編輯或問題、仍處於 400 ms 啟動延遲中，或已被回答。 | 按下 Space 再次以展開 Dock，讓完整指令放得下，在按下前稍作停頓，或按下 Enter 在對話窗格中回答。 |
| `--server is only supported for interactive local sessions` | `--server` 已與下列項目合併 `-p`, `--remote-agent`, `--remote-control`, `GEMINI_API_KEY`, 或 Application Default Credentials. | 省略 `--server` 以預設模式執行該工作階段。 |

## 後續步驟

「後續步驟」章節

探索相關的 Antigravity CLI 指南：

- **[管理對話](/docs/cli/conversations)**: 分叉、倒轉、壓縮， 並清理已儲存的 CLI 對話。
- **[Web UI（`--hub`)](/docs/cli/hub/)**: 在以下位置的 瀏覽器中開啟 Antigravity 的視覺化工作區 `localhost` 或透過 `ssh -L` 而非終端機 UI。
- **[CLI 指令](/docs/cli/reference)**: 檢閱每個斜線指令、旗標、 子指令、預設按鍵繫結與 `settings.json` 鍵。
- **[CLI 設定](/docs/settings?tab=cli)**: 設定渲染模式、 通知、權限與 JSON Schema 驗證。
- **[遠端控制](/docs/remote-control?tab=cli)**: 讓常駐 daemon 可從任何瀏覽器連接，與您的本機 CLI 工作階段並行。
- **[遠端代理](/docs/remote-agents?tab=cli)**: 在 Google 管理的雲端環境中執行對話，並使用以下方式監控 `--remote-agent`.

上一個
管理對話

下一步
執行模式

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
