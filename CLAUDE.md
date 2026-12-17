# 專案規則

- 待辦事項與已知問題寫在 `TODO.md`，不寫在本檔。
- 改了前端後，commit 前在 `myfrontvite` 跑 `npm run build`（含 `vue-tsc` 型別檢查）並確認通過：Cloudflare Pages 部署時跑的就是這個指令。
- 推上 `main` 會自動部署到 https://portfolio-3cy.pages.dev/ ，推之前先在本機（`npm run dev`）確認畫面。
- 連線字串、密碼、token 不放進 repo：後端用 `dotnet user-secrets` 或環境變數 `ConnectionStrings__default`（見 `README.md`）。
