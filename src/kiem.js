// Luật máy chủ cho trại Hang Sóc: so bản lưu vừa gửi với bản đã nhận lần trước. Hàm thuần để chép thẳng vào Cloud
// Function.
// Game không nạp tệp này. Giờ (ms) luôn là giờ của MÁY CHỦ, không lấy giờ do game gửi.
// Trại sai luật vẫn được cất, chỉ bị khóa phần đổi tiền và phần cộng Cúp Nhà, để không ai mất trại vì lỗi mạng hay lỗi
// game.
import { CHAU_TOI_DA, GIONG, kiemLai, MOC_GIONG, tangGiong } from './laigiong.js';
import { QUAY_TRANG, kyHom } from './homnay.js';
import { tangMau } from './chuyenngay.js';
import * as R from './rules.js';
import { kiemCup, tangThi } from './cup.js';
import { CAO_THU, CT_MAX, DS, MAN, TIM_GIU, TRO, bacPhao, doHop, truotHop } from './luattro.js';
import { cells } from './dat.js';
import * as K from './cap.js';
import * as B from './chuongbon.js';
import { ANH, MOC_ANH, soAnh, tangAnh } from './albumanh.js';
import * as BB from './banbe.js';
import { aoHop, tienAo } from './ao.js';
import { kiemDat } from './viecdat.js';
import { daDoLang, kiemLang, soLang, tangLang } from './donlang.js';
import { daGopNhom, dangRieng, kiemNhom, tangNhom } from './nhomlang.js';
import { kiemGiua, tangGiua } from './chuyengiua.js';
import { kiemNoi } from './noichuyen.js';
import { kiemThan, tangThan } from './than.js';
import { khuonHaiCach, kiemHaiCach } from './haicach.js';
import { khoLay, khuonLay, kiemLay, tienLay } from './laynl.js';
import { kiemThu, tangThu } from './thula.js';
import { daDoBep, khuonBep, kiemBep, tangBep } from './bepluat.js';
import { khuonTet, kiemTet } from './tet.js';
import { khuonHoi, kiemHoi, tangHoi } from './giohoi.js';
import { khuonLe, kiemLe, tangLe } from './le.js';
import { daDoHog, khuonHog, kiemHog } from './hogluat.js';
import { khuonBa, kiemBa, phanBa, tangBa } from './quaba.js';
import { khuonTt, kiemTt, tangTt } from './thanhtuu.js';
import { khuonCan, kiemCan, tangCan } from './cantuan.js';
import { khuonTham, kiemTham, tangTham } from './thamviec.js';
import { khuonCuc, tienKhay } from './bocuc.js';
import { khuonBo, kiemBo } from './bodo.js';
import { daDoPho, khuonPho, kiemPho, tangPho } from './viecpho.js';
import { daDoThan2, khuonThan2, kiemThan2, tangThan2 } from './than2.js';
/** Đồ bày của việc ở phố và lời nhờ của bạn thân. */
const tangBan2 = (s, k) => tangPho(s, k) + tangThan2(s, k);
import { khuonGhim } from './ghim.js';
import { khuonBangCho } from './hangdoi.js';
const nguyen = (v) => Math.floor(Number(v) || 0),
  PHUT = 60_000,
  NGAY = 86_400_000;
/** Ván thắng nhanh nhất có thể của từng trò, và số ván được tính mỗi ngày (giống src/hpvn/serverRules.ts). */
const VAN_NHANH = {
    sudoku: 5e3,
    blocks: 5e3,
    block_blast: 5e3,
    pvz: 1e4,
    screw_jam: 4e3,
    spot_diff: 3e3,
    magic_coloring: 5e3,
    hogwarts_conquest: 5e3,
    goods_sort: 4e3,
    minesweeper: 2e3,
    fish_shooter: 3e3,
  },
  VAN_NGAY = 200;
const DON = [...R.EXTRA, ...R.NHO, ...R.LON_DON],
  XU_DON = R.DON_MAX /* đơn cả mâm trả tới mức trần, cao hơn mọi đơn thường */,
  XU_LON = Math.max(...R.LON_DON.map((o) => o.xu)),
  CONG = { aolen: 4, sam: 2 },
  tong = (o) => Object.entries(o).reduce((n, [k, v]) => n + (k === 'phan' ? 0 : nguyen(v) * (CONG[k] ?? 1)), 0),
  HANG_DON = Math.min(...DON.map((o) => tong(o.need))); // CONG: món tốn nhiều công, một cái bằng mấy món thường
const hang = (s) => tong(s.bag) + tong(dangRieng(s)),
  viec = (s, k) => nguyen(s.dem?.[k]);

/**
 * Giá bán lại của các luống mua thêm, bán lần lượt từ luống đắt nhất. Luống gốc nằm trong khay vẫn tính là có, nên cất
 * đi bày lại không sinh ra tiền.
 */
function tienLuong(s) {
  const co = s.plots.length + nguyen(s.co?.luong);
  let n = 0;
  for (let q = 0, mua = s.plots.filter((p) => !p.cu).length + nguyen(s.coMua?.luong); q < mua; q++)
    n += R.ITEMS.luong.gia + Math.max(0, co - 1 - q - 6) * 80;
  return n;
}
/** Tổng của cải: Sickle đang có cộng mọi thứ đã mua bằng Sickle. Đồ được tặng (cu: 1) không tính. */
export function cuaCai(s) {
  let n = nguyen(s.xu) + (s.mill ? R.MILL_COST : 0) + tienAo(s);
  for (const [k, b] of Object.entries(s.nang ?? {})) for (let i = 0; i < b; i++) n += R.NANG[k]?.gia[i] ?? Infinity;
  for (const o of s.do) if (!o.cu) n += R.ITEMS[o.k]?.gia ?? 0;
  for (const k of R.NHA_MUA) n += nguyen(s.co?.[k]) * R.ITEMS[k].gia;
  n += tienLuong(s) + tienKhay(s);
  for (const v of Object.values(s.gopXu ?? {})) n += nguyen(v);
  for (const k of s.khu ?? []) n += K.DAT_MO[k]?.xu ?? 0;
  for (const k in K.LON) for (let i = 0; i < K.doanLon(s, k) + (s.tho?.k === k ? 1 : 0); i++) n += K.changThu(k, i).xu;
  for (const [k, v] of Object.entries(s.hang ?? {})) n += nguyen(v) * (K.XE[k] ?? 0);
  for (const [k, v] of Object.entries(s.them ?? {})) n += nguyen(v) * (K.THEM[k] ?? 0);
  return n;
}
/** Trần cứng số đơn thường một ngày game. Máy cày đúng luật nhanh nhất đo được là 1.964 đơn một ngày. */
export const DON_NGAY = 4000;
/**
 * Ngày của trại, và ô đếm trong ngày (don: số đơn thường đã giao, lun: số thần lùn đã ném); sổ của ngày khác thì là 0.
 */
const ngayCua = (q) => q.that?.ngay ?? q.day,
  demHom = (q, k) => (q.hom?.ngay === ngayCua(q) ? nguyen(q.hom[k]) : 0);
/** Các đơn thường ở vị trí a tới trước b trong một ngày được trả bằng mấy đơn. */
const phanTu = (a, b) => {
  let t = 0;
  for (let i = a; i < Math.min(b, DON_NGAY); i++) t += R.phanDon(i);
  return t;
};
/**
 * n đơn thường không rõ giao lúc nào, xếp vào chỗ được trả cao nhất: phần còn lại của ngày cũ (từ vị trí a) và các ngày
 * trọn ở giữa.
 */
const phanCao = (n, a, tron) => {
  let t = 0;
  for (let i = 0; i < DON_NGAY && n > 0; i++) {
    const q = Math.min(n, tron + (i >= a ? 1 : 0));
    t += q * R.phanDon(i);
    n -= q;
  }
  return t;
};
/**
 * Lời nhờ sáng nay loại k (lon, qua) giao được nhiều nhất mấy cái giữa hai bản: đang có, cộng mỗi ngày mới một cái, trừ
 * cái còn lại. Tính theo sổ nên lưu dồn dập không được nới thêm.
 */
const soSang = (a, b, k) =>
  Math.max(
    0,
    (a.sang?.[k] ? 1 : 0) +
      Math.max(0, nguyen(b.sang?.ngay) - Math.max(nguyen(a.sang?.ngay), ngayCua(a) - 1)) -
      (b.sang?.[k] ? 1 : 0),
  );
/**
 * Số đơn n giao trong chừng này ngày thì được trả nhiều nhất bằng mấy đơn thường: ngày nào cũng có đơn gấp đôi đầu
 * ngày, và ngày nào giao nhiều cũng bị trả bớt. Chỉ dùng khi một trong hai bản chưa chạy giờ thật.
 */
function tienToiDa(n, ngay) {
  let t = 0,
    con = n;
  const nac = [0, R.DON_DOI, ...R.CU_MET.map(([tu]) => tu).sort((a, b) => a - b)];
  nac.forEach((tu, i) => {
    const q = Math.min(con, ((nac[i + 1] ?? DON_NGAY) - tu) * ngay);
    if (q > 0) {
      t += q * R.phanDon(tu);
      con -= q;
    }
  });
  return t;
}
/** Số món k đang có, cả đã bày lẫn trong khay. */
const dangCo = (s, k) => s.do.filter((o) => o.k === k).length + nguyen(s.co?.[k]);
/** Hàng đã đổ vào các thùng góp và các chặng đã khởi công của món lớn. */
const daDo = (s) => {
  let n = 0;
  for (const k in K.LON) {
    for (let i = 0; i < K.doanLon(s, k) + (s.tho?.k === k ? 1 : 0); i++) n += tong(K.changThu(k, i).need);
    n += tong(s.gop?.[k] ?? {});
  }
  if (B.cuoiMo(s)) {
    for (let i = 0; i < B.buocCuoi(s); i++) n += tong(B.CUOI[i].need);
    n += tong(s.cuoi.gop ?? {});
  }
  return (
    n +
    daDoLang(s, tong) +
    tong(daGopNhom(s)) +
    daDoHog(s, tong) +
    daDoBep(s, tong) +
    daDoPho(s, tong) +
    daDoThan2(s, tong)
  );
};

/** Số món riêng của Hội mùa đang có, cả đã bày lẫn trong khay. */
const monHoi = (s) =>
  R.HOI.reduce(
    (n, h) =>
      n + s.do.filter((o) => o.k === h.mon).length + nguyen(s.co?.[h.mon]) - nguyen(s.them?.[h.mon]) - tangLe(s, h.mon),
    0,
  );
/** Vật phẩm độc quyền do máy chủ trao (ky === 'rieng', tối đa 1 cái mỗi tài khoản). */
const MON_RIENG = Object.keys(R.ITEMS).filter((k) => R.ITEMS[k].ky === 'rieng');

/** Trại có đọc được và nằm trong khuôn không. */
export function dungKhuon(s) {
  const l = [];
  if (!s || s.v !== 2 || !Array.isArray(s.plots) || !Array.isArray(s.do) || !s.bag) return ['khuon'];
  if (!s.gia4) return ['khuon']; /* thiếu ô này thì moTrai() nhân Sickle lên bốn; trại nào do game tạo ra cũng có */
  if (s.that && !Number.isInteger(s.that.ngay)) return ['khuon']; /* ngày hỏng làm mùa tính ra NaN */
  if (s.plots.length > R.maxLuong(s) || s.do.length > R.SO_O) l.push('qua-nhieu-mon');
  if (s.do.some((o) => !R.ITEMS[o.k])) l.push('mon-la');
  if (Object.keys(R.CHO_DAU).some((k) => s.do.filter((o) => o.k === k).length !== 1)) l.push('nha-xe');
  if (!aoHop(s)) l.push('ao');
  if (![s.xu, ...Object.values(s.bag), ...Object.values(s.dem ?? {})].every((n) => Number.isFinite(n) && n >= 0))
    l.push('so-am');
  for (const [k, b] of Object.entries(s.nang ?? {}))
    if (!R.NANG[k] || !(b >= 0 && b <= R.NANG[k].gia.length)) l.push('bac-la');
  for (const [id, r] of Object.entries(s.tro?.rec ?? {}))
    if (!DS.includes(id) || !(r.xong >= 0 && r.xong <= MAN)) l.push('man-la');
  for (const [id, r] of Object.entries(s.tro?.rec ?? {}))
    if (
      r.ct !== undefined &&
      (!Number.isInteger(r.ct) || r.ct < 0 || r.ct > CT_MAX || r.xong !== MAN || !CAO_THU.includes(id))
    )
      l.push('ct-la');
  for (const r of Object.values(s.tro?.rec ?? {}))
    if (r.sao !== undefined && !(typeof r.sao === 'string' && r.sao.length <= r.xong && /^[1-3]*$/.test(r.sao)))
      l.push('sao-la');
  if (!((s.giup?.tim ?? 0) >= 0 && (s.giup?.tim ?? 0) <= TIM_GIU)) l.push('giup');
  for (const [k, d] of Object.entries(s.can ?? {}))
    if (!R.CAN[k] || !Number.isInteger(d) || d < 0 || d > R.CAN_MAX) l.push('can-la');
  for (const o of ['oven', 'vac', 'que']) {
    const m = s[o];
    if (!m) continue;
    const L = [m.kind, ...(m.cho ?? []).map((q) => q?.[0]), m.ready, ...(m.xong ?? [])].filter((k) => k != null);
    if (
      L.length > R.choLo(s, o) ||
      L.some((k) => (R.RECIPES[k]?.o ?? 'oven') !== o || !R.RECIPES[k]) ||
      ![m.p, ...(m.cho ?? []).map((q) => q?.[1])].every((p) => p >= 0 && p <= 1)
    )
      l.push('lo');
  }
  if (s.tuyet && !(s.tuyet.cao >= 0 && s.tuyet.cao <= R.NAN && (s.tuyet.cho?.length ?? 0) <= R.DONG_TUYET))
    l.push('tuyet');
  if (nguyen(s.hoi?.moc) > R.SAP.length || (nguyen(s.hoi?.moc) && nguyen(s.hoi?.sap) < R.SAP[nguyen(s.hoi.moc) - 1][0]))
    l.push('sap');
  if ((s.co?.bigiai || s.do.some((o) => o.k === 'bigiai')) && !R.demVang(s)) l.push('mon-can');
  for (const [id, r] of Object.entries(s.tro?.rec ?? {}))
    if ((r.do !== undefined && !doHop(r, r.do, id)) || (r.truot !== undefined && !truotHop(r.truot, id, r)))
      l.push('do-la');
  if ((s.co?.phaohoa || s.do.some((o) => o.k === 'phaohoa')) && !bacPhao(s)) l.push('mon-sao');
  if (s.story < R.STORY.length && (s.co?.dentroi || s.do.some((o) => o.k === 'dentroi'))) l.push('mon-truyen');
  for (const k in { ...R.MO, ...R.MO_KHU })
    if (!R.coMon(s, k) && nguyen(s.bag[k]) > 0) {
      l.push('chua-mo');
      break;
    }
  /* đất, thợ, món lớn, xe hàng, cấp trại */
  if (
    (s.khu ?? []).some((k, i, L) => !K.DAT_MO[k] || L.indexOf(k) !== i || K.capMo(s) < K.DAT_MO[k].cap) ||
    (s.khu?.length && !K.moRong(s))
  )
    l.push('khu');
  for (const [k, v] of Object.entries(s.lon ?? {}))
    if (
      !K.LON[k] ||
      !Number.isInteger(v?.bac) ||
      v.bac < 0 ||
      v.bac > 3 ||
      (v.bac && K.capMo(s) < K.LON[k].cap) ||
      (v.tu !== undefined && (!Number.isInteger(v.tu) || v.tu < 1 || v.tu > 999 || v.bac !== 3))
    )
      l.push('lon');
  for (const k in K.LON) {
    if (K.LON[k].canh && dangCo(s, k) > (R.bacLon(s, k) || s.tho?.k === k ? 1 : 0)) l.push('mon-lon');
    const c = K.changKe(s, k);
    for (const [g, v] of Object.entries(s.gop?.[k] ?? {}))
      if (!(nguyen(v) <= (c?.need[g] ?? 0)) || s.tho?.k === k) l.push('gop');
  }
  if (s.tho && (!K.changKe(s, s.tho.k) || !(s.tho.den > s.tho.tu))) l.push('tho');
  for (const k of ['chuongcuu', 'que']) if (dangCo(s, k) > (R.coKhu(s, 'doi') ? 1 : 0)) l.push('mon-lon');
  for (const [k, v] of Object.entries(s.gopXu ?? {}))
    if (
      !Number.isInteger(v) ||
      v < 0 ||
      !(K.LON[k] || K.DAT_MO[k]) ||
      (v > 0 &&
        (R.coKhu(s, k) ||
          s.tho?.k === k ||
          K.capMo(s) < (K.LON[k] ?? K.DAT_MO[k]).cap ||
          v > (K.LON[k] ? K.changKe(s, k).xu : K.DAT_MO[k].xu)))
    )
      l.push('gop-xu');
  if (nguyen(s.capNhan) > Math.max(K.capTrai(s), nguyen(s.capGiu))) l.push('cap');
  for (const k in K.XE)
    if (
      dangCo(s, k) >
      nguyen(s.hang?.[k]) +
        K.daTang(k, nguyen(s.capNhan)) +
        BB.tangBan(s, k) +
        tangGiong(s, k) +
        nguyen(s.them?.[k]) +
        tangLang(s, k) +
        tangThan(s, k) +
        tangNhom(s, k) +
        tangTham(s, k) +
        tangBan2(s, k) +
        tangHoi(s, k) +
        tangLe(s, k)
    )
      l.push('mon-xe');
  if (Object.entries(s.them ?? {}).some(([k, v]) => !K.THEM[k] || !Number.isInteger(v) || v < 0)) l.push('dat-them');
  for (const id of DS) {
    const k = TRO[id].ky[0];
    if (dangCo(s, k) > 1 + nguyen(s.them?.[k])) l.push('dat-them');
  }
  for (const [, k] of K.QUA_MOC) if (dangCo(s, k) > K.daTang(k, nguyen(s.capNhan))) l.push('mon-cap');
  if (Object.keys(s.hang ?? {}).some((k) => !K.XE[k])) l.push('mon-xe');
  if (nguyen(s.cuu?.len) > R.LEN) l.push('len');
  /* nhà mua ở cửa hàng: mỗi loại một căn, đủ cấp, và không bao giờ là đồ cho không */
  for (const k of R.NHA_MUA)
    if (
      dangCo(s, k) > (Math.max(K.capTrai(s), nguyen(s.capNhan)) >= R.ITEMS[k].cap ? 1 : 0) ||
      s.do.some((o) => o.k === k && o.cu)
    )
      l.push('mon-nha');
  for (const k of MON_RIENG) if (dangCo(s, k) > 1 || s.do.some((o) => o.k === k && !o.cu)) l.push('mon-rieng');
  /* chương bốn: đủ cấp mới mở, góp không quá số cần, đồ cưới có đúng một cái sau chặng tặng nó */
  if (s.cuoi !== undefined) {
    const c = B.chang(s);
    if (
      !s.cuoi ||
      !Number.isInteger(s.cuoi.b) ||
      s.cuoi.b < 0 ||
      s.cuoi.b > B.CUOI.length ||
      !Number.isInteger(s.cuoi.tu) ||
      !B.cuoiDuoc(s) ||
      Object.entries(s.cuoi.gop ?? {}).some(([g, v]) => !(nguyen(v) <= (c?.need[g] ?? 0))) ||
      (c?.viec &&
        s.cuoi.dau !== undefined &&
        !(Number.isInteger(s.cuoi.dau) && s.cuoi.dau >= 0 && s.cuoi.dau <= R.soTay(s, c.viec[0])))
    )
      l.push('cuoi');
  }
  for (const [i, c] of B.CUOI.entries())
    if (c.qua && dangCo(s, c.qua) > (B.buocCuoi(s) > i ? 1 : 0)) l.push('mon-cuoi');
  /* album ảnh: tên và số sao trong khuôn, món tặng có sau khi đủ mốc */
  if (s.ban !== undefined) {
    const b = s.ban,
      m = b && nguyen(b.moc);
    if (
      !b ||
      !BB.flooDuoc(s) ||
      !Array.isArray(b.giup) ||
      !Array.isArray(b.so) ||
      b.so.length > 20 ||
      m > BB.MOC_BAN.length ||
      (m && nguyen(b.n) < BB.MOC_BAN[m - 1][0]) ||
      Object.values(b.ai ?? {}).reduce((x, y) => x + nguyen(y), 0) !== nguyen(b.n)
    )
      l.push('ban');
  }
  if (dangCo(s, 'lofloo') > (s.ban ? 1 : 0)) l.push('mon-ban');
  if (
    s.anh !== undefined &&
    (s.story < R.CHUONG1 ||
      Object.entries(s.anh ?? {}).some(([k, v]) => !ANH[k] || !Number.isInteger(v) || v < 1 || v > 3))
  )
    l.push('anh');
  for (const [n, q] of MOC_ANH) if (q.mon && dangCo(s, q.mon) > (soAnh(s) >= n ? 1 : 0)) l.push('mon-anh');
  for (const [n, q] of MOC_GIONG)
    if (q.mon && R.ITEMS[q.mon]?.ky === 'giong' && dangCo(s, q.mon) > ((s.lai?.co?.length ?? 0) >= n ? (q.n ?? 1) : 0))
      l.push('mon-lai');
  if (Object.keys(s.co ?? {}).some((k) => k.startsWith('chau_') && !R.ITEMS[k])) l.push('mon-la');
  for (const id of Object.keys(GIONG)) {
    const coG = Array.isArray(s.lai?.co) && s.lai.co.includes(id),
      sl = dangCo(s, `chau_${id}`);
    if ((s.co?.[`chau_${id}`] ?? 0) < 0 || sl > (coG ? CHAU_TOI_DA : 0)) {
      l.push('mon-lai');
      break;
    }
  }
  if (
    s.hom !== undefined &&
    (!s.hom ||
      typeof s.hom !== 'object' ||
      (s.hom.uom !== undefined && (!Number.isInteger(s.hom.uom) || s.hom.uom < 0 || s.hom.uom > R.UOM_NGAY)))
  )
    l.push('uom');
  if (
    s.homnay !== undefined &&
    (!s.homnay || typeof s.homnay !== 'object' || s.story < R.CHUONG1 || ![0, 1].includes(s.homnay.nhan ?? 0))
  )
    l.push('homnay');
  l.push(...khuonGhim(s), ...khuonBangCho(s)); /* thẻ ghim và bảng đang chờ mở: chỉ để hiện, không phát gì */
  l.push(...khuonHaiCach(s), ...khuonLay(s)); /* đơn có hai cách trả, đổi Sickle lấy nguyên liệu */
  l.push(...khuonTet(s));
  /* Tết: món, Lộc, nồi bánh */
  l.push(...khuonHoi(s));
  l.push(...khuonLe(s)); /* hội mùa: bộ giỏ đúng tuần, sổ quà không quá số hội đã xong */
  l.push(...khuonBa(s), ...khuonCan(s)); /* quà chọn một trong ba, hội cân tuần */
  l.push(...khuonTt(s)); /* huy chương, mốc quà và danh hiệu */
  l.push(...khuonTham(s)); /* việc lúc đi thăm: đồ giấu, sổ khách, đề bày trại */
  l.push(...khuonHog(s), ...khuonBep(s), ...khuonPho(s), ...khuonThan2(s));
  /* làng Hogsmeade: truyện, thư, quà, chạn bếp và xưởng */
  l.push(...khuonCuc(s), ...khuonBo(s)); /* bố cục, đồ đã trả tiền nằm trong khay, bộ đồ */
  const o = new Map();
  for (const ref of R.refs(s))
    for (const [i, j] of cells(R.ITEMS[R.kindOf(s, ref)] ?? R.ITEMS.hoa, R.boxOf(s, ref))) {
      const k = `${i},${j}`;
      if (o.has(k)) {
        l.push('de-nhau');
        break;
      }
      o.set(k, 1);
    }
  return [...new Set(l)];
}

/**
 * truoc, sau: hai bản trại. truocMs: lúc máy chủ nhận bản trước. nowMs: bây giờ. van: số ván thắng có vé của từng trò từ lần trước (bỏ trống nếu chưa phát vé).
 * chuyen: số Sickle máy chủ vừa gửi qua thư (đổi ở Gringotts, quà Cúp) từ lần lưu trước.
 * nhom: { n, qua, gop, id } máy chủ biết về phần góp cùng nhóm, xem kiemNhom trong nhomlang.js.
 * Trả về { ok, loi, thuNhap, toiDa, ve }. loi là danh sách mã ngắn, rỗng nếu hợp lệ. Mã `ve-<trò>` chỉ là thiếu vé, không phải gian lận tiền.
 * ve: { dung: { trò: số vé vừa dùng }, thieu: số ván thắng không có vé }, chỉ có khi đưa van vào.
 * Bản lưu méo tới mức không soi được thì trả mã `khuon`, không ném lỗi.
 */
export function kiem(...a) {
  try {
    return soi(...a);
  } catch {
    return { ok: false, loi: ['khuon'], thuNhap: 0, toiDa: 0 };
  }
}
function soi(truoc, sau, truocMs, nowMs, van = null, chuyen = 0, rieng = null, nhom = null) {
  const loi = dungKhuon(sau);
  if (loi.length) return { ok: false, loi, thuNhap: 0, toiDa: 0 };
  const dt = Math.max(0, nowMs - truocMs) + 2 * PHUT,
    giay = dt / 1000,
    ngay = Math.ceil(dt / NGAY) + 1,
    N = R.nhipKhi(!!(sau.that && truoc.that), R.choNhanh(truoc)),
    /* quãng có đổi sang giờ thật thì tính theo nhịp nhanh, lúc trước chưa mở đủ trò thì cả quãng tính theo mức chờ
       một nửa: cả hai đều rộng tay hơn */
    d = (k) => viec(sau, k) - viec(truoc, k),
    la = (dk, ma) => {
      if (dk) loi.push(ma);
    };
  la((sau.luc ?? 0) > nowMs + 5 * PHUT, 'gio-tuong-lai');
  la(!!sau.that && sau.that.ngay > R.ngayThat(nowMs + 5 * PHUT), 'ngay-tuong-lai');
  la(!!truoc.that && !Number.isInteger(sau.that?.ngay), 'di-lui');
  /* đã chạy giờ thật thì không quay về nhịp nhanh: bỏ that là tự đẩy ngày */
  la(R.xongChuong(truoc) && !Number.isInteger(sau.that?.ngay) && d('don') > 0, 'nhip');
  /* xong chương một thì trò chơi tự sang giờ thật ngay khi hết cảnh: giao thêm đơn mà chưa có that là cố ở lại nhịp
     nhanh */
  la(sau.story < truoc.story || Object.keys(truoc.dem ?? {}).some((k) => d(k) < 0), 'di-lui');
  la(
    (truoc.ao?.co ?? []).some((x) => !sau.ao?.co?.includes(x)),
    'di-lui',
  );
  la(
    (truoc.khu ?? []).some((k) => !R.coKhu(sau, k)) ||
      Object.keys(K.LON).some((k) => K.doanLon(sau, k) < K.doanLon(truoc, k)) ||
      Object.keys(K.XE).some((k) => nguyen(sau.hang?.[k]) < nguyen(truoc.hang?.[k])) ||
      nguyen(sau.capNhan) < nguyen(truoc.capNhan) ||
      Object.keys(truoc.them ?? {}).some((k) => nguyen(sau.them?.[k]) < nguyen(truoc.them[k])),
    'di-lui',
  );
  la(nguyen(sau.cu?.cap) !== nguyen(truoc.cu?.cap) || nguyen(sau.capGiu) !== nguyen(truoc.capGiu), 'cap-cu');
  /* Mỗi luống gặt nhanh tới đâu: đúng mùa, đủ bậc sổ hạt giống, vun gốc hai lần, có quà của trò và mưa phép thì cũng
     không quá hai lần rưỡi tốc độ gốc. */
  const them =
    R.dangGiup(truoc) || R.dangGiup(sau)
      ? sau.story - truoc.story + 1
      : 0; /* việc truyện ở chương hai, ba được cả nhà giúp (dangGiup): mỗi việc nới thêm đúng phần được giúp */
  const luong = sau.plots.length;
  let gat = 0;
  for (const k in N.cay) {
    la(d(k) > luong * (1 + them + (giay * (k === 'dautay' ? 3.9 : 2.5)) / N.cay[k]), `gat-${k}`); // bụi dâu cắt rồi mọc lại từ một phần ba
    gat += Math.max(0, d(k));
  }
  la(gat > luong * (1 + them + (giay * 2.5) / N.cay.lua), 'gat');
  const tranThu = sau.that ? ngay : Math.ceil(giay / 60 + 2);
  /* Charlie chăm thú: mỗi ngày bớt được nhiều nhất trọn một lượt ăn */
  la(d('sua') > 1 + 5 * them + tranThu + (giay * 2.2) / N.bo, 'sua');
  la(d('banh') + d('banhbi') + d('banhtao') > 1 + 6 * them + R.choLo(sau, 'oven') + (giay * 5.8) / N.lo.banh, 'banh');
  la(d('keo') + d('nuoc') + d('sup') > 1 + 3 * them + R.choLo(sau, 'vac') + (giay * 2.2) / N.lo.keo, 'vac');
  la(d('trung') > R.TRUNG * (2 + 2 * them + tranThu + (giay * 1.1) / N.ga), 'trung');
  la(d('tao') > R.TAO_CAY * (R.CAY_CHIN + 1 + (giay * 1.1) / N.tao), 'tao');
  la(d('lun') > 2 + giay / 5, 'lun');
  la(d('len') > R.LEN * (2 + tranThu + (giay * 1.1) / N.cuu), 'len');
  la(d('aolen') > 1 + R.choLo(sau, 'que') + (giay * 2.2) / N.lo.aolen, 'aolen');
  la(d('tran') > 1 + ngay / 7, 'tran');
  /* Đơn phải có hàng để giao: hàng đang có cộng hàng vừa làm ra. */
  const cungKieu = !!truoc.that === !!sau.that,
    qua = cungKieu ? ngayCua(sau) - ngayCua(truoc) : ngay,
    tranNgay = sau.that ? ngay : Math.ceil(giay / 60 + 2);
  if (cungKieu) la(qua < 0, 'di-lui');
  /* ba việc: nhịp thật mỗi ngày một danh sách, nhịp nhanh mỗi mùa một danh sách */
  const trongKy = (q) => !!q.homnay && q.homnay.ngay >= kyHom(q),
    quaKy = !cungKieu ? tranNgay : sau.that ? qua : (kyHom(sau) - kyHom(truoc)) / R.SEASON_DAYS,
    daNhan0 = cungKieu && trongKy(truoc) && !!truoc.homnay.nhan,
    ton0 = cungKieu && truoc.homnay && !trongKy(truoc) && !truoc.homnay.nhan ? 1 : 0,
    maxHom = Math.min(tranNgay, cungKieu ? Math.max(0, quaKy) + (daNhan0 ? 0 : 1) + ton0 : tranNgay),
    daNhan1 = trongKy(sau) && !!sau.homnay.nhan;
  const lam =
      gat * 8 +
      Math.max(0, d('sua')) * 3 +
      ['banh', 'banhbi', 'banhtao'].reduce((n, k) => n + Math.max(0, d(k)), 0) * 4 +
      ['keo', 'nuoc', 'sup', 'trung', 'tao', 'len'].reduce((n, k) => n + Math.max(0, d(k)), 0) +
      4 * Math.max(0, d('aolen')) +
      tong(khoLay(truoc, sau)) +
      24 * ngay +
      2 * Math.max(0, nguyen(sau.capNhan) - nguyen(truoc.capNhan)),
    do_ = daDo(sau) - daDo(truoc);
  const sap = Math.max(0, d('sap'));
  la(d('don') > sau.story - truoc.story + (hang(truoc) + lam - Math.max(0, do_) - sap) / HANG_DON + 1, 'don');
  la(do_ + sap > hang(truoc) + lam, 'gop');
  la(d('homnay') > maxHom || (cungKieu && quaKy === 0 && !daNhan1 && (daNhan0 || d('homnay') > 0)), 'homnay');
  {
    const u0 = truoc.hom?.ngay === ngayCua(truoc) ? nguyen(truoc.hom?.uom) : 0,
      u1 = sau.hom?.ngay === ngayCua(sau) ? nguyen(sau.hom?.uom) : 0;
    if (cungKieu && qua === 0) la(u1 < u0, 'uom');
    const freeCo = (q, k) => q.do.filter((o) => o.k === k && o.cu).length + nguyen(q.co?.[k]) - nguyen(q.coMua?.[k]),
      /* đồ mua đang cất trong khay không phải đồ tặng */
      dUom =
        cungKieu && qua === 0
          ? Math.max(0, u1 - u0)
          : R.UOM_NGAY * Math.min(tranNgay, cungKieu ? Math.max(0, qua) + 1 : tranNgay),
      soHoi = sau.that ? Math.ceil(ngay / 7) + 2 : tranNgay,
      quaHoi = (k) =>
        !sau.hoi
          ? 0
          : R.QUA_GIO.reduce(
              (t, g, i) =>
                t +
                ((g.co?.[k] ?? 0) + (g.alt?.co?.[k] ?? 0)) *
                  (truoc.hoi?.tuan === sau.hoi.tuan
                    ? nguyen(truoc.hoi.buoc) <= i && nguyen(sau.hoi.buoc) > i
                      ? 1
                      : 0
                    : soHoi),
              0,
            ),
      quaSap = R.SAP.reduce((t, [, q]) => t + q.mon, 0),
      mauMoi = sau.vat?.ngay !== truoc.vat?.ngay ? (sau.that ? ngay : tranNgay) : 0;
    for (const [k, sl] of QUAY_TRANG) {
      const storyK =
          (k === 'den' && truoc.story <= 3 && sau.story >= 3 ? 2 : 0) +
          (['bon', 'ghe', 'bi'].includes(k) && truoc.story <= 11 && sau.story >= 11 ? 1 : 0),
        maxK =
          storyK +
          6 * Math.max(0, d('don')) +
          (['hoa', 'bon', 'bi', 'den'].includes(k) && sap > 0 ? quaSap * (Math.ceil(ngay / 4) + 1) : 0) +
          (k === 'den' && d('tuyet') > 0 ? Math.ceil(ngay / 3) + 1 : 0) +
          Math.max(0, K.daTang(k, nguyen(sau.capNhan)) - K.daTang(k, nguyen(truoc.capNhan))) +
          Math.max(0, tangGiong(sau, k) - tangGiong(truoc, k)) +
          Math.max(0, tangLang(sau, k) - tangLang(truoc, k)) +
          Math.max(0, tangNhom(sau, k) - tangNhom(truoc, k)) +
          Math.max(0, tangGiua(sau, k) - tangGiua(truoc, k)) +
          Math.max(0, tangThan(sau, k) - tangThan(truoc, k)) +
          Math.max(0, tangThu(sau, k) - tangThu(truoc, k)) +
          Math.max(0, tangBep(sau, k) - tangBep(truoc, k)) +
          Math.max(0, tangBa(sau, k) - tangBa(truoc, k)) +
          Math.max(0, tangCan(sau, k) - tangCan(truoc, k)) +
          Math.max(0, tangTt(sau, k) - tangTt(truoc, k)) +
          Math.max(0, tangTham(sau, k) - tangTham(truoc, k)) +
          Math.max(0, tangBan2(sau, k) - tangBan2(truoc, k)) +
          Math.max(0, tangLe(sau, k) - tangLe(truoc, k)) +
          sl * Math.max(0, d('homnay')) +
          (k === 'bon' ? dUom : 0) +
          quaHoi(k) +
          tangMau(k) * mauMoi +
          Math.max(0, tangAnh(sau, k) - tangAnh(truoc, k)) +
          (k === 'dagach' ? 2 * Math.max(0, d('anhnho')) : 0) +
          Math.max(0, BB.tangBan(sau, k) - BB.tangBan(truoc, k)) +
          (k === 'hoa' ? Math.max(0, nguyen(sau.ban?.n) - nguyen(truoc.ban?.n)) : 0);
      la(
        freeCo(sau, k) - freeCo(truoc, k) > maxK,
        k === 'bon' && (freeCo(sau, k) - freeCo(truoc, k) > maxK - dUom + R.UOM_NGAY || !d('homnay'))
          ? 'uom'
          : 'homnay',
      );
    }
  }
  la(d('tuyet') > R.DONG_TUYET * tranNgay, 'tuyet');
  /* Tiền: chỉ có từ đơn, thần lùn và cốt truyện. */
  const donThuong = Math.max(0, d('don') - (sau.story - truoc.story));
  let phan = 0,
    xuLon = 0,
    conLun = R.LUN_NGAY * ngay;
  if (truoc.that && sau.that) {
    /* giờ thật: tiền đi theo đúng vị trí của đơn trong ngày. Đơn truyện và lời nhờ sáng nay không chiếm vị trí. */
    const n0 = demHom(truoc, 'don'),
      n1 = demHom(sau, 'don'),
      lon = soSang(truoc, sau, 'lon'),
      tuDo = lon + soSang(truoc, sau, 'qua'),
      tra = (n) => Math.min(R.LUN_NGAY, n),
      l0 = tra(demHom(truoc, 'lun')),
      l1 = tra(demHom(sau, 'lun'));
    la(nguyen(sau.sang?.ngay) < nguyen(truoc.sang?.ngay), 'di-lui');
    la(nguyen(sau.sang?.ngay) > sau.that.ngay || n1 > DON_NGAY, 'don');
    if (qua <= 0) {
      const k = donThuong - (n1 - n0);
      la(n1 < n0, 'di-lui');
      la(k < 0 || k > tuDo, 'don');
      phan = phanTu(n0, n1);
      xuLon = Math.min(Math.max(0, k), lon) * Math.min(1, R.phanDon(n0));
      conLun = Math.max(0, l1 - l0);
    } else {
      const k = donThuong - n1,
        tron = qua - 1;
      /* k: đơn của ngày cũ, các ngày ở giữa, và lời nhờ sáng nay của mọi ngày */
      la(k < 0 || k - tuDo > Math.max(0, DON_NGAY - n0) + DON_NGAY * tron, 'don');
      phan = phanTu(0, n1) + phanCao(k, n0, tron);
      xuLon = Math.min(Math.max(0, k), lon);
      conLun = R.LUN_NGAY * tron + R.LUN_NGAY - l0 + l1;
    }
  } else {
    la(donThuong > DON_NGAY * ngay, 'don');
    phan = tienToiDa(donThuong, ngay);
  }
  let truyen = 0;
  for (let i = truoc.story; i < sau.story; i++) truyen += R.STORY[i]?.xu ?? 0;
  const toiDa = Math.ceil(
      (phan * XU_DON + xuLon * XU_LON) * (1 + 0.05 * R.NANG.cu.gia.length) +
        5 * donThuong +
        Math.min(Math.max(0, d('lun')), conLun) * R.LUN_XU +
        truyen,
    ),
    thuNhap = cuaCai(sau) - cuaCai(truoc) + tienLay(truoc, sau); /* nguyên liệu đổi được tính như Sickle đã nhận */
  la(thuNhap > toiDa + chuyen, 'tien');
  /* Món lớn: một tốp thợ, mỗi chặng đủ số ngày, mỗi ngày ăn trưa một lần sớm hơn bốn giờ. Xe hàng: ba món một tuần,
     chỉ cuối tuần. */
  if (sau.that) {
    const an = K.SOM * (ngay + 1);
    let ban = 0;
    for (const k in K.LON)
      for (let i = K.doanLon(truoc, k); i < K.doanLon(sau, k); i++) {
        if (truoc.tho?.k === k && i === K.doanLon(truoc, k)) la(nowMs + 5 * PHUT < truoc.tho.den - an, 'tho');
        else ban += K.changThu(k, i).ngay * NGAY;
      }
    la(ban > dt + an, 'tho');
    const t = sau.tho;
    if (t) {
      const cu = truoc.tho?.k === t.k && truoc.tho.tu === t.tu;
      la(
        cu
          ? t.den < truoc.tho.den - an
          : t.tu < truocMs - 5 * PHUT || t.den < t.tu + K.changKe(sau, t.k).ngay * NGAY - an,
        'tho',
      );
      la(t.tu > nowMs + 5 * PHUT, 'tho');
    }
  }
  la(
    Object.keys(K.XE).reduce((n, k) => n + nguyen(sau.hang?.[k]) - nguyen(truoc.hang?.[k]), 0) >
      (sau.that ? 3 * (1 + Math.ceil(ngay / 7)) : 3 * Math.ceil(ngay * 60)),
    'xe',
  );
  /* Album chỉ dày lên, và mỗi tấm được nhiều nhất ba thứ, mỗi tấm mất ít nhất một giây. */
  la(
    soAnh(sau) < soAnh(truoc) || Object.keys(truoc.anh ?? {}).some((k) => nguyen(sau.anh?.[k]) < nguyen(truoc.anh[k])),
    'di-lui',
  );
  la(soAnh(sau) - soAnh(truoc) > 3 * giay || d('anhnho') > ngay + (sau.that ? 0 : 1 + giay / 60), 'anh');
  /* Chương bốn: mỗi chặng phải chờ đủ số ngày hẹn. */
  {
    const a = nguyen(truoc.ban?.n),
      b = nguyen(sau.ban?.n);
    la(b < a || nguyen(sau.ban?.moc) < nguyen(truoc.ban?.moc) || (truoc.ban && !sau.ban), 'di-lui');
    la(b - a > 40 * ngay + (sau.that ? 0 : 40 + giay), 'ban');
  }
  const phanHoi = !sau.hoi
    ? 0
    : truoc.hoi?.tuan === sau.hoi.tuan
      ? (nguyen(truoc.hoi.buoc) < 1 && nguyen(sau.hoi.buoc) >= 1 ? 1 : 0) +
        (nguyen(truoc.hoi.buoc) < 4 && nguyen(sau.hoi.buoc) >= 4 ? 1 : 0)
      : Math.min(
          sau.that ? ngay : 2 * tranNgay,
          (truoc.hoi ? (nguyen(truoc.hoi.buoc) < 1 ? 1 : 0) + (nguyen(truoc.hoi.buoc) < 4 ? 1 : 0) : 0) +
            (nguyen(sau.hoi.buoc) >= 1 ? 1 : 0) +
            (nguyen(sau.hoi.buoc) >= 4 ? 1 : 0) +
            2 * Math.max(0, Math.abs(nguyen(sau.hoi.tuan) - nguyen(truoc.hoi?.tuan ?? sau.hoi.tuan)) - 1),
        );
  for (const x of kiemLai(
    truoc,
    sau,
    nguyen(sau.stats?.harvests) -
      nguyen(truoc.stats?.harvests) +
      Math.max(0, d('homnay')) +
      phanHoi +
      phanBa(truoc, sau) +
      Math.max(0, d('phusa')) +
      Math.max(0, d('nam')) +
      Math.max(0, d('khuay')) +
      Math.max(0, d('layphan')) +
      Math.max(0, soLang(sau) - soLang(truoc)),
    nguyen(sau.stats?.harvests) - nguyen(truoc.stats?.harvests),
  ))
    la(true, x);
  for (const x of [
    ...kiemDat(truoc, sau),
    ...kiemLang(truoc, sau),
    ...kiemNhom(truoc, sau, nhom),
    ...kiemGiua(truoc, sau),
    ...kiemNoi(truoc, sau),
    ...kiemThan(truoc, sau, d('don'), tranNgay + 1),
    ...kiemHaiCach(d),
    ...kiemLay(truoc, sau, d),
    ...kiemThu(truoc, sau, tranNgay + 1),
    ...kiemTet(truoc, sau, d, nowMs),
    ...kiemLe(truoc, sau, d, nowMs),
    ...kiemHog(truoc, sau, d, nowMs),
    ...kiemBep(truoc, sau, d, tranNgay + 1),
    ...kiemBa(truoc, sau, d, tranNgay + 1),
    ...kiemTt(truoc, sau),
    ...kiemCan(truoc, sau, d),
    ...kiemTham(truoc, sau, tranNgay + 1),
    ...kiemBo(truoc, sau),
    ...kiemPho(truoc, sau, d, tranNgay + 1),
    ...kiemThan2(truoc, sau, d, tranNgay + 1),
  ])
    la(true, x); // bãi phù sa và vòng nấm: mỗi ngày nhiều nhất một món, một bài
  {
    const a = B.buocCuoi(truoc),
      b = B.buocCuoi(sau);
    la(b < a || (B.cuoiMo(truoc) && !B.cuoiMo(sau)), 'di-lui');
    if (sau.that && b > a) {
      let can = 0;
      for (let i = a; i < b; i++) can += B.CUOI[i].nghi;
      const tu = B.cuoiMo(truoc) ? nguyen(truoc.cuoi.tu) : K.ngayTrai(truoc);
      la(K.ngayTrai(sau) - tu < can, 'cuoi');
    }
    if (b > a) la(K.capMo(sau) < B.CUOI[b - 1].cap, 'cuoi');
    /* việc tay của từng chặng vừa qua phải có trong sổ đếm; mốc đếm của chặng đang làm không được lùi */
    for (let i = a; i < b; i++) {
      const v = B.CUOI[i].viec;
      if (v)
        la(
          R.soTay(sau, v[0]) - (i === a && Number.isInteger(truoc.cuoi?.dau) ? truoc.cuoi.dau : R.soTay(truoc, v[0])) <
            v[1],
          'cuoi',
        );
    }
    if (a === b && B.CUOI[b]?.viec && Number.isInteger(truoc.cuoi?.dau)) la(sau.cuoi.dau !== truoc.cuoi.dau, 'cuoi');
    if (sau.that && B.cuoiMo(sau))
      la(
        nguyen(sau.cuoi.tu) > R.ngayThat(nowMs + 5 * PHUT) ||
          (b === a && B.cuoiMo(truoc) && nguyen(sau.cuoi.tu) !== nguyen(truoc.cuoi.tu)),
        'cuoi',
      );
  }
  /* Hội mùa: mỗi ngày một giỏ, năm giỏ một tuần, mỗi hội xong cho đúng một món. */
  const hoi = nguyen(sau.hoi?.xong) - nguyen(truoc.hoi?.xong),
    buoc =
      nguyen(sau.hoi?.xong) * 5 +
      (nguyen(sau.hoi?.buoc) % 5) -
      (nguyen(truoc.hoi?.xong) * 5 + (nguyen(truoc.hoi?.buoc) % 5));
  for (const x of kiemHoi(truoc, sau, monHoi(sau) - monHoi(truoc), hoi)) la(true, x);
  la(hoi < 0 || buoc > (sau.that ? ngay : 2 * Math.ceil(giay / 60 + 2)), 'hoi');
  {
    const cung = truoc.hoi?.tuan === sau.hoi?.tuan,
      tu = cung ? nguyen(truoc.hoi?.buoc) : 0;
    R.gioNay(sau).gio.forEach(([, , v], i) => {
      if (v && i >= tu && i < nguyen(sau.hoi?.buoc))
        la(
          R.soTay(sau, v[0]) - (cung && truoc.hoi.vb === i ? nguyen(truoc.hoi.dau) : R.soTay(truoc, v[0])) < v[1],
          'hoi',
        );
    });
  }
  la(d('mua') > tranNgay + 1 || d('chup') > 2 + giay, 'viec-tay');
  const ve = van ? { dung: {}, thieu: 0 } : undefined;
  for (const id of DS) {
    const m = nguyen(sau.tro?.rec?.[id]?.xong) - nguyen(truoc.tro?.rec?.[id]?.xong),
      ct = nguyen(sau.tro?.rec?.[id]?.ct) - nguyen(truoc.tro?.rec?.[id]?.ct);
    la(m < 0 || ct < 0, `lui-${id}`);
    const v = Math.max(0, m) + Math.max(0, ct) + tangThi(truoc, sau, id);
    /* màn mới, Cao Thủ và màn thi đều tốn một ván thật */
    la(v > Math.min(VAN_NGAY * ngay, 1 + (nowMs - truocMs + 20_000) / VAN_NHANH[id]), `man-${id}`);
    if (ve && v) {
      const co = Math.min(v, nguyen(van[id]));
      if (co) ve.dung[id] = co;
      ve.thieu += v - co;
      la(v > co, `ve-${id}`);
    }
  }
  for (const x of kiemCup(truoc, sau, nowMs)) la(true, x);
  la(d('thi') > 1 + Math.ceil(ngay / 7), 'cup-dk'); /* mỗi tuần ghi tên một lần */
  for (const k of MON_RIENG)
    la(dangCo(sau, k) > (Array.isArray(rieng) ? (rieng.includes(k) ? 1 : 0) : dangCo(truoc, k)), 'mon-rieng');
  return { ok: !loi.length, loi, thuNhap, toiDa, ...(ve ? { ve } : {}) };
}

/**
 * Trại cũ vừa dọn sang có đúng bằng trại cũ không. mongDoi là kết quả doiTrai() do máy chủ tự tính từ bản cũ đã cất.
 * Người chơi có thể đã chơi thêm vài phút trước lần lưu đầu, nên so bằng kiem() với mốc là lúc mở trại.
 */
export const kiemDoi = (mongDoi, sau, moLuc, nowMs, rieng = null, van = null, chuyen = 0) =>
  kiem(mongDoi, sau, moLuc, nowMs, van, chuyen, rieng);
