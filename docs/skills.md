代理技能
應用程式
Antigravity 應用程式
功能
代理技能 Antigravity 應用程式功能
Antigravity 應用程式
Antigravity Mobile
Antigravity CLI
網頁
IDE 擴充功能
Antigravity IDE
適用於：
Antigravity 應用程式
應用程式
Antigravity Mobile
行動裝置
Antigravity CLI
CLI
網頁
IDE
# 代理技能

「代理技能」章節

技能是 [開放標準](https://agentskills.io/home) 用來擴充代理 功能。技能是包含 的資料夾 `SKILL.md` 檔案含代理在處理特定任務時可遵循的 指示。

Antigravity 每一輪都會讀取每項技能的名稱與說明，僅在任務符合或您執行下列項目時，才載入 完整指示 `/<skill-name>`。 在技能與 [規則](/docs/rules)，或 [MCP 伺服器](/docs/mcp)？ 在 [擴充 Antigravity](/docs/learn/extending-antigravity/).

## 建立您的第一項技能

章節標題為「建立你的第一個技能」

將工作區技能放入 `.agents/skills/` 以提交並與團隊分享，或 將個人技能放在 `~/.gemini/config/skills/` 以跨所有專案使用。

1. 為技能建立資料夾： `mkdir -p .agents/skills/code-review`
2. 建立 `.agents/skills/code-review/SKILL.md` 包含 YAML frontmatter 與任務 指示： `---
name: code-review
description: Reviews code changes for bugs, style issues, and best practices. Use when reviewing pull requests or checking code quality.
---

# Code review

When reviewing code, follow these steps:

1. **Correctness**: Verify that the code satisfies specifications.
2. **Edge cases**: Check error handling and boundary conditions.
3. **Style**: Match project naming and architectural patterns.
4. **Performance**: Identify bottlenecks or inefficiencies.`
3. 請 Antigravity 審查您的變更，讓它自動啟用技能， 或輸入 `/code-review` 在提示詞框中，以直接呼叫它。

Antigravity 以 **漸進式揭露**：它只會看到每項 技能的 `name` 和 `description` 在每一輪都會讀取完整的 `SKILL.md` 當 任務符合時（或當您提及或叫用該技能時），然後遵循 指示。

## 技能的存放位置

章節標題為「技能的存放位置」

Antigravity 從工作區資料夾、個人資料夾與已安裝 外掛程式載入技能：

| 範圍 | 位置 | 行為 |
| --- | --- | --- |
| **工作區** | `<workspace-root>/.agents/skills/<skill-folder>/` | 限定於單一專案，且可在版本控制中分享。Antigravity 也會檢查 `.agents/skills/` 在直至儲存庫根目錄的父資料夾中（包括 `.git` 與非同地 `.jj` 儲存庫），並保持與以下項目的向後相容性 `.agent/skills/`. |
| **個人（所有工作區）** | `~/.gemini/config/skills/<skill-folder>/` | 可在 Antigravity App、CLI 與 IDE 的所有專案中使用。優先於 `~/.agents/skills/` 當名稱符合時。 |
| **個人（跨工具）** | `~/.agents/skills/<skill-folder>/` | 跨所有工作區載入的跨工具 Agent Skills 位置。 |
| **外掛程式** | `~/.gemini/config/plugins/<plugin-folder>/skills/` | 封裝於已安裝的 [外掛](/docs/plugins). |

Antigravity 會掃描 `skills/` 只有一層深，因此請將每個技能資料夾直接 放在 `skills/`。具版本目錄（`<package>/<version>/SKILL.md`，其中 `<version>` 是 SemVer 目錄名稱，如 `1.0.0` 或 `v2.1.0`）解析 `stable` 若有定義則為頻道，否則為最高 SemVer 版本。

若要從其他目錄或更深的子資料夾載入技能，請在以下位置登記 `.agents/skills.json` （工作區）或 `~/.gemini/config/skills.json` （全域）， 支援開頭的 `~` 和 `~/` (`~\` 在 Windows 上）家目錄展開。 共用儲存庫也可以設定 `personal_customization_dir` 於 `.gemini/config.json` 在儲存庫根目錄（附 `{user}` 佔位符）以 從儲存庫資料夾載入每位使用者的技能。請參閱 [自訂項目探索](/docs/customization-discovery#discovery-manifests) 或 執行 [`/agy-customizations`](/docs/commands/agy-customizations) 以了解 manifest 語法與優先順序規則。

## 依介面呼叫與管理技能

章節標題為「依介面呼叫與管理技能」

[Antigravity 應用程式應用程式](#tab-panel-488)[Antigravity CLICLI](#tab-panel-489)[Antigravity IDEIDE](#tab-panel-490)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1)在 Antigravity App 中呼叫與檢查技能[章節標題為「在 Antigravity App 中呼叫與檢視技能」](#invoke-and-inspect-skills-in-the-antigravity-app) **自動啟用**：Antigravity 會根據 你的提示詞讀取並遵循符合的技能。 **手動斜線指令**：輸入 `/<skill-name>` 在訊息框中，以明確呼叫 技能。 **技能標籤**：已叫用與參照的技能會以可點選標籤出現在 對話中。將滑鼠停留在標籤上可預覽技能名稱與 說明，或點選標籤以開啟 `SKILL.md` 直接執行。 **管理技能**: 開啟 **外掛程式** > **技能** 以檢視並上傳個人 技能。 Antigravity CLI[「Antigravity CLI」章節](#sr-tab-2)斜線指令與即時重新載入[章節標題為「斜線指令與即時重新載入」](#slash-commands-and-live-reload)除非技能設定 `disable-slash-command: true`，CLI 會自動將 其轉換為 `/<skill-name>` 互動式 TUI 內的斜線指令（例如， `deploy-staging` 變為 `/deploy-staging`).在 CLI 執行期間新增、編輯或移除技能後，執行 `/skills reload` 以從磁碟重新載入，無需重新啟動工作階段（CLI 會列印新增、更新與移除技能的摘要），或開始新的 對話。額外的 CLI 路徑與外掛程式套件[章節標題為「額外 CLI 路徑與外掛程式封裝」](#extra-cli-paths-and-plugin-bundles)Antigravity CLI 完整支援本機與全域代理技能： 除了上述共用路徑外，CLI 還會讀取 `~/.gemini/antigravity-cli/skills/` 和 `~/.gemini/skills/`，Antigravity App 不會讀取此項。請參閱 [自訂項目探索](/docs/customization-discovery?tab=cli#discovery-manifests) 適用於 CLI manifest 優先順序。 若要從終端機列出或安裝外掛程式封裝的技能，請使用 `agy plugin`: `# List installed plugins (pass --json to include bundled skill names and paths)
agy plugin list
agy plugin list --json

# Install a plugin from the official marketplace (defaults to @antigravity-plugins-official)
agy plugin install <plugin-name>

# Install a skill bundle from a GitHub URL or local plugin path
agy plugin install https://github.com/<owner>/<repo>
agy plugin install ./my-skills-plugin`Antigravity IDE[「Antigravity IDE」章節](#sr-tab-3)Antigravity IDE 中的技能[章節標題為「Antigravity IDE 中的技能」](#skills-in-the-antigravity-ide)獨立的 Antigravity IDE 從以下位置載入工作區技能 `<workspace-root>/.agents/skills/<skill-folder>/` 以及來自以下位置的個人技能 `~/.gemini/config/skills/<skill-folder>/` （舊版 `~/.gemini/antigravity/skills/` 也受支援）。從下列項目檢查作用中的技能 **自訂項目** 選單，位於代理側邊面板中。

開啟 **Antigravity Mobile** (Android、iOS 和 iPadOS) 和 **Antigravity Web**， 在你的 Remote Agents 環境中設定的技能（儲存庫 `.agents/skills/`，已上傳的個人技能，與已連線的 [外掛](/docs/plugins/?tab=mobile)）或在已配對的 [遠端控制](/docs/remote-control/?tab=mobile) 電腦自動載入。 輸入 `/` 在編輯區中手動呼叫技能。撰寫或編輯 `SKILL.md` 桌面 App、CLI 或 IDE 上的檔案；請參閱 [行動工作流程與 UI](/docs/mobile/workflows/).

## 資訊清單格式（`SKILL.md`)

「資訊清單格式（SKILL.md）」章節

每個 `SKILL.md` 檔案以定義其識別碼與 觸發條件的 YAML frontmatter 開頭，後接 Markdown 指示：

| 欄位 | 必要 | 描述 |
| --- | --- | --- |
| `name` | 否 | 技能的唯一識別碼（小寫，空格以連字號取代）。省略時預設為資料夾名稱。 |
| `description` | 是 | 技能功能與使用時機的摘要。Antigravity 每輪都會讀取這段文字，以決定是否啟用技能。 |
| `disable-slash-command` | 否 | Boolean（預設 `false`）。當 `true`時，會將技能從 `/` 斜線指令選單中隱藏，並停用 `/<skill-name>` 呼叫，同時保持自動探索啟用。 |

### 撰寫能準確觸發的描述

章節標題為「撰寫能準確觸發的描述」

寫入 `description` 以第三人稱並附具體工作關鍵字（例如 `"Generates unit tests for Python code using pytest conventions."`).

多個技能共用詞彙時，新增明確的 **負面觸發條件** (`"Don't use for..."` 或 `"Don't trigger when..."`）以防止過度觸發， 並導向正確的替代方案：

```
---
name: database-migrations
description: >-
  Creates, validates, and applies PostgreSQL schema migrations using Prisma.
  Use when adding tables, altering columns, or writing migration scripts.
  Don't use for ad-hoc read queries, seed data, or ORM query debugging
  (use the database-query skill instead).
---
```

撰寫技能時遵循下列準則：

- **讓每項技能保持專注**：建立各自單一用途的技能，而非 將不相關的工作流程合併至一項技能 `SKILL.md`.
- **指出外觀相似的任務**：指出不應觸發 技能的相鄰工作流程，在括號中列出正確替代方案，並將排除條件限於 一句簡潔敘述。
- **包含決策樹**：對於多路徑工作流程，請新增簡短的決策 區段，使代理選取正確分支。

### 封裝指令碼與參照檔案

章節標題為「封裝指令碼與參照檔案」

技能資料夾可包含隨附支援檔案，位於 `SKILL.md`:

```
my-skill/
├── SKILL.md       # Required skill instructions and metadata
├── references/    # Optional detailed docs loaded on demand
├── scripts/       # Optional executable scripts
├── examples/      # Optional reference implementations
└── resources/     # Optional templates, schemas, or data files
```

- **將指令碼作為黑箱使用**：指示代理在以下位置執行指令碼 `scripts/` 與 `--help` 先進行，而不讀取其完整原始碼。
- **連結參照一層深度**：將 API 表格、結構描述或長範例移至 `references/` 並從以下位置連結至每個檔案 `SKILL.md` 附有簡短備註，說明 何時讀取。

## 代理如何使用技能

「代理使用技能的方式」章節

技能遵循 **漸進式揭露** 模式：

1. **探索**: 在每個回合，代理都會看到可用技能的清單，包含 其名稱與說明。
2. **啟用**：若技能看似與您的任務相關，代理會讀取 完整的 `SKILL.md` 內容。
3. **執行**：代理在處理 您的任務時會遵循技能的指示。

您不需要明確告訴代理使用技能——它會根據情境自行決定。不過，若您想確保使用某個技能，可以直接提及該技能的名稱。

## 大小限制與權杖預算

「大小限制與符記預算」章節

為了讓上下文視窗保持靈敏並確保技能一次載入， Antigravity 除了 [Agent Skills 規格](https://agentskills.io/specification) 指南：

| 上限 | 門檻 | 行為 |
| --- | --- | --- |
| **每次讀取的檔案上限** | 800 行或 45 KiB（`46,080` 位元組） | 代理隨需啟用技能時（自動或以 `/<skill-name>`），每次檔案讀取最多回傳 800 行或 46,080 位元組。超過該閾值的內容需要額外的讀取呼叫，且可能被遺漏。 |
| **預載主體上限** | 24 KB (`24,000` 位元組） | 當 Antigravity 直接解析並內嵌技能主體時（例如預載技能），會在 YAML frontmatter 之後，從底部起截斷 Markdown 主體 24,000 個位元組，保留檔案頂部。外掛程式驗證也會在以下情況發出警告： `SKILL.md` 內文超過 24,000 個位元組。 |
| **自訂項目總預算** | 20,000 個權杖 | 所有啟用中的使用者技能與自訂子代理、工作流程及 MCP 工具共用 20,000 權杖的自訂預算（與 20,000 權杖的 [規則預算](/docs/rules#size-limits-and-token-budgets)分開計算）。內建技能不計入此預算。每個使用者技能會計算其名稱、路徑與 `description` 計入此預算。超出時，Antigravity 會先淘汰最大的項目，將被淘汰的技能縮減為僅含名稱、沒有描述的項目。 |
| **建議的標準界限** | `name`：64 個字元， `description`：1,024 個字元，內文：少於 500 行 | 由 Agent Skills 開放標準推薦，具備跨工具可攜性與可靠的單次讀取載入。 |

### 讓技能維持在限制內

章節標題為「讓技能維持在限制內」

當 `SKILL.md` 檔案接近這些限制時，以漸進式 揭露刪減：

- **將深入內容卸載至 `references/`**：將參照表格、資料 結構描述與次要子工作流程移至位於以下位置、深度僅一層的專注檔案 `references/`.
- **將可重複使用的邏輯抽取至 `scripts/`**：將冗長的內嵌 shell 範例取代為位於以下位置的可執行指令碼 `scripts/`，並將範本或靜態 資料儲存在 `resources/` 或 `examples/`.
- **拆分廣泛的技能**：將不相關的工作流程拆分為各自專注的技能， 使每項技能更簡短且能準確觸發。
- **刪減一般性建議**：省略代理已知的一般程式設計建議； 保留確切指令、決策點與專案專屬邊界情況。
- **保留 `description` 簡潔**：每項技能的 `description` 計入每輪共用的 20,000 個權杖自訂預算 ，因此當啟用許多技能或 MCP 工具時，冗長的 描述會先被淘汰。

## 後續步驟

「後續步驟」章節

- [擴充 Antigravity](/docs/learn/extending-antigravity/)：比較技能、 規則、MCP 伺服器、掛鉤、自訂代理與外掛程式。
- [提示與指示](/docs/learn/prompting)：分層運用規則、可重用 技能與專注的回合提示詞。
- [規則](/docs/rules)：設定持久的工作區限制與程式設計 標準。
- [自訂項目探索](/docs/customization-discovery)：設定掃描 深度、探索清單（`skills.json`），個人儲存庫資料夾，與 優先順序規則。
- [自訂指令（`/agy-customizations`)](/docs/commands/agy-customizations)：載入 內建自訂指南至聊天，以建立技能與 清單或排除其故障。
- [Learn 指令（`/learn`)](/docs/commands/learn)：將工作階段中 得來不易的修正轉化為可重複使用的技能與規則。

上一個
遠端代理

下一步
子代理

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
