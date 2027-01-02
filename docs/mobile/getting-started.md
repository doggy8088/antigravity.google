開始使用 Antigravity Mobile
行動版
Antigravity Mobile
開始使用
開始使用 Antigravity Mobile Antigravity Mobile 開始使用
Antigravity Mobile
# 開始使用 Antigravity Mobile

標題為「開始使用 Antigravity Mobile」的章節

在 Android 手機、摺疊裝置或平板電腦、iPhone、iPhone Duo 或 iPad 上安裝 Antigravity Mobile，隨時查看進行中的代理、啟動新的 Cloud 或 Remote Control 執行，並核准步驟。

---

## 安裝應用程式

標題為「安裝應用程式」的章節

在下方選擇你的行動作業系統：

[Android](#tab-panel-421)[iOS 與 iPadOS](#tab-panel-422)Android[標題為「Android」的章節](#sr-tab-1)  下載 **Google Antigravity** 從 Android 手機、摺疊裝置或平板電腦上的 Google Play（**Android 14 / API 34 或更新版本**): [在 Google Play 下載](https://play.google.com/store/apps/details?id=com.google.android.apps.antigravity)以您的手機掃描AndroidGoogle Play[您所在的地區無法使用→](/docs/faq/#mobile-regional-availability) Google Play 透過同一個上架項目，同時提供 Android 行動裝置（手機、摺疊裝置與平板電腦）與 Googlebook 桌面版（`com.google.android.apps.antigravity`)，自動配合你的裝置外形規格。   開啟 **Antigravity** 並選擇你的個人 Google 帳戶或符合資格的 [Google Workspace](/docs/workspace) 帳戶（例如，點按 **以以下身分繼續 <name>**).   點按 **開啟通知** 在新手引導期間（或稍後在以下位置啟用通知： **設定**) 讓核准警示和內嵌快速回覆提示能立即送達。(透過遠端控制連線至電腦時，預設會以 Android 生物辨識或你的裝置螢幕鎖定加以保護，可透過下列方式設定 **要求驗證** 下方 **設定 > 已連接的電腦**.)  iOS 與 iPadOS[標題為「iOS 與 iPadOS」的章節](#sr-tab-2)  下載 **Google Antigravity** 從 iPhone、iPhone Duo 或 iPad 上的 Apple App Store（**iOS 26 / iPadOS 26 或更新版本**): [在 App Store 下載](https://apps.apple.com/app/google-antigravity/id6825611661)以您的手機掃描iOS 與 iPadOSApp Store[您所在的地區無法使用→](/docs/faq/#mobile-regional-availability)   開啟 **Antigravity** 並點按 **使用 Google 繼續** 使用您的個人 Google 帳戶或符合資格的 [Google Workspace](/docs/workspace) 帳戶。   在新手引導期間，點按 **開啟通知** 讓 iOS 在任務完成或要求核准的當下通知您。（透過 Remote Control 連線至電腦，預設以 Face ID、iPhone Duo 上的 Touch ID 或裝置密碼保護，可透過下列位置設定 **要求驗證** 下方 **設定 > 已連接的電腦**.)

![iOS 26 與 Android 深色模式下的 Antigravity Mobile 歡迎畫面，顯示 Cloud 代理與遠端控制、「觀看它工作」與「由您核准」](/assets/image/docs/mobile-welcome-ios-android-dec6.jpg)

---

## 開始你的第一次行動執行

標題為「開始你的第一次行動執行」的章節

![iOS（iPhone）上 Antigravity Mobile 即時 Cloud 代理執行，顯示互動式產出物預覽，以及 Android（Pixel）上的 Review Changes 統一差異](/assets/image/docs/mobile-live-run-dec6.jpg)

選擇您要如何執行第一個工作階段：

[遠端代理](#tab-panel-419)[遠端控制](#tab-panel-420)遠端代理[標題為「遠端代理」的章節](#sr-tab-3) 在首頁儀表板上，點按底部輸入框（**詢問任何問題，或開始一次執行**). 確保 **遠端** 已在下列位置選取 **裝置** 與環境選擇器。 點按專案選擇器，透過應用程式內 OAuth 以個人 Google 帳戶連接 GitHub 並挑選存放庫與分支——或啟動沒有專案的獨立遠端執行（**無專案**，或 **空專案** 在 Android 的專案選擇器中；在 Google Workspace 帳戶上，GitHub 連線無法使用——請參閱 [Remote Agents 可用性](/docs/remote-agents#availability)). *（選用）* 選擇模型、思考程度（支援的模型上有 Low、Medium、High、Extra 或 Max）與權限預設值（**要求審查** / **要求審查** 或 **Turbo**；新增 **遠端** 執行預設為 **Turbo** 透過 **設定 > 權限**)。你也可以附加最多 10 個檔案或相片 (每個上限 8 MiB)，然後點選 **傳送**. 自由切換離開——Antigravity 在受管理的雲端沙箱中執行，完成或需要核准時通知你，並讓你開啟互動式預覽（**預覽** 和 **程式碼**）與 **檢視變更** 討論串中的差異。 遠端控制[「遠端控制」章節](#sr-tab-4) 在你的工作站上，開啟 **啟用遠端控制** 下方 **設定** > **環境** > **遠端控制** 在桌面版 [Antigravity 應用程式](/docs/remote-control/?tab=app) (`2.40.0+` 供工作帳戶）、在 Googlebook 上，或透過執行 `agy remote-control start` （或 `agy --remote-control` / `/remote-control`）來自 [Antigravity CLI](/docs/remote-control/?tab=cli) (`1.5.28+` 適用於工作帳戶），並已登入相同的 Google 帳戶。 掃描顯示於下列位置的配對 QR code **裝置名稱** （或 **配對新的裝置** 在支援的工作帳戶上，或對話的標題列選單（**⋮**) > **遠端控制**) 使用內建的應用程式內 QR 掃描器, 開啟 `antigravity.google.com` `/r/` 或 `/remote/` 直接透過 Android App Links 或 iOS Universal Links 連結（應用程式內解析器也接受 `antigravity.google` 連結），或開啟 **所有裝置** 主畫面上 Antigravity 標記旁的選擇器，並點按 **連接電腦…**. 若有提示，使用生物辨識或裝置螢幕鎖定解除主機鎖定，然後選擇一台線上電腦（**已連接 · 直接** 在您的本機網路上， **已連接 · 經中繼** 遠端，或 **可用** 當超過兩台電腦在線時處於待命狀態）。選擇本機存放庫與分支——或從 GitHub 複製、開啟主機資料夾，或建立隔離的 Git worktree——然後傳送您的提示詞。 追蹤串流更新、開啟互動式 HTML 與 `localhost` 預覽、檢視 **檢視變更** 差異，並直接從你的裝置核准本機指令。

---

## 設定通知與隱私權

標題為「設定通知與隱私」的章節

Antigravity Mobile 將通知分為兩個獨立頻道，讓您只會因重要的事被打擾：

- **需要你**：當代理提出問題，或需要你核准工具、指令、檔案或外部瀏覽器 URL 時觸發。
- **Finished runs**：當自主執行在背景完成時觸發。

在鎖定畫面上，敏感的核准摘要與提示詞詳細資料預設會自動遮蔽，讓私人程式碼與存放庫名稱在您解鎖裝置前保持隱藏。在 Android 上，代理提醒會整齊地彙整為單一通知群組。

---

## 平台快速啟動提示

標題為「平台快速啟動提示」的章節

[Android](#tab-panel-417)[iOS 與 iPadOS](#tab-panel-418)Android[標題為「Android」的章節](#sr-tab-5) **通知內回覆**：直接從 Android 通知欄回答澄清問題 (需要解鎖裝置)。 **Android Bubbles**：將進行中的對話彈出為浮動泡泡，以便在切換其他 App 時持續監控執行。 **快速設定圖塊與啟動器捷徑**：新增 **新增執行** 或 **語音執行** 快速設定圖塊，或長按 Antigravity 應用程式圖示，直接跳進新的執行或你最近的對話。 **分享並詢問 Antigravity**：透過 Android 分享工作表將螢幕截圖、檔案或連結分享至 Antigravity，或在任何 App 中醒目提示文字並點選 **詢問 Antigravity**. **摺疊裝置與平板電腦分割檢視及編輯器輔助功能**: 展開 Pixel Fold 或其他 Android 摺疊式裝置，或在 Android 平板上開啟應用程式（`600dp+`) 以在下列項目旁檢視對話 **檢視變更** 具有可拖曳分隔線的差異或互動式預覽，並使用 `@` 提及、 `/` 指令與技能，或任何執行中的麥克風口述。 iOS 與 iPadOS[標題為「iOS 與 iPadOS」的章節](#sr-tab-6) **iPad 與 iPhone Duo 分割檢視檢閱器**：在 iPad 和展開的 iPhone Duo 上，Antigravity 會自動展開為雙窗格工作區，讓你開啟 **檢視變更** 或產生的 PDF 或互動式 HTML 預覽，與即時對話並排顯示。 **Universal Links、深層連結與應用程式內 QR 掃描器**：點選 `antigravity.google.com` 遠端控制連結（`/r/...` 或 `/remote/...`) 在「訊息」、Mail 或 Safari 中——或在 App 內掃描主機 QR 碼——即可直接跳進即時的行動工作階段。iOS 和 iPadOS 也會將下列項目導向 `antigravity://open?prompt=...` 連結進入預先填好的執行，並 `antigravity://plugin/<plugin-name>` 連結直接進入外掛程式詳細資料。 **Composer `@` 提及、 `/` 選單與語音聽寫**：輸入 `@` 參照檔案、資料夾、過去的執行與規則，請輸入 `/` 用於指令、技能與工作流程，或點按麥克風按鈕，直接將提示詞口述輸入任何 Cloud 或 Remote Control 執行（點按 **傳送** 自動完成擷取進行中的語音）。

![Antigravity Mobile @ 提及上下文挑選器，在 iOS 和 Android 上顯示檔案、資料夾、過去對話和工作區規則的「全部」、「檔案」、「執行」和「規則」篩選器](/assets/image/docs/mobile-mentions-ios-android.jpg)

---

## 後續步驟

「後續步驟」章節

- 觀看旁白導覽，並在以下位置比較支援的裝置與方案： [Antigravity Mobile 總覽](/docs/mobile/overview/).
- 在以下位置查看每個畫面與工作流程在 Android 與 iOS 上的運作方式： [行動工作流程與 UI](/docs/mobile/workflows/).
- 在以下位置設定雲端沙箱 [遠端代理](/docs/remote-agents/?tab=mobile)，在下列位置配對桌面、Googlebook 或 CLI 主機 [遠端控制](/docs/remote-control/?tab=mobile)，並在下列位置連結整合 [外掛程式](/docs/plugins/?tab=mobile).
- 隨時在以下位置切換桌面與行動安裝程式： [下載頁面](/download/#antigravity-mobile) 或在下列位置探索重點 [Antigravity Mobile 產品頁面](/product/antigravity-mobile/).

上一個
總覽

下一步
總覽

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
