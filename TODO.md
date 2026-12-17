# TODO / 已知問題

## 已知問題
- **舊資料庫帳密仍在 git 歷史**：2026-12-17 已從 `myback/myback/appsettings.json` 移除兩組連線字串（`default`、已註解的 `ndmc`），但決定不改寫歷史，舊帳密在公開 repo 的歷史中仍查得到。2026-12-17 使用者確認這兩組密碼沒有在其他地方使用；`default` 連的是已幾乎不用的舊電腦本機資料庫。`ndmc`（內網 172.x.x.x）是誰的伺服器仍未確認。
- **資料庫備份檔公開**：`vue3PortfolioSQL`、`dataBase.bacpac` 仍在版控中。bacpac 內含 `to_do_list`、`quadrants` 兩張表（2024-03-22 匯出）；`vue3PortfolioSQL` 內容未看過。
- **OMDb API key 寫死在前端**：`myfrontvite/src/api/project3Movie/movie/index.ts`。
- **`axios` 未列在 `package.json`**：程式直接 `import axios`，目前靠 `start-server-and-test` → `wait-on` 間接安裝（`npm ls axios` 確認）。
- **論壇、舊版待辦清單在線上沒有資料**：`/forum` 需要 `forum.json` 假資料伺服器（port 3001），`/toDoList` 需要 `myback` 後端（port 5678）＋ SQL Server，Cloudflare Pages 上兩者都沒有。
- **後端需要 .NET 8 runtime**：`myback` 是 net8.0；2026-12-17 這台電腦只有 .NET 10 runtime，以 `DOTNET_ROLL_FORWARD=Major` 才能啟動。
- **前端沒有單元測試**：`npx vitest run` 回「No test files found」（exit 1）；Cypress 只有範本 `cypress/e2e/example.cy.ts`。

## 尚未驗證
- 電影搜尋（`#/project3/search`）實際按搜尋能否查到結果。

## 待決定
- 論壇、舊版待辦清單要保留（改成靜態假資料）還是移除。
- 舊 repo `Kevinaaaaqw.github.io`（2026-12-17 已停止發布 Pages）是否封存。
- 資料庫備份檔是否移出版控。
