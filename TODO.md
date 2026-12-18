# TODO / 已知問題

## 已知問題
- **舊資料庫帳密仍在 git 歷史**：2026-12-17 已從 `myback/myback/appsettings.json` 移除兩組連線字串（`default`、已註解的 `ndmc`），但決定不改寫歷史，舊帳密在公開 repo 的歷史中仍查得到。2026-12-17 使用者確認這兩組密碼沒有在其他地方使用；`default` 連的是已幾乎不用的舊電腦本機資料庫。`ndmc`（內網 172.x.x.x）是誰的伺服器無法確認（2026-12-18 使用者表示不記得）。
- **資料庫備份檔仍在 git 歷史**：`vue3PortfolioSQL`、`dataBase.bacpac` 已於 2026-12-18 移出 repo（決定不改寫歷史），本機另存於 repo 外的 `vue3Portfolio-db-backup`。bacpac 內含 `to_do_list`、`quadrants` 兩張表；`vue3PortfolioSQL` 是 SQL Server `.bak`，資料庫名 `OLDemo`，含主機名稱與 Windows 帳號，是否含密碼未還原確認。
- **OMDb API key 寫死在前端（決定接受公開）**：`myfrontvite/src/api/project3Movie/movie/index.ts`。2026-12-18 使用者確認是免費方案（OMDb 標示每日上限 1,000 次），作品展示用，不另外隱藏。超過每日上限時頁面會顯示「今天的電影查詢次數已用完」，靠 OMDb 的錯誤文字判斷（`src/commonFunction/project3Movie/index.ts`）；文字依據其他專案的記錄，尚未在真的用完時驗證。
- **論壇、舊版待辦清單已拿掉路由，程式仍保留**：2026-12-18 從 `myfrontvite/src/router/index.ts` 移除 `/forum`、`/forum/list`、`/forum/article`、`/forum/login`、`/toDoList`（線上需要 `forum.json` 假資料伺服器與 `myback` 後端，Cloudflare Pages 上都沒有）。`views/forum/`、`views/toDoList.vue`、`api/forum/`、`api/vue3API/` 等程式沒刪；全站 404 頁仍 import `views/forum/notFoundPage.vue`。
- **UI1 元件展示頁已拿掉路由，程式仍保留**：2026-12-18 從 `myfrontvite/src/router/index.ts` 移除 `/Article/:page`（網站上未找到入口），`views/Article.vue` 沒刪。
- **新增內部路由時，名稱要含 `home`、`toDoList` 或 `project3`**：`App.vue` 依路由名稱決定版面，都不含就整頁空白（404 頁與 `/Article` 曾因此空白）。
- **後端需要 .NET 8 runtime**：`myback` 是 net8.0；2026-12-17 這台電腦只有 .NET 10 runtime，以 `DOTNET_ROLL_FORWARD=Major` 才能啟動。
- **前端單元測試涵蓋範圍**：在 `myfrontvite` 跑 `npx vitest run`。有測試的是舊分頁重整、舊網址轉址、分頁標題與 404、電影搜尋與收藏（含海報卡片、頁碼列、手機捲到底自動載入）、待辦清單（store、範例任務、新增、編輯、編輯中文字保留、刪除、三頁共用的拖曳清單、附件、完成時間與說明欄、數量、上傳時間）。履歷頁（`views/portfolioSelf/`）是固定文字、沒有判斷邏輯，決定不寫測試；待辦的 `CheckBox`、`PostItButton`、`MenuList`、`LanguageSelect`沒有單獨測試，手指長按拖曳沒有自動測試（2026-12-18 用真的手機確認可以拖曳）。Cypress 只有範本 `cypress/e2e/example.cy.ts`。
- **部署後舊分頁換頁會自動重整一次**：程式有改動的部署會換掉 JS 檔名，部署前就開著的分頁會要到不存在的舊檔；2026-12-18 加上 `myfrontvite/src/router/reloadOnStaleChunk.ts` 處理。重整會清掉頁面上未保存的輸入；若重整後檔案仍載入失敗，該頁會是空白，60 秒內不再重試。
- **舊網址（`/#/projects` 格式）會自動轉到新網址**：2026-12-18 拿掉網址的 `#`，由 `myfrontvite/src/router/legacyHashPath.ts` 轉址；已經給出去的舊連結靠它才能開到正確頁面，不要移除。
- **剛部署完第一次開作品集頁可能沒有內容（原因未查明）**：2026-12-18 部署 `b138d21` 後不久，用全新的 Chrome 開 `/projects`，兩次沒出現作品（分別等了 3.5 秒與 15 秒），第二次有記錄但沒有抓到失敗的檔案或程式錯誤；之後再開 14 次都在 1 秒內出現。是否和剛部署完有關還沒驗證。查法：推 `main` 後馬上用全新瀏覽器連續開幾次，空白時看開發者工具的 Network，記下哪個檔案沒有回應。後續：2026-12-18 推 `f6694da`（只改 TODO）時從部署中到部署後開 29 次都沒重現；同日在 60 秒攻略專案看到，Cloudflare 回報部署成功後第一次仍拿到舊版，是否和這個問題有關還沒驗證。再後續：推 `734b973`（有改程式）後，Cloudflare 回報成功起約 15 秒內，同一網址輪流拿到新版和舊版。推測（未驗證）：拿到新版 HTML、但新版 JS 檔還拿不到時會沒有內容；驗證方式是在這段時間同時記錄 HTML 版本和各 JS 檔的回應。
