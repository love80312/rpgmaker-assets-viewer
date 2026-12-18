// Fork addition: Traditional Chinese (Taiwan) UI. Translates the DOM; upstream strings stay untouched.
(() => {
if (window.LANG === 'en') return;
const T = new Map(`Unknown layout, scanning for media|資料夾結構不明，正在掃描素材
No supported media files found|找不到支援的素材檔案
Make sure you selected a valid RPG Maker game folder|請確認選擇的是有效的 RPG Maker 遊戲資料夾
None found|沒有找到
Unique only on|僅顯示不重複：開啟
Unique only off|僅顯示不重複：關閉
Files with identical content will appear here|內容相同的檔案會顯示在這裡
Every file in this game has unique content|此遊戲的所有檔案內容都不重複
Opening archive|正在開啟封存檔
Opening files|正在開啟檔案
Opening game link|正在開啟遊戲連結
Indexed|已索引
Not an XYZ image|不是 XYZ 圖片
XYZ image too large|XYZ 圖片過大
XYZ image data is cut short|XYZ 圖片資料不完整
Key too short (needs 32 hex characters)|密鑰太短（需要 32 個十六進位字元）
Not a valid RGSSAD file (too short)|不是有效的 RGSSAD 檔案（檔案太短）
Not a valid RGSSAD file|不是有效的 RGSSAD 檔案
RGSSAD v0 is not supported (only v1 and v3 are supported)|不支援 RGSSAD v0（僅支援 v1 與 v3）
Unknown tool.|未知的工具。
Top folder|最上層資料夾
Same content, other name|內容相同、名稱不同
Same content|內容相同
Duplicates|重複檔案
ROOT|根目錄
(root)|（根目錄）
Root|根目錄
Files whose content also exists at another path|其他路徑也有相同內容的檔案
Unique only is on: identical copies are hidden|已啟用僅顯示不重複：相同副本已隱藏
Unique only: hide identical copies in every folder|僅顯示不重複：隱藏所有資料夾中的相同副本
Checking for duplicates…|正在檢查重複檔案…
No duplicates found|沒有找到重複檔案
Reading sizes and lengths…|正在讀取尺寸與長度…
Matching files appear as they are checked|符合的檔案會在檢查後陸續顯示
No files match the filter|沒有符合篩選條件的檔案
Try a different keyword or widen the filter|請換關鍵字或放寬篩選條件
Widen the ranges or clear the filter|請放寬範圍或清除篩選
No media files in this folder|此資料夾沒有媒體檔案
Only images and audio are shown|僅顯示圖片與音訊
Nothing could be downloaded.|沒有任何檔案可下載。
Hide|隱藏
Cancelling…|正在取消…
Switch to English|Switch to English
Assets|素材
Carry on with|要繼續開啟
from MakerLens Events?|（來自事件檢視器）嗎？
Your browser asks once more before this page may read it. Nothing is uploaded.|瀏覽器會再詢問一次是否允許讀取，不會上傳任何資料。
Allow and open|允許並開啟
Enter|Enter 鍵
Space|空白鍵
for personal use with games you own or have permission to study. Redistributing extracted assets may violate the game's license or copyright.|僅供個人處理自己擁有或獲准研究的遊戲。散布取出的素材可能違反遊戲授權條款或著作權。
Legal:|法律聲明：
Legal notice|法律聲明
Open source|開放原始碼
Made on this device and sent nowhere. Your folder name is shown as [folder]; read the rest before you share it.|內容僅在本機產生，不會傳送。資料夾名稱以 [folder] 顯示；分享前請先檢查其餘內容。
Ask in Discussions|前往原專案討論區
A game published with rpgmaker-web-toolkit, even if it is private|以 rpgmaker-web-toolkit 發布的遊戲，私人遊戲也可以
Link made in the game (|在遊戲中產生的連結（
⚙ → Share → MakerLens link|⚙ → Share → MakerLens link
The link holds a read-only key. This page sends it only to the game's own site, never to MakerLens, and forgets it when you close the tab. The game does not have to be public.|連結內含唯讀金鑰。本頁只會將它傳給該遊戲自己的網站，不會傳給 MakerLens，關閉分頁後即清除。遊戲不必公開。
How to make a link|如何產生連結
Close search|關閉搜尋
Scan folders|掃描資料夾
Detect game|偵測遊戲
Index files|建立檔案索引
Thumbnails on screen|畫面上的縮圖
Read archive|讀取封存檔
Decrypt file table|解密檔案表
Index media|建立素材索引
Connect to the game|連線到遊戲
No media found|找不到素材
Access was not allowed. Choose the folder with Select Game Folder instead.|未獲得存取權限，請改用「選擇遊戲資料夾」。
Could not reach the game. Check the link and your connection.|無法連線到遊戲，請檢查連結與網路。
Only games published with the toolkit (an https://….workers.dev address) can be opened this way.|只有用該工具組發布的遊戲（https://….workers.dev 網址）能用此方式開啟。
Open a game link|開啟遊戲連結
Paste the link made by the toolkit.|請貼上工具組產生的連結。
The game address in the link is not valid.|連結中的遊戲網址無效。
The game’s file list is not readable.|無法讀取遊戲的檔案清單。
The game’s sign-in page answered instead of the game. Ask its owner for a new link (made in the game: ⚙ → Share → MakerLens link; the owner may need to run rwk deploy once more).|回應的是登入頁面而非遊戲。請向擁有者索取新連結（遊戲內 ⚙ → Share → MakerLens link；擁有者可能需要重新執行 rwk deploy）。
The link’s token looks damaged. Copy the whole link again.|連結中的權杖似乎已損壞，請重新複製完整連結。
This game does not support MakerLens links yet. Its owner has to update the toolkit and publish it again.|此遊戲尚不支援此類連結，擁有者需更新工具組並重新發布。
This game lists no images or audio.|此遊戲沒有列出任何圖片或音訊。
This is not a MakerLens link. It should look like …/#game=https://…workers.dev&t=…|連結格式不符，應類似 …/#game=https://…workers.dev&t=…
This link has expired or was stopped. Ask the owner of the game for a new one.|連結已過期或停用，請向遊戲擁有者索取新連結。
Selected: press Ctrl+C|已選取，請按 Ctrl+C
Copied|已複製
Search files|搜尋檔案
Search files…|搜尋檔案…
Search files (/)|搜尋檔案（/）
Search|搜尋
Show indexing progress|顯示索引進度
Indexing|建立索引中
About|關於
Toggle theme|切換主題
Switch to eye-care theme|切換為護眼主題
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
  [/^"(.*)" is a folder inside the game and holds no images or audio\. Select the folder above it instead, the game's main folder:.*$/, (m, n) => `「${n}」是遊戲內部的資料夾，沒有圖片或音訊。請改選上一層：遊戲主資料夾（內含 img/ 與 audio/，或 Graphics/ 與 Audio/，或 .rgss 封存檔，通常和 Game.exe 在同一層）。`],
  [/^No images or audio found(?: in "(.*)")?\. Select the game's main folder:.*$/, (m, n) => `找不到圖片或音訊${n ? `（「${n}」中）` : ''}。請選擇遊戲主資料夾（內含 img/ 與 audio/，或 Graphics/ 與 Audio/，或 .rgss 封存檔，通常和 Game.exe 在同一層）。`],
  [/^Indexing in background: ([\d,]+) \/ ([\d,]+) files(, still scanning folders)?\. Thumbnails load as you scroll\.$/, (m, a, b, c) => `背景索引中：${a}／${b} 個檔案${c ? '，仍在掃描資料夾' : ''}。捲動時才載入縮圖。`],
  [/^Loop (.+) → end$/, '循環 $1 → 結尾'], [/^Loop (.+) → (.+)$/, '循環 $1 → $2'],
  [/^([\d,]+) identical cop(?:y|ies)$/, '$1 個相同副本'], [/^([\d,]+) folders?$/, '$1 個資料夾'],
  [/^([\d,]+) cop(?:y|ies) hidden$/, '已隱藏 $1 個副本'],
  [/^no duplicates$/, '沒有重複檔案'], [/^([\d,]+) files have a copy$/, '$1 個檔案有重複'],
  [/^[Cc]hecking (?:duplicates )?(\d+)%$/, '檢查重複中 $1%'],
  [/^reading ([\d,]+) more…$/, '尚在讀取 $1 個…'], [/^([\d,]+) unreadable$/, '$1 個無法讀取'],
  [/^images$/, '圖片'], [/^audio$/, '音訊'],
  [/^… and (\d+) more$/, '…另有 $1 個'], [/^([\d,]+) files?$/, '$1 個檔案'],
  [/^Download failed: (.*)$/, '下載失敗：$1'],
  [/^([\d,]+) file\(s\) saved, ([\d,]+) skipped:$/, '已儲存 $1 個檔案，略過 $2 個：'],
  [/^Invalid header.*$/, '檔頭不符：密鑰錯誤，或不是 MV／MZ 檔案'],
  [/^([\d,]+) images? · ([\d,]+) audio$/, '$1 張圖片 · $2 個音訊'],
  [/^([\d,]+) images?$/, '$1 張圖片'], [/^([\d,]+) audio$/, '$1 個音訊'],
  [/^([\d,]+) entries$/, '$1 個項目'],
  [/^The game answered with an error \((\d+)\)\.$/, '遊戲回應錯誤（$1）。'],
  [/^"(.*)" is a (.*) archive\..*$/, '「$1」是 $2 封存檔，本工具只能開啟 RPG Maker 封存檔。'],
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
  if (k.includes('·')) { const out = s.split('·').map(x => { const t = x.trim(), v = tr(t); return x.replace(t, () => v); }).join('·'); if (out !== s) return out; }
  return s;
}
window.alert = (a => m => a(String(m).split('\n').map(tr).join('\n')))(window.alert.bind(window));
function walk(n) {
  if (n.nodeType === 3) {
    if (n.parentElement?.closest(SKIP) && !/^(Duplicates|Top folder|Same content, other name)$/.test(n.data.trim())) return;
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
