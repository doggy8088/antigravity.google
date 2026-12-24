Chrome 設定檔
應用程式
Antigravity 應用程式
功能
Chrome 設定檔 Antigravity App 功能
Antigravity 應用程式
IDE 擴充功能
Antigravity IDE
適用於：
Antigravity 應用程式
IDE 擴充功能
Antigravity IDE
# Chrome 設定檔

標題為「Chrome 設定檔」的章節

瀏覽器子代理使用的瀏覽器設定檔取決於其執行位置：

- **Antigravity App 中的內建瀏覽器（符合資格的帳戶）**: 在個人 Google 帳戶、Google Workspace 隨用隨付、Gemini Team 與 Gemini Enterprise 方案上（具 **瀏覽器存取** 已啟用），以及已連線的 Google Cloud 隨用隨付專案，瀏覽器子代理會直接在 App 的 內建側邊面板瀏覽器中執行，而非 Google Chrome。它會為每個 Antigravity 帳戶保留隔離且 持續保存的 cookie 設定檔，與 Chrome 分開；請參閱 [瀏覽器使用](/docs/browser).
- **Google Chrome，搭配 [`/browser`](/docs/commands/browser) (Antigravity IDE, Antigravity CLI, 以及 Antigravity App 中的免費層或未受管理 Google Workspace 帳戶)**: 子代理不會建立獨立的 Chrome 設定檔。 相反地，它會透過 Chrome 的遠端偵錯，連接至您電腦上已在執行的 Google Chrome，並在該瀏覽器中工作。

因為以 Chrome 為基礎的 `/browser` 子代理會在您自己的 Chrome 中運作，共用 與您一般 Chrome 瀏覽相同的 Cookie 與登入狀態。它可以開啟您已登入的網站 頁面，因此請僅允許您希望它操作的網站。如需詳細資訊，請參閱 [允許清單與拒絕清單](/docs/ide/allowlist-denylist).

## 將子代理連結至 Chrome

標題為「將子代理連線到 Chrome」的章節

1. 開啟 Google Chrome（144 以上版本）。
2. 前往 `chrome://inspect/#remote-debugging`.
3. 開啟 **允許這個瀏覽器執行個體進行遠端偵錯**.

當子代理連線時，Chrome 會詢問是否允許遠端偵錯—請按一下 **允許** 在 60 秒內。Chrome 必須在與您的工作區相同的本機電腦上執行（在 Antigravity IDE 或 CLI 中，必須安裝 Node.js，才能 `npx` 在您的 `PATH`)。如需詳細資訊，請參閱 [設定 Chrome](/docs/commands/browser#set-up-chrome).

## Antigravity App 中的內建瀏覽器設定檔

標題為「Antigravity App 中的內建瀏覽器設定檔」的章節

Antigravity App 的內建瀏覽器會在側邊面板中開啟網頁，並為你在 Antigravity 中使用的每個帳戶使用 自己的 Cookie 與登入資訊， 在分頁與應用程式重新啟動之間持續保留。若要依網站管理 Cookie，或清除 你已登入帳戶的瀏覽記錄、Cookie 與網站資料，請前往 **設定** > **瀏覽器** (`v2.30.0+`) > **內建瀏覽器** 並按一下 **管理** 或 **清除** 旁邊 **瀏覽資料**。若要直接清除特定開啟網站的 Cookie 與儲存空間 ，請點選網址列中的連線安全性圖示並選取 **Cookie 與網站資料** > **清除 Cookie 與網站 資料**。Antigravity IDE 不含內建瀏覽器。

上一個
瀏覽器錄製

下一步
遠端控制

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
