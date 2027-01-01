// Sổ giống lạ của giáo sư Sprout: mười sáu giống, cách lai, phấn đã góp, chọn giống nào mọc ở lần gieo sau.
import { CROPS, ITEMS } from './rules.js';
import {
  CAU_DO,
  CHAU_TOI_DA,
  GIO_NHUOM,
  GIONG,
  soNhuom,
  MOC_GIONG,
  PHAN_CHAU,
  SO_GIONG,
  cachLai,
  chonGiong,
  daCo,
  moDuocGiong,
  soChau,
  uomChau,
} from './laigiong.js';

const nho = {},
  nhoChau = {},
  KHOA_THANG = 'hang-soc-giong-thang',
  thangSet = new Set();
try {
  for (const id of JSON.parse(localStorage.getItem(KHOA_THANG) ?? '[]')) if (Object.hasOwn(GIONG, id)) thangSet.add(id);
} catch {
  /* chế độ riêng tư */
}
const daThang = (id) => thangSet.has(id);
function ghiThang(id) {
  if (!Object.hasOwn(GIONG, id)) return;
  thangSet.add(id);
  try {
    localStorage.setItem(KHOA_THANG, JSON.stringify([...thangSet]));
  } catch {
    /* không lưu được thì thôi */
  }
}
/** Hình nông sản nhuộm theo màu giống. Hình gốc giữ độ sáng tối, chỉ đổi sắc. */
export async function hinhGiong(id, src) {
  if (nho[id]) return nho[id];
  const i = new Image();
  i.src = src;
  await i.decode();
  const c = document.createElement('canvas'),
    w = (c.width = Math.min(160, i.naturalWidth)),
    h = (c.height = Math.round((w * i.naturalHeight) / i.naturalWidth)),
    x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(i, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h),
    a = d.data,
    m = [1, 3, 5].map((k) => parseInt(GIONG[id][3].slice(k, k + 2), 16));
  for (let q = 0; q < a.length; q += 4) {
    const [r, g, b] = [a[q], a[q + 1], a[q + 2]],
      xanh = Math.max(0, Math.min(1, (g - Math.max(r, b * 1.02)) / 26)),
      s = (r * 0.36 + g * 0.5 + b * 0.14) / 165,
      t = 1 - xanh;
    for (let k = 0; k < 3; k++)
      a[q + k] = a[q + k] * (1 - t) + Math.min(255, m[k] * s + (s > 1 ? (s - 1) * 90 : 0)) * t;
  } // phần lá xanh giữ nguyên
  x.putImageData(d, 0, 0);
  return (nho[id] = c.toDataURL('image/png'));
}
/** Hình nhỏ cho khay Xây: chậu đất nung vẽ tay có cây giống lạ ở trên. */
export async function hinhChau(id, srcCay) {
  if (nhoChau[id]) return nhoChau[id];
  const u = await hinhGiong(id, srcCay),
    i = new Image();
  i.src = u;
  await i.decode();
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  x.drawImage(i, 20, 4, 88, 84);
  x.fillStyle = '#5a361c';
  x.beginPath();
  x.ellipse(64, 77, 30, 7, 0, 0, Math.PI * 2);
  x.fill();
  const g = x.createLinearGradient(32, 74, 96, 120);
  g.addColorStop(0, '#d87a45');
  g.addColorStop(0.55, '#bd6130');
  g.addColorStop(1, '#8f431d');
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(35, 80);
  x.lineTo(93, 80);
  x.lineTo(84, 118);
  x.quadraticCurveTo(64, 123, 44, 118);
  x.closePath();
  x.fill();
  x.strokeStyle = '#5a2d14';
  x.lineWidth = 2.6;
  x.stroke();
  x.fillStyle = '#df8550';
  x.beginPath();
  x.roundRect(31, 73, 66, 11, 5);
  x.fill();
  x.stroke();
  return (nhoChau[id] = c.toDataURL('image/png'));
}
const quaChu = (q) => (q.mon ? ITEMS[q.mon].vi.toLowerCase() : `${q.bag.phan} phân bò`);
/** g: S, open, sheet, snd, hint, icon, luu */
export function moSoGiong(g, moi = null) {
  const s = g.S,
    co = s.lai?.co ?? [],
    ke = MOC_GIONG.find(([n]) => n > co.length),
    duPhan = (s.bag?.phan ?? 0) >= PHAN_CHAU;
  g.open(
    `<div class="dauLon">${g.icon('x-kehat') ? `<img src="${g.icon('x-kehat')}" alt="">` : ''}<h2>Sổ giống lạ</h2></div><p>${moi ? `<b>${GIONG[moi][2]}!</b> ${GIONG[moi][5]}` : 'Trồng hai giống khác nhau ở hai luống sát bên rồi tưới đều. Mỗi lần gặt được một chút phấn, đủ phấn thì lần gieo sau mọc ra giống lạ.'}</p>
  <p class="phu">Đã có ${co.length} trên ${SO_GIONG} giống.${ke ? ` Đủ ${ke[0]} giống thì được ${quaChu(ke[1])}.` : ''} Có giống rồi, gặt thêm ${GIO_NHUOM} giỏ là bác Molly nấu được nồi sơn đúng màu đó để sơn nhà.</p>
  <div class="luoiGiong">${Object.entries(GIONG)
    .map(([id, [c, , ten, , can]]) => {
      const d = daCo(s, id),
        n = Math.min(can, s.lai?.phan?.[id] ?? 0),
        chon = s.lai?.chon?.[c] === id,
        mo = moDuocGiong(s, id),
        thang = daThang(id),
        sc = d ? soChau(s, id) : 0;
      return `<figure class="${d ? 'co' : ''} ${moi === id ? 'vuaCo' : ''}"><img data-hinh="${id}" src="${g.icon(c)}" alt=""><figcaption><b>${d || n ? ten : '???'}</b><small>${d ? GIONG[id][5] : mo ? (thang ? cachLai(id) : CAU_DO[id]) : 'Chưa mở đủ hai giống cây'}</small></figcaption>${d ? `<button data-chon="${id}" aria-pressed="${chon}">${chon ? 'Đang gieo giống này' : 'Gieo giống này'}</button><button class="uomChau" data-uom="${id}" ${sc < CHAU_TOI_DA && duPhan ? '' : 'disabled'}>${sc >= CHAU_TOI_DA ? 'Đã đủ 2 chậu' : 'Ươm vào chậu (3 phân)'}</button><small class="noiSon ${soNhuom(s, id) >= GIO_NHUOM ? 'du' : ''}" style="--c:${GIONG[id][3]}"><i></i>${soNhuom(s, id) >= GIO_NHUOM ? 'Đã có màu sơn này' : `Màu sơn: ${soNhuom(s, id)}/${GIO_NHUOM} giỏ`}</small>` : mo ? `<i class="phanLai" aria-label="${n} trên ${can} lần gặt">${Array.from({ length: can }, (_, i) => `<u class="${i < n ? 'du' : ''}"></u>`).join('')}</i>${thang ? '' : `<button class="noiThang" data-thang="${id}">Nói thẳng</button>`}` : ''}</figure>`;
    })
    .join('')}</div>`,
    (b) => {
      b.querySelectorAll('[data-hinh]').forEach((e) => {
        const id = e.dataset.hinh;
        hinhGiong(id, g.icon(GIONG[id][0]))
          .then((u) => {
            e.src = u;
            e.classList.add('mau');
          })
          .catch(() => 0);
      });
      b.querySelectorAll('[data-chon]').forEach((n) => {
        n.onclick = () => {
          const id = n.dataset.chon,
            c = GIONG[id][0];
          chonGiong(s, c, s.lai.chon?.[c] === id ? null : id);
          g.snd.pop();
          g.luu();
          const y = g.sheet.scrollTop;
          moSoGiong(g);
          g.sheet.scrollTop = y;
        };
      });
      b.querySelectorAll('[data-uom]').forEach((n) => {
        n.onclick = () => {
          const id = n.dataset.uom;
          if (!uomChau(s, id)) {
            g.snd.no?.();
            return;
          }
          (g.snd.win ?? g.snd.pop).call(g.snd);
          g.luu();
          g.hint?.(`${ITEMS[`chau_${id}`].vi} nằm trong khay Xây rồi.`, 4);
          const y = g.sheet.scrollTop;
          moSoGiong(g, moi);
          g.sheet.scrollTop = y;
        };
      });
      b.querySelectorAll('[data-thang]').forEach((n) => {
        n.onclick = () => {
          ghiThang(n.dataset.thang);
          g.snd.pop();
          const y = g.sheet.scrollTop;
          moSoGiong(g, moi);
          g.sheet.scrollTop = y;
        };
      });
    },
  );
}
export { CROPS };
