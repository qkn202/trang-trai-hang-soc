// node hinhnho.mjs : chụp hình nhỏ của món lớn, cừu và xe hàng từ mô hình trong game, ghi vào assets/hinh-*.webp. Chạy
// lại khi đổi mô hình.
import { execFileSync } from 'node:child_process';
import { writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { moTrinhDuyet, moGame } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  { page, loi, dong } = await moGame(b, { w: 1200, h: 800 });
const H = await page.evaluate(async () => {
  const g = window.trai,
    S = g.S,
    { shoot, RA, THREE, bakedMat, datGl } = await import(new URL('thu/hinhmon.js', location.href).href);
  datGl(g.gl);
  S.story = 9;
  S.gap = true;
  S.khu = ['doi'];
  g.K.LON;
  for (const k of ['coixay', 'guong', 'nhakinh', 'sanbong']) await g.chuan(k);
  const v = g.vuon,
    out = {};
  const phan = (k) => {
      const q = new THREE.Mesh(v.parts[k][0][0], bakedMat(v.anh[k]));
      q.material.u.uMul.value.setRGB(1.06, 1.08, 1.02);
      q.castShadow = true;
      return q;
    },
    nhom = (...L) => {
      const n = new THREE.Group();
      n.add(...L);
      return n;
    };
  const canh = phan('coixayc');
  canh.position.set(0.27, 3.06, 1.17);
  canh.rotation.set(-0.1, 0.23, 0.35, 'YXZ');
  const banh = phan('guongb');
  banh.position.set(0, 0.62, 0);
  const kinh = g.datMoi.kinh.clone();
  kinh.visible = true;
  kinh.position.set(0, 0, 0);
  for (const [ten, n, look, size, from] of [
    ['coixay', nhom(phan('coixay'), phan('coixay2'), phan('coixay3'), canh), [0.1, 2.15, 0], 5.4, [0.45, 0.6, 1.6]],
    ['guong', nhom(phan('guong'), phan('guong2'), phan('guong3'), banh), [-0.5, 0.75, 0.6], 4.7, [0.45, 0.85, 1.6]],
    ['nhakinh', nhom(phan('nhakinh'), phan('nhakinh2'), phan('nhakinh3'), kinh), [0, 1.45, 0], 4.7, [0.45, 0.75, 1.6]],
    ['sanbong', nhom(phan('sanbong'), phan('sanbong2'), phan('sanbong3')), [0, 1.35, 0], 6.1, [0.4, 0.95, 1.6]],
    ['cuu', nhom(phan('cuu')), [0.05, 0.38, 0], 1.2, [0.35, 0.6, 1.6]],
    ['xehang', nhom(phan('xehang')), [0.1, 1.02, 0], 3.7, [0.35, 0.75, 1.6]],
  ]) {
    shoot(`t-${ten}`, n, { look, size, from, px: 256 });
    out[ten] = RA[`t-${ten}`];
  }
  return out;
});
for (const [k, d] of Object.entries(H)) {
  const t = join(tmpdir(), `hinh-${k}.png`);
  writeFileSync(t, Buffer.from(d.split(',')[1], 'base64'));
  execFileSync('python3', [
    '-c',
    `from PIL import Image; Image.open('${t}').save('assets/hinh-${k}.webp', quality=86, method=6)`,
  ]);
  rmSync(t);
}
console.log(Object.keys(H).join(' '), loi.length ? loi.join(' | ') : 'sạch lỗi');
await dong();
await b.close();
