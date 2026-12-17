# vue3Portfolio

| 資料夾 / 檔案 | 內容 |
|---|---|
| `myfrontvite/` | 前端（Vue 3 + Vite + Element Plus + Pinia + UnoCSS）：履歷網站（首頁、工作經歷、作品集），以及論壇、待辦清單、電影搜尋等作品頁。build 產物放在另一個 repo `Kevinaaaaqw.github.io`（GitHub Pages） |
| `myback/` | 後端（ASP.NET Core 8 Web API + EF Core + SQL Server），目前只有待辦清單 API |
| `forum.json` | 論壇 API 的設定檔（port 3001、前綴 `myback`），欄位格式與 Mockoon 相同 |
| `vue3PortfolioSQL`、`dataBase.bacpac` | SQL Server 資料庫備份 / 匯出 |

## 後端資料庫連線字串

連線字串不放在 `appsettings.json`（repo 是公開的）。依環境擇一設定：

**本機開發**：使用 .NET user-secrets（存在使用者目錄，不會進 git）

```bash
cd myback/myback
dotnet user-secrets set "ConnectionStrings:default" "Data Source=...;Initial Catalog=...;User ID=...;Password=...;TrustServerCertificate=true"
```

**部署**：設定環境變數 `ConnectionStrings__default`（兩個底線）。

未設定時後端仍可啟動，但第一次存取資料庫會失敗。
