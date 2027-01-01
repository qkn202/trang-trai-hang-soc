// Tấm mặt đất nhiều lớp dựng bằng Blender (blender/matdat.py): R cỏ ngắn, G cỏ cao, B đất nện, A lòng suối. Tải sau khi
// trại đã mở, rồi hiện dần lên chứ không bật ra.
import * as THREE from '../vendor/three.min.js';
import { U } from './kit.js';

const xam = new THREE.DataTexture(new Uint8Array([128, 128, 128, 128]), 1, 1, THREE.RGBAFormat);
xam.needsUpdate = true;
U.uDat.value = xam;
const nghi = () => new Promise((ok) => setTimeout(ok, 0));
let dang = null,
  co = false;
/** Tệp là bốn tấm xám xếp dọc; gộp lại thành một tấm bốn kênh. Làm từng tấm một để máy yếu không khựng khung hình. */
export function taiMatDat() {
  return (dang ??= (async () => {
    const i = new Image();
    i.crossOrigin = 'anonymous' /* trong khung cách ly, thiếu dòng này thì không đọc được điểm ảnh */;
    i.src = 'assets/dat/dat.webp';
    await i.decode();
    const n = i.width,
      c = document.createElement('canvas'),
      x = c.getContext('2d', { willReadFrequently: true }),
      px = new Uint8Array(n * n * 4);
    c.width = c.height = n;
    for (let k = 0; k < 4; k++) {
      x.drawImage(i, 0, -k * n);
      const d = x.getImageData(0, 0, n, n).data;
      for (let y = 0; y < n; y++)
        for (let o = (n - 1 - y) * n * 4 + k, s = y * n * 4, e = s + n * 4; s < e; s += 4, o += 4) px[o] = d[s];
      await nghi();
    }
    const t = new THREE.DataTexture(px, n, n, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    t.anisotropy = 4;
    t.needsUpdate = true;
    U.uDat.value = t;
    co = true;
  })().catch((e) => {
    dang = null;
    throw e;
  }));
}
/** Mỗi khung: lớp chi tiết hiện dần trong chừng nửa giây. */
export function hienMatDat(dt) {
  if (co && U.uDatK.value < 1) U.uDatK.value = Math.min(1, U.uDatK.value + dt * 2);
}
