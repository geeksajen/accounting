# 💸 輕記帳

一個用 **React + Vite + Firebase + GitHub Pages** 打造的極簡記帳 MVP。
零後端伺服器、零月費（Firebase Spark 免費方案）。

## 功能

- 📧 Email/密碼 + Google 一鍵登入
- ➕ 記一筆帳：收入/支出、金額、分類、日期、備註
- 📋 帳目列表：依日期分組、即時同步、可刪除
- 📊 本月總覽：收入 / 支出 / 結餘
- 🍩 本月支出分類占比（橫條圖）
- 🔒 資料隔離：每位使用者只看得到自己的帳

## 技術棧

| 層 | 技術 |
|---|---|
| 前端 | React 18 + Vite 5 + Tailwind CSS 3 |
| 路由 | React Router v6（HashRouter，適配 GitHub Pages）|
| 後端 | Firebase Auth + Firestore |
| 部署 | gh-pages / GitHub Actions |

---

## 本地啟動

```bash
npm install
cp .env.example .env.local   # 填入你的 Firebase 設定
npm run dev
```

### 設定 Firebase

1. 到 [Firebase Console](https://console.firebase.google.com/) 建立專案。
2. **Authentication → Sign-in method** → 啟用 **Email/Password** 與 **Google**。
3. **Firestore Database** → 建立資料庫（正式模式）。
4. **Firestore → Rules** → 貼上本專案的 `firestore.rules` 並發佈。
5. 專案設定 → 你的應用程式 → 複製 firebaseConfig 各欄位填進 `.env.local`。

### 建立 Firestore 索引

本 App 的查詢用到 `user_id + date + created_at` 複合索引。
第一次跑時若主控台出現錯誤連結，點它即可一鍵建立；
或直接用 CLI 部署 `firestore.indexes.json`：

```bash
firebase deploy --only firestore:indexes,firestore:rules
```

---

## 部署到 GitHub Pages

### 方式 A：手動一行部署

```bash
npm run deploy
```

> 注意：`.env.local` 不會被打包進雲端，需確保 build 時環境變數可用。
> 手動部署時請先在本機 `.env.local` 填好，`npm run deploy` 會用本機變數 build。

### 方式 B：GitHub Actions 自動部署

1. Repo **Settings → Secrets and variables → Actions → Variables** 新增 6 個 `VITE_FIREBASE_*` 變數。
2. push 到 `main`，`.github/workflows/deploy.yml` 會自動 build 並發佈到 `gh-pages` 分支。
3. **Settings → Pages** → Source 選 `gh-pages` 分支。

### 別忘了授權網域

部署後到 **Firebase → Authentication → Settings → Authorized domains**
加入 `你的帳號.github.io`，否則 Google 登入會失敗。

---

## 資料結構

集合 `transactions`：

```js
{
  user_id: "使用者 uid",
  type: "income" | "expense",
  amount: 120,
  category: "food",         // 見 src/utils/categories.js
  note: "午餐",
  date: "2026-06-06",       // yyyy-mm-dd
  created_at: <serverTimestamp>
}
```

## 之後可以加的功能

- 編輯既有帳目（目前 MVP 只能新增/刪除）
- 自訂分類、預算上限提醒
- 月份切換、年度報表、圓餅圖
- CSV 匯出、收據照片上傳（Firebase Storage）
