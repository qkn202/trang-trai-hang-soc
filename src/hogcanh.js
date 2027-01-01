// 42 cảnh của truyện một năm ở làng Hogsmeade, diễn theo dữ liệu: chương năm trong hogtruyen.js, chương sáu và bảy
// trong hogtruyen6.js, chương tám tới mười trong hogtruyen8.js. Hai tệp sau chỉ tải khi có cảnh cần tới.
// Cảnh ở phố (o: 'pho') cần g.pho của hogpho.js. Chưa có phố hoặc phố không tải được thì diễn ngay trong sân trại,
// chuyện không bị kẹt. Hiệu ứng gắn vào câu (phần tử thứ ba) nằm ở hogthem.js.
import { hop } from './canhlang.js';
import { CHANG5 } from './hogluat.js';
import { LOI5, NGUOI_HOG } from './hogtruyen.js';
import { taiBanHinh } from './hinhban.js';
import { kimDu } from './chuongbon.js';
import { O_NHA } from './rules.js';

/** Chương năm viết trước khi có trường noi: mỗi chặng diễn trước nơi nào trên phố. cu2 là phần hai của chặng đầu. */
const NOI = { cu2: 'pho', buucuc: 'buucuc', quan: 'bacaychoi', tapsu: 'buucuc', den: 'buucuc' };
/** Cảnh diễn lúc trời tối, và cảnh có mưa lất phất. */
const TOI = new Set(['chuyentham', 'khaitruong', 'leuhet', 'tienghu', 'dem', 'thapden']),
  MUA = new Set(['khaitruong', 'mua']);
/** Người chỉ có tiếng nói thì hình trong bong bóng là chỗ của họ: quán, kệ kẹo, con dê. */
const HINH_TIENG = { rosmerta: 'hog-bacaychoi', flume: 'keo', aberforth: 'tet-de' };
let css = null,
  chu = null;
/**
 * Nạp hog.css một lần, lúc cần tới lần đầu (bản đóng gói đổi tên tệp, dong-goi.mjs điền HOG_CSS). Không tải được thì
 * vẫn chạy tiếp, lần sau thử lại.
 */
export const napCss = () =>
  (css ??= new Promise((ok) => {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = import.meta.env?.HOG_CSS ?? 'hog.css';
    l.onload = ok;
    l.onerror = () => {
      css = null;
      l.remove();
      ok();
    };
    document.head.append(l);
    setTimeout(ok, 4000);
  }));
/** Lời của cả 42 chặng và tên người. Tệp nào chưa tải được thì cảnh của nó bỏ trống, lần sau thử lại. */
export const napLoi = () =>
  (chu ??= Promise.all(
    [import('./hogtruyen6.js'), import('./hogtruyen8.js'), import('./hogthu2.js')].map((p) =>
      p.catch((e) => {
        chu = null;
        console.warn('thiếu lời truyện', e);
        return {};
      }),
    ),
  ).then(([a, b, c]) => ({ loi: { ...LOI5, ...a.LOI6, ...b.LOI8 }, nguoi: { ...NGUOI_HOG, ...c.NGUOI_HOG2 } })));

/** Câu nói của người không có mặt: dùng lại bong bóng lời thoại, đặt giữa màn hình, không có đuôi. */
async function vong(g, ai, loi, nguoi) {
  const e = document.querySelector('#loi'),
    h = new Image();
  h.alt = '';
  h.onerror = () => h.remove();
  h.src = `assets/mon/${HINH_TIENG[ai] ?? 'hog-bacaychoi'}.webp`;
  e.classList.remove('trai', 'phai', 'duoi');
  e.style.maxWidth = '';
  e.querySelector('b').textContent = nguoi[ai]?.ten ?? '';
  e.querySelector('p').textContent = loi;
  e.style.transform = '';
  e.classList.add('vong');
  e.prepend(h);
  e.hidden = false;
  e.animate(
    [
      { opacity: 0, scale: '.86' },
      { opacity: 1, scale: '1' },
    ],
    { duration: 220, easing: 'cubic-bezier(.2,1.5,.4,1)' },
  );
  g.snd.pop();
  await g.cho(1.5 + loi.length * 0.052);
  e.hidden = true;
  e.classList.remove('vong');
  h.remove();
}
/**
 * Đêm cuối của truyện: đồng hồ hiện lên, kim của người chơi rời chữ "Ở làng" về "Ở nhà". O_LANG là góc của chữ đó trên
 * mặt đồng hồ (dongho.js), nằm giữa "Ở nhà" và "Đang về".
 */
const O_LANG = 0.52;
async function kimVe(g) {
  g.kimLai({ ...kimDu(g.S), chau: O_LANG });
  g.dongho.lang(true);
  await g.kim([['chau', O_NHA]], 'Đủ mười một kim', 'Kim của cháu rời chữ "Ở\u00a0làng", về nằm cạnh cả nhà.');
}
/**
 * Hai câu của chương năm làm phố đổi: Fred vừa đưa biển thì biển treo lên; Percy xin châm đèn xong thì đèn sáng rồi mới
 * ai nói tiếp.
 */
const BIEN = 'Vậy là nhờ bọn em nhé',
  DEN = 'Sổ đã ghi, cú đã ăn';
/**
 * Nói lần lượt từng câu. c: chuyện của phần này { id, ai, noi, pho, x, z }; hiệu ứng còn được biết các hiệu ứng sau nó
 * (con) và ai nói từ câu này trở đi (nguoi). Hiệu ứng hỏng thì bỏ qua, câu vẫn phải được nói.
 */
async function ke(g, L, c, nguoi) {
  const them = g.pho?.ban?.them,
    cho = []; // cho: hiệu ứng kéo dài qua mấy câu, đếm lùi
  for (const [i, [t, l, hieu]] of L.entries()) {
    if (l.startsWith(BIEN)) g.pho?.ban?.treo();
    if (hieu === 'kimve') await kimVe(g);
    else if (hieu && them)
      try {
        const q = await them.hieu(g, hieu, {
          ...c,
          con: L.slice(i + 1)
            .map((k) => k[2])
            .filter(Boolean),
          nguoi: L.slice(i).map((k) => k[0]),
        });
        if (q) cho.push(q);
      } catch (e) {
        console.warn('hiệu ứng hỏng', hieu, e);
      }
    them?.nhin(t);
    if (g.folk.by[t]) {
      g.folk.by[t].wave = 0.5;
      await g.noi(t, l);
    } else await vong(g, t, l, nguoi);
    for (const q of cho) if (--q.sau === 0) q.xong();
    {
      const nghi = i < L.length - 1 && them?.nghi(t);
      if (nghi) await g.doi(nghi);
    }
    if (l.startsWith(DEN) && g.pho?.ban) {
      g.pho.ban.thap();
      await g.doi(1.1);
    }
  }
  for (const q of cho) if (q.sau > 0) q.xong();
}
/**
 * Người không có trong cảnh mà đứng ngay sau nhóm thì tạm vắng: họ chiếm mất chỗ của bong bóng lời, bong bóng phải hạ
 * xuống che mặt người trong nhóm. Hết cảnh thì applyStage() trả ai về chỗ nấy.
 */
function vang(g, ai) {
  const P = ai.map((t) => g.folk.by[t]),
    x = P.reduce((a, p) => a + p.x, 0) / P.length,
    z = P[0].z,
    rong = innerHeight > innerWidth ? 5 : 4;
  for (const p of g.folk.all)
    if (p.on && !ai.includes(p.ten) && p.ten !== 'hagrid' && Math.abs(p.x - x) < rong && p.z > z - 8.5 && p.z < z + 1.6)
      p.on = false;
}
/** Một phần của cảnh: đưa người ra đúng chỗ, nói hết lời. */
async function phan(g, id, o, ai, L, noi, nguoi) {
  let pho = false;
  const mua = MUA.has(id);
  if (o === 'pho' && g.pho)
    try {
      if (g.pho.o || (await g.pho.cho())) {
        await g.pho.vao();
        await g.pho.hop(ai, noi);
        pho = g.pho.o;
      }
    } catch (e) {
      console.warn('chưa diễn được ở phố', e);
    }
  if (pho) {
    const P = ai.map((t) => g.folk.by[t]),
      x = P.reduce((a, p) => a + p.x, 0) / P.length,
      z = Math.max(...P.map((p) => p.z));
    if (mua) g.pho.ban.them.datMua(x, z);
    await ke(g, L, { id, ai, noi, pho, x, z }, nguoi);
    await g.doi(0.6);
    g.pho.tan();
    return;
  }
  if (g.pho?.o) await g.pho.ve();
  const den = hop(g, ai, 'nha', 14.5 + ai.length * 1.9);
  vang(g, ai);
  const [x, z] = await den;
  if (mua || L.some((k) => k[2])) await g.pho?.cho();
  /* hiệu ứng đi theo gói của phố */
  if (mua) g.pho?.ban?.them.datMua(x, z);
  await ke(g, L, { id, ai, noi: 'nha', pho, x, z }, nguoi);
  g.tim(x, 2.4, z);
  await g.doi(0.9);
}
/**
 * Diễn cảnh của chặng id. g là đối tượng G trong main.js; phải chạy bên trong dien() để ẩn giao diện, bỏ qua được và
 * trả lại máy quay.
 */
export async function dienHog(g, id) {
  const tai = napLoi();
  await napCss();
  const { loi, nguoi } = await tai,
    c = loi[id];
  if (!c) return;
  const pho = c.o === 'pho' || c.o2 === 'pho';
  if (pho || c.canh.some((k) => k[2])) g.pho?.tai();
  /* tải phố ngay từ đầu cảnh */
  if ([...c.ai, ...(c.ai2 ?? [])].includes('neville')) await taiBanHinh('thu-neville');
  /* hình Neville thường chỉ tải khi sang thăm trại bạn ấy; thiếu thì khung hình mượn mặt người khác */
  if (id === 'cu') g.cu();
  if (TOI.has(id)) g.dem(true);
  try {
    await phan(g, id, c.o, c.ai, c.canh, c.noi ?? NOI[id], nguoi);
    if (c.canh2) await phan(g, id, c.o2, c.ai2, c.canh2, c.noi2 ?? NOI[`${id}2`], nguoi);
  } finally {
    g.pho?.ban?.them.don();
  }
}
export const CANH_HOG = Object.fromEntries(CHANG5.map(({ id }) => [`hog${id}`, (g) => dienHog(g, id)]));
