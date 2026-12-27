AI 點數指令 (/credits) - Antigravity CLI
cli
Antigravity CLI
指令
AI 點數指令（/credits）- Antigravity CLI Antigravity CLI 指令
Antigravity CLI
適用於：
Antigravity CLI
# AI 點數指令 (/credits)

「AI 額度指令（/credits）」章節

檢視你剩餘的 Google One AI 點數，並在以下位置以互動方式開啟帳單操作 **Antigravity CLI（`agy`)**.

## 總覽

「總覽」章節

The `/credits` 指令會開啟 **模型 AI 點數** CLI 中的面板，供符合資格的個人 **付費 Google AI Pro** 和 **Google AI Ultra** 帳戶。它會顯示你目前的點數餘額，並提供快速連結，讓你在瀏覽器中儲值點數或查看點數活動。

如需資格、定價，以及 AI 點數超額用量在 Antigravity App 與 CLI 中的運作方式，請參閱 **[方案與 AI 點數](/docs/plans/?tab=cli#ai-credits)**.

## 使用 credits 指令

「使用額度指令」章節

若要在互動式 CLI 工作階段中開啟點數面板：

1. 類型 `/credits` 於提示詞方塊。
2. 按下 Enter.

```
/credits
```

The **模型 AI 點數** 面板顯示：

- **剩餘 AI 點數**：您目前的 Google One AI 點數餘額 *（或 `AI Credits not enabled (enable in /settings)` 若超額使用已關閉）*.
- **取得更多 AI 點數**：開啟 AI 點數購買頁面（`antigravity.google/g1-credits`）在您的瀏覽器中。
- **查看活動**：開啟您的 AI 點數活動記錄（`antigravity.google/g1-activity`）在您的瀏覽器中。

使用 ↑/↓ （或 j/k）選取動作，按下 Enter 以開啟或展開其 URL，並按下 Esc 以返回提示詞。

## 啟用超額用量與狀態列追蹤

標題為「啟用超額與狀態列追蹤」的區段

若要讓 Antigravity CLI 在基本模型配額用完後改用你的 AI 點數，請開啟 **使用 AI 點數** 於 `/config` （別名 `/settings`）或設定 `useG1Credits` 於 `~/.gemini/antigravity-cli/settings.json`:

```
{
  "useG1Credits": true
}
```

何時 `useG1Credits` 已啟用且你的餘額高於 `0`，CLI 狀態列右側會顯示 `AI Credits: <N>`，切換為醒目的警告（`AI: <N> (/credits to add more)`）當您的剩餘餘額低於 `1000`.

## 後續步驟

「後續步驟」章節

- **[方案與 AI 點數](/docs/plans/?tab=cli#ai-credits)**：了解 AI 點數超額用量在 Antigravity App 與 CLI 中的運作方式。
- **[模型配額指令（`/usage`)](/docs/cli/commands/usage)**：同時監控您的模型配額與 Model Credits 狀態。
- **[CLI 參考資料](/docs/cli/reference)**：查看所有 CLI 斜線指令、旗標與 `settings.json` 金鑰。

上一個
/context

下一步
/diff

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
