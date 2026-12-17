// Fork addition: key-free PNG/OGG preview, automatic key reading and a remembered key.
const PNG_HEAD = [137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82];
const isRpg = b => b.byteLength > 48 && String.fromCharCode(...new Uint8Array(b, 0, 5)) === 'RPGMV';

function crc32(b) {
  let c = -1;
  for (const x of b) { c ^= x; for (let i = 0; i < 8; i++) c = (c >>> 1) ^ (0xEDB88320 & -(c & 1)); }
  return (c ^ -1) >>> 0;
}

function restorePng(buffer) {
  if (!isRpg(buffer)) return null;
  const out = new Uint8Array(buffer.slice(16));
  out.set(PNG_HEAD);
  return crc32(out.subarray(12, 29)) === new DataView(out.buffer).getUint32(29) ? out.buffer : null;
}

// OGG: bytes 0–13 of the first page are fixed; 14–15 (serial) are repeated in the second page.
function restoreOgg(buffer) {
  if (!isRpg(buffer)) return null;
  const o = new Uint8Array(buffer.slice(16));
  const n = o[26];
  let next = 27 + n;
  for (let i = 0; i < n; i++) next += o[27 + i];
  if (next + 18 > o.length || String.fromCharCode(...o.subarray(next, next + 4)) !== 'OggS'
      || o[next + 16] !== o[16] || o[next + 17] !== o[17]) return null;
  o.set([79,103,103,83,0,2,0,0,0,0,0,0,0,0, o[next + 14], o[next + 15]]);
  return o.buffer;
}

function recoverKey(buffer) {
  const plain = restorePng(buffer) || restoreOgg(buffer);
  if (!plain) return null;
  const enc = new Uint8Array(buffer, 16, 16), p = new Uint8Array(plain, 0, 16);
  return [...p].map((v, i) => (v ^ enc[i]).toString(16).padStart(2, '0')).join('');
}

function keyFromSystem(text) {
  const m = /"encryptionKey"\s*:\s*"([0-9a-fA-F]{32})"/.exec(text);
  return m ? m[1].toLowerCase() : null;
}

function savedKey() { try { return localStorage.getItem('mvkey') || ''; } catch { return ''; } }

if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', () => {
  const L = (zh, en) => window.LANG === 'en' ? en : zh;
  const make = (tag, props, parent) => parent.appendChild(Object.assign(document.createElement(tag), props));
  const at = document.getElementById('theme-toggle');
  const btn = Object.assign(document.createElement('button'), { type: 'button', className: 'btn-ghost btn-sm' });
  at.before(btn);
  const show = k => { btn.textContent = k ? `🔑 ${k.slice(0, 4)}…${k.slice(-4)}` : L('🔑 密鑰', '🔑 Key'); };
  const remember = k => { if (!k) return; try { localStorage.setItem('mvkey', k); } catch {} show(k); };
  show(savedKey());

  const dlg = make('dialog', {}, document.body);
  dlg.style.cssText = 'margin:auto;padding:20px;width:min(440px,90vw);background:var(--s1);color:var(--t)';
  make('p', { textContent: L('密鑰會從加密圖片、OGG 或 System.json 自動讀取，也可手動貼上。', 'Read automatically from encrypted images, OGG or System.json; you can also paste it.') }, dlg);
  const input = make('input', { type: 'text', spellcheck: false, maxLength: 200 }, dlg);
  input.style.cssText = 'width:100%;margin:12px 0;font-family:var(--mono)';
  const bar = make('div', {}, dlg);
  bar.style.cssText = 'display:flex;gap:8px;justify-content:flex-end';
  const action = (text, fn) => make('button', { type: 'button', className: 'btn-ghost', textContent: text, onclick: fn }, bar);
  action(L('複製', 'Copy'), () => navigator.clipboard.writeText(input.value));
  action(L('套用', 'Apply'), () => {
    const k = parseKeyInput(input.value);
    if (!k) { input.select(); return; }
    remember(k);
    if (S.files.size) { S.keys = new Map(); applyKey(k); }
    dlg.close();
  });
  action(L('清除', 'Forget'), () => { try { localStorage.removeItem('mvkey'); } catch {} input.value = ''; show(''); });
  action(L('關閉', 'Close'), () => dlg.close());
  btn.onclick = () => { input.value = S.key || savedKey(); dlg.showModal(); };

  const commit = window.commitLibrary;
  window.commitLibrary = (...a) => { commit(...a); remember(a[2]); };

  document.addEventListener('drop', async e => {
    const [f, more] = e.dataTransfer?.files || [];
    if (f && !more && /^System\.json$/i.test(f.name)) { remember(keyFromSystem(await f.text())); btn.click(); }
  }, true);

  const open = window.openPickedFiles;
  window.openPickedFiles = async (picked, way) => {
    let found = null;
    for (const f of picked) {
      if (/^System\.json$/i.test(f.name)) found = keyFromSystem(await f.text());
      else if (/\.(rpgmvp|png_|rpgmvo|ogg_)$/i.test(f.name)) found = recoverKey(await f.arrayBuffer());
      if (found) break;
    }
    remember(found);
    // M4A still needs a key: offer the found or remembered one if it opens the file.
    const m4a = picked.find(f => /\.(rpgmvm|m4a_)$/i.test(f.name)), k = found || savedKey();
    if (m4a && k && !picked.some(f => /^System\.json$/i.test(f.name)) && keyOpens(await m4a.slice(0, 32).arrayBuffer(), k, true))
      picked = [...picked, new File([JSON.stringify({ encryptionKey: k })], 'System.json')];
    return open(picked, way);
  };

  // Loose files pile up, so give a way to empty the list; double-click resets the zoom.
  const clear = Object.assign(document.createElement('button'), { type: 'button', className: 'btn-ghost btn-sm', textContent: L('清空', 'Clear files'), hidden: true, onclick: () => location.reload() });
  btn.before(clear);
  const committed = window.commitLibrary;
  window.commitLibrary = (...a) => { committed(...a); clear.hidden = !a[0].loose; };
  if (matchMedia('(pointer:fine)').matches) EL.lbImg.addEventListener('dblclick', () => _lbReset());
});
