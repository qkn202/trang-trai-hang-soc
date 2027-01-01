// Tải một tấm hình làm bề mặt 3D. Trình duyệt mới giải mã ở luồng phụ, nên trại không khựng lúc hình về; máy cũ thì
// dùng thẻ ảnh như thường.
import * as THREE from '../vendor/three.min.js';

const CACH = { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' },
  L = new THREE.TextureLoader();
let hong = false;
/* Vài trình duyệt (Safari trước 17, khung web trong ứng dụng trên iPhone cũ) nhận lệnh lật hình mà không lật. Thử
   thật một tấm hai điểm ảnh, trên đỏ dưới xanh, thay vì đoán theo tên máy. */
const phu = (async () => {
  try {
    const c = document.createElement('canvas');
    c.width = 1;
    c.height = 2;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.fillStyle = '#f00';
    x.fillRect(0, 0, 1, 1);
    x.fillStyle = '#00f';
    x.fillRect(0, 1, 1, 1);
    const b = await createImageBitmap(await new Promise((ok) => c.toBlob(ok)), CACH);
    x.clearRect(0, 0, 1, 2);
    x.drawImage(b, 0, 0);
    const d = x.getImageData(0, 0, 1, 1).data;
    return d[2] > 200 && d[0] < 60;
  } catch {
    return false;
  }
})();
/** srgb: hình màu, không thì là bảng số (gồ ghề, độ nhẵn). */
export async function taiHinh(url, { srgb = true, muot = 4 } = {}) {
  let t;
  if (!hong && (await phu))
    try {
      const r = await fetch(url, { credentials: 'same-origin' });
      if (!r.ok) throw new Error(`${r.status} ${url}`);
      t = new THREE.Texture(await createImageBitmap(await r.blob(), CACH));
      t.flipY = false;
      t.needsUpdate = true;
    } catch (e) {
      if (!/^\d/.test(e?.message)) hong = true; /* trang nhúng chặn fetch: từ sau đi thẳng đường thẻ ảnh */
    }
  if (!t) {
    t = await L.loadAsync(url);
    await t.image.decode?.().catch(() => 0);
  }
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = muot;
  return t;
}
