// Fork addition: Traditional Chinese (Taiwan) UI. Translates the DOM; upstream strings stay untouched.
(() => {
const T = new Map(`Search files|搜尋檔案
Search files…|搜尋檔案…
Search files (/)|搜尋檔案（/）
Search|搜尋
Show indexing progress|顯示索引進度
Indexing|建立索引中
About|關於
Toggle theme|切換主題
Switch to dark theme|切換為深色主題
Switch to light theme|切換為淺色主題
Open game folder|開啟遊戲資料夾
Open Folder|開啟資料夾
Folders|資料夾
View RPG Maker assets|檢視 RPG Maker 素材
Preview encrypted images and audio, right in your browser.|直接在瀏覽器中預覽加密的圖片與音訊。
Select Game Folder|選擇遊戲資料夾
or drop it anywhere on this page|或拖放到此頁面任意處
Supported engines|支援的引擎
or|或
View another way|其他開啟方式
Your files never leave your device|檔案不會離開你的裝置
your files never leave your device.|檔案不會離開你的裝置。
Privacy|隱私權
Private:|隱私：
Terms|條款
Copyright|著作權
FAQ|常見問題
Toggle sidebar|顯示／隱藏側邊欄
Filter|篩選
Filter by type, image size or audio length|依類型、圖片尺寸或音訊長度篩選
Filter by type, size or length|依類型、尺寸或長度篩選
Unique only: hide files whose content is identical to another one (checked in the background)|僅顯示不重複：隱藏內容相同的檔案（背景檢查）
Unique only: hide identical copies|僅顯示不重複：隱藏相同副本
Unique only|僅顯示不重複
Duplicates|重複檔案
Some files are encrypted and no key was found: enter the game's key|部分檔案已加密且找不到密鑰：請輸入遊戲密鑰
Enter key|輸入密鑰
Download the files shown in this folder as one ZIP|將此資料夾顯示的檔案打包成 ZIP 下載
Download this folder as ZIP|將此資料夾下載為 ZIP
Download ZIP|下載 ZIP
Thumbnail size|縮圖大小
Clear|清除
Type|類型
All|全部
Images|圖片
Audio|音訊
Image width|圖片寬度
Image height|圖片高度
min|最小
max|最大
Minimum width in pixels|最小寬度（像素）
Maximum width in pixels|最大寬度（像素）
Minimum height in pixels|最小高度（像素）
Maximum height in pixels|最大高度（像素）
Common sizes|常用尺寸
VX/VX Ace tiles, MV/MZ icons|VX／VX Ace 圖塊、MV／MZ 圖示
MV/MZ tiles|MV／MZ 圖塊
MV/MZ face sheets|MV／MZ 臉圖
MV/MZ default screen|MV／MZ 預設畫面
Audio length|音訊長度
s or m:ss|秒或 分:秒
Minimum length, seconds or m:ss|最短長度（秒或 分:秒）
Maximum length, seconds or m:ss|最長長度（秒或 分:秒）
Read from file headers on this device.|於本機讀取檔頭資訊。
No items found|找不到項目
Try a different keyword|請嘗試其他關鍵字
This folder is empty.|此資料夾是空的。
Preview|預覽
Close (Esc)|關閉（Esc）
Close|關閉
Previous (←)|上一個（←）
Previous|上一個
Next (→)|下一個（→）
Next|下一個
Download|下載
Walk animation|行走動畫
Character|角色
Direction|方向
Down|下
Left|左
Right|右
Up|上
How to use|使用方式
Click|點選
and select the game's main folder (the one next to|，選擇遊戲主資料夾（內含
Browse folders in the sidebar and click any asset to preview it; the preview's download button saves that file.|在側邊欄瀏覽資料夾，點選素材即可預覽；預覽畫面的下載按鈕可儲存該檔案。
Drag the sidebar edge to resize it. Resize and theme preferences are saved automatically.|拖曳側邊欄邊緣可調整寬度；寬度與主題設定會自動儲存。
Keyboard shortcuts|鍵盤快速鍵
Open the selected file|開啟所選檔案
Previous file in the preview|預覽上一個檔案
Next file in the preview|預覽下一個檔案
Close the preview or a dialog|關閉預覽或對話方塊
Drop to open|放開以開啟
Game folder or .rgssad / .rgss2a / .rgss3a archive|遊戲資料夾或 .rgssad／.rgss2a／.rgss3a 封存檔
Opening game folder|正在開啟遊戲資料夾
Details for a bug report|錯誤回報詳細資訊
Copy details|複製詳細資訊
Report a problem|回報問題
Processed on your device, nothing is uploaded|僅在本機處理，不會上傳
Cancel|取消
Back|返回
Open|開啟
Archive|封存檔
Individual files|個別檔案
Any image or audio, such as|任何圖片或音訊，例如
; add|；加密檔案請一併加入
for encrypted ones|
Game link|遊戲連結
Key of the game (|遊戲密鑰（
in|位於
32 letters and digits, 0–9 and a–f|32 個字元（0–9、a–f）
These files are encrypted. Copy the key from the game's|這些檔案已加密。請從遊戲的
, or pick that file together with them. The key stays in this tab only.|複製密鑰，或一併選取該檔案。密鑰只保留在此分頁。
Enter the game's key|輸入遊戲密鑰
A key has 32 letters and digits (0–9 and a–f).|密鑰必須是 32 個字元（0–9、a–f）。
This key does not open these files. Check that it comes from the same game.|此密鑰無法解開這些檔案，請確認來自同一款遊戲。
All files indexed|所有檔案已完成索引
Game folder indexed|遊戲資料夾索引完成
Indexing game folder|正在索引遊戲資料夾
Could not open this game|無法開啟此遊戲
Could not read this folder.|無法讀取此資料夾。
not encrypted|未加密
encrypted|已加密
MIDI: browsers cannot play it. Download it to play it in a media player.|瀏覽器無法播放 MIDI，請下載後用媒體播放器播放。`.split('\n').map(l => l.split('|')));
const P = [
  [/^Indexing ([\d,]+) \/ ([\d,]+) files$/, '索引中 $1／$2 個檔案'],
  [/^([\d,]+) files? in this game$/, '此遊戲共 $1 個檔案'],
  [/^([\d,]+) (?:files?|items?)$/, '$1 個檔案'],
  [/^Same content as:\n/, '內容相同的檔案：\n'],
  [/^✕ None of these files is an image or audio file.*$/, '✕ 所選檔案中沒有可辨識的圖片或音訊。'],
  [/^No key: this game has no data\/System\.json.*$/, '沒有密鑰：找不到 data/System.json。請開啟遊戲主資料夾，或使用「輸入密鑰」。'],
  [/ · encrypted$/, ' · 已加密'], [/ · not encrypted$/, ' · 未加密'],
];
const SKIP = 'script,style,code,.card-name,.f-name,#lb-name';   // file and folder names stay as they are
function tr(s) {
  const k = s.replace(/[^\S\n]+/g, ' ').trim();
  if (!k) return s;
  if (T.has(k)) return T.get(k);
  for (const [re, to] of P) if (re.test(k)) return k.replace(re, to);
  return s;
}
function walk(n) {
  if (n.nodeType === 3) {
    if (n.parentElement?.closest(SKIP)) return;
    const v = tr(n.data); if (v !== n.data) n.data = v;
    return;
  }
  if (n.nodeType !== 1) return;
  for (const a of ['title', 'placeholder', 'aria-label']) {
    const v = n.getAttribute(a); if (v && !n.matches('.card-name,.f-name,#lb-name')) { const t = tr(v); if (t !== v) n.setAttribute(a, t); }
  }
  n.childNodes.forEach(walk);
}
document.documentElement.lang = 'zh-Hant-TW';
document.title = 'RPG Maker 素材檢視器';
walk(document.body);
new MutationObserver(ms => ms.forEach(m => m.type === 'childList' ? m.addedNodes.forEach(walk) : walk(m.target)))
  .observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['title', 'placeholder', 'aria-label'] });
})();
