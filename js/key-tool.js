// Fork addition: read the key from one file, and preview PNGs without a key.
const PNG_HEAD = [137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82];

function crc32(b) {
  let c = -1;
  for (const x of b) { c ^= x; for (let i = 0; i < 8; i++) c = (c >>> 1) ^ (0xEDB88320 & -(c & 1)); }
  return (c ^ -1) >>> 0;
}

// Encrypted PNG → plain PNG without the key; null if it is not really a PNG (IHDR CRC fails).
function restorePng(buffer) {
  if (buffer.byteLength < 49) return null;
  const src = new Uint8Array(buffer);
  if (String.fromCharCode(...src.subarray(0, 5)) !== 'RPGMV') return null;
  const out = new Uint8Array(buffer.slice(16));
  out.set(PNG_HEAD);
  return crc32(out.subarray(12, 29)) === new DataView(out.buffer).getUint32(29) ? out.buffer : null;
}

// Key from an encrypted PNG: bytes 16–31 XOR the fixed PNG head.
function recoverKey(buffer) {
  if (!restorePng(buffer)) return null;
  const src = new Uint8Array(buffer, 16, 16);
  return PNG_HEAD.map((v, i) => (v ^ src[i]).toString(16).padStart(2, '0')).join('');
}

function keyFromSystem(text) {
  const m = /"encryptionKey"\s*:\s*"([0-9a-fA-F]{32})"/.exec(text);
  return m ? m[1].toLowerCase() : null;
}

if (typeof document !== 'undefined') (() => {
  const make = (tag, props, parent) => parent.appendChild(Object.assign(document.createElement(tag), props));
  const btn = make('button', { type: 'button', className: 'btn-primary', textContent: '🔑 讀取密鑰' }, document.body);
  btn.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:50';
  const dlg = make('dialog', {}, document.body);
  dlg.style.cssText = 'margin:auto;padding:20px;width:min(440px,90vw)';
  make('p', { textContent: '選擇加密圖片（.rpgmvp / .png_）或 System.json（可多選）' }, dlg);
  const pick = make('input', { type: 'file', multiple: true, accept: '.rpgmvp,.png_,.json' }, dlg);
  const out = make('p', { role: 'status' }, dlg);
  out.style.cssText = 'word-break:break-all;white-space:pre-line';
  const bar = make('div', {}, dlg);
  bar.style.cssText = 'display:flex;gap:8px;justify-content:flex-end';
  const action = text => make('button', { type: 'button', className: 'btn-ghost', textContent: text }, bar);
  const copy = action('複製'), apply = action('套用'), close = action('關閉');
  let key = '';
  const sync = () => { copy.disabled = !key; apply.disabled = !key || !S.files.size; };

  btn.onclick = () => { key = ''; pick.value = ''; out.textContent = ''; sync(); dlg.showModal(); };
  pick.onchange = async () => {
    const found = new Map();
    let failed = 0;
    for (const f of pick.files) {
      let k = null;
      try {
        k = /\.json$/i.test(f.name) ? keyFromSystem(await f.text()) : recoverKey(await f.slice(0, 49).arrayBuffer());
      } catch {}
      if (k) found.set(k, f.name); else failed++;
    }
    key = found.size === 1 ? [...found.keys()][0] : '';
    out.textContent = [...found].map(([k, n]) => `${k}（${n}）`).join('\n')
      + (found.size > 1 ? '\n找到多組不同密鑰，可能混到不同遊戲的檔案。' : '')
      + (failed ? `\n${failed} 個檔案讀不到密鑰（不是加密 PNG，或 System.json 內沒有密鑰）。` : '');
    sync();
  };
  copy.onclick = () => navigator.clipboard.writeText(key).then(() => { copy.textContent = '已複製'; setTimeout(() => copy.textContent = '複製', 1200); });
  apply.onclick = () => { S.keys = new Map(); applyKey(key); dlg.close(); };
  close.onclick = () => dlg.close();
})();
