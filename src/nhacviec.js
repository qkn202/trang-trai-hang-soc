// Nhắc khi có việc: các mốc sắp tới của trại để HPVN gửi lời nhắc, câu "trại xếp đâu vào đấy" lúc mọi việc đã chạy, và
// số việc đã xong trên tên thẻ trình duyệt.
// Hàm thuần, máy chủ chép dùng chung (locMoc, LOI_NHAC). Mặc định không nhắc ai cả: người chơi tự bật trong Cài đặt.
import * as R from './rules.js';
import { dangChay, dangRanh, xongRoi } from './demgio.js';
import { canDk, soDk } from './cup.js';
import { moHet } from './luattro.js';

const PHUT = 60_000,
  GIO = 60 * PHUT,
  NGAY = 24 * GIO,
  VN = 7 * GIO;
/**
 * som: mốc gần hơn thế thì khỏi nhắc. gop: gộp các mốc sát nhau. ngay: mỗi ngày nhiều nhất mấy lời. xa: không nhắc
 * chuyện quá xa. khuya, sang: giờ nghỉ.
 */
export const HAN_NHAC = { som: 20 * PHUT, gop: 10 * PHUT, ngay: 3, xa: 2 * NGAY, khuya: 22, sang: 7 };
/** Lời nhắc viết sẵn theo mã, máy chủ gửi nguyên văn. Không giục, không dọa mất gì. */
export const LOI_NHAC = {
  cay: 'Ruộng chín rồi. Lúc nào rảnh thì ghé gặt nhé.',
  sua: 'Cúc có sữa rồi, và đang rất tự hào.',
  trung: 'Gà Dậu vừa đẻ trứng. Cả chuồng đang khoe ầm lên.',
  len: 'Cừu Ba Dư xù như cục bông rồi, xén được rồi đó.',
  lo: 'Bếp vừa xong mẻ cuối. Ron đứng canh từ nãy, hơi đáng lo.',
  tho: 'Thợ dựng xong rồi. Bác Arthur đang đi vòng quanh gật gù.',
  doi: 'Mấy con vật đang ngó ra cổng đợi bữa. Ghé lúc nào cũng được.',
  thi: 'Sổ thi Cúp Nhà mở rồi, tới 23:50 tối nay. Muốn thi tuần này thì ghé ghi tên nhé.',
  nhieu: 'Mấy việc ở trại cùng xong một lúc. Trà của bác Molly vẫn còn ấm.',
};
const MA = {
  luong: 'cay',
  tao: 'cay',
  bo: 'sua',
  ga: 'trung',
  cuu: 'len',
  oven: 'lo',
  vac: 'lo',
  que: 'lo',
  tho: 'tho',
};
/** Rơi vào giờ nghỉ (22 giờ tới 7 giờ sáng, giờ Việt Nam) thì dời tới 7 giờ sáng. */
const tranhKhuya = (luc) => {
  const t = luc + VN,
    h = Math.floor((t % NGAY) / GIO);
  return h >= HAN_NHAC.khuya
    ? t - (t % NGAY) + NGAY + HAN_NHAC.sang * GIO - VN
    : h < HAN_NHAC.sang
      ? t - (t % NGAY) + HAN_NHAC.sang * GIO - VN
      : luc;
};
/**
 * Bỏ mốc sai, mốc quá gần hay quá xa, dời khỏi giờ nghỉ, gộp mốc sát nhau (lời nhắc ghi tên thi đứng riêng), giữ nhiều
 * nhất ba lời một ngày. Máy chủ chạy
 * lại đúng hàm này trên danh sách game gửi lên.
 */
export function locMoc(L, now) {
  const D = (Array.isArray(L) ? L.slice(0, 200) : [])
      .filter(
        (m) =>
          Number.isFinite(m?.luc) &&
          Object.hasOwn(LOI_NHAC, m.ma) &&
          m.luc >= now + HAN_NHAC.som &&
          m.luc <= now + HAN_NHAC.xa,
      )
      .map((m) => ({ luc: tranhKhuya(Math.ceil(m.luc / PHUT) * PHUT), ma: m.ma }))
      .sort((a, b) => a.luc - b.luc),
    G = [];
  for (const m of D) {
    const g = G.at(-1);
    if (g && m.ma !== 'thi' && g.ma !== 'thi' && m.luc - g.dau < HAN_NHAC.gop) {
      g.luc = tranhKhuya(m.luc) === m.luc ? m.luc : g.luc;
      if (g.ma !== m.ma) g.ma = 'nhieu';
    } else G.push({ dau: m.luc, ...m });
  }
  const dem = {};
  return G.sort((a, b) => (b.ma === 'thi') - (a.ma === 'thi') || (a.ma === 'doi') - (b.ma === 'doi') || a.luc - b.luc)
    .filter((m) => {
      const n = Math.floor((m.luc + VN) / NGAY);
      return (dem[n] = (dem[n] ?? 0) + 1) <= HAN_NHAC.ngay;
    })
    .map(({ luc, ma }) => ({ luc, ma }))
    .sort((a, b) => a.luc - b.luc);
}
/**
 * Các mốc sắp tới của trại, đã lọc: cây chín, sữa, trứng, len, mẻ lò cuối, thợ xong, thú đang đói, giờ mở sổ đăng ký
 * thi Cúp Nhà cho người đã mở đủ trò. Nhịp nhanh của bản
 * thử thì không có gì để nhắc.
 */
export function mocKe(s, now) {
  if (!s.that) return [];
  const L = dangChay(s, now)
    .filter((v) => MA[v.noi])
    .map((v) => ({ luc: now + (v.het ?? v.con) * 1000, ma: MA[v.noi] }));
  if (dangRanh(s).some((t) => /đang đợi/.test(t))) L.push({ luc: now + 3 * GIO, ma: 'doi' });
  const q = soDk(now);
  if (moHet(s) && canDk(q.khoa) && !q.dang) L.push({ luc: q.mo, ma: 'thi' });
  return locMoc(L, now);
}
const KE = {
  bo: () => 'Cúc có sữa',
  ga: () => 'gà Dậu đẻ trứng',
  cuu: () => 'cừu Ba Dư dày lông',
  tao: () => 'cây táo chín lứa nữa',
  luong: (v) => `${v.ten.toLowerCase()} chín`,
  tho: () => 'thợ dựng xong',
};
/** Mọi chỗ đang chạy, không còn gì chờ tay người thì nói một câu cho yên tâm. Còn việc làm được thì trả về null. */
export function xepXong(s, now) {
  if (xongRoi(s).length || dangRanh(s).length || R.ready(s) || (s.cho ?? []).some((_, i) => R.duCho(s, i))) return null;
  const L = dangChay(s, now),
    v = L.find((q) => q.con >= (s.that ? 120 : 12));
  /* việc sắp xong tới nơi thì khỏi nói, để tay người làm luôn */
  if (!v || L.some((q) => q.kho)) return null;
  return `Trại xếp đâu vào đấy rồi. ${R.doDai(v.con)} nữa ${(KE[v.noi] ?? ((q) => `${q.ten.replace(/^./, (c) => c.toLowerCase())} ra lò`))(v)}.`;
}
/** Sau giay giây nữa thì có mấy việc đã xong mà chưa ai đụng tới. Luống cùng giống tính là một việc. */
export function soXong(s, now, giay = 0) {
  const X = new Set(xongRoi(s).map((v) => (v.noi === 'luong' ? `luong-${v.mon}` : v.noi)));
  if (giay > 0)
    for (const v of dangChay(s, now)) if (v.con <= giay) X.add(v.noi === 'luong' ? `luong-${v.mon}` : v.noi);
  return X.size;
}
/**
 * Thẻ trình duyệt đang ẩn thì tên thẻ đếm việc đã xong: "(3) Hang Sóc". Nhìn lại trang thì tên cũ về. g: S(), gio().
 */
function batTieuDe(g, D = document) {
  const cu = D.title;
  let hen = 0,
    tu = 0;
  const ve = () => {
    const s = g.S(),
      n = soXong(s, tu, s.that ? (g.gio() - tu) / 1000 : 0);
    D.title = n ? `(${n}) Hang Sóc` : cu;
  };
  const xem = () => {
    clearInterval(hen);
    if (!D.hidden) {
      D.title = cu;
      return;
    }
    tu = g.gio();
    ve();
    hen = setInterval(ve, 15_000);
  };
  D.addEventListener('visibilitychange', xem);
  return xem;
}
/**
 * Gửi danh sách mốc cho máy chủ: chỉ khi danh sách đổi, và không dày hơn mỗi phút một lần, trừ lúc rời trang. g: S(),
 * gio(), bat() người chơi có bật không, gui(danh sách).
 */
export class GuiNhac {
  constructor(g) {
    this.g = g;
    this.cu = null;
    this.luc = -1e12;
  }
  /** Người chơi vừa bật hoặc tắt: gửi ngay, tắt thì gửi danh sách rỗng. */
  doi() {
    this.cu = '?';
    this.gui(true);
  }
  gui(ngay = false) {
    const t = this.g.gio(),
      bat = this.g.bat();
    if (!bat && !this.cu) return;
    if (bat && !ngay && t - this.luc < PHUT) return;
    const L = bat ? mocKe(this.g.S(), t) : [],
      k = L.map((m) => `${Math.round(m.luc / (5 * PHUT))}${m.ma}`).join();
    if (k === this.cu) return;
    this.luc = t;
    this.cu = bat ? k : null;
    Promise.resolve(this.g.gui(L)).catch(() => {
      this.cu = '?'; /* chưa tới nơi thì lần lưu sau gửi lại */
    });
  }
}
/**
 * Nối với trang: tên thẻ, câu yên tâm (nhiều nhất hai lần một phiên, cách nhau mười phút), và gửi mốc nếu máy chủ khai
 * báo `nhac`. g: S(), gio(), hint, bat(), gui hoặc null.
 */
export function batNhac(g) {
  batTieuDe(g);
  let n = 0,
    luc = -1e12;
  const G = g.gui ? new GuiNhac(g) : null;
  return {
    gui: (ngay) => G?.gui(ngay),
    doi: () => G?.doi(),
    yen: () => {
      const t = g.gio();
      if (n >= 2 || t - luc < 10 * PHUT) return;
      const c = xepXong(g.S(), t);
      if (!c) return;
      n += 1;
      luc = t;
      g.hint(c, 6);
    },
  };
}
