// Truyện làng Hogsmeade, chương năm tới chương mười, và ba mươi lá thư. Tệp này có luật chung và chương năm; con số của
// chương sáu trở đi ở hogchuong.js, chạn bếp ở bepluat.js. Chữ cho người chơi nằm ở hogtruyen*.js.
// Hàm thuần để máy chủ tính lại được (máy chủ chép nguyên tệp này). Không trả Sickle: hàng góp và hàng gửi đi là mất
// hẳn, quà là đồ bày sân.
// Bản lưu: s.hog = { b, tu, gop, dau? } như s.cuoi; s.hogthu = { tu, m?: [ngày mở các chuyến thư sau], gui: { id: ngày
// gửi }, doc: [id đã đọc thư cảm ơn] }. (s.thu đã là số thư máy chủ, không dùng được.)
import { bepMo, coHang, laMon, laNl, noiTruyen } from './bepluat.js';
import { ngayTrai } from './cap.js';
import { buocCuoi } from './chuongbon.js';
import { CHANG_SAU, CHUYEN_THU, NGUOI_SAU, THU_SAU } from './hogchuong.js';
import { STORY, datTraTang, dem, ngayThat, soMon, soTay, stock } from './rules.js';

const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0));
/** Chương bốn phải xong chừng này chặng thì thư của bà Rosmerta mới tới. */
const HOG_TU = 5;
/**
 * who: ai nhờ. nghi: ít nhất mấy ngày kể từ lúc bước vào chặng. need: hàng góp vào, góp từng ít một được. viec: [việc tay, số lần], đếm từ lúc chặng tới lượt.
 * thu: tổng số thư đã trả lời từ trước tới giờ (không đếm lại từ đầu chặng). qua: món bày sân nhận khi xong chặng.
 * Danh sách này chạy suốt từ chương năm tới chương mười; ch: chương mấy.
 */
export const CHANG5 = [
  { id: 'cu', who: 'molly', nghi: 0, need: { lua: 30, banh: 8 } },
  { id: 'buucuc', who: 'percy', nghi: 3, need: { lua: 30, trung: 12 }, viec: ['xep', 12], qua: 'hopthu' },
  { id: 'ket', who: 'percy', nghi: 4, need: { sua: 14, banhbi: 6 }, thu: 2 },
  { id: 'quan', who: 'molly', nghi: 3, need: { sup: 8, nuoc: 6 }, viec: ['khuay', 1], qua: 'thungbia' },
  { id: 'tapsu', who: 'ron', nghi: 4, need: { keo: 8, dau: 30 }, thu: 5 },
  { id: 'kimpercy', who: 'arthur', nghi: 3, need: { banhtao: 6, man: 24 }, viec: ['chup', 2] },
  { id: 'den', who: 'percy', nghi: 4, need: { banh: 14, sua: 14, ken: 20 }, thu: 8, qua: 'denbuucuc' },
]
  .map((c) => ({ ch: 5, ...c }))
  .concat(CHANG_SAU);
/** Ba mươi lá thư, theo đúng thứ tự tới, chia chuyến theo CHUYEN_THU. ai: người viết. xin: hàng phải gói gửi đi. */
export const THU = [
  { id: 'm1', ai: 'muriel', xin: { banh: 3, tao: 4 } },
  { id: 'g1', ai: 'gabrielle', xin: { sua: 4, trung: 4 } },
  { id: 'm2', ai: 'muriel', xin: { banhtao: 2, sua: 4 } },
  { id: 'g2', ai: 'gabrielle', xin: { keo: 3, man: 4 } },
  { id: 'm3', ai: 'muriel', xin: { sup: 2, dau: 6 } },
  { id: 'g3', ai: 'gabrielle', xin: { banhbi: 2, ken: 6 } },
  { id: 'm4', ai: 'muriel', xin: { banhbi: 2, keo: 2 } },
  { id: 'g4', ai: 'gabrielle', xin: { nuoc: 3, tao: 6 } },
  { id: 'm5', ai: 'muriel', xin: { banhtao: 3, nuoc: 2, trung: 6 } },
  { id: 'g5', ai: 'gabrielle', xin: { banhtao: 2, keo: 3, sua: 6 } },
  ...THU_SAU,
];
/** Đọc đủ thư cảm ơn của một người thì được món của người đó. */
export const NGUOI_THU = { muriel: { qua: 'ghemuriel' }, gabrielle: { qua: 'dengiay' }, ...NGUOI_SAU };
export const MON_HOG = [...CHANG5.map((c) => c.qua).filter(Boolean), ...Object.values(NGUOI_THU).map((n) => n.qua)];

/* ---- chương năm ---- */
export const hogDuoc = (s) => s.story >= STORY.length && buocCuoi(s) >= HOG_TU;
export const hogMo = (s) => !!s.hog;
export const buoc5 = (s) => Math.min(CHANG5.length, nguyen(s.hog?.b));
export const xong5 = (s) => buoc5(s) >= CHANG5.length;
export const chang5 = (s) => (hogMo(s) && !xong5(s) ? CHANG5[buoc5(s)] : null);
/** Đang ở chương mấy; xong hết thì vẫn là chương cuối. */
export const chuong5 = (s) => (chang5(s) ?? CHANG5.at(-1)).ch;
/** Đã xong trọn chương ch. */
export const xongChuong = (s, ch) => buoc5(s) >= CHANG5.filter((c) => c.ch <= ch).length;
/** Chặng id nằm ở chỗ thứ mấy, và đã xong chưa. */
export const xongId = (s, id) => buoc5(s) > CHANG5.findIndex((c) => c.id === id);
/** Đã mở được đường sang làng (xong chặng đầu). */
export const sangLangDuoc = (s) => buoc5(s) >= 1;
/** Bưu cục đã mở lại (xong chặng hai): thư bắt đầu tới. */
export const buuCucMo = (s) => buoc5(s) >= 2;
function vao(s, b) {
  const v = CHANG5[b]?.viec;
  return { b, tu: ngayTrai(s), gop: {}, ...(v ? { dau: soTay(s, v[0]) } : {}) };
}
export function moHog(s) {
  if (s.hog || !hogDuoc(s)) return false;
  s.hog = vao(s, 0);
  return true;
}
/** Thứ nằm trong chạn bếp thì không trừ kho trại: chạn tự tính lại từ sổ đã góp. */
const cuaBep = (g) => laNl(g) || laMon(g);
export const daGop5 = (s, g) => nguyen(s.hog?.gop?.[g]);
export const thieu5 = (s) => {
  const c = chang5(s),
    r = {};
  if (c) for (const [g, n] of Object.entries(c.need)) if (n > daGop5(s, g)) r[g] = n - daGop5(s, g);
  return r;
};
/** Góp hàng g vào chặng đang làm, chừa lại giu món trong kho. Trả về số đã góp. */
export function gop5(s, g, giu = 0) {
  const n = Math.min(thieu5(s)[g] ?? 0, Math.max(0, coHang(s, g) - giu));
  if (!n) return 0;
  if (!cuaBep(g)) s.bag[g] -= n;
  s.hog.gop = { ...s.hog.gop, [g]: daGop5(s, g) + n };
  return n;
}
/** Việc tay của chặng đang làm: { k, n, co, du }, null là chặng này không có. */
export const viec5 = (s) => {
  const v = chang5(s)?.viec;
  if (!v) return null;
  const nay = soTay(s, v[0]),
    co = Math.max(0, Math.min(v[1], nay - (Number.isInteger(s.hog.dau) ? s.hog.dau : nay)));
  return { k: v[0], n: v[1], co, du: co >= v[1] };
};
/** Ngưỡng số thư đã gửi của chặng đang làm: { n, co, du }, null là không đòi. */
export const thuCan5 = (s) => {
  const n = chang5(s)?.thu;
  if (!n) return null;
  const co = Math.min(n, soThuGui(s));
  return { n, co, du: co >= n };
};
/** Còn mấy ngày nữa mới tới hẹn. */
export const conNgay5 = (s) => {
  const c = chang5(s);
  return c ? Math.max(0, nguyen(s.hog.tu) + c.nghi - ngayTrai(s)) : 0;
};
/** Đủ hàng, xong việc tay và đủ số thư (chưa tính ngày hẹn). */
export const du5 = (s) =>
  !!chang5(s) && !Object.keys(thieu5(s)).length && (viec5(s)?.du ?? true) && (thuCan5(s)?.du ?? true);
export const xongDuoc5 = (s) => du5(s) && !conNgay5(s);
/**
 * Xong một chặng: sang chặng sau, nhận quà nếu có, xong chặng bưu cục thì bưu cục mở. Trả về chặng vừa xong, null nếu
 * chưa được.
 */
export function xongChang5(s) {
  if (!xongDuoc5(s)) return null;
  const c = chang5(s);
  s.hog = vao(s, buoc5(s) + 1);
  if (c.qua) s.co[c.qua] = stock(s, c.qua) + 1;
  if (c.id === 'buucuc') s.hogthu ??= { tu: ngayTrai(s), gui: {}, doc: [] };
  if (CHUYEN_THU.findIndex(([b]) => b === buoc5(s)) > 0) s.hogthu.m = [...(s.hogthu.m ?? []), ngayTrai(s)];
  dem(s, 'hog');
  return c;
}
/** Xếp một lá thư kẹt trong bưu cục cũ. Chỉ khi chặng bưu cục đang tới lượt và còn thư để xếp. */
export function xepThu(s) {
  if (chang5(s)?.id !== 'buucuc' || viec5(s).du) return false;
  dem(s, 'xep');
  return true;
}

/* ---- thư từ bốn phương ---- */
const la = (id) => THU.find((t) => t.id === id);
const daGui = (s, id) => s.hogthu?.gui?.[id] !== undefined;
export const soThuGui = (s) => Object.keys(s.hogthu?.gui ?? {}).length;
export const soTem = (s) => s.hogthu?.doc?.length ?? 0;
/**
 * Mỗi tuần mấy lá thư tới. Bốn lá thì chặng nào đòi thư cũng đủ trước ngày hẹn (chủ game rút nửa ngày nghỉ,
 * 2026-12-31).
 */
export const THU_TUAN = 4;
/** Chuyến sau mở theo truyện nên mỗi chuyến tính lịch từ ngày của nó. */
const ngayChuyen = (T) => [nguyen(T.tu), ...(T.m ?? []).map(nguyen)];
/** Số thư đã tới theo lịch vào ngày d, chưa tính chuyện dồn thư. */
const theoLich = (T, d) =>
  ngayChuyen(T).reduce(
    (n, t, i) => n + (d >= t ? Math.min(CHUYEN_THU[i]?.[1] ?? 0, 1 + Math.floor((THU_TUAN * (d - t)) / 7)) : 0),
    0,
  );
/** Id các lá đã tới. Chưa trả lời thì dồn nhiều nhất ba lá. */
export const thuToi = (s) =>
  s.hogthu ? THU.slice(0, Math.min(theoLich(s.hogthu, ngayTrai(s)), soThuGui(s) + 3)).map((t) => t.id) : [];
/** Đã tới mà chưa gửi quà trả lời. */
export const thuCho = (s) => thuToi(s).filter((id) => !daGui(s, id));
/** Kho còn thiếu gì để gói được lá này; {} là đủ. */
export const thieuThu = (s, id) => {
  const r = {};
  for (const [g, n] of Object.entries(la(id)?.xin ?? {})) if (coHang(s, g) < n) r[g] = n - coHang(s, g);
  return r;
};
/** Gói đúng số hàng được xin, trừ kho và gửi đi. */
export function guiThu(s, id) {
  if (!thuCho(s).includes(id) || Object.keys(thieuThu(s, id)).length) return false;
  for (const [g, n] of Object.entries(la(id).xin)) if (!cuaBep(g)) s.bag[g] -= n;
  s.hogthu.gui[id] = ngayTrai(s);
  dem(s, 'thu');
  return true;
}
/** Thư cảm ơn đọc được mà chưa đọc: từ hôm sau ngày gửi. */
export const camOnCho = (s) =>
  THU.map((t) => t.id).filter((id) => daGui(s, id) && ngayTrai(s) > s.hogthu.gui[id] && !s.hogthu.doc.includes(id));
/**
 * Đọc thư cảm ơn: được một con tem, đủ năm lá của một người thì thêm món của người đó. Trả về { tem, qua }, null nếu
 * chưa đọc được.
 */
export function docCamOn(s, id) {
  if (!camOnCho(s).includes(id)) return null;
  s.hogthu.doc.push(id);
  const ai = la(id).ai;
  let qua = null;
  if (duNguoi(s, ai)) {
    qua = NGUOI_THU[ai].qua;
    s.co[qua] = stock(s, qua) + 1;
  }
  return { tem: id, qua };
}
const duNguoi = (s, ai) =>
  THU.every((t) => t.ai !== ai || (Array.isArray(s.hogthu?.doc) && s.hogthu.doc.includes(t.id)));
/**
 * Còn mấy ngày nữa lá kế tiếp tới; 0 là đang có thư chờ trả lời; null là bưu cục chưa mở, hoặc cả chuyến đã tới và
 * chuyến sau còn đợi truyện.
 */
export function ngayThuKe(s) {
  if (!s.hogthu) return null;
  const n = thuToi(s).length;
  if (thuCho(s).length) return 0;
  const L = ngayChuyen(s.hogthu);
  let i = 0,
    q = n;
  while (i < L.length && q >= CHUYEN_THU[i][1]) q -= CHUYEN_THU[i++][1];
  return i >= L.length ? null : Math.max(0, L[i] + Math.ceil((7 * q) / THU_TUAN) - ngayTrai(s));
}

/* ---- luật cho máy chủ ---- */
/** Món k trại này được có nhiều nhất mấy cái. */
function tangHog(s, k) {
  const i = CHANG5.findIndex((c) => c.qua === k);
  if (i >= 0) return buoc5(s) > i ? 1 : 0;
  const ai = Object.keys(NGUOI_THU).find((q) => NGUOI_THU[q].qua === k);
  return ai && duNguoi(s, ai) ? 1 : 0;
}
/**
 * Món của làng đã được tặng mà trại không còn (bản game cũ chưa biết món nên gỡ khỏi sân) thì trả lại đúng số thiếu vào
 * khay.
 */
function traQuaHog(s) {
  for (const k of MON_HOG) {
    const n = tangHog(s, k) - soMon(s, k);
    if (n > 0) s.co[k] = stock(s, k) + n;
  }
}
datTraTang(traQuaHog);
/** Hàng đã ra khỏi kho cho chương năm và thư, để kiem.js cộng vào phần đã góp. tong: cách kiem.js đếm một bọc hàng. */
export function daDoHog(s, tong) {
  const tho = (o) => tong(Object.fromEntries(Object.entries(o).filter(([k]) => !cuaBep(k))));
  let n = tho(s.hog?.gop ?? {});
  for (let i = 0; i < buoc5(s); i++) n += tho(CHANG5[i].need);
  for (const t of THU) if (daGui(s, t.id)) n += tho(t.xin);
  return n;
}
/* chạn bếp hỏi lại: món k đã vào truyện và thư bao nhiêu */
noiTruyen((s, k) => {
  let n = daGop5(s, k);
  for (let i = 0; i < buoc5(s); i++) n += CHANG5[i].need[k] ?? 0;
  for (const t of THU) if (t.xin[k] && daGui(s, t.id)) n += t.xin[k];
  return n;
}, buoc5);
export { bepMo };
const laSo = (v) => Number.isInteger(v) && v >= 0,
  laO = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
/** Bản lưu có đúng khuôn chương năm và thư không. */
export function khuonHog(s) {
  const l = [],
    H = s.hog,
    T = s.hogthu,
    xep = s.dem?.xep ?? 0;
  if (
    MON_HOG.some((k) => s.do.filter((o) => o.k === k).length + Math.floor(Number(s.co?.[k]) || 0) > tangHog(s, k)) ||
    s.do.some((o) => MON_HOG.includes(o.k) && !o.cu)
  )
    l.push('mon-hog');
  if (xep > 12 || (buoc5(s) < 1 && xep > 0) || (buoc5(s) >= 2 && xep < 12)) l.push('hog-xep');
  if (H !== undefined) {
    if (!laO(H) || !laSo(H.b) || H.b > CHANG5.length || !laSo(H.tu) || H.tu > ngayTrai(s) || !hogDuoc(s))
      return [...l, 'hog'];
    const c = chang5(s);
    if (
      !laO(H.gop) ||
      Object.entries(H.gop).some(([g, v]) => !laSo(v) || !(v <= (c?.need[g] ?? 0))) ||
      (c?.viec && !(laSo(H.dau) && H.dau <= soTay(s, c.viec[0])))
    )
      l.push('hog');
    if (CHANG5.slice(0, H.b).some((q) => q.thu > soThuGui(s))) l.push('hog-thu');
  }
  /* bưu cục mở đúng khi đã xong chặng hai */
  if ((T !== undefined) !== buuCucMo(s)) l.push('hog-thu');
  if (T !== undefined) {
    if (
      !laO(T) ||
      !laSo(T.tu) ||
      T.tu > ngayTrai(s) ||
      !laO(T.gui) ||
      !Array.isArray(T.doc) ||
      (T.m !== undefined && !Array.isArray(T.m))
    )
      return [...l, 'hog-thu'];
    /* mỗi chuyến thư mở đúng một lần, ngày sau không trước ngày trước */
    if (
      (T.m?.length ?? 0) !== CHUYEN_THU.slice(1).filter(([q]) => buoc5(s) >= q).length ||
      ngayChuyen(T).some((t, i, L) => !laSo(t) || t > ngayTrai(s) || t < (L[i - 1] ?? 0))
    )
      l.push('hog-thu');
    const gui = Object.entries(T.gui),
      vi = gui.map(([id]) => THU.findIndex((t) => t.id === id)).sort((a, b) => a - b);
    /* lá nào gửi đi cũng phải đã tới vào ngày gửi, và không trả lời vượt quá ba lá đang chờ */
    if (
      gui.some(
        ([id, ngay]) =>
          !laSo(ngay) || ngay < T.tu || ngay > ngayTrai(s) || !(THU.findIndex((t) => t.id === id) < theoLich(T, ngay)),
      ) ||
      vi.some((i, k) => i < 0 || i > k + 2) ||
      gui.length > (s.dem?.thu ?? 0)
    )
      l.push('hog-thu');
    if (new Set(T.doc).size !== T.doc.length || T.doc.some((id) => !daGui(s, id) || !(T.gui[id] < ngayTrai(s))))
      l.push('hog-thu');
  }
  return [...new Set(l)];
}
/** So hai bản lưu. d: hàm đọc sổ đếm giữa hai bản. nowMs: giờ máy chủ. */
export function kiemHog(truoc, sau, d, nowMs) {
  const A = truoc.hog,
    B = sau.hog,
    P = truoc.hogthu,
    Q = sau.hogthu;
  if ((A && !B) || (P && !Q)) return ['di-lui'];
  const l = new Set(),
    loi = (dk, ma) => {
      if (dk) l.add(ma);
    },
    a = buoc5(truoc),
    b = buoc5(sau),
    dau = ngayTrai(truoc),
    nay = ngayTrai(sau),
    tran = sau.that ? ngayThat(nowMs + 3e5) : Infinity;
  /* tu0: ngày bước vào chặng a; cho(x, y): tổng ngày hẹn của các chặng x tới trước y */
  const tu0 = A ? A.tu : dau,
    cho = (x, y) => CHANG5.slice(x, y).reduce((n, c) => n + c.nghi, 0);
  loi(d('xep') > 12 || (d('xep') > 0 && !(a <= 1 && b >= 1)), 'hog-xep');
  if (B) {
    loi(b < a, 'di-lui');
    /* một lần lưu có thể gồm nhiều chặng (trang mở cả tuần mà mất mạng): ngày hẹn cộng dồn, việc tay xét từng chặng
       vừa qua */
    const cung = !!A && a === b;
    if (cung) {
      loi(B.tu !== A.tu || B.dau !== A.dau, 'hog');
      loi(
        Object.entries(A.gop ?? {}).some(([g, v]) => !(B.gop?.[g] >= v)),
        'di-lui',
      );
    } else {
      loi(B.tu < dau || B.tu > nay || B.tu > tran, 'hog');
      const v = chang5(sau)?.viec;
      loi(!!v && !(B.dau >= soTay(truoc, v[0])), 'hog');
    }
    if (b > a) loi(B.tu - tu0 < cho(a, b), 'hog-som');
    for (let i = a; i < b; i++) {
      const v = CHANG5[i].viec;
      if (v) loi(soTay(sau, v[0]) - (i === a && Number.isInteger(A?.dau) ? A.dau : soTay(truoc, v[0])) < v[1], 'hog');
    }
  }
  if (Q) {
    if (P) {
      loi(
        Q.tu !== P.tu ||
          (P.m ?? []).some((t, i) => Q.m?.[i] !== t) ||
          (Q.m ?? []).slice(P.m?.length ?? 0).some((t) => t < dau || t > nay || t > tran),
        'hog-thu',
      );
      loi(
        Object.entries(P.gui ?? {}).some(([id, n]) => Q.gui?.[id] !== n) ||
          (P.doc ?? []).some((id) => !Q.doc?.includes(id)),
        'di-lui',
      );
    } else
      /* bưu cục mở hôm xong chặng hai; qua luôn chặng sau thì ngày mở phải nằm giữa hai hạn chờ */
      loi(
        a >= 2 || b < 2 || !(Q.tu >= tu0 + cho(a, 2) && Q.tu <= B.tu - cho(2, b)) || (b === 2 && Q.tu !== B.tu),
        'hog-thu',
      );
    const moi = Object.keys(Q.gui ?? {}).filter((id) => P?.gui?.[id] === undefined);
    loi(moi.length > d('thu') || moi.some((id) => Q.gui[id] < dau || Q.gui[id] > nay || Q.gui[id] > tran), 'hog-thu');
  }
  return [...l];
}
