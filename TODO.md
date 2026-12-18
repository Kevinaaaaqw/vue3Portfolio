# TODO / 已知問題

## 已知問題
- **舊資料庫帳密仍在 git 歷史**：2026-12-17 已從 `myback/myback/appsettings.json` 移除兩組連線字串（`default`、已註解的 `ndmc`），但決定不改寫歷史，舊帳密在公開 repo 的歷史中仍查得到。2026-12-17 使用者確認這兩組密碼沒有在其他地方使用；`default` 連的是已幾乎不用的舊電腦本機資料庫。`ndmc`（內網 172.x.x.x）是誰的伺服器仍未確認。
- **資料庫備份檔仍在 git 歷史**：`vue3PortfolioSQL`、`dataBase.bacpac` 已於 2026-12-18 移出 repo（決定不改寫歷史），本機另存於 repo 外的 `vue3Portfolio-db-backup`。bacpac 內含 `to_do_list`、`quadrants` 兩張表；`vue3PortfolioSQL` 是 SQL Server `.bak`，資料庫名 `OLDemo`，含主機名稱與 Windows 帳號，是否含密碼未還原確認。
- **OMDb API key 寫死在前端（決定接受公開）**：`myfrontvite/src/api/project3Movie/movie/index.ts`。2026-12-18 使用者確認是免費方案（OMDb 標示每日上限 1,000 次），作品展示用，不另外隱藏。若電影搜尋查不到資料，先檢查是否超過當日額度。
- **論壇、舊版待辦清單已拿掉路由，程式仍保留**：2026-12-18 從 `myfrontvite/src/router/index.ts` 移除 `/forum`、`/forum/list`、`/forum/article`、`/forum/login`、`/toDoList`（線上需要 `forum.json` 假資料伺服器與 `myback` 後端，Cloudflare Pages 上都沒有）。`views/forum/`、`views/toDoList.vue`、`api/forum/`、`api/vue3API/` 等程式沒刪；全站 404 頁仍 import `views/forum/notFoundPage.vue`。
- **UI1 元件展示頁已拿掉路由，程式仍保留**：2026-12-18 從 `myfrontvite/src/router/index.ts` 移除 `/Article/:page`（網站上未找到入口），`views/Article.vue` 沒刪。
- **新增內部路由時，名稱要含 `home`、`toDoList` 或 `project3`**：`App.vue` 依路由名稱決定版面，都不含就整頁空白（404 頁與 `/Article` 曾因此空白）。
- **後端需要 .NET 8 runtime**：`myback` 是 net8.0；2026-12-17 這台電腦只有 .NET 10 runtime，以 `DOTNET_ROLL_FORWARD=Major` 才能啟動。
- **待辦附件的大小限制沒有作用**：`myfrontvite/src/components/toDolist/DetailDiv.vue` 的 `changeFile` 在檔案超過 200,000 bytes 時先清空，下一行又把檔案存回去（2026-12-18 線上以 300,000 bytes 實測仍保留）。修之前要先決定超過上限時怎麼提示。
- **待辦交換順序可能寫入空值**：`toDoListStore.ts` 的 `changeItems` 在沒有先 `setDragIndex` 時會把 `undefined` 寫進清單（2026-12-18 直接呼叫實測）；畫面上由 `MyTasksView.vue` 的 `startChange` 擋住。
- **前端單元測試涵蓋範圍**：在 `myfrontvite` 跑 `npx vitest run`。有測試的是舊分頁重整、待辦與電影收藏的 store、上傳時間文字、電影搜尋（API 與頁面）、電影類型翻譯；履歷頁、待辦清單元件、電影收藏頁沒有測試。Cypress 只有範本 `cypress/e2e/example.cy.ts`。
- **部署後舊分頁換頁會自動重整一次**：程式有改動的部署會換掉 JS 檔名，部署前就開著的分頁會要到不存在的舊檔；2026-12-18 加上 `myfrontvite/src/router/reloadOnStaleChunk.ts` 處理。重整會清掉頁面上未保存的輸入；若重整後檔案仍載入失敗，該頁會是空白，60 秒內不再重試。
