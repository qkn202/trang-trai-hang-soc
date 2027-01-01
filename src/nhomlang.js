// Nhóm giúp làng: đông nhất sáu trại cùng góp hàng cho một đơn lớn mỗi tuần. Hàm thuần, máy chủ và bản thử dùng chung.
// Không ai nhận Sickle hay hàng của người khác: hàng góp đi thẳng vào làng, quà là đồ trang trí và màu sơn, nên lập
// nhiều tài khoản cũng không lợi gì.
// Không trưởng nhóm, không đuổi ai, không ô gõ chữ. Ai vắng lâu thì chỉ nhường chỗ khi có người mới cần vào.
import { NANG_MON as GIA, coMon, stock } from './rules.js'; // độ nặng công, không phải giá Sickle: đổi giá đơn thì điểm góp của nhóm vẫn vậy

const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0));
/**
 * Đông nhất mấy người, ít nhất mấy người thì làng mới nhờ. Góp từ GOP_IT phần công trở lên thì có quà. Mỗi người làm
 * nhiều nhất HE_TRAN lần phần của mình, để ai cũng còn chỗ góp.
 */
export const NGUOI_NHOM = 6,
  IT_NHAT = 2,
  GOP_IT = 12,
  HE_TRAN = 1.5;
/**
 * Vắng chừng này ngày thì không tính vào đơn tuần mới; vắng tới VANG_NHOM ngày mà nhóm đã đầy thì nhường chỗ cho người
 * mới.
 */
const VANG_TUAN = 10,
  VANG_NHOM = 14;
/** Đủ bấy nhiêu đơn cùng nhóm thì được một màu sơn, xem DAT_MAU trong ao.js. */
export const MOC_NHOM = [2, 5, 9, 14];
/** Làng nhờ mà hết tuần chưa xong thì ai đã góp vẫn có chừng này. */
export const QUA_LO = { hoa: 2 };
/** Tên chọn sẵn, không cho gõ, để khỏi phải duyệt lời lẽ. */
export const TEN_NHOM = [
  'Hội Cây Liễu Roi',
  'Hội Bí Khổng Lồ',
  'Hội Cú Đêm',
  'Hội Chổi Tre',
  'Hội Áo Len',
  'Hội Vịt Cao Su',
  'Hội Thần Lùn',
  'Hội Bơ Bia',
  'Hội Nồi Thủng',
  'Hội Khăn Quàng',
  'Hội Đèn Bão',
  'Hội Ếch Nhảy',
];
/**
 * Phần công của một món, theo giá: một bó lúa là một, một chiếc bánh bí là mười hai. Chỉ dùng để chia việc, không hiện
 * cho người chơi.
 */
export const CONG = Object.fromEntries(Object.entries(GIA).map(([k, v]) => [k, Math.max(1, Math.round(v / 14))]));
/** Món mà quá nửa nhóm chưa làm được thì đổi sang món ai cũng có. */
const THAY = {
  trung: 'lua',
  tao: 'lua',
  ken: 'lua',
  len: 'lua',
  man: 'dau',
  nhay: 'dau',
  dautay: 'dau',
  banhtao: 'banh',
  nuoc: 'bi',
  sup: 'bi',
  sam: 'bi',
  keo: 'banhbi',
  aolen: 'banhbi',
};

/** need: hàng cho mỗi người. tang: quà cho từng người đã góp. */
export const NHOM = [
  {
    id: 'hoicho',
    ten: 'Hội chợ Ottery',
    who: 'molly',
    need: { lua: 8, banh: 3, trung: 6, banhtao: 2 },
    tang: ['thungthu', 1],
    say: 'Hội chợ năm nay dựng hai chục sạp mà mới có ba nhà nhận nấu. Một mình bác làm không xuể đâu, mấy đứa chia nhau giúp bác nhé.',
    tin: 'Hai chục sạp bán hết veo. Làng đóng tặng mỗi nhà một hộp thư cú.',
  },
  {
    id: 'bepchung',
    ten: 'Nồi súp đầu ngõ',
    who: 'hermione',
    need: { sua: 4, banh: 3, tao: 8 },
    tang: ['ghe', 2],
    say: 'Cả xóm góp lại một bếp chung cho mấy cụ ở một mình. Tớ lo phần chia bát, còn sữa với bánh thì phải nhờ nhiều trại.',
    tin: 'Các cụ ăn xong còn ngồi lại chơi cờ. Mỗi nhà được hai cái ghế băng.',
  },
  {
    id: 'chuyenma',
    ten: 'Đêm kể chuyện ma',
    who: 'fred',
    need: { bi: 3, banhbi: 1, keo: 1 },
    tang: ['den', 2],
    say: 'Cả làng ra đồng kể chuyện ma. Bọn tớ cần bí để khoét đèn, với đồ ngọt để dỗ mấy đứa khóc. Percy khóc đầu tiên.',
    tin: 'Không ai ngủ được, thành ra hội kéo tới sáng. Đèn thừa chia cho các nhà.',
  },
  {
    id: 'coixay',
    ten: 'Cối xay bị kẹt',
    who: 'arthur',
    need: { lua: 12, dau: 4, sup: 1 },
    tang: ['chongchong', 1],
    say: 'Cối xay của làng kẹt cứng vì ai đó bỏ một cái đồng hồ Muggle vào. Không phải bác đâu nhé. Trong lúc bác sửa, làng cần lúa với đồ ăn.',
    tin: 'Cối chạy lại rồi, giờ còn báo cả giờ. Mỗi nhà được một cái chong chóng.',
  },
  {
    id: 'rongcon',
    ten: 'Rồng con lạc mẹ',
    who: 'charlie',
    need: { sua: 4, bi: 2, nhay: 4 },
    tang: ['boncham', 1],
    say: 'Có con rồng con lạc xuống bìa rừng, bé bằng con bò mà ăn bằng cả đàn. Anh trông nó tới khi mẹ nó về, các em lo giúp phần ăn.',
    tin: 'Rồng mẹ đón con về lúc nửa đêm. Cái chậu nó tắm để lại cho chim.',
  },
  {
    id: 'vuonthuoc',
    ten: 'Vườn thuốc của làng',
    who: 'luna',
    need: { ken: 8, man: 3, dau: 4, nuoc: 1 },
    tang: ['raotrang', 8],
    say: 'Làng muốn có một vườn thuốc. Cây thuốc thích có bạn, nên mỗi trại mang tới một ít thì chúng mới chịu mọc.',
    tin: 'Vườn thuốc lên xanh rồi. Rào thừa chia cho các nhà.',
  },
  {
    id: 'chuongcu',
    ten: 'Chăn cho chuồng cú',
    who: 'hagrid',
    need: { len: 4, sua: 4, lua: 10 },
    tang: ['giachoi', 1],
    say: 'Gió lùa vào chuồng cú chung, mấy con cú run cầm cập. Bác cần len lót ổ, với sữa ấm cho lũ cú con.',
    tin: 'Đàn cú ngủ say tới quên cả đưa thư. Làng đóng tặng mỗi nhà một giá treo chổi.',
  },
  {
    id: 'giaohuu',
    ten: 'Trận giao hữu của làng',
    who: 'ron',
    need: { banh: 4, tao: 8, dautay: 4, trung: 6 },
    tang: ['banan', 1],
    say: 'Làng mình đấu với làng bên cạnh, hai đội mười bốn người mà khán giả hai trăm. Ăn no thì cổ vũ mới to, cái này tớ rành.',
    tin: 'Thua một trăm bảy mươi điểm nhưng ai cũng no. Bàn ở khán đài chia cho các nhà.',
  },
];

const tuanCua = (n) => Math.floor((n - 2) / 7); // giống tuanTrai trong cap.js: tuần bắt đầu từ thứ Bảy
/** Ngày đầu tiên sau khi đơn của tuần này khép lại. */
const hetTuan = (tuan) => (tuan + 1) * 7 + 2;
/** Tổng phần công của một giỏ hàng. */
export const congCua = (o) => Object.entries(o ?? {}).reduce((t, [g, n]) => t + nguyen(n) * (CONG[g] ?? 0), 0);
const du = (d) => Object.entries(d.need).every(([g, n]) => nguyen(d.gop[g]) >= n);

/* ---- nhóm: máy chủ giữ, mỗi nhóm một hồ sơ. n là số ngày (ngayThat), không phải mili giây ---- */
export const nhomMoi = (ten, moi, n) => ({
  ten: Math.min(TEN_NHOM.length - 1, nguyen(ten)),
  moi: !!moi,
  lap: n,
  dem: 0,
  xong: 0,
  nguoi: {},
  don: null,
  kq: [],
  so: [],
});
/** Thẻ của một người trong nhóm. mon: những món trại họ đang làm được, để làng khỏi xin món cả nhóm chưa có. */
export const theNhom = (s, { ten, nha, cap }, n, cu) => ({
  ten,
  nha: nha ?? null,
  cap: nguyen(cap),
  mon: Object.keys(GIA).filter((k) => coMon(s, k)),
  vao: cu?.vao ?? n,
  luc: n,
});
/** Những ai còn chơi, tính theo lần cuối mở game. */
const conChoi = (G, n) => Object.entries(G.nguoi).filter(([, p]) => n - p.luc < VANG_TUAN);
/** Hàng của đơn thứ i cho những người làm được các món trong L. */
export function hangNhom(i, L) {
  const r = {};
  for (const [g, q] of Object.entries(NHOM[i % NHOM.length].need)) {
    const duoc = L.filter((m) => m.includes(g)).length * 2 >= L.length,
      k = duoc ? g : (THAY[g] ?? g);
    r[k] = (r[k] ?? 0) + (k === g ? q * L.length : Math.ceil((q * L.length * CONG[g]) / CONG[k]));
  }
  return r;
}
/**
 * Sang tuần thì cất đơn cũ, có đủ người thì nhận đơn mới. Còn hai ngày nữa là hết tuần thì đơn mới kéo sang cả tuần
 * sau.
 */
export function xoayNhom(G, n) {
  const t = tuanCua(n),
    d = G.don;
  if (d && d.tuan < t) {
    G.kq = [
      ...G.kq,
      {
        tuan: d.tuan,
        i: d.i,
        xong: d.xong,
        ai: Object.keys(d.ai).filter((u) => congCua(d.ai[u]) >= GOP_IT),
        tra: d.tra,
      },
    ].slice(-4);
    G.don = null;
  }
  const L = conChoi(G, n);
  if (G.don || L.length < IT_NHAT) return;
  G.don = {
    tuan: hetTuan(t) - n <= 2 ? t + 1 : t,
    i: G.dem % NHOM.length,
    need: hangNhom(
      G.dem,
      L.map(([, p]) => p.mon),
    ),
    gop: {},
    ai: {},
    tra: {},
    xong: 0,
  };
  G.dem += 1;
}
/** Hai ngày cuối tuần đơn thì bỏ trần, để đơn không kẹt vì có người bận hoặc chưa làm được món còn thiếu. */
const boTran = (G, n) => !!G.don && hetTuan(G.don.tuan) - n <= 2;
/** Mỗi người góp nhiều nhất chừng này phần công cho đơn này. */
const tranNguoi = (G, n) =>
  boTran(G, n) ? Infinity : Math.ceil((HE_TRAN * congCua(G.don?.need)) / Math.max(1, conChoi(G, n).length));
/**
 * Người uid còn góp được mấy món g. Đơn đã xong thì người chưa góp đủ vẫn góp nốt được phần tối thiểu, để không ai tới
 * muộn mà mất quà.
 */
function conGop(G, uid, g, n) {
  const d = G.don;
  if (!d?.need[g] || !G.nguoi[uid]) return 0;
  const da = congCua(d.ai[uid]),
    w = CONG[g];
  if (d.xong) return Math.max(0, Math.ceil((GOP_IT - da) / w));
  const tran = tranNguoi(G, n) - da;
  return Math.max(0, Math.min(d.need[g] - nguyen(d.gop[g]), tran > 0 ? Math.max(1, Math.floor(tran / w)) : 0));
}
/** Nhận hàng của uid. Trả về số món thật sự nhận. */
export function gopNhom(G, uid, g, so, n, luc) {
  const q = Math.min(nguyen(so), conGop(G, uid, g, n));
  if (!q) return 0;
  const d = G.don,
    a = (d.ai[uid] ??= {}),
    p = G.nguoi[uid];
  d.gop[g] = nguyen(d.gop[g]) + q;
  a[g] = nguyen(a[g]) + q;
  G.so = [{ ten: p.ten, nha: p.nha, g, n: q, luc }, ...G.so].slice(0, 12);
  if (!d.xong && du(d)) {
    d.xong = 1;
    G.xong += 1;
  }
  return q;
}
/** Quà uid chưa nhận ở nhóm này, đánh dấu là đã trao. */
export function traNhom(G, uid) {
  const ra = [],
    trao = (q, xong) => {
      q.tra[uid] = 1;
      const [k, m] = NHOM[q.i].tang;
      ra.push({ viec: xong ? 'xong' : 'lo', tuan: q.tuan, i: q.i, qua: xong ? { [k]: m } : { ...QUA_LO } });
    };
  for (const q of G.kq) if (q.ai.includes(uid) && !q.tra[uid]) trao(q, q.xong);
  if (G.don?.xong && !G.don.tra[uid] && congCua(G.don.ai[uid]) >= GOP_IT) trao(G.don, 1);
  if (G.tet?.xong && nguyen(G.tet.ai[uid]) && !G.tet.tra[uid]) {
    G.tet.tra[uid] = 1;
    ra.push({ viec: 'tet', nam: G.tet.nam, i: 0, qua: { ...QUA_BANH } });
  }
  return ra;
}
/** Chỗ trống: còn dưới sáu người, hoặc có người vắng quá lâu. */
export const conCho = (G, n) => Object.values(G.nguoi).filter((p) => n - p.luc < VANG_NHOM).length < NGUOI_NHOM;
/** Vào nhóm. Nhóm đầy thì người vắng lâu nhất nhường chỗ. */
export function vaoNhom(G, uid, the, n) {
  if (!G.nguoi[uid]) {
    if (!conCho(G, n)) return false;
    const L = Object.entries(G.nguoi).sort((a, b) => a[1].luc - b[1].luc);
    while (L.length >= NGUOI_NHOM) delete G.nguoi[L.shift()[0]];
  }
  G.nguoi[uid] = the;
  xoayNhom(G, n);
  return true;
}
/** Phần cho người trong nhóm xem. nam: đang dịp Tết của năm nào. */
export function xemNhom(G, id, uid, n, nam = null) {
  const d = G.don,
    tong = congCua(d?.need) || 1;
  return {
    id,
    nay: n,
    ten: G.ten,
    moi: G.moi,
    xong: G.xong,
    nguoi: Object.entries(G.nguoi).map(([u, p]) => ({
      uid: u,
      ten: p.ten,
      nha: p.nha,
      cap: p.cap,
      toi: u === uid,
      phan: d ? congCua(d.ai[u]) / tong : 0,
      du: !!d && congCua(d.ai[u]) >= GOP_IT,
      vang: n - p.luc >= 3 ? n - p.luc : 0,
    })),
    so: G.so.slice(0, 5),
    ...(nam
      ? {
          tet: (({ can, ai, xong }) => ({
            nam,
            can,
            xong,
            gop: tongBanh({ ai }),
            toi: nguyen(ai[uid]),
            con: conBanh(G, uid, nam),
            ai: { ...ai },
          }))(noiNhom(G, nam)),
        }
      : {}),
    don: d
      ? {
          i: d.i,
          tuan: d.tuan,
          het: hetTuan(d.tuan),
          mo: boTran(G, n),
          xong: d.xong,
          need: d.need,
          gop: d.gop,
          du: congCua(d.ai[uid]) >= GOP_IT,
          toi: { ...d.ai[uid] },
          con: Object.fromEntries(Object.keys(d.need).map((g) => [g, conGop(G, uid, g, n)])),
        }
      : null,
  };
}

/* ---- nồi bánh Tết của nhóm: cả nhóm góp bánh chưng cho làng, đủ thì ai góp cũng được một cổng đèn lồng (tet.js)
   ---- */
/** Mỗi người chừng ba cái; ai góp nhiều nhất cũng sáu cái, để người khác còn phần. */
const BANH_NGUOI = 3,
  BANH_TRAN = 6,
  QUA_BANH = { congden: 1 };
export const tongBanh = (t) => Object.values(t?.ai ?? {}).reduce((a, b) => a + nguyen(b), 0);
/** Nồi của năm nam; chưa có thì bắc nồi mới. nam trống là không phải dịp Tết. */
export function noiNhom(G, nam) {
  if (!nam) return null;
  if (G.tet?.nam !== nam)
    G.tet = { nam, can: BANH_NGUOI * Math.max(IT_NHAT, Object.keys(G.nguoi).length), ai: {}, tra: {}, xong: 0 };
  if (!tongBanh(G.tet)) G.tet.can = BANH_NGUOI * Math.max(IT_NHAT, Object.keys(G.nguoi).length);
  /* chưa ai góp thì đếm lại theo số người */
  return G.tet;
}
/** Người uid còn góp được mấy cái. Nồi đủ rồi thì người chưa góp vẫn góp được một cái cho có phần. */
const conBanh = (G, uid, nam) => {
  const t = noiNhom(G, nam);
  if (!t || !G.nguoi[uid]) return 0;
  const da = nguyen(t.ai[uid]);
  return t.xong ? (da ? 0 : 1) : Math.min(BANH_TRAN - da, t.can - tongBanh(t));
};
export function gopBanhNhom(G, uid, so, nam) {
  const q = Math.min(nguyen(so), Math.max(0, conBanh(G, uid, nam)));
  if (!q) return 0;
  const t = G.tet;
  t.ai[uid] = nguyen(t.ai[uid]) + q;
  if (tongBanh(t) >= t.can) t.xong = 1;
  return q;
}
/** Bản thử: mỗi ngày mỗi bạn học góp một cái, chừa lại hai cái cho người chơi. */
export function mayBanh(G, may, nam, n) {
  const t = noiNhom(G, nam);
  if (!t || t.may === n) return;
  t.may = n;
  for (const u of may) if (nguyen(t.ai[u]) < BANH_NGUOI && t.can - tongBanh(t) > 2) gopBanhNhom(G, u, 1, nam);
}

/* ---- phần nằm trong trại của mỗi người: s.nhom = { n, qua, gop, cho } ---- */
export const soNhom = (s) => (s.nhom ??= { n: 0, qua: {}, gop: {} });
/** Món k đã được làng tặng qua nhóm mấy cái. */
export const tangNhom = (s, k) => nguyen(s.nhom?.qua?.[k]);
/**
 * Để riêng hàng rồi mới báo máy chủ, nên mất mạng giữa chừng cũng không mất hàng và không góp hai lần. id: mã của lần
 * góp này.
 */
export function deRieng(s, g, so, tuan, id, giu = 0) {
  if (s.nhom?.cho) return null;
  const n = Math.min(nguyen(so), Math.max(0, nguyen(s.bag[g]) - giu));
  if (!n) return null;
  s.bag[g] -= n;
  return (soNhom(s).cho = { id, tuan, g, n });
}
/** Máy chủ đã trả lời: nhận mấy món thì ghi sổ, thừa thì trả về kho. */
export function chotRieng(s, nhan) {
  const c = s.nhom?.cho;
  if (!c) return 0;
  const q = Math.min(nguyen(nhan), c.n);
  if (q) s.nhom.gop[c.g] = nguyen(s.nhom.gop[c.g]) + q;
  s.bag[c.g] += c.n - q;
  delete s.nhom.cho;
  return q;
}
/** Nhận quà từ hộp thư. Trả về các thư vừa nhận để kể lại; mau: vừa đủ mốc để có màu sơn. */
export function nhanQuaNhom(s, L) {
  const ra = [];
  for (const e of L.filter((q) => q?.kind === 'nhom' && NHOM[q.i])) {
    const b = soNhom(s),
      t = { viec: e.viec, i: e.i, qua: {}, mau: 0 };
    for (const [k, n] of Object.entries(e.qua ?? {}))
      if (nguyen(n)) {
        t.qua[k] = nguyen(n);
        b.qua[k] = nguyen(b.qua[k]) + nguyen(n);
        s.co ??= {};
        s.co[k] = stock(s, k) + nguyen(n);
      }
    if (e.viec === 'xong') {
      b.n += 1;
      if (MOC_NHOM.includes(b.n)) t.mau = b.n;
    }
    ra.push(t);
  }
  return ra;
}
/** Hàng đã góp cho nhóm và hàng đang để riêng, để máy chủ cân với số hàng trại làm ra. */
export const daGopNhom = (s) => s.nhom?.gop ?? {},
  dangRieng = (s) => (s.nhom?.cho ? { [s.nhom.cho.g]: s.nhom.cho.n } : {});
/**
 * Máy chủ soi ô nhom. nhan: { n, qua } là quà trong những thư bản mới vừa đọc; gop: hàng máy chủ đã nhận; id: mã lần
 * góp gần nhất đã nhận.
 */
export function kiemNhom(cu, s, nhan) {
  const a = cu.nhom,
    b = s.nhom,
    co = nhan ?? { n: 0, qua: {} };
  if (!b) return a ? ['di-lui'] : nguyenO(co.gop) ? ['nhom'] : [];
  const c = b.cho,
    la = (o) => !o || typeof o !== 'object' || Object.values(o).some((v) => !Number.isInteger(v) || v < 0);
  if (
    !Number.isInteger(b.n) ||
    b.n < 0 ||
    la(b.qua) ||
    la(b.gop) ||
    Object.keys(b.gop).some((g) => !GIA[g]) ||
    (c !== undefined &&
      !(
        typeof c?.id === 'string' &&
        /^[\w-]{6,40}$/.test(c.id) &&
        GIA[c.g] &&
        Number.isInteger(c.n) &&
        c.n > 0 &&
        Number.isInteger(c.tuan)
      ))
  )
    return ['nhom'];
  const loi = [];
  if (
    b.n < nguyen(a?.n) ||
    Object.keys(a?.gop ?? {}).some((g) => nguyen(b.gop[g]) < nguyen(a.gop[g])) ||
    Object.keys(a?.qua ?? {}).some((k) => nguyen(b.qua[k]) < nguyen(a.qua[k]))
  )
    loi.push('di-lui');
  if (
    b.n - nguyen(a?.n) > nguyen(co.n) ||
    Object.keys(b.qua).some((k) => nguyen(b.qua[k]) - nguyen(a?.qua?.[k]) > nguyen(co.qua?.[k]))
  )
    loi.push('nhom');
  if (
    Object.entries(co.gop ?? {}).some(([g, v]) => nguyen(b.gop[g]) + (c && c.id === co.id && c.g === g ? c.n : 0) < v)
  )
    loi.push('nhom');
  /* máy chủ đã nhận hàng mà trại lại lấy hàng về */
  return loi;
}
const nguyenO = (o) => Object.values(o ?? {}).some((v) => v > 0);

/* ---- nhóm bạn học do máy dựng, chỉ dùng ở bản thử chưa nối HPVN ---- */
/** Mỗi ngày mỗi bạn học góp một phần tư phần của mình, đủ phần thì thôi, để đơn luôn cần người chơi góp mới xong. */
export function mayGop(G, may, n) {
  xoayNhom(G, n);
  G.mayLuc ??= n - 1;
  for (let ngay = Math.max(G.mayLuc + 1, n - 7); ngay <= n; ngay++)
    for (const u of may) {
      const p = G.nguoi[u];
      if (!p) continue;
      p.luc = ngay;
      const d = G.don;
      if (!d || d.xong) continue;
      const ca = congCua(d.need) / Object.keys(G.nguoi).length,
        phan = Math.min(ca * 0.25, ca - congCua(d.ai[u]));
      if (phan < 1) continue;
      const L = Object.keys(d.need)
        .filter((g) => conGop(G, u, g, n) > 0)
        .sort((a, b) => nguyen(d.gop[a]) / d.need[a] - nguyen(d.gop[b]) / d.need[b]);
      if (L[0]) gopNhom(G, u, L[0], Math.max(1, Math.round(phan / CONG[L[0]])), n, Date.now());
    }
  G.mayLuc = n;
}
