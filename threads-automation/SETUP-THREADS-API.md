# 🌙 布丁狗與馬克（@1130marc）每晚 20:00 Threads 全自動發文設定指南

這套排程系統使用 **GitHub Actions（雲端免費排程）＋ Meta 官方 Threads API**，設定完成後**就算你晚上 20:00 已經睡覺、電腦也關機**，系統每天晚上 20:00（台灣時間）都會準時從 `threads-automation/queue.json` 挑出下一篇療癒插畫貼文自動發佈到 `@1130marc`，並自動在第一則留言附上你的網站連結！

---

## 只需要做一次的 3 個步驟（約 5 分鐘）

### 步驟 1：到 Meta Developers 取得官方 Threads Access Token（免費）
1. 打開 https://developers.facebook.com/apps/ 並登入。
2. 點 **建立應用程式（Create App）** → 類型選 **存取 Threads API（Access the Threads API）** → 應用程式名稱填 `Marc Pompompurin Auto`。
3. 進入左側 **使用案例 → 自訂（Threads API）** → 勾選權限：
   - `threads_basic`
   - `threads_content_publish`
4. 到左側 **應用程式角色 → 角色**，把自己（`@1130marc`）加為 **Threads 測試人員**，並到 Threads App 的「設定 → 帳號 → 網站權限 → 邀請」按接受。
5. 回到 Meta Developers 的 **Threads API → 存取權杖產生器（User Token Generator）**，對 `@1130marc` 點 **產生權杖（Generate Token）**，複製得到的：
   - **長效存取權杖（`THREADS_ACCESS_TOKEN`）**（有效期 60 天，到期前跑 `node threads-automation/refresh-token.mjs` 即可免費延長 60 天）
   - **Threads 使用者 ID（`THREADS_USER_ID`）**（可直接在瀏覽器打開 `https://graph.threads.net/v1.0/me?fields=id,username&access_token=你的權杖` 看到一串數字 `id`）

---

### 步驟 2：把 2 個密鑰填進 GitHub 倉庫（安全加密，不會公開）
1. 打開你的 GitHub 倉庫設定頁：
   https://github.com/marc60809-creator/marc60809-creator.github.io/settings/secrets/actions
2. 點右上角 **New repository secret**，依序新增兩筆：
   - Name: `THREADS_USER_ID` → Value: 貼上你的數字 ID
   - Name: `THREADS_ACCESS_TOKEN` → Value: 貼上你的長效權杖

---

### 步驟 3：立即測試一次！
1. 打開你的 GitHub Actions 頁面：
   https://github.com/marc60809-creator/marc60809-creator.github.io/actions/workflows/daily-threads-post.yml
2. 點右側 **Run workflow**：
   - 先選 `dry_run: true` 可預覽今晚會發哪一篇（不實際發文）。
   - 確認沒問題後選 `dry_run: false` 立刻發佈第一篇測試！
3. 之後每天台灣時間 **20:00**（UTC 12:00），雲端就會自動準時幫你上架貼文，完全不打擾你的睡眠時間 🌙✨

---

## 日常如何新增或修改貼文？
- 所有排程貼文都在 `threads-automation/queue.json`，隨時可以直接編輯文字、換配圖或新增更多篇。
- 當 14 篇全部發完後，系統會自動重新輪播，也可以透過 Antigravity 排程自動幫你補充最新療癒文案！
