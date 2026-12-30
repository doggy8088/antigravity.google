規則
應用程式
Antigravity 應用程式
功能
規則 Antigravity App 功能
Antigravity 應用程式
Antigravity CLI
網頁
IDE 擴充功能
Antigravity IDE
適用於：
Antigravity 應用程式
應用程式
Antigravity CLI
CLI
網頁
IDE
# 規則

「規則」章節

規則是持久指令、編碼標準與架構 限制，Antigravity 會自動從你的檔案系統探索，並在各工作階段中 注入代理的上下文。請為程式碼庫中永遠成立的限制與不變條件撰寫規則；若要比較規則與 [技能](/docs/skills) （多步驟工作流程）與 [掛鉤](/docs/hooks) （自動化 shell 檢查），請參閱 [擴充 Antigravity](/docs/learn/extending-antigravity/).

## 新增你的第一條規則

章節標題為「新增你的第一條規則」

從以下開始 `AGENTS.md` 適用於套用至每輪的全專案慣例，或 在以下位置建立檔案 `.agents/rules/` 當您希望規則僅針對 符合的檔案或任務啟用時。

### 一律啟用的工作區規則（`AGENTS.md`)

章節標題為「永遠啟用的工作區規則（AGENTS.md）」

建立 `AGENTS.md` 在你的工作區根目錄——不需要 frontmatter：

```
# Workspace rules

- Always use `zod` to validate external inputs and API payloads.
- Never import `internal/` modules across top-level packages.
- Run unit tests before finalizing code edits.
```

### 限定範圍規則（`.agents/rules/*.md`)

章節標題為「限定範圍規則（.agents/rules/*.md）」

若只在代理處理特定檔案時載入規則，請在以下位置建立 Markdown 檔案 `.agents/rules/` 包含宣告了以下內容的 YAML frontmatter `trigger`:

```
---
trigger: glob
globs: "*.ts, *.tsx"
description: "TypeScript coding conventions and type-safety requirements."
---

# TypeScript rules

- Avoid `any`; use `unknown` and narrow types with type guards.
- Export explicit return types on public module functions.
```

Antigravity 會自動探索這兩個檔案，並將符合的規則注入 代理的上下文。

## 規則的儲存位置

「規則的儲存位置」章節

Antigravity 會探索你的工作區與全域設定中的規則。 規則為 **累積**，而非取代式：Antigravity 會將找到的每條規則 合併至代理的上下文。

### 目錄範圍規則

「目錄範圍規則」章節

放置 `AGENTS.md`, `GEMINI.md`，或 `.agents/rules/` 目錄，位於你的 工作區資料夾及直至儲存庫根目錄的任何父資料夾中。Antigravity 從每一層載入規則：

- `<dir>/AGENTS.md` 或 `<dir>/GEMINI.md` *（一律啟用，無需 frontmatter）*
- `<dir>/.agents/AGENTS.md` 或 `<dir>/.agents/GEMINI.md` *（一律啟用，無需 frontmatter）*
- `<dir>/.agents/rules/*.md` *（需要 YAML frontmatter；舊版 `<dir>/.agent/rules/*.md` 亦支援）*

Antigravity 不會從工作區資料夾下方的子資料夾載入規則，即使 代理在該處讀取或編輯檔案。完整遍歷規則請參閱 [自訂項目探索](/docs/customization-discovery#workspace-folders-and-parent-directories).

### 全域規則

「全域規則」章節

全域規則適用於您工作站上的所有專案：

- **獨立全域檔案** （無需 frontmatter，一律啟用）： `~/.gemini/AGENTS.md`, `~/.gemini/GEMINI.md`, `~/.gemini/config/AGENTS.md`，或 `~/.gemini/config/GEMINI.md`
- **模組化全域規則** （需要 YAML frontmatter）： `~/.gemini/config/rules/*.md`

## 依介面管理規則

章節標題為「依介面管理規則」

選取你的介面，查看如何檢視或建立規則及任何 介面專屬路徑：

[Antigravity 應用程式應用程式](#tab-panel-470)[Antigravity CLICLI](#tab-panel-471)[Antigravity IDE & 擴充功能IDE](#tab-panel-472)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1)直接在磁碟上建立或編輯規則檔案，或在 Antigravity App 中檢查已載入的規則： 按一下 **外掛程式** 在左側邊欄中開啟 **已安裝** 分頁。 展開 **技能 & 規則**，然後將清單篩選為 **規則**. 若要查看專案範圍規則，請開啟 **設定**，選取下列項目中的專案 **專案**，然後捲動到 **自訂項目**. Antigravity App 會載入上述列出的所有目錄範圍與全域位置。Antigravity CLI[「Antigravity CLI」章節](#sr-tab-2)Antigravity CLI 會在 提示詞展開期間評估目錄範圍、全域與外掛程式規則： **工作區與目錄規則**：自你啟動的資料夾解析 `agy` 直到儲存庫根目錄。 **全域規則**：載入上述列出的所有獨立與模組化全域位置。 **外掛程式規則**：自動啟用封裝於已安裝外掛程式中的規則 [外掛](/docs/plugins) 下方 `~/.gemini/config/plugins/<plugin-folder>/rules/`. Antigravity IDE & 擴充功能[「Antigravity IDE」章節 & 擴充功能」](#sr-tab-3)從代理側邊面板建立或管理規則： 按一下 **…** 選單，位於代理側邊面板頂部。 選取 **自訂項目**，然後開啟 **規則** 分頁。 按一下 **+ 全域** 適用於全工作站規則或 **+ 工作區** 適用於專案專屬規則。 Antigravity IDE 與擴充功能會載入目錄範圍工作區規則，加上來自以下位置的全域 規則 `~/.gemini/AGENTS.md`, `~/.gemini/GEMINI.md`，與 `~/.gemini/config/rules/*.md`.

## YAML 前置資料與啟用模式

「YAML 前置資訊與啟用模式」章節

Frontmatter 需求取決於檔案類型：

- **`AGENTS.md` 和 `GEMINI.md` 不需要 frontmatter。** Antigravity 會使 這些獨立檔案持續啟用（`always_on`）。你可選擇 在開頭加入附 `description` （或 `summary` 作為後備） 因此 Antigravity 顯示簡潔摘要，並在規則於 20,000 個權杖規則預算下被降級時將其用作後備上下文。缺少或格式錯誤的 frontmatter 會開放失敗（fail open），且不修改規則內容。
- **每個 `.md` 檔案內部 `rules/` 必須以 YAML frontmatter 開頭** 該 宣告了有效的 `trigger`.

### 支援的前置資訊鍵

「支援的前置資訊鍵」章節

在以下項目中的規則 `.agents/rules/` 支援這些 YAML frontmatter 欄位：

```
---
trigger: model_decision       # Required: always_on | model_decision | glob | manual
description: "..."            # Required for model_decision; recommended for all rules
globs: "*.ts, *.tsx"          # Required for glob (singular `glob:` is also accepted)
---
```

| 欄位 | 類型 | 必要 | 描述 |
| --- | --- | --- | --- |
| `trigger` | `string` | **是** | 控制規則啟動的方式與時機： `model_decision`, `always_on`, `glob`，或 `manual`. |
| `description` | `string` | **必要** 供 `model_decision` | 規則適用時機的簡潔摘要。Antigravity 會將此摘要注入提示詞索引，以供 `model_decision` 規則，並在以下情況下將其用作備援內容： `always_on` 規則超過 token 預算。 |
| `globs` *（或 `glob`)* | `string` | **必要** 供 `glob` | 以逗號分隔的檔案 glob 模式（例如， `"*.py, *_test.py"`）。包裝以…開頭的模式 `*` 加上引號，使 YAML 不會將 `*` 作為別名錨點。 |

### 啟用模式

「啟用模式」章節

設定 `trigger` 以控制 Antigravity 何時將規則載入內容：

| 模式 | 載入時 | 適用於 |
| --- | --- | --- |
| `model_decision` | 僅注入路徑與 `description` 預先（漸進式揭露）；當您的任務符合時，代理會讀取完整規則。 | 不應在無關任務上消耗權杖的詳細領域指南。 |
| `always_on` | 在每一輪將完整內容注入系統提示詞。 | 通用限制（優先 `AGENTS.md` 當您不需要 frontmatter 時）。 |
| `glob` | 當代理與符合以下任一模式的檔案互動時自動啟用 `globs`. | 語言、架構或目錄專屬慣例。 |
| `manual` | 永不自動載入；僅在您執行下列項目時新增 [`@`-提及它](/docs/at-mentions)。Antigravity CLI 不支援。 | 發佈檢查清單、稽核評分準則與依需求審查標準。 |

**範例： `model_decision` 規則**

```
---
trigger: model_decision
description: "Apply these guidelines whenever writing or reviewing database migrations or SQL schema changes."
---

# Database migration rules

1. Never drop or rename a column in a single deployment; use an expand-and-contract migration.
2. Always add `CONCURRENTLY` when creating indexes on existing tables in PostgreSQL.
```

**範例： `glob` 規則**

```
---
trigger: glob
globs: "*.proto, **/*.pb.go"
description: "Protobuf schema design and backward-compatibility rules."
---

# Protobuf conventions

- Never reuse a deleted field number; always mark both the field number and name as `reserved`.
```

## 進階設定與限制

章節標題為「進階設定與限制」

### 檔案包含

「檔案包含」章節

在任何規則檔案中（`AGENTS.md`, `GEMINI.md`，或 `.agents/rules/*.md`），你 可用兩種方式參照外部檔案 `@` 語法：

- **`@[label](path)`** （內嵌內容）：將目標檔案內容 直接拼接至規則中，在提示詞評估與大小限制檢查之前。 相對路徑自包含規則檔案的目錄解析，且 `~/` 展開為你的家目錄。若包含的檔案含有 YAML frontmatter，Antigravity 會移除它，只包含 Markdown 本體。
- **`@filename`** （標準路徑參照）：不內嵌檔案內容。 解析路徑（相對於規則檔案、工作區相對路徑或絕對路徑） 並將其改寫為標準絕對工作區路徑（`@/workspace/path`）使 代理取得明確的檔案指標。

```
Follow our shared API design standards:
@[API Design Standards](../docs/api-standards.md)

When updating database models, check @src/db/schema.ts first.
```

### 跨專案分享規則

章節標題為「跨專案分享規則」

若要分享儲存在下列項目之外的規則 `.agents/rules/` 或納入巢狀子目錄 同時保留 YAML frontmatter 與觸發條件，請建立 `.agents/rules.json`:

```
{
  "inherits": [
    { "path": "../shared-config/.agents/rules.json" }
  ],
  "entries": [
    {
      "path": "../shared-rules",
      "exclude": ["deprecated_rules.md", "draft_rules.md"]
    },
    {
      "path": ".agents/rules",
      "include_only": ["frontend/react.md"]
    }
  ]
}
```

中的目錄項目 `rules.json` 使用與以下項目相同的一層掃描深度 `.agents/rules/`，因此請將巢狀檔案列在 `include_only`。以 `~` 或 `~/` (`~\` 在 Windows 上）會展開為您的主目錄。

若要跨所有專案載入共用規則，請建立 `~/.gemini/config/rules.json`。 若要從共用儲存庫載入每位使用者的規則，請設定 `personal_customization_dir` 於 `.gemini/config.json` 在儲存庫根目錄 附 `{user}` 佔位符。請參閱 [自訂項目探索](/docs/customization-discovery#discovery-manifests) 和 [共用儲存庫中的個人資料夾](/docs/customization-discovery#personal-folders-in-a-shared-repository).

### 大小限制與權杖預算

「大小限制與符記預算」章節

為防止規則耗盡內容視窗，Antigravity 強制執行兩項限制：

| 上限 | 門檻 | 超出時的行為 |
| --- | --- | --- |
| **每檔案限制** | 24 KB (`24,000` 位元組） | Antigravity 會截斷任何超過 24,000 位元組的單一規則檔案（在展開下列項目後測量 `@[label](path)` 包含）。 |
| **規則總預算** | 20,000 個權杖 | 所有啟用的全域與 `always_on` 規則共用 20,000 個權杖的預算，與自訂預算（技能與 MCP 等外掛程式）分開計算。超出時，Antigravity 會將最大的規則檔案從內嵌文字降級為輕量指標（`- <path>: <description>`）使代理可按需讀取它們。 |

## 後續步驟

「後續步驟」章節

- [擴充 Antigravity](/docs/learn/extending-antigravity/)：在 規則、技能、掛鉤、MCP 伺服器與外掛程式之間選擇。
- [提示與指示](/docs/learn/prompting)：了解工作區 規則、可重用技能與回合提示詞如何分層運作。
- [代理技能](/docs/skills)：封裝按需載入的多步驟程序。
- [自訂項目探索](/docs/customization-discovery)：檢閱一層 掃描深度、探索清單（`rules.json`），與每位使用者的儲存庫 資料夾。
- [自訂指令（`/agy-customizations`)](/docs/commands/agy-customizations)： 在聊天中載入內建自訂指南，以建立規則或排除其故障。
- [Learn 指令（`/learn`)](/docs/commands/learn)：將工作階段修正 轉換為持久規則與技能。

上一個
子代理

下一步
生命週期掛鉤

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
