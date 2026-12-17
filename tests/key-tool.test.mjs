import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import zlib from 'node:zlib';
const api = new Function(fs.readFileSync('js/key-tool.js', 'utf8') + 'return { restorePng, recoverKey }')();
test('restore and recover key; reject non-PNG', () => {
  const png = Buffer.alloc(40);
  png.set([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82]);
  png.writeUInt32BE(48, 16); png.writeUInt32BE(48, 20);
  png.writeUInt32BE(zlib.crc32(png.subarray(12, 29)), 29);
  const key = Buffer.from('00112233445566778899aabbccddeeff', 'hex');
  const enc = Buffer.concat([Buffer.from('5250474d560000000003010000000000', 'hex'), png]);
  for (let i = 0; i < 16; i++) enc[16 + i] ^= key[i];
  const ab = new Uint8Array(enc).buffer;
  assert.equal(api.recoverKey(ab), key.toString('hex'));
  assert.deepEqual(Buffer.from(api.restorePng(ab)), png);
  new Uint8Array(ab)[45] ^= 1;
  assert.equal(api.recoverKey(ab), null);
});
