打造並代管您自己的可分享主街道
應用程式
Antigravity 應用程式
學習
打造並代管您自己的可分享主街道 Antigravity App 學習
Antigravity 應用程式
Antigravity Mobile
Antigravity CLI
網頁
適用於：
Antigravity 應用程式
應用程式
Antigravity Mobile
行動裝置
Antigravity CLI
CLI
網頁
# 打造並代管您自己的可分享主街道

標題為「建置並託管你自己可分享的主街」的區段

打造與發佈 **Cozy Main Street**，一個共用虛擬街區，您可以在其中 裝飾自己手繪的店面，並分享即時連結，讓朋友 造訪您的商店並在隔壁開店。使用 [遠端代理](/docs/remote-agents) 在 Web、桌面 [Antigravity 應用程式](/docs/getting-started), [Antigravity Mobile](/docs/mobile/overview)，或 [Antigravity CLI](/docs/cli/using)，一個起始提示詞會解開我們可下載的 [入門素材包](/assets/docs/learn/cozy-main-street-assets.zip) （或 生成您自己的 [Nano Banana 3](/blog/nano-banana-3) 繪本風格美術），並將 完成的網站部署到自訂 `.cloud.run` 網址，附 **[Antigravity Apps](/docs/apps)**，符合資格的 Starter Tier 帳戶無需信用卡。

與朋友一起打造虛擬街道：連接 Google Cloud：Remote Agents 中的 Antigravity Apps，使用可下載的素材包（或自訂 Nano Banana 美術素材）執行一個起始提示詞，部署到 Google Cloud Starter Tier 的即時 .cloud.run 連結，搖響店鋪鈴、留下門口小點心、下載明信片、用 Google 登入在隔壁開店，並在雪日節慶、雨天黃昏、金色秋日與花開春季之間切換。影片有聲音。

想像一座與朋友一起成長的溫馨虛擬城鎮廣場。你先 設計自己的故事書商店：挑選商店類型、取個有趣的名稱，並 選擇一位插畫動物店主在門口迎接訪客。然後在群組聊天中分享 你的即時網頁連結，邀請朋友過來：

- **邀請朋友來參觀你的地方：** 任何開啟您連結的人都能沿著 黃昏的人行道漫步、走進您的店鋪搖鈴、留下一份 門口小點心（例如熱可可或肉桂捲），並下載一張 您店面的紀念明信片。
- **讓朋友搬到隔壁：** 只需一鍵點按 **在隔壁 開啟你的商店** 與一鍵 Google 登入，朋友就能在你旁邊設計並發佈自己的商店， 讓街道逐漸成為你們團體共用的 社區。
- **即時改變整條街道的氛圍：** 隨時在下列模式之間 翻轉整個社區 **雪天假期**, **雨暮**, **金色秋日**，與 **花開 春季** 搭配相稱的手繪天空與飄落的雪、雨、落葉或 花瓣。

---

## 三種「App」說明

標題為「三種『apps』說明」的區段

Google Antigravity 的每個部分在此工作流程中都扮演特定角色：

![圖表區分您與 Antigravity 對話的位置（桌面上的 Google Antigravity App 與手機或平板上的 Antigravity Mobile），以及您透過 Remote Agents 發佈的內容（在 .cloud.run 上代管、可在任何瀏覽器開啟的 Antigravity Apps 網站）](/assets/image/docs/learn/build-cozy-main-street-three-apps.webp)

| 名稱 | 它是什麼 | 你在哪裡使用它 |
| --- | --- | --- |
| **[Google Antigravity App](/download)** | 你與代理聊天並建置專案的桌面 App（在本機於 **這部電腦** 或在雲端使用 **遠端**). | macOS、Windows 與 Linux |
| **[Antigravity Mobile](/docs/mobile/overview)** | 原生隨附的手機與平板 App（來自 Google Play 或 Apple App Store），可用於啟動、查看與引導 **遠端代理** 在行動中。它是你從手機與 Antigravity 對話的地方。 | Android、iOS 與 iPadOS |
| **[Antigravity Apps](/docs/apps)** | 內部的雲端代管功能 [遠端代理](/docs/remote-agents) （使用下列方式連接 **Google Cloud：Antigravity 應用程式**）將您建置的內容發佈為即時 `https://` 網站，於 `.cloud.run`。任何人都可以透過桌面或手機瀏覽器開啟您完成的連結；它不會建立 App Store 或 Google Play 應用程式。 | 任何桌面或行動裝置網頁瀏覽器 |

## 雲端代管速查表

標題為「雲端託管速查表」的區段

- **[遠端代理](/docs/remote-agents):** 在 Google 管理的 雲端工作區中執行你的代理，讓你無需安裝本機開發工具或讓 電腦保持喚醒，並讓你直接從網頁、桌面、行動或 CLI 聊天發佈即時網頁 App。
- **為何代管在 Google Cloud：** 本機預覽僅能在你自己的電腦上運作。 使用以下方式託管 **Antigravity Apps** 讓您的社區面臨真正的 `https://` 連結，你可以傳給朋友，讓他們在任何手機或筆電 瀏覽器中開啟。
- **Google Cloud Starter Tier：** 一個由 Google 管理的免費專案，來自 Google Cloud（跨支援的 Google 工具共用，例如 Google AI Studio 與 Antigravity Remote Agents，符合資格的帳戶無需信用卡）， 讓你在建置與分享時託管最多 10 個免費即時網頁 App。 擁有進行中或先前付費 Cloud Billing 帳戶的帳戶，可改用 已連結 Cloud Billing 帳戶的標準使用者管理 Google Cloud 專案 進行部署。
- **Google Cloud Run：** Google Cloud 的託管服務，可讓你的網站 以即時 HTTPS 位址保持上線。
- **Cloud Firestore：** 一個雲端資料庫，儲存每位鄰居的店鋪、 動物店主、鈴聲與門口小點心，讓更新在重新整理與 再次造訪後仍能保留。
- **Firebase Auth（Google 登入）：** 處理一鍵 **使用 Google 登入** 讓每位訪客都能擁有、編輯或刪除自己的商店，無需自訂 密碼或登入表單。

---

## 開始之前

標題為「開始之前」的章節

| 需求 | 詳細資料 |
| --- | --- |
| **格式** | 單一入門提示詞 + 快速聊天確認 |
| **Antigravity 介面** | [antigravity.google.com](https://antigravity.google.com) （網頁應用程式）， [Google Antigravity App](/download) （使用 **遠端** 模式）， [Antigravity Mobile](/docs/mobile/overview) （Android、iOS 和 iPadOS），或 [Antigravity CLI](/docs/cli/using) (`agy --remote-agent`) |
| **帳戶方案** | 個人 Google 帳戶，位於 **Google AI Pro** 或 **Google AI Ultra** |
| **本機工具** | 在網頁、桌面 App 或行動裝置上建置時無需任何項目。無需 Dockerfile 或本機資料庫（符合資格的 Starter Tier 帳戶也無需信用卡）。 |
| **入門素材包** | [cozy-main-street-assets.zip](/assets/docs/learn/cozy-main-street-assets.zip) （2.20 MiB，31 個檔案：30 張手繪 Nano Banana 3 WebP 插圖，用於背景、店面、揮手的店主、肖像，以及季節裝飾與配件，外加 `manifest.json`；建議的預設選項，若您偏好自行產生美術素材則可選用) |
| **MCP 或外掛程式** | **Google Cloud：Antigravity 應用程式** （在下方步驟 1 連接一次）。 |

## 您將練習的內容

標題為「您將練習的內容」的章節

- **[提示與指示](/docs/learn/prompting):** 指定一份 完整的 Nano Banana 故事書美術清單、Firestore 快取規則、 擁有者範圍登入，以及在一個簡潔提示詞內的即時 HTTPS 驗證。
- **[遠端工作](/docs/learn/working-remotely):** 在雲端 端到端打造與部署代管式網頁 App **遠端代理** 工作區，透過 web、 desktop、mobile 或 CLI。
- **[情境視窗與權杖](/docs/learn/context-and-tokens):** 讓美術 生成、資料庫結構描述與部署專注於單一聊天串。
- **[驗證與防護機制](/docs/learn/verification-and-guardrails):** 確認即時 HTTPS 回應、持久的 Firestore 寫入、已授權的 `.cloud.run` 登入網域，以及僅限擁有者的商店編輯，再分享您的 連結。

---

## 逐步建置

標題為「逐步建置」的章節

![Cozy Main Street 三格展示：左側是金秋黃昏街道，楓葉飄落、動物店主揮手；右上是 Sugarplum Bakehouse 造訪彈出視窗，含 Shop Bell 與門口小點心；右下是 Snowy Holiday 季節模式](/assets/image/docs/learn/build-cozy-main-street-showcase.webp)

若要從零建置、部署與自訂 Cozy Main Street，請依照以下 步驟：

1. **開始 Remote Agents 聊天並連接 Google Cloud。** 這會讓你的 雲端工作區登入；在步驟 3 之前不會建立任何內容： [Antigravity Web網頁](#tab-panel-365)[Antigravity 應用程式應用程式](#tab-panel-366)[Antigravity Mobile行動裝置](#tab-panel-367)[Antigravity CLICLI](#tab-panel-368)開啟 [antigravity.google.com](https://antigravity.google.com) 並以你的個人 Google 帳戶登入（每個 Web 聊天都會自動在 Remote Agents 中執行）。Antigravity 會提示你連接 **Google Cloud： Antigravity 應用程式** 在聊天中內嵌，當它準備部署時，或你可以在以下位置提前 連接它 **外掛程式 > Marketplace**.在以下位置開始新聊天 **Antigravity 應用程式** 並將訊息框下方的執行階段選擇器 從以下切換 **這部電腦** 至 **遠端**。Antigravity 會提示您連接 **Google Cloud：Antigravity 應用程式** 在聊天中內嵌，當它準備部署時，或你可以提前在以下位置連接它 **外掛程式 > Marketplace**.開啟 Google Antigravity 行動 App，使用你的個人 Google 帳戶登入，並確認 **遠端** 已選取。Antigravity 會提示你 連接 **Google Cloud：Antigravity 應用程式** 在聊天中內嵌，當它準備 部署時，或你可以提前在以下位置連接它 **設定 > 管理 外掛程式** (Android) 或 **設定 > 外掛程式** (iOS 和 iPadOS).從以下位置安裝 CLI [下載頁面](/download) 如有需要，啟動雲端 Remote Agents 聊天，並連接 **Google Cloud：Antigravity 應用程式** 來自 雲端外掛程式面板（這會在你的瀏覽器開啟 Google 登入；CLI 不會 在聊天中呈現內嵌外掛程式連接卡片）：`agy --remote-agent`在工作階段內，執行 `/plugin` 並連接 **Google Cloud：Antigravity Apps**.
2. **選擇您的美術素材路徑並傳送起始提示詞。** 在下方挑選美術分頁， 然後為你的介面啟動提示詞：  **Antigravity App：** 按一下 **在應用程式中開啟**，然後確認 **遠端** 在送出前於訊息框下方 選取，讓 **Antigravity Apps** 可以 發佈你的網站。 **Antigravity Web：** 開啟旁邊的選單 **在應用程式中開啟** 並選擇 **網頁應用程式** (`antigravity.google.com`). **Antigravity Mobile 或 CLI：** 按一下 **複製提示詞** 並將它貼到你的 Remote Agents 聊天中。  [使用入門資產包（建議）](#tab-panel-363)[產生您自己的美術素材](#tab-panel-364)最快打造方式，零圖片產生呼叫，使用 30 張手繪 **Nano Banana 3** 在以下中的插圖 [cozy-main-street-assets.zip](/assets/docs/learn/cozy-main-street-assets.zip):`Build Cozy Main Street (Node.js, no Dockerfile) and deploy live to Google Cloud Starter Tier on .cloud.run:
- Art: Download and unpack https://antigravity.google/assets/docs/learn/cozy-main-street-assets.zip into public/assets/ (or unpack the uploaded zip) and follow manifest.json (storefrontLayoutAnchors, perShopSignAnchors, shopkeeperAccessoryCoordinateSpace, and shopkeeperAccessoryAnchors with overflow visible on the sprite container) for all 30 WebPs instead of generating images.
- Street: 6 festive twilight starter shops (keep the storefront art and sky unobstructed: never overlay window-item pills or badges over the windows, and shrink-to-fit long shop names inside the brass signboard), a 4-season switcher (snow/rain/leaves/petals), and an Open Your Shop button.
- Builder: 8 shop types, fill-in-the-blank names, palettes, 3 window items, Today's Special, pose toggle (Outside Waving default, or Inside Window), Snowy Holiday decor (Christmas tree, Hanukkah menorah, twinkling lights, wreath), and accessories (Santa hat, Hanukkah scarf, reindeer antlers).
- Shop clicks: Modal showing Today's Special and the 3 window items, bell ring, 6 preset treats, 1200x675 PNG postcard, and Copy Shop Link (/shop/:id).
- Auth and data: Firebase Auth Google Sign-In to publish, edit, or delete your shop (1/user), Cloud Firestore with a 15s write-cleared cache, Sign-In enabled on .cloud.run, verify live HTTPS.`產生自訂 **Nano Banana** 建置期間的美術（8 次精簡影像呼叫 切成 24 個 WebP 檔案，使用預先安裝的 Python Pillow，外加故事書 SVG 節日覆蓋圖）：`Build Cozy Main Street (Node.js, no Dockerfile) and deploy live to Google Cloud Starter Tier on .cloud.run:
- Art (Nano Banana, 8 calls, max 4 at a time, storybook style): 4 seasonal backdrops (Snowy Holiday, Rainy Dusk, Golden Autumn, Blossom Spring), 2 four-up storefront sheets (8 shops with glowing windows), and 2 three-up waving animal sheets (tabby cat, corgi, owl, red fox, red panda, bunny).
- Slicing and SVG: Slice with preinstalled Python Pillow into 24 WebPs in public/assets/ (4 backdrops, 8 transparent storefronts, 6 waving shopkeepers, 6 window portraits) and render Snowy Holiday decor (tree, menorah, twinkling lights, wreath) plus snugly fitted accessories (Santa hat between ears, antlers on top crown, Hanukkah scarf) in storybook SVG.
- Street: 6 festive starter shops (keep storefront art and sky unobstructed: never overlay item pills over windows, shrink-to-fit signboard text), 4-season switcher, Open Your Shop button.
- Builder: 8 shop types, fill-in-the-blank names, palettes, 3 window items, Today's Special, pose toggle (Outside Waving/Inside Window), holiday decor, and accessories.
- Shop clicks: Modal showing Today's Special and the 3 window items, bell ring, 6 treats, 1200x675 PNG postcard, Copy Shop Link (/shop/:id).
- Auth and data: Firebase Auth Google Sign-In (1/user), Cloud Firestore with 15s write-cleared cache, Sign-In enabled on .cloud.run, verify live HTTPS.`  *（快速翻譯： `(Node.js, no Dockerfile)` 指示 Antigravity 撰寫 輕量級 JavaScript 網頁伺服器，Cloud Run 會自動打包， 無需容器設定。 `WebP` 是一種小巧、載入快速的 Web 影像格式。）* App 層Antigravity 會建置什麼**故事書美術包（`public/assets/`)**解壓縮 30 個檔案的 Nano Banana 3 入門資產包（附 `manifest.json` 版面配置、招牌與配件錨點：4 個季節背景、8 個透明店面鏤空圖、6 位全身揮手動物店主、6 張圓形窗戶肖像，以及 6 個 Snowy Holiday 道具與店主配件）或產生並切分你自己的 24 張 Nano Banana WebP 插圖，附故事書 SVG 節日覆蓋圖。**互動式街道與建造者**6 間內建的生成範例商店，具備即時四季天氣粒子、鈴聲、6 份門口小禮物， `1200x675` 明信片 PNG 匯出、可分享的 `/shop/:id` 連結，以及含以下的商店建置工具 **外側揮手** 和 **室內視窗** 姿勢、Snowy Holiday 裝飾切換（**聖誕樹**, **光明節燭台**, **閃爍燈飾**, **常青花圈**），以及店主配件（**聖誕帽**, **光明節圍巾**, **馴鹿角**).**雲端代管、資料與登入**部署至 Google Cloud Run Starter Tier 的 Node.js 伺服器、具 15 秒寫入失效快取的 Cloud Firestore 持續性，以及 Firebase Auth Google Sign-In（每位登入使用者 1 間商店）。
3. **核准您的 Google Cloud 專案。** Antigravity 準備代管服務時，會 在聊天中提示您選擇專案並檢視 Google Cloud 服務 條款：  **Starter Tier（符合資格的個人帳戶）：** 回覆 `yes` 以使用您的 由 Google 管理的免費 Starter Tier 專案（在支援的 Google 工具之間共用，例如 Google AI Studio 與 Antigravity Remote Agents，共用其 免費配額）。 **已啟用帳單的 Google Cloud 專案：** 若你的帳戶不符合 Starter Tier 資格，請挑選已連結 Cloud Billing 帳戶的標準使用者管理 Google Cloud 專案。 **等待你的即時連結：** Antigravity 會處理圖片、設定 Cloud Firestore 與 Google 登入、打造網站，並發佈到 Cloud Run。這需要幾分鐘；等 Antigravity 貼出您的即時連結後，再前往步驟 4 `https://` 聊天中的連結。 *（在 Antigravity Mobile 和 Antigravity CLI 上，生成的圖片會在部署後顯示於您的即時網站，而非 在生成期間內嵌顯示。）*
4. **領取您的自訂 `.cloud.run` 網址。** 在同一 聊天中請 Antigravity 指派一個獨特的 `.cloud.run` 地址到你的即時網站，並為其授權 Google 登入： `Map yourname-main-street.cloud.run to my live site and authorize it for Firebase Auth Google Sign-In.` Antigravity 會檢查可用性、對應網域、更新 Google 登入，並 在聊天中貼出您的新即時連結。
5. **測試你的即時街道並分享它。** 開啟你的 `.cloud.run` 在任何 桌面或手機瀏覽器中的連結，並嘗試四項快速檢查： ![六間店鋪的完整 Cozy Main Street 街道景觀，處於節慶的雪日節慶模式，展示閃爍的屋簷燈串、常青花圈、聖誕樹、發光的光明節燈台，以及各店主的節日配件，店鋪包括 Midnight Book Emporium（貓頭鷹）、Sugarplum Bakehouse（柯基犬）、Fireside Cat Cafe（虎斑貓）、Pine Greenhouse（紅狐狸）、Velvet Vinyl Den（小熊貓）與 Starlight Noodle House（揮手的兔子）](/assets/image/docs/learn/build-cozy-main-street-street.webp)  使用頂欄的季節切換器在以下之間切換 **雪天假期**, **雨 暮**, **金色秋日**，與 **花開春季** 並觀看彩繪的 背景與飄落的雪、雨、葉子或花瓣即時變化。 點按 6 間內建產生的範例店鋪中的任一間（例如 **No. 01 午夜書店**），按鈴、留下門口小禮物、重新整理 頁面以確認計數仍已儲存，並按一下 **下載明信片**. 按一下 **開啟你的商店**，挑選商店類型、名稱、配色、3 件櫥窗 商品與「今日特餐」，選擇一位插圖動物店主，在下列選項之間切換 **外側揮手** （預設）以及 **室內視窗**，自訂 配件，並透過一鍵 Google 登入發佈。您隨時可在登入狀態下編輯或 刪除您的商店。 按一下 **複製店鋪連結** 並在第二個分頁開啟它（或傳給 朋友），確認你的商店已即時載入，並邀請朋友在隔壁開 店面。

---

## 幕後原理

標題為「幕後原理」的區段

- **從聊天直接取得即時網頁連結：** 連結 **Google Cloud：Antigravity Apps** （請參閱 [Antigravity Apps](/docs/apps)）一次並在聊天中確認， Antigravity 便會為您設定託管堆疊。它會連接您由 Google 管理的 免費 Starter Tier 專案（或標準計費的 Google Cloud 專案）、 設定 Cloud Firestore 與 Google 登入，並在 Cloud Run 上啟動您的網站，讓您立即託管並分享您的街區。
- **超越 Starter Tier 成長而無需重建：** 管理你已部署的 App， 查看你的 10 個免費 Starter Tier 名額還剩多少，或對應自訂 `.cloud.run` 地址，無需額外費用，直接在聊天中（或隨時在以下位置檢視你的 服務 [Google Cloud Console](https://console.cloud.google.com/run)）。 若您的街道流量龐大並超出 Starter Tier 限制（每個應用程式最多 1 個 執行個體，或 10 個應用程式上限），請在聊天中請 Antigravity 升級您的 專案，讓您就地附加 Google Cloud Billing 帳戶，無需 重建或遷移。

---

## 為何這個提示詞有效

標題為「為什麼這個提示詞有效」的章節

起始提示詞中的三道護欄讓 App 在 Starter Tier 上保持快速、溫馨且可靠：

- **手繪美術、輕量資料庫寫入：** Antigravity 會解開 預先繪製的 30 檔案 **Nano Banana 3** WebP 入門包（附確切的 `manifest.json` 版面配置、招牌與店主配件錨點）或在建置期間於你的 App 資料夾內一次產生 並切分 24 張精簡 WebP 背景、店面、揮手動物店主 與窗戶肖像，附清晰的故事書 SVG 節日覆蓋圖。啟動後，每位鄰居的店面、 節日裝飾、動物店主姿勢與配件、鈴聲次數與 門口小點心，都會以小型文字記錄儲存在 Cloud Firestore 中，無需 另外的媒體儲存貯體。
- **為熱門上線預留的內建流量緩衝：** 請伺服器保留一份 暫時的 15 秒街道清單副本（並在有人開店、搖鈴或留下小點心時清除該快取），可讓許多朋友同時造訪時頁面載入依然流暢，且不會耗盡免費的每日資料庫 讀取次數。
- **開放瀏覽並由擁有者控制登入：** 訪客可以漫步 街道、搖鈴、留下小點心，並下載明信片，無需建立 帳戶。點按 **開啟你的商店** 觸發一鍵 Google 登入，讓 每個帳戶擁有、編輯或刪除 1 家商店，並註冊您的 `.cloud.run` 地址自動設為已核准的登入網域。

---

## 打造專屬體驗

標題為「讓它成為您的專屬工具」的章節

街道上線後，將下列任一後續提示詞複製貼到同一個 Remote Agents 聊天中：

### 假期推出版（快速調整）

標題為「假期推出版（快速調整）」的區段

```
Make Snowy Holiday the default launch experience with a festive banner ("Holiday Main Street"), add twinkling candy-cane stripes on the streetlamps, and let visitors toggle a soft holiday music-box melody alongside the shop bell.
```

### 團隊目錄街道（快速調整）

標題為「團隊目錄街道（快速調整）」的區段

```
Turn Cozy Main Street into an interactive team neighborhood: replace the shop types with team hubs (Design Studio, Coffee Roaster, Music Room, Library, Workshop, Greenhouse), let each teammate pick three desk items and their current mood badge, and add a search filter by team hub.
```

### 夜市燈籠漫步（中級）

標題為「夜市燈籠漫步（中級）」的區段

```
Add a fifth atmosphere mode called "Lantern Night Market" with a new hand-painted Nano Banana night-market backdrop, glowing red and gold paper lanterns strung across the street, fireflies drifting over the rooftops, and a "Surprise Neighbor" button that glides to a random shop and rings its bell.
```

---

## 疑難排解

「疑難排解」章節

- **帳戶不符合 Starter Tier 資格：** 免費 Starter Tier 需要 個人 Google 帳戶，且無進行中或先前的付費 Cloud Billing 帳戶，並在 支援地區有足夠的帳戶活動（請參閱 [Google Cloud Starter Tier 資格](https://docs.cloud.google.com/docs/starter-tier#eligibility)）。 改在聊天中選取或建立標準的自管 Google Cloud 專案（已連結 Cloud Billing 帳戶），以便在 Cloud Run 上部署 Cozy Main Street。
- **Google Sign-In 顯示「未授權網域」錯誤：** 在聊天中回覆： `"Add my current .cloud.run address to Firebase Auth authorized domains."`
- **你已達到 10 個 App 的 Starter Tier 上限：** 在聊天中請 Antigravity 列出您 已部署的 App，並移除未使用的測試 App（或在 [Google Cloud Console](https://console.cloud.google.com/run)）， 或在聊天中請 Antigravity 升級您的 Starter Tier 專案，就地附加 Google Cloud Billing 帳戶。
- **圖片生成在打造你的美術作品途中暫停：** 圖片 生成使用獨立的滾動式額度，不含 AI 點數超額。若 **產生您自己的美術素材** 執行在重試後或帳戶額度較緊時暫停，請 Antigravity 稍後在同一 聊天中完成其餘圖片，或下載 [cozy-main-street-assets.zip](/assets/docs/learn/cozy-main-street-assets.zip) 並請 Antigravity 將入門資產包解壓縮到 `public/assets/` 改為。
- **繪本圖片看起來怪怪的或遺失了：** 在聊天中回覆，請 Antigravity 以 Nano Banana 重新生成該特定背景、店面或動物店主，並重新部署。
- **桌面 App 在本機執行，而非部署到 Google Cloud：** 查看 訊息框下方的執行階段選取器，位於 **Antigravity 應用程式** 並從以下切換 **這部電腦** 至 **遠端** 因此 **Google Cloud：Antigravity 應用程式** 已 可用。

---

## 後續步驟

「後續步驟」章節

功能指南部署並託管 App了解 Antigravity Apps 如何佈建 Starter Tier 專案、.cloud.run 網域、Cloud Firestore 與 Google Sign-In。

功能指南遠端代理從網頁、桌面 App、Antigravity Mobile 或 CLI 執行雲端工作區，並連接雲端外掛程式。

行動裝置Antigravity Mobile 總覽從 Android、iOS 與 iPadOS 開始、監控並操控 Remote Agents 執行，並連接雲端外掛程式。

學習遠端工作比較 Connect over SSH、Remote Control 與 Remote Agents，挑選合適的雲端工作流程。

上一個
3D pop-out 海報工作室

下一步
Knowledge Work 入門指南

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
