# vue3Portfolio

| 資料夾 / 檔案 | 內容 |
|---|---|
| `myfrontvite/` | 前端（Vue 3 + Vite + Element Plus + Pinia + UnoCSS）：履歷網站（首頁、工作經歷、作品集），以及待辦清單、電影搜尋等作品頁 |
| `myback/` | 後端（ASP.NET Core 8 Web API + EF Core + SQL Server），目前只有待辦清單 API |
| `forum.json` | 論壇 API 的設定檔（port 3001、前綴 `myback`），欄位格式與 Mockoon 相同 |

資料庫備份（`vue3PortfolioSQL`、`dataBase.bacpac`）已於 2026-12-18 移出 repo，另存於本機 repo 外的 `vue3Portfolio-db-backup` 資料夾；舊版仍可從 git 歷史取得。

## 部署

前端部署在 Cloudflare Pages：https://portfolio-3cy.pages.dev/ （連接本 repo 的 `main` 分支）。

| Cloudflare Pages 設定 | 值 |
|---|---|
| 根目錄 | `myfrontvite` |
| 建置命令 | `npm run build` |
| 輸出目錄 | `dist` |
| 環境變數 | `NODE_VERSION=22`、`CYPRESS_INSTALL_BINARY=0` |

網址不含 `#`（2026-12-18 起，路由用 `createWebHistory`），直接開 `/projects` 等子路徑時，主機要把找不到的網址都回傳 `index.html`。Cloudflare Pages 在輸出目錄沒有 `404.html` 時就是這樣運作，所以不要新增 `404.html`；換主機時要自行設定。

論壇（`/forum`）與舊版待辦清單（`/toDoList`）需要 `forum.json` 假資料伺服器 / `myback` 後端，Cloudflare 上沒有這兩者，2026-12-18 已拿掉這兩組路由（頁面程式仍保留在 `myfrontvite/src/views/`）。

舊站 `Kevinaaaaqw.github.io` 已於 2026-12-17 停止發布（GitHub Pages unpublished），repo 保留、不封存，2026-12-18 改為私人。

## 後端資料庫連線字串

連線字串不放在 `appsettings.json`（repo 是公開的）。依環境擇一設定：

**本機開發**：使用 .NET user-secrets（存在使用者目錄，不會進 git）

```bash
cd myback/myback
dotnet user-secrets set "ConnectionStrings:default" "Data Source=...;Initial Catalog=...;User ID=...;Password=...;TrustServerCertificate=true"
```

**部署**：設定環境變數 `ConnectionStrings__default`（兩個底線）。

未設定時後端仍可啟動，但第一次存取資料庫會失敗。
