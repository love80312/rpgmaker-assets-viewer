# RPG Maker 素材檢視器

改作自 [Kokoroou/rpgmaker-assets-viewer](https://github.com/Kokoroou/rpgmaker-assets-viewer)（MIT），非官方版本。詳見 [LEGAL.md](LEGAL.md)。

解壓縮後開啟 `index.html`。檔案只在本機處理，不會上傳。

## 支援格式

| 引擎 | 檔案 | 密鑰 |
|---|---|---|
| MV／MZ 圖片 | `.rpgmvp`、`.png_` | 加密的 PNG 不需要 |
| MV／MZ 音訊 | `.rpgmvo`、`.rpgmvm`、`.ogg_`、`.m4a_` | 需要 |
| XP／VX／VX Ace | `.rgssad`、`.rgss2a`、`.rgss3a` | 自動從封存檔讀取 |
| 2000／2003 | 一般素材與 `.xyz` | 不需要 |

## 功能

- 開啟：選擇或拖放遊戲資料夾（含 `Game.exe` 或 `RPG_RT.exe` 的那層），也可單獨開封存檔或素材檔。
- 瀏覽：縮圖、大圖、音訊播放、行走動畫。
- 搜尋與篩選：檔名、類型、圖片尺寸、音訊長度、隱藏重複檔案。
- 匯出：單檔下載，或目前資料夾顯示的檔案打包成 ZIP（不含子資料夾）。
- 讀取密鑰：右下角按鈕，選加密 PNG 或 `System.json`，可複製或套用。

## 限制

- 不能重新加密或封裝素材。
- 無法只靠音訊檔推算密鑰。
- 部分頁面與訊息仍是英文；譯文在 `js/zh-tw.js`。

僅供處理自己的素材或已取得授權的遊戲。
