// [MAY=1] [HOG=0] node daihan.mjs [số ngày] [tat] : ba kiểu người chơi máy chơi dài hạn: mở đất, đặt thợ, mua xe hàng,
// lên cấp. tat: không dùng phần mới, để so thu nhập.
import { execFile } from 'node:child_process';
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import * as B from '../src/chuongbon.js';
import * as LG from '../src/donlang.js';
import * as H from '../src/hogluat.js';
import * as P from '../src/bepluat.js';
import { catAnh } from '../src/albumanh.js';
import { khuayVac } from '../src/viecdat.js';
import { layQua } from '../src/haicach.js';
import { dangThieu, dsLay, giaLay, layNl, viecO, xongO, xuO } from '../src/laynl.js';
import { lam, lamTay } from './may.mjs';
import * as M from './maymoi.mjs';
/* Công tắc để so: LUONG=6 giữ sáu luống; TUOI=0, BON=0 là không tưới, không bón; KHU=ao,doi chỉ mở chừng ấy khu đất
   (KHU=0: không mở khu nào); QUA=nua là nửa số đơn lấy quà thay Sickle; QUA=nl là lấy nguyên liệu đang thiếu, QUA=nlk là chỉ lấy khi nhờ nó mà giao ngay được một đơn đắt hơn; DANH=0 là giao đơn trước, truyện tới hẹn
   cũng không để dành hàng; JS=1 in thêm một dòng số liệu cho doxu.mjs. */
const CHAM = { nuoc: process.env.TUOI !== '0', bon: process.env.BON !== '0' },
  KHU = process.env.KHU?.split(','),
  DANH = process.env.DANH !== '0',
  QUA = process.env.QUA === 'nua',
  NL = process.env.QUA?.startsWith('nl'),
  KHON = process.env.QUA === 'nlk';
let luotQua = 0;
/** QUA=nua: cứ hai đơn lấy quà được thì một đơn nhường Sickle lấy quà. */
const layNua = (s, i) => (NL ? layKhon(s, i) : QUA && (luotQua++ & 1) === 0 && !!layQua(s, i));
/** QUA=nl: đơn nào đổi được món kho đang thiếu thì đổi, chọn món đỡ cho kho nhiều nhất. */
function layKhon(s, i) {
  if (KHON) return layTinh(s, i);
  const can = dangThieu(s, i),
    [q] = dsLay(s, i)
      .map(([k, n]) => [k, Math.min(n, can[k] ?? 0) * giaLay(k), n * giaLay(k)])
      .filter(([, duoc, dat]) => duoc >= dat * 0.6)
      .sort((a, b) => b[1] - a[1]);
  return !!q && !!layNl(s, i, q[0]);
}
if (process.env.CUU) R.NHIP.that.cuu = +process.env.CUU * 60;
if (process.env.SAM) R.NHIP.that.cay.sam = +process.env.SAM * 3600; // thử nhịp khác
const G = 36e5,
  D = 24 * G,
  N = +(process.argv[2] ?? 90),
  TAT = process.argv[3] === 'tat',
  T0 = Date.UTC(2026, 11, 25, 17);
const KIEU = process.env.MAY
  ? { 'Máy 24 giờ': [[0, 1439]] }
  : {
      Ít: [
        [7, 6],
        [12, 6],
        [20, 6],
      ],
      Đều: [
        [7, 12],
        [10, 12],
        [12, 12],
        [16, 12],
        [19, 12],
        [22, 12],
      ],
      Nhiều: [
        [8, 180],
        [13, 180],
        [19, 240],
      ],
    };
export const ketQua = {};
/* Chương năm "Con cú lạc" và thư (HOG=0 là tắt hết, để đo trước và sau). Chơi như đám cưới: làm ra hàng chặng và thư
   đang xin, chừa phần cho đơn, tới hẹn thì dồn cho truyện, việc tay làm bằng đúng luật. */
const HOG = process.env.HOG !== '0' && !TAT;
/* Kết thân (THAN=0), việc ở phố và lời nhờ riêng (MOI=0): tắt đi để đo trước và sau. */
const THAN = process.env.THAN !== '0' && HOG,
  MOI = process.env.MOI !== '0' && THAN;
/** Món trong chạn quy ra nông sản phải để dành. */
const raTho = (muon, k, n) => {
  if (P.laMon(k)) for (const g of P.MON[k].nau) raTho(muon, g, n);
  else if (P.laNl(k))
    for (const [g, q] of Object.entries(P.NL[k].tu)) muon[g] = (muon[g] ?? 0) + Math.ceil(n / P.ME) * q;
  else muon[k] = (muon[k] ?? 0) + n;
};
function hogMuon(s, d, muon, dien) {
  if (H.moHog(s)) dien(d, 'Hogsmeade mở');
  for (const [g, n] of Object.entries(H.thieu5(s))) raTho(muon, g, n);
  for (const id of H.thuCho(s))
    for (const [g, n] of Object.entries(H.THU.find((t) => t.id === id).xin)) raTho(muon, g, n);
}
/** Vào bếp cho đủ n phần k, chừa hàng của đơn đang nhận. Thiếu nguyên liệu thì thôi, hôm sau làm tiếp. */
function vaoBep(s, k, n, can) {
  if (P.laNl(k)) {
    while (P.coBep(s, k) < n && P.meDuoc(s, k, can) > 0) P.lamNl(s, k);
    return P.coBep(s, k) >= n;
  }
  while (!P.biet(s, k)) {
    const m = P.monMo(s);
    if (
      !m ||
      !P.MON[m].nau.every((g) => (P.laNl(g) ? vaoBep(s, g, 1, can) : (s.bag[g] ?? 0) > (can[g] ?? 0))) ||
      !P.nauThu(s, P.MON[m].nau)?.xong
    )
      return false;
  }
  while (P.coBep(s, k) < n)
    if (
      !P.MON[k].nau.every((g) => (P.laNl(g) ? vaoBep(s, g, 1, can) : (s.bag[g] ?? 0) > (can[g] ?? 0))) ||
      !P.nauMon(s, k)
    )
      return false;
  return true;
}
const vaoBepHet = (s, o, can) => {
  for (const [k, n] of Object.entries(o)) if (P.laMon(k) || P.laNl(k)) vaoBep(s, k, n, can);
};
function hogLam(s, d, can, dien) {
  const toi = !H.conNgay5(s);
  vaoBepHet(s, H.thieu5(s), toi ? {} : can);
  for (const g in H.thieu5(s)) H.gop5(s, g, toi ? 0 : Math.min(can[g] ?? 0, 3));
  const v = H.viec5(s);
  if (v && !v.du) {
    if (v.k === 'xep') while (H.xepThu(s));
    if (v.k === 'khuay') khuayVac(s);
    if (v.k === 'chup') catAnh(s, [{ id: 'molly', sao: 1 }]);
    if (v.k === 'nau') vaoBep(s, 'banhmut', P.coBep(s, 'banhmut') + 1, can);
    if (v.k === 'nhuom') P.lamNl(s, 'lennhuom');
    if (v.k === 'dong')
      for (const k of P.DS_XUONG)
        if (P.dongDuoc(s, k)) {
          P.dongDo(s, k);
          break;
        }
    if (v.k === 'rong' && s.dem.ngayRong !== d) {
      s.dem.ngayRong = d;
      s.bag.bi = Math.max(0, s.bag.bi - 2);
      s.dem.rong = (s.dem.rong ?? 0) + 1;
    }
  }
  for (const id of H.thuCho(s)) {
    vaoBepHet(s, H.THU.find((t) => t.id === id).xin, can);
    if (H.guiThu(s, id)) {
      const n = H.soThuGui(s);
      if (n === 1 || n % 10 === 0) dien(d, `thư trả lời thứ ${n}`);
      dien(d, 'thư', 'thu');
    }
  }
  for (const id of H.camOnCho(s)) {
    const r = H.docCamOn(s, id);
    if (r?.qua) dien(d, `quà thư ${r.qua}`);
  }
  {
    const m = P.monQuan(s);
    if (m && !P.quanXong(s) && vaoBep(s, m, P.SUAT, can)) P.guiQuan(s);
  }
  P.moThung(s);
  if (P.xuongMo(s))
    for (const k of P.DS_XUONG) {
      const [[g, n]] = Object.entries(P.XUONG[k].tu);
      if ((s.bag[g] ?? 0) > n + 250) P.dongDo(s, k);
    } // chỉ đóng đồ khi kho dư hẳn
  const c = H.xongChang5(s);
  if (c) dien(d, `Hogsmeade xong chặng ${H.buoc5(s)} (${c.id})`);
}
/** QUA=nlk, người tính kỹ nhất: chỉ đổi khi món đổi được làm một đơn khác đủ hàng ngay, và đơn đó trả nhiều hơn. */
function layTinh(s, i) {
  const mat = xuO(s, i),
    het = viecO(s, i)?.need ?? {};
  let hay = null;
  for (const [k, n] of dsLay(s, i))
    for (const j of [-1, 'lon', ...s.cho.keys()]) {
      const o = j === i ? null : viecO(s, j);
      if (!o?.need || !(k in o.need) || xongO(s, j)) continue;
      const du = Object.entries(o.need).every(([g, q]) => s.bag[g] - (het[g] ?? 0) + (g === k ? n : 0) >= q);
      if (du && xuO(s, j) > (hay?.xu ?? mat)) hay = { k, xu: xuO(s, j) };
    }
  return !!hay && !!layNl(s, i, hay.k);
}
/** Người chơi thường để dành cho thứ rẻ nhất trong những thứ đang mở: sửa sang, khu đất, món lớn. */
/** Món giỡn rẻ công nhất lúc này cho việc "đóng đồ": món còn thiếu ít nông sản nhất. */
const dongGi = (s) => {
  const v = HOG ? H.viec5(s) : null;
  if (!v || v.du || v.k !== 'dong' || !P.xuongMo(s)) return {};
  return P.DS_XUONG.map((k) => P.XUONG[k].tu).sort((a, b) => {
    const t = (o) => Object.entries(o).reduce((n, [g, q]) => n + Math.max(0, q - s.bag[g]), 0);
    return t(a) - t(b);
  })[0];
};
/** Hàng mà truyện đã tới hẹn còn thiếu: người chơi để dành cho truyện trước, không đem giao đơn. */
function truyenCho(s) {
  const r = {};
  if (!B.choCap(s) && !B.conNgay(s)) for (const [g, n] of Object.entries(B.thieuCuoi(s))) r[g] = (r[g] ?? 0) + n;
  if (HOG && !H.conNgay5(s)) {
    for (const [g, n] of Object.entries(H.thieu5(s))) raTho(r, g, n);
    for (const [g, n] of Object.entries(dongGi(s))) r[g] = (r[g] ?? 0) + n;
  }
  return r;
}
const reNhat = (s) =>
  Math.min(
    ...Object.keys(R.NANG).map((k) => R.giaNang(s, k) ?? Infinity),
    ...Object.keys(K.DAT_MO)
      .filter((k) => (!KHU || KHU.includes(k)) && !R.coKhu(s, k) && K.capMo(s) >= K.DAT_MO[k].cap)
      .map((k) => K.DAT_MO[k].xu),
    ...Object.keys(K.LON)
      .filter((k) => K.capMo(s) >= K.LON[k].cap && !s.tho && !Object.keys(K.thieu(s, k)).length)
      .map((k) => K.changKe(s, k).xu),
  );
/* Gọi thẳng thì mỗi kiểu người chạy trong một tiến trình riêng, cùng lúc; in ra theo đúng thứ tự. */
const chinh = process.argv[1]?.endsWith('daihan.mjs') && !process.env.AI && Object.keys(KIEU).length > 1;
if (chinh) {
  const L = await Promise.all(
    Object.keys(KIEU).map(
      (k) =>
        new Promise((ok) =>
          execFile(
            process.execPath,
            process.argv.slice(1),
            { env: { ...process.env, AI: k }, maxBuffer: 1e7 },
            (e, ra, loi) => ok([e, ra + loi]),
          ),
        ),
    ),
  );
  for (const [e, ra] of L) {
    process.stdout.write(ra);
    if (e) process.exitCode = 1;
  }
}
for (const [ten, ghe] of chinh ? [] : Object.entries(KIEU).filter(([k]) => !process.env.AI || k === process.env.AI)) {
  const donNgay = [];
  const s = R.newGame(+(process.env.HAT ?? 11));
  s.story = R.STORY.length;
  R.dungVac(s);
  s.stage = 5;
  s.mo = true;
  s.phep.hoc = true;
  for (const k in s.kim) s.kim[k] = 0;
  s.order = { need: { lua: 4, dau: 2 }, xu: 0, say: 'đầu' };
  R.vaoNhipThat(s, T0);
  R.doCho(s);
  K.nhanCap(s);
  const ngay = [],
    cap = [],
    moc = [],
    dem = {},
    mon = new Set(),
    dien = (d, v, loai = '') => {
      const k = Math.floor(d / 30);
      dem[k] ??= { ke: 0, mon: 0 };
      if (loai) dem[k].ke++;
      else moc.push(`ngày ${d + 1} ${v}`);
      if (/^(Hogsmeade xong|cưới|làng)/.test(v)) dem[k].ke++;
    };
  let muaXe = 0;
  for (let d = 0; d < N; d++) {
    let tien = 0;
    const donDau = s.dem?.don ?? 0;
    for (const [h, m] of ghe) {
      const a = T0 + d * D + h * G;
      for (let t = 0; t <= m * 60; t += 20) {
        const now = a + t * 1000;
        R.denGio(s, now);
        const x = K.xongTho(s, now);
        if (x) dien(d, `${K.LON[x].vi} ${K.doanLon(s, x)}`);
        if (MOI) {
          if (t === 0) M.moiMo(s);
          M.goiMua(s, t > 480);
          M.gatNang(s);
        } else if (R.canRain(s)) R.castRain(s, 0.8);
        const muc = TAT
            ? null
            : Object.keys(K.LON)
                .filter((k) => K.changKe(s, k) && K.capMo(s) >= K.LON[k].cap)
                .sort((p, q) => K.changKe(s, p).xu - K.changKe(s, q).xu)[0],
          gop = muc ? K.thieu(s, muc) : {};
        if (!TAT && B.moCuoi(s)) dien(d, 'thư của Bill');
        const gc = TAT ? {} : B.thieuCuoi(s),
          gop2 = { ...gop };
        const lg = TAT ? {} : (LG.moLang(s), LG.thieuLang(s));
        for (const g in lg) gop2[g] = (gop2[g] ?? 0) + lg[g];
        for (const g in gc) gop2[g] = (gop2[g] ?? 0) + gc[g];
        if (HOG) {
          hogMuon(s, d, gop2, dien);
          if (DANH) for (const [g, n] of Object.entries(dongGi(s))) gop2[g] = (gop2[g] ?? 0) + n;
        }
        if (MOI) M.moiMuon(s, gop2, raTho);
        lam(s, { ...CHAM, gop: gop2 });
        const giuT = DANH && !TAT ? truyenCho(s) : {},
          nhuong = (o) => Object.keys(o?.need ?? {}).some((k) => giuT[k] > 0 && s.bag[k] - o.need[k] < giuT[k]);
        for (let q = 0; q < 4 && R.ready(s) && !nhuong(s.order); q++) {
          const y = s.xu;
          if (!layNua(s, -1)) {
            if (THAN) M.giaoKem(s, s.order, () => R.deliver(s), dien, d);
            else R.deliver(s);
          }
          tien += s.xu - y;
        }
        for (let q = 0; q < s.cho.length; q++)
          if (!nhuong(s.cho[q])) {
            if (R.duCho(s, q) && layNua(s, q)) continue;
            const g = () => R.giaoCho(s, q)?.xu ?? 0;
            tien += THAN ? M.giaoKem(s, s.cho[q], g, dien, d) : g();
          }
        if (t % 40 === 0 && t > 60) tien += R.tossGnome(s);
        {
          const can = {};
          for (const e of [s.order, ...s.cho])
            for (const [k, q] of Object.entries(e.need ?? {})) can[k] = (can[k] ?? 0) + q;
          const toi = !B.choCap(s) && !B.conNgay(s);
          /* tới hẹn rồi thì người chơi để dành cho truyện trước */
          for (const g in gc) B.gopCuoi(s, g, toi ? 0 : Math.min(can[g] ?? 0, 3));
          if (HOG) hogLam(s, d, can, dien);
          if (MOI) M.moiLam(s, d, can, dien, (k, n) => vaoBep(s, k, n, can));
          if (!TAT) tien += lamTay(s, t % 40 === 20);
          for (const g in lg) LG.gopLang(s, g, Math.min(can[g] ?? 0, 3));
          if (!TAT) {
            const v = LG.giaoLang(s);
            if (v) dien(d, `làng ${LG.soLang(s)}`);
          }
          const c = TAT ? null : B.xongChang(s);
          if (c) dien(d, `cưới ${B.buocCuoi(s)}`);
        }
        if (muc) {
          const can = {};
          for (const e of [s.order, ...s.cho])
            for (const [k, q] of Object.entries(e.need ?? {})) can[k] = (can[k] ?? 0) + q;
          for (const g in gop) K.gopVao(s, muc, g, Math.min(can[g] ?? 0, 3));
          if (K.changKe(s, muc).xu <= reNhat(s)) K.goiTho(s, muc, now);
          if (t === 0 && s.bag.banh > 4) K.anTrua(s);
        }
        if (!TAT && K.coTran(s)) K.xemTran(s);
      }
    }
    const toiDa = process.env.LUONG ? +process.env.LUONG : R.maxLuong(s);
    if (d > 1 && s.plots.length < toiDa) {
      s.do = s.do.filter((o) => R.ITEMS[o.k].nha || o.k === 'cay');
      for (let j = 13; j > -20; j--)
        for (let i = -14; i < 14; i++)
          if (s.plots.length < toiDa && R.canPut(s, 'luong', { i, j, r: 0 }) && s.xu > R.priceOf(s, 'luong'))
            R.buyItem(s, 'luong', { i, j, r: 0 });
    }
    for (let co = true; co; ) {
      co = false;
      const k = Object.keys(R.NANG)
        .filter((q) => R.giaNang(s, q) !== null)
        .sort((a, b) => R.giaNang(s, a) - R.giaNang(s, b))[0];
      if (k && (TAT || R.giaNang(s, k) <= reNhat(s))) co = R.nangCap(s, k);
    }
    if (!TAT) {
      K.nhanCap(s);
      for (const k in K.DAT_MO)
        if ((!KHU || KHU.includes(k)) && K.DAT_MO[k].xu <= reNhat(s) && K.moDat(s, k)) dien(d, `mở ${K.DAT_MO[k].vi}`);
      if (K.coXe(s)) for (const k of K.hangXe(K.tuanTrai(s))) if (s.xu > 60_000 && K.muaXe(s, k)) muaXe += K.XE[k];
    }
    for (const k of [...Object.keys(s.co), ...s.do.map((o) => o.k)])
      if (R.soMon(s, k) > 0 && !mon.has(k)) {
        mon.add(k);
        (dem[Math.floor(d / 30)] ??= { ke: 0, mon: 0 }).mon++;
      }
    donNgay.push((s.dem?.don ?? 0) - donDau);
    ngay.push(tien);
    cap.push(K.capTrai(s));
  }
  const tb = (a, b) => {
    const L = ngay.slice(a, b);
    return Math.round(L.reduce((p, q) => p + q, 0) / L.length);
  };
  ketQua[ten] = { cuoi: tb(-14), cap, s, moc };
  const phu = `   cả đợt ${(donNgay.reduce((a, b) => a + b, 0) / N).toFixed(2)} đơn/ngày, 14 ngày cuối ${(donNgay.slice(-14).reduce((a, b) => a + b, 0) / 14).toFixed(2)}; Sickle tổng ${ngay.reduce((a, b) => a + b, 0)}; cấp ngày 30/60/90/120/150: ${[
    30, 60, 90, 120, 150,
  ]
    .filter((n) => n <= N)
    .map((n) => cap[n - 1])
    .join(' ')}`;
  const ket = !HOG
    ? ''
    : `\n   Hogsmeade cuối đợt: chặng ${H.buoc5(s)}/${H.CHANG5.length}, thư gửi ${H.soThuGui(s)}/${H.THU.length}, tem ${H.soTem(s)}${H.xong5(s) && H.soThuGui(s) === H.THU.length ? '' : `; còn kẹt: thiếu ${JSON.stringify(H.thieu5(s))}, việc ${JSON.stringify(H.viec5(s))}, thư cần ${JSON.stringify(H.thuCan5(s))}, thư chờ ${JSON.stringify(H.thuCho(s).map((id) => [id, H.thieuThu(s, id)]))}`}`;
  console.log(
    `${ten}: Sickle/ngày tuần 1 ${tb(0, 7)}, ngày 24–30 ${tb(23, 30)}, 14 ngày cuối ${tb(-14)}, cả đợt ${tb(0)}; ${Math.round(donNgay.slice(-14).reduce((a, b) => a + b, 0) / 14)} đơn/ngày; còn ${s.xu}; cấp ngày 1/7/14/30/60/90: ${[
      1, 7, 14, 30, 60, 90,
    ]
      .filter((n) => n <= N)
      .map((n) => cap[n - 1])
      .join(' ')}; xe hàng ${muaXe}${moc.length ? `\n   ${moc.join(', ')}` : ''}`,
  );
  console.log(
    phu +
      ket +
      `\n   thứ mới mỗi 30 ngày (đoạn chuyện + món lần đầu có): ${Object.values(dem)
        .map((v) => `${v.ke}+${v.mon}`)
        .join(', ')}`,
  );
  if (process.env.JS)
    console.log(
      `@@${JSON.stringify({ ten, tb: tb(0), ngay, donNgay, cap: cap.at(-1), luong: s.plots.length, hog: HOG ? H.buoc5(s) : 0, moc })}`,
    );
}
