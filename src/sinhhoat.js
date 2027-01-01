// Sinh hoạt trong trại: ban ngày ai cũng có việc riêng, đi tới chỗ làm, làm một lúc, gặp nhau thì nói dăm câu; chiều
// tối về sân nhà.
// Chỉ là phần nhìn, không đụng luật chơi. Hình dáng mới tải sau khi vào trại; chưa có hình thì người đó vẫn đứng như
// cũ.
import { HINH } from './hinh.js';
import { HINH_SAU } from './hinhsau.js';
import { tex, taiDo } from './tudo.js';
import { HUONG } from './painted.js';
import { ITEMS, MILL_COST, center, duGio, duSang, hangHam, ready } from './rules.js';
import { coTran } from './cap.js';
import { chang, cuoiDuoc, cuoiMo, xongDuoc } from './chuongbon.js';
import { chuyenNay, nguoiKe } from './chuyenngay.js';
import { TRO, conMoi, loiMoi } from './luattro.js';
import { C, Z0, CAY_DAI } from './dat.js';
import { SPOT, PEN, dich, pathDist, streamZ } from './world.js';
import { LOI, DOI_DAP } from './chusau.js';
import { LOI_LUA } from './luatrai.js';

/**
 * Tải từng nhóm hình, dáng đi trước vì hay gặp nhất. Chỉ khi hình đã giải mã mới ghi vào bảng, nên nơi khác cứ hỏi HINH
 * là đủ.
 */
const dangTai = {};
export async function taiDang(can = () => true) {
  let moi = 0;
  for (const g of ['n-', 'di-', 'meo-', 'chim-', 'viec-', 'vui-', 'cuoi-', 'ngoi-'])
    for (
      let ds = Object.keys(HINH_SAU).filter((n) => n.startsWith(g) && !tex[n] && can(n.slice(g.length)));
      ds.length;
    )
      await Promise.all(
        ds.splice(0, 3).map(
          (n) =>
            (dangTai[n] ??= (async () => {
              try {
                await taiDo(n, HINH_SAU[n]);
                moi += 1;
              } catch {
                delete dangTai[n]; /* thiếu một dáng thì dùng dáng cũ */
              }
            })()),
        ),
      );
  return moi;
}

const ngau = (a, b) => a + Math.random() * (b - a),
  chon = (a) => a[Math.floor(Math.random() * a.length)];
/** Tối đa chừng này người rời sân cùng lúc, để trại đông mà không rối. */
const DONG = 7;
/** Năm chỗ trú mưa thành hàng dưới mái hiên trước nhà (cách nhau hơn 1 m), và lối vào cửa chính. */
const HIEN = [
    [-3.37, 3.12],
    [-2.3, 3.06],
    [-1.23, 3.0],
    [-0.16, 2.98],
    [0.91, 2.98],
  ],
  CUA_NHA = [-0.9, 1.95];

export class SinhHoat {
  /** g: { folk, cow, hens, bits, field, nav, S(): trại, noi(ten, loi): hiện một câu trên đầu }. */
  constructor(g) {
    this.g = g;
    this.t = 4;
    this.noiT = 14;
    this.dap = null;
    this.cap = null;
    this.capT = 0;
    this.tron = [];
    this.hop = [];
    this.tan = [];
    this.che = [];
    for (const p of g.folk.all) p.sh = { k: 'nha', t: ngau(1, 10) };
    g.nav.vuong = (x, z, le = 0) => this.vuongVat(x, z, le);
  }
  /** Dựng lại bảng vật cản quanh chỗ đứng mỗi khi đồ đạc, mức nhà hay chỗ nhà/xe thay đổi. */
  damBaoVat() {
    const S = this.g.S(),
      nav = this.g.nav;
    if (
      this.ky === nav.cu &&
      this.kyS === S.stage &&
      this.kyD === S.do.length &&
      this.kyN0 === dich.nha[0] &&
      this.kyN1 === dich.nha[1] &&
      this.kyX0 === dich.xe[0] &&
      this.kyX1 === dich.xe[1]
    )
      return;
    this.ky = nav.cu;
    this.kyS = S.stage;
    this.kyD = S.do.length;
    this.kyN0 = dich.nha[0];
    this.kyN1 = dich.nha[1];
    this.kyX0 = dich.xe[0];
    this.kyX1 = dich.xe[1];
    const tron = [
        ...(nav.da ?? []),
        [SPOT.nha.x - 3.4, SPOT.nha.z + 1.2, 0.42],
        [SPOT.nha.x + 5.2, SPOT.nha.z + 0.9, 0.45],
        [SPOT.nha.x + 4.5, SPOT.nha.z - 0.1, 0.55],
        [SPOT.cu.x, SPOT.cu.z, 0.13],
      ],
      hop = [],
      tan = [];
    if (S.stage >= 4)
      tron.push(
        [SPOT.nha.x - 1.89, SPOT.nha.z + 1.71, 0.34],
        [SPOT.nha.x + 1.575, SPOT.nha.z + 2.115, 0.34],
        [SPOT.nha.x + 6.03, SPOT.nha.z + 1.53, 0.06],
      );
    if (S.stage >= 1) hop.push([SPOT.nha.x + 4.1175, SPOT.nha.z + 1.575, 1.1025, 0.1, 1, 0]);
    if (S.stage >= 2) hop.push([SPOT.xe.x, SPOT.xe.z, 1.08, 0.48, Math.cos(0.75), Math.sin(0.75)]);
    const cz0 = streamZ(-1),
      c0 = Math.cos(0.06),
      s0 = Math.sin(0.06);
    for (const sx of [-0.7, 0.7])
      for (const sz of [-1.5, 1.5]) tron.push([-1 + sx * c0 + sz * s0, cz0 - sx * s0 + sz * c0, 0.2]);
    for (const [tx, tz, sz, , khu] of CAY_DAI)
      if (!khu || !S.khu?.includes(khu)) {
        tron.push([tx, tz, 0.28 * sz]);
        tan.push([tx, tz]);
      }
    for (const o of S.do) {
      const k = o.k;
      if (!ITEMS[k]) continue;
      const [cx, cz] = center(ITEMS[k], o),
        a = -(o.r * Math.PI) / 2;
      if (k === 'hoa') tron.push([cx, cz, 0.4]);
      else if (k === 'bon') tron.push([cx, cz, 0.33]);
      else if (k === 'boncham') tron.push([cx, cz, 0.26]);
      else if (k === 'goc') tron.push([cx, cz, 0.53]);
      else if (k === 'cotco') tron.push([cx, cz, 0.48]);
      else if (k === 'cay') {
        tron.push([cx, cz, 0.32]);
        tan.push([cx, cz]);
      } else if (k === 'nhacay') {
        tron.push([cx, cz - 0.5, 0.45]);
        tan.push([cx, cz - 0.5]);
      } else if (k === 'conghoa') {
        const ca = Math.cos(a),
          sa = Math.sin(a);
        tron.push([cx - 0.78 * ca, cz + 0.78 * sa, 0.22], [cx + 0.78 * ca, cz - 0.78 * sa, 0.22]);
      } else if (k === 'lo') hop.push([cx - 0.17, cz + 0.1, 1.15, 0.7, Math.cos(-0.3), Math.sin(-0.3)]);
      else if (k === 'lofloo') hop.push([cx, cz, 0.88, 0.44, Math.cos(a), Math.sin(a)]);
      else if (k === 'xebi') {
        const b = 0.75 + a,
          cb = Math.cos(b),
          sb = Math.sin(b);
        hop.push([cx - 0.3 - 0.295 * cb, cz + 0.12 + 0.295 * sb, 1.01, 0.52, cb, sb]);
      }
    }
    for (const [i, j] of nav.rieng?.xe ?? []) hop.push([(i + 0.5) * C, Z0 + (j + 0.5) * C, C / 2, C / 2, 1, 0]);
    /* khoảng đất ngay trước lò, vạc, ghế đan, chuồng gà và hàng rào chuồng bò (nhìn từ máy quay) để trống, kẻo người
       đứng đó che mất chỗ người chơi cần bấm */
    this.che = [
      [SPOT.oven, 0.9, 1.9],
      [SPOT.ga, 0.95, 1.7],
      ...(S.do.some((o) => o.k === 'vac') ? [[SPOT.vac, 0.75, 1.6]] : []),
      ...(SPOT.que && S.do.some((o) => o.k === 'que') ? [[SPOT.que, 0.75, 1.6]] : []),
    ].map(([p, rong, sau]) => [p.x, p.z, rong, sau]);
    hop.push([(PEN.x0 + PEN.x1) / 2, PEN.z1 + 0.35, (PEN.x1 - PEN.x0) / 2 - 0.5, 0.35, 1, 0]);
    this.tron = tron;
    this.hop = hop;
    this.tan = tan;
  }
  /** Điểm (x, z) có phạm vùng trống 0,55 quanh đồ vật hay 0,9 phía sau thân cây so với máy quay không. */
  vuongVat(x, z, le = 0) {
    if (this.boVuong) return false;
    this.damBaoVat();
    const R0 = 0.55 + le;
    for (let i = 0; i < this.tron.length; i++) {
      const [ax, az, r] = this.tron[i];
      if (Math.hypot(x - ax, z - az) < R0 + r) return true;
    }
    for (let i = 0; i < this.hop.length; i++) {
      const [cx, cz, hw, hd, ca, sa] = this.hop[i],
        dx = x - cx,
        dz = z - cz,
        u = Math.abs(dx * ca - dz * sa) - hw,
        v = Math.abs(dx * sa + dz * ca) - hd;
      if (Math.hypot(u > 0 ? u : 0, v > 0 ? v : 0) < R0) return true;
    }
    const fx = -Math.sin(HUONG.v),
      fz = -Math.cos(HUONG.v),
      rt = 0.9 + le,
      nguong = le ? -0.1 : 0;
    for (let i = 0; i < this.tan.length; i++) {
      const [tx, tz] = this.tan[i],
        dx = x - tx,
        dz = z - tz;
      if (Math.hypot(dx, dz) < rt && dx * fx + dz * fz > nguong) return true;
    }
    for (const [cx, cz, rong, sau] of this.che) {
      const dx = x - cx,
        dz = z - cz,
        truoc = -(dx * fx + dz * fz);
      if (truoc > 0 && truoc < sau + le && Math.abs(dx * fz - dz * fx) < rong + le) return true;
    }
    return false;
  }
  /** Hai người a, b có đang là cặp đối đáp không. */
  dangCap(a, b) {
    return !!this.cap && ((this.cap[0] === a && this.cap[1] === b) || (this.cap[0] === b && this.cap[1] === a));
  }
  /** Điểm (x, z) có đứng gần ai khác dưới d mét không. chiDung: chỉ xét người đang đứng yên. */
  ganAi(p, x, z, d = 1.08, chiDung = false) {
    for (const q of this.g.folk.all) {
      const sapRa = q.sh?.k === 'mua' && q.sh.an && !q.sh.cua && q.sh.o;
      if (q === p || !q.on || (q.sh?.k === 'mua' && q.sh.an && !sapRa) || this.dangCap(p.ten, q.ten)) continue;
      if (chiDung) {
        if (!sapRa && !q.way && Math.hypot(x - q.x, z - q.z) < d) return true;
      } else {
        const [qx, qz] = sapRa ? q.sh.o : q.way?.length ? q.way.at(-1) : [q.x, q.z];
        if (Math.hypot(x - qx, z - qz) < d || (!sapRa && !q.way && Math.hypot(x - q.x, z - q.z) < d)) return true;
      }
    }
    return false;
  }
  /** Chọn chỗ đứng hợp lệ gần (x, z) nhất cho p, vừa thoáng đồ vật vừa cách người khác ít nhất 1 m. */
  chonCho(p, x, z, xa = 3.4) {
    const nav = this.g.nav,
      cu = nav.ganNguoi;
    nav.ganNguoi = (u, w) => this.ganAi(p, u, w, 1.08, false);
    try {
      const [a, b] = nav.thoang(x, z, xa);
      if (nav.free(a, b) && !this.vuongVat(a, b, 0.03) && !this.ganAi(p, a, b, 1.04, false)) return [a, b];
    } finally {
      nav.ganNguoi = cu;
    }
    for (let r = 0.35; r <= 5.6; r += 0.35)
      for (let q = 0; q < 20; q++) {
        const g = (q / 20) * 6.2832,
          X = x + Math.cos(g) * r,
          Z = z + Math.sin(g) * r;
        if (nav.free(X, Z) && !this.vuongVat(X, Z, 0.03) && !this.ganAi(p, X, Z, 1.05, false)) return [X, Z];
      }
    return nav.near(x, z);
  }

  /**
   * Việc làm được mà người đứng đó không bị cây, tủ hay xe hàng ngay trước mặt che mất. Chỗ nào cũng khuất thì đành lấy
   * cả.
   */
  viecThoang(ten) {
    const L = this.viec(ten),
      nav = this.g.nav,
      ro = L.filter((v) => !nav.khuat(...nav.near(...v.at)));
    return ro.length ? ro : L;
  }
  /** Những việc người này làm được lúc này: at là chỗ đứng, mat là hướng nhìn, hinh là dáng. */
  viec(ten) {
    const S = this.g.S(),
      mon = (...k) => [
        ...(k.includes('luong') ? S.plots.map((o) => center(ITEMS.luong, o)) : []),
        ...S.do.filter((o) => k.includes(o.k)).map((o) => center(ITEMS[o.k], o)),
      ],
      canh = (P, dx, dz, o) => P.map(([x, z]) => ({ at: [x + dx, z + dz], mat: dx < 0 ? 1 : -1, ...o })),
      v = { hinh: `viec-${ten}` };
    switch (ten) {
      case 'arthur':
        return [
          { at: [SPOT.arthur.x - 0.15, SPOT.arthur.z + 0.35], mat: -1, hat: 'tia', gan: true, ...v },
          ...canh(mon('coden', 'bomnuoc'), 1.2, 0.3, { hat: 'tia', ...v }),
          ...canh(mon('coixay'), 2.25, 0.7, { hat: 'tia', ...v }),
        ];
      case 'ron':
        return [
          { at: [SPOT.oven.x + 2.0, SPOT.oven.z + 0.9], mat: -1, hinh: 'ron-an' },
          ...canh(mon('ghe', 'kebanh', 'bunhin'), 1.2, 0.4, { hinh: 'ron-an' }),
        ];
      case 'ginny':
        return [
          { at: [SPOT.ga.x + 2.55, SPOT.ga.z + 0.9], mat: -1, hat: 'thoc', ...v },
          { at: [SPOT.ga.x + 2.3, SPOT.ga.z + 1.8], mat: -1, hat: 'thoc', ...v },
        ];
      case 'harry':
        return S.weather === 'mua' ? [] : canh(mon('cay', 'hoa', 'bon', 'conghoa'), -1.55, 0.15, { hat: 'nuoc', ...v });
      case 'hermione':
        return [
          { at: [7.2, streamZ(7.2) - 1.9], mat: -1, hat: 'phep', ...v },
          ...canh(mon('ghe', 'vac', 'tuhat', 'dongho'), 1.3, 0.3, { hat: 'phep', ...v }),
        ];
      case 'luna':
        return [
          { at: [-6.4, streamZ(-6.4) - 1.7], mat: 1, ...v },
          { at: [8.6, streamZ(8.6) - 1.8], mat: -1, ...v },
          ...canh(mon('hoa', 'xebi', 'otrung'), 1.1, 0.4, v),
        ];
      case 'hagrid': {
        const den = [...mon('goc', 'kho', 'khomco'), [SPOT.kho.x + 3, SPOT.kho.z + 3.2]];
        return den.slice(0, 3).map(([x, z]) => ({
          at: [x + 1.5, z + 0.8],
          qua: [9.8, -5.2],
          vac: 'viec-hagrid',
          mat: -1,
          hinh: 'n-hagrid',
        }));
      }
      case 'charlie':
        return [{ at: [PEN.x1 + 0.95, -2.6], mat: -1, bo: true, ...v }];
      case 'fred':
        return [...canh(mon('uphan', 'luong').slice(0, 5), -1.75, -0.2, v)];
      case 'george':
        return [
          { at: [SPOT.kho.x + 1.2, SPOT.kho.z + 3.6], mat: 1, ...v },
          ...canh(mon('phaohoa', 'xebi'), -1.5, 0.3, v),
        ];
      case 'percy':
        return canh(mon('luong', 'thungthu', 'lo'), 1.75, -0.3, v);
      case 'bill':
        return [
          { at: [10.2, -4.4], mat: 1, hat: 'bua', ...v },
          { at: [-9.6, -5.2], mat: -1, hat: 'bua', ...v },
          ...canh(mon('conghoa', 'dongho', 'quanco'), 1.5, 0.4, { hat: 'bua', ...v }),
        ];
      case 'fleur':
        return canh(mon('hoa', 'bon', 'conghoa'), 1.15, 0.3, { hinh: 'n-fleur' });
      case 'neville':
        return canh(mon('luong', 'bon', 'uphan').slice(0, 5), -1.75, -0.1, { hinh: 'n-neville' });
      default:
        return [];
    }
  }

  /** Cảnh truyện sắp diễn hoặc trại vừa xếp lại: ai về chỗ nấy ngay. */
  ve() {
    const F = this.g.folk;
    F.sanNha = true;
    F.bi.visible = false;
    for (const p of F.all) {
      const s = p.sh,
        xa = p.home;
      p.home = F.cho(p);
      p.giu = 0;
      if (!s || (s.k === 'nha' && Math.hypot(xa[0] - p.home[0], xa[1] - p.home[1]) < 0.3 && !this.vuongVat(p.x, p.z)))
        continue;
      p.way = null;
      p.xong = null;
      p.lam = null;
      p.vac = null;
      if (Math.hypot(p.x - p.home[0], p.z - p.home[1]) > 0.3) {
        [p.x, p.z] = p.home;
        p.o = [p.x, p.z];
        p.pop = 0.35;
      }
      p.sh = { k: 'nha', t: ngau(3, 10) };
    }
    this.dap = null;
    this.cap = null;
    this.capT = 0;
    this.g.noi(null);
  }

  /** Người chơi chạm vào ai đó: cười, đáp một câu. */
  chao(ten) {
    const p = this.g.folk.by[ten];
    if (!p?.on) return;
    p.wave = 2.6;
    this.g.noi(ten, this.cau(ten));
    this.noiT = 26;
  }
  cau(ten) {
    const p = this.g.folk.by[ten];
    if (p?.sh?.k === 'lua' && p.lam && Math.random() < 0.8) {
      const L = LOI_LUA[ten] ?? [];
      if (L.length) {
        this.lua ??= {};
        this.lua[ten] = ((this.lua[ten] ?? Math.floor(Math.random() * L.length)) + 1) % L.length;
        return L[this.lua[ten]];
      }
    }
    const co = this.boiCanh(),
      L = (LOI[ten] ?? []).filter((o) => !o.k || co[o.k]),
      hop = L.filter((o) => o.k);
    this.cu ??= {};
    const ds = (hop.length && Math.random() < 0.6 ? hop : L).filter((o) => o.l !== this.cu[ten]),
      o = chon(ds.length ? ds : L);
    if (!o) return '';
    this.cu[ten] = o.l;
    return o.l;
  }
  boiCanh() {
    const S = this.g.S(),
      m = this.g.mua();
    return {
      mua: S.weather === 'mua',
      tuyet: S.weather === 'tuyet',
      suong: S.weather === 'suong',
      dem: this.dem > 0.6,
      toi: this.dem > 0.3,
      xuan: m === 0,
      ha: m === 1,
      thu: m === 2,
      dong: m === 3,
      chin: this.g.chin(),
      bodoi: !(S.cow.food > 0) && !(S.cow.milk > 0),
      sua: S.cow.milk > 0,
      trung: S.ga.trung > 0,
      dondu: this.g.dondu(),
    };
  }

  /**
   * Vừa vào trại lúc ban ngày: ai có chỗ quen ngoài sân thì đứng sẵn ở đó, vài người đang làm dở việc, khỏi thấy cả nhà
   * dồn trước cửa.
   */
  raSan(dem) {
    const F = this.g.folk,
      S = this.g.S();
    this.damBaoVat();
    if (S.weather === 'mua') {
      F.sanNha = dem > 0.32 || S.stage < 4;
      this.g.hens.mua = true;
      const daMua = F.all.some((p) => p.on && p.sh?.k === 'mua');
      if (!daMua) {
        for (const h of this.g.hens.all) {
          h.vao = false;
          h.an = true;
          h.goal = null;
          h.s.visible = false;
        }
        this.truMua(0, true);
      } else {
        for (const p of F.all)
          if (p.on && p.sh?.k === 'mua' && p.sh.vitri) {
            [p.x, p.z] = [...p.sh.vitri];
            p.o = [...p.sh.vitri];
          }
        this.truMua(0, false);
      }
      for (const p of F.all)
        if (p.on) {
          p.s.visible = !(p.sh?.k === 'mua' && p.sh.an);
          p.dangHien = p.s.visible;
        }
      return;
    }
    for (const p of F.all)
      if (p.sh?.k === 'mua') {
        p.sh = { k: 'nha', t: ngau(1, 10) };
        if (p.on) p.s.visible = true;
      }
    if (dem > 0.32 || S.stage < 4) return;
    F.sanNha = false;
    let lam = 0;
    for (const p of F.all) {
      if (!p.on || p.way) continue;
      p.home = F.cho(p);
      if (p.sh.k === 'lam' && p.den) {
        [p.x, p.z] = this.chonCho(p, ...p.den);
        p.o = [p.x, p.z];
        lam++;
        continue;
      }
      if (p.sh.k !== 'nha') continue;
      const v =
        p.ten === 'molly' || p.khach || lam > 3
          ? null
          : chon(
              this.viecThoang(p.ten).filter(
                (v) => !F.all.some((q) => q !== p && q.on && Math.hypot(q.x - v.at[0], q.z - v.at[1]) < 1.6),
              ),
            );
      if (v && !v.qua && !v.bo) {
        [p.x, p.z] = this.chonCho(p, ...v.at);
        p.o = [p.x, p.z];
        p.den = [p.x, p.z];
        p.sh = { k: 'lam', v, t: ngau(8, 16), h: 0 };
        lam++;
      } else {
        [p.x, p.z] = this.chonCho(p, ...p.home);
        p.o = [p.x, p.z];
      }
    }
  }
  /** Đi về chỗ quen: ban ngày rải khắp trại, tối thì trong sân. */
  veNha(p) {
    p.den = null;
    this.di(p, ...p.home, 1.3);
    p.sh = { k: 've', t: 60 };
  }
  /** Gọi vài người gần nhất tới đứng quanh (x, z) để chụp ảnh chung, chừng nửa phút rồi ai về việc nấy. */
  tuHop(x, z, n = 5) {
    const CHO = [
        [-1.15, 0.35],
        [1.2, 0.3],
        [-0.65, -1.0],
        [0.75, -1.05],
        [0.1, 1.25],
      ],
      L = this.g.folk.all
        .filter((p) => p.on && p.pop >= 1 && !p.khach && !p.duoi && !['mua', 'lua'].includes(p.sh?.k))
        .sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))
        .slice(0, n);
    L.forEach((p, i) => {
      p.lam = p.vac = null;
      p.den = [x + CHO[i][0], z + CHO[i][1]];
      this.di(p, ...p.den, 2.3);
      p.sh = { k: 'chup', t: 34, x };
    });
    return L.length;
  }
  diTrucTiep(p, a, b, v) {
    this.boVuong = true;
    try {
      p.way = this.g.nav.path(p.x, p.z, a, b);
    } finally {
      this.boVuong = false;
    }
    p.v = v;
    p.xong = null;
  }
  di(p, x, z, v) {
    if (p.sh?.k === 'lua') {
      let a = x,
        b = z;
      if (this.vuongVat(x, z, 0.02) || this.ganAi(p, x, z, 1.04, false)) {
        let ok = false;
        for (let r = 0.12; r <= 0.36 && !ok; r += 0.12)
          for (let q = 0; q < 14; q++) {
            const g = (q / 14) * 6.2832,
              X = x + Math.cos(g) * r,
              Z = z + Math.sin(g) * r;
            if (this.g.nav.free(X, Z) && !this.vuongVat(X, Z, 0.02) && !this.ganAi(p, X, Z, 1.02, false)) {
              a = X;
              b = Z;
              ok = true;
              break;
            }
          }
      }
      this.diTrucTiep(p, a, b, v);
      return;
    }
    const [a, b] = this.chonCho(p, x, z);
    this.diTrucTiep(p, a, b, v);
  }
  /** Hai điểm dạo thong thả trên lối đi: không vào ruộng, không đứng trên cầu, không vướng đồ hay người khác. */
  diemDao(p) {
    const S = this.g.S(),
      nav = this.g.nav,
      da = S.do.filter((o) => o.k === 'da' || o.k === 'dagach').map((o) => center(ITEMS[o.k], o)),
      luong = S.plots.map((o) => center(ITEMS.luong, o)),
      L = [];
    const hopLe = (x, z) =>
      nav.free(x, z) &&
      !nav.khuat(x, z) &&
      Math.abs(z - streamZ(x)) > 1.75 &&
      !(Math.abs(x + 1) < 1.6 && Math.abs(z - streamZ(-1)) < 2.2) &&
      !luong.some(([px, pz]) => Math.abs(x - px) < 2.05 && Math.abs(z - pz) < 2.05) &&
      !this.ganAi(p, x, z, 1.2, false);
    for (let x = -9.2; x <= 9.2; x += 0.65)
      for (let z = -9.8; z <= 9.2; z += 0.65)
        if ((pathDist(x, z) < 0.9 || da.some(([ax, az]) => Math.hypot(x - ax, z - az) < 0.55)) && hopLe(x, z))
          L.push([x, z]);
    if (L.length < 2) return null;
    const xa1 = L.filter(([x, z]) => Math.hypot(x - p.x, z - p.z) > 2.2),
      d1 = chon(xa1.length ? xa1 : L);
    const xa2 = L.filter(([x, z]) => Math.hypot(x - d1[0], z - d1[1]) > 2.4),
      d2 = chon(xa2.length ? xa2 : L.filter((q) => q !== d1));
    return d1 && d2 ? [d1, d2] : null;
  }
  /** Dừng trên lối đi thì nhìn về phía ruộng hoặc phía suối. */
  nhinDao(p) {
    const S = this.g.S(),
      ruong = S.plots.length
        ? S.plots.reduce(
            (a, o) => {
              const c = center(ITEMS.luong, o);
              return [a[0] + c[0] / S.plots.length, a[1] + c[1] / S.plots.length];
            },
            [0, 0],
          )
        : [0, 4.5];
    const [tx, tz] = Math.random() < 0.5 ? ruong : [p.x, streamZ(p.x)],
      ngang = (tx - p.x) * Math.cos(HUONG.v) - (tz - p.z) * Math.sin(HUONG.v);
    return Math.abs(ngang) > 0.15 ? (ngang > 0 ? 1 : -1) : p.x < 0 ? 1 : -1;
  }
  /** Ai đang đứng trúng món vừa đặt/dời hoặc đứng sát người khác thì bước sang chỗ trống gần nhất. */
  giuCho() {
    const F = this.g.folk,
      nav = this.g.nav,
      doiDo = this.navCu !== this.ky;
    this.navCu = this.ky;
    for (const p of F.all)
      if (p.o && (Math.abs(p.x - p.o[0]) > 0.01 || Math.abs(p.z - p.o[1]) > 0.01)) {
        p.giu = 5;
        p.o[0] = p.x;
        p.o[1] = p.z;
      }
    if (doiDo)
      for (const p of F.all) {
        p.giu = 0;
        p.home = F.cho(p);
        if (p.on && p.way?.length && p.sh?.k !== 'lua') {
          const [gx, gz] = p.way.at(-1);
          if (!nav.free(gx, gz) || this.vuongVat(gx, gz)) this.di(p, gx, gz, p.v);
        }
      }
    for (const p of F.all) {
      if (!p.on || (p.sh?.k === 'mua' && p.sh.an) || p.pop < 1 || p.way || p.giu > 0 || p.duoi || p.sh?.k === 'lua')
        continue;
      const biDo = !nav.free(p.x, p.z) || this.vuongVat(p.x, p.z),
        biNguoi = p.ten !== 'molly' && this.ganAi(p, p.x, p.z, 1.02, true);
      if (!biDo && !biNguoi) continue;
      const [nx, nz] = this.chonCho(p, p.x, p.z, 4.2);
      if (Math.hypot(nx - p.x, nz - p.z) < 0.04) continue;
      if (p.sh?.k === 'nha') p.home = [nx, nz];
      this.diTrucTiep(p, nx, nz, 1.25);
    }
  }
  /**
   * Những ai đang có bong bóng đơn, bong bóng việc, đứng trong cảnh truyện hoặc được chỉ dẫn: mưa cũng không vào nhà.
   */
  nguoiCanNgoai() {
    const F = this.g.folk,
      S = this.g.S(),
      can = new Set(['molly']);
    if (F.canh?.()) {
      for (const p of F.all) if (p.on) can.add(p.ten);
      return can;
    }
    for (const o of [S.order, ...(S.cho ?? [])]) if (o) can.add(o.who ?? 'molly');
    if (duSang(S, 'lon')) can.add(S.sang.lon.who ?? 'molly');
    if (duSang(S, 'qua')) can.add(S.sang.qua.who ?? 'molly');
    if (hangHam(S)) can.add('hagrid');
    if (cuoiDuoc(S) && !cuoiMo(S)) can.add('bill');
    else if (xongDuoc(S)) can.add(chang(S)?.who ?? 'bill');
    const ch = S.story >= 6 && S.stage >= 4 ? chuyenNay(S) : null;
    if (ch) for (const t of nguoiKe(ch)) can.add(t);
    if (conMoi(S) && !ready(S)) {
      const id = loiMoi(S);
      if (id && TRO[id]) can.add(TRO[id].ai);
    }
    if (duGio(S)) can.add('luna');
    if (S.stage >= 2 && !S.mill && S.xu >= MILL_COST && !ready(S)) can.add('arthur');
    if (coTran(S)) can.add('ginny');
    if (S.anhNho && !S.anhNho.xong && S.anhNho.id?.startsWith('p-') && S.homnay?.L?.includes('anh'))
      can.add(S.anhNho.id.slice(2));
    for (const p of F.all) if (p.on && (p.dang || p.duoi)) can.add(p.ten);
    if (typeof document !== 'undefined') {
      if (document.body?.classList.contains('canh')) {
        for (const p of F.all) if (p.on) can.add(p.ten);
        return can;
      }
      for (const b of document.querySelectorAll('#pins .pin:not([hidden]) img')) {
        const m = b.getAttribute('src')?.match(/mat-([a-z]+)\.webp/);
        if (m) can.add(m[1]);
      }
      const tr = typeof window !== 'undefined' ? window.trai : null,
        f = tr?.view?.film?.at;
      if (f) for (const p of F.all) if (p.on && Math.hypot(p.x - f.x, p.z - f.z) < 2.6) can.add(p.ten);
      if (tr?.mayAnh?.on && S.anhNho && !S.anhNho.xong && S.anhNho.id?.startsWith('p-')) can.add(S.anhNho.id.slice(2));
      if ((S.day === 1 && (S.stats?.harvests ?? 0) === 0) || !document.querySelector('#chiTay')?.hidden) {
        can.add(S.order?.who ?? 'molly');
        if (S.stage >= 2) can.add('arthur');
      }
    }
    return can;
  }
  /**
   * Trời mưa: tối đa 5 người đứng thành hàng dưới hiên trước nhà, người cần ở ngoài không vào nhà, còn lại đi vào cửa
   * rồi ẩn.
   */
  truMua(dt, ngay = false) {
    const F = this.g.folk,
      nav = this.g.nav,
      hien = HIEN.map(([dx, dz]) => [SPOT.nha.x + dx, SPOT.nha.z + dz]).filter(
        ([x, z]) => nav.free(x, z) && !this.vuongVat(x, z),
      ),
      cua = nav.near(SPOT.nha.x + CUA_NHA[0], SPOT.nha.z + CUA_NHA[1]);
    const nhaKy = `${SPOT.nha.x.toFixed(2)},${SPOT.nha.z.toFixed(2)}`,
      doiNha = this.muaNha !== nhaKy;
    this.muaNha = nhaKy;
    for (const p of F.all)
      if (p.duoi && p.sh?.k === 'mua') {
        if (p.sh.an) {
          [p.x, p.z] = [...cua];
          p.o = [...cua];
          p.pop = 0.35;
        }
        p.sh = { k: 'nha', t: ngau(2, 5) };
      }
    const ds = F.all.filter((p) => p.on && (ngay || p.pop >= 0.25) && !p.duoi),
      can = this.nguoiCanNgoai(),
      daChon = new Set(),
      ganHien = new Map();
    const molly = F.by.molly;
    if (molly?.on && ds.includes(molly) && hien.length) {
      let best = hien[0];
      for (const h of hien)
        if (
          Math.hypot(h[0] - SPOT.molly.x, h[1] - SPOT.molly.z) <
          Math.hypot(best[0] - SPOT.molly.x, best[1] - SPOT.molly.z)
        )
          best = h;
      ganHien.set(molly, best);
      daChon.add(best);
    }
    for (const p of ds)
      if (p !== molly && can.has(p.ten) && !doiNha && p.sh?.k === 'mua' && !p.sh.cua && !p.sh.ngoai && p.sh.o) {
        const h = hien.find((q) => !daChon.has(q) && Math.hypot(q[0] - p.sh.o[0], q[1] - p.sh.o[1]) < 0.15);
        if (h && ganHien.size < 5) {
          ganHien.set(p, h);
          daChon.add(h);
        }
      }
    const canMoi = ds.filter((p) => can.has(p.ten) && !ganHien.has(p));
    let giu = Math.max(0, Math.min(5, hien.length) - ganHien.size - canMoi.length);
    if (giu > 0 && !doiNha) {
      const cuHien = ds
        .filter((p) => !ganHien.has(p) && !can.has(p.ten) && p.sh?.k === 'mua' && !p.sh.cua && !p.sh.ngoai && p.sh.o)
        .sort(
          (a, b) =>
            Math.hypot(b.sh.o[0] - cua[0], b.sh.o[1] - cua[1]) - Math.hypot(a.sh.o[0] - cua[0], a.sh.o[1] - cua[1]),
        );
      for (const p of cuHien) {
        if (giu <= 0 || ganHien.size >= 5) break;
        const h = hien.find((q) => !daChon.has(q) && Math.hypot(q[0] - p.sh.o[0], q[1] - p.sh.o[1]) < 0.15);
        if (h) {
          ganHien.set(p, h);
          daChon.add(h);
          giu--;
        }
      }
    }
    canMoi.sort(
      (a, b) =>
        (b.sh?.k === 'mua' && b.sh.an ? 1 : 0) - (a.sh?.k === 'mua' && a.sh.an ? 1 : 0) ||
        Math.hypot(a.x - SPOT.nha.x, a.z - SPOT.nha.z) - Math.hypot(b.x - SPOT.nha.x, b.z - SPOT.nha.z),
    );
    for (const p of canMoi) {
      if (ganHien.size >= 5) break;
      const tu = p.sh?.k === 'mua' && p.sh.an ? cua : [p.x, p.z],
        trong = hien.filter((q) => !daChon.has(q));
      if (!trong.length) break;
      let best = trong[0];
      for (const h of trong)
        if (Math.hypot(h[0] - tu[0], h[1] - tu[1]) < Math.hypot(best[0] - tu[0], best[1] - tu[1])) best = h;
      ganHien.set(p, best);
      daChon.add(best);
    }
    const con = ds
      .filter((p) => !ganHien.has(p) && !can.has(p.ten) && (ngay || !(p.sh?.k === 'mua' && p.sh.cua && !doiNha)))
      .sort((a, b) => Math.hypot(a.x - SPOT.nha.x, a.z - SPOT.nha.z) - Math.hypot(b.x - SPOT.nha.x, b.z - SPOT.nha.z));
    for (const p of con) {
      if (ganHien.size >= 5) break;
      const trong = hien.filter((q) => !daChon.has(q));
      if (!trong.length) break;
      let best = trong[0];
      for (const h of trong)
        if (Math.hypot(h[0] - p.x, h[1] - p.z) < Math.hypot(best[0] - p.x, best[1] - p.z)) best = h;
      ganHien.set(p, best);
      daChon.add(best);
    }

    const buocRa = (p, cho, ngoai = false) => {
      if (ngay) {
        [p.x, p.z] = [...cho];
        p.o = [...cho];
        p.way = null;
        p.s.flip = p.x < SPOT.nha.x ? 1 : -1;
        p.sh = { k: 'mua', ngoai, o: cho, vitri: [...cho], t: 60 };
        return;
      }
      if (p.sh?.k === 'mua' && p.sh.an) {
        p.sh.o = cho;
        p.sh.ngoai = ngoai;
        if ((p.sh.raCua = (p.sh.raCua ?? ngau(0.1, 0.45)) - dt) <= 0) {
          [p.x, p.z] = [...cua];
          p.o = [...cua];
          p.pop = 0.35;
          p.sh = { k: 'mua', ngoai, o: cho, vitri: [...cua], t: 60 };
          this.diTrucTiep(p, cho[0], cho[1], 2.0);
        }
        return;
      }
      if (
        p.sh?.k !== 'mua' ||
        p.sh.cua ||
        !!p.sh.ngoai !== ngoai ||
        Math.hypot(p.sh.o[0] - cho[0], p.sh.o[1] - cho[1]) > 0.1 ||
        (!p.way && Math.hypot(p.x - cho[0], p.z - cho[1]) > 0.25)
      ) {
        p.sh = { k: 'mua', ngoai, o: cho, vitri: [p.x, p.z], t: 60 };
        this.diTrucTiep(p, cho[0], cho[1], 2.0);
      } else {
        p.sh.vitri = [p.x, p.z];
        if (!p.way) p.s.flip = p.x < SPOT.nha.x ? 1 : -1;
      }
    };

    for (const [p, cho] of ganHien) {
      p.lam = p.vac = p.den = null;
      buocRa(p, cho, false);
    }
    for (const p of ds) {
      if (ganHien.has(p)) continue;
      p.lam = p.vac = p.den = null;
      if (can.has(p.ten)) {
        const giuChoNgoai =
          !doiNha &&
          p.sh?.k === 'mua' &&
          p.sh.ngoai &&
          p.sh.o &&
          nav.free(...p.sh.o) &&
          !this.vuongVat(...p.sh.o, 0.03) &&
          !this.ganAi(p, ...p.sh.o, 1.02, false);
        const cho = giuChoNgoai ? p.sh.o : this.chonCho(p, SPOT.nha.x + 1.9, SPOT.nha.z + 3.6, 5.2);
        buocRa(p, cho, true);
      } else if (ngay) {
        [p.x, p.z] = [...cua];
        p.o = [...cua];
        p.way = null;
        p.sh = { k: 'mua', cua: true, an: true, o: cua, vitri: [...cua], t: 18 };
      } else if (p.sh?.k === 'mua' && p.sh.an) {
        p.sh.raCua = null;
        if (doiNha) {
          [p.x, p.z] = [...cua];
          p.o = [...cua];
          p.sh.o = cua;
          p.sh.vitri = [...cua];
        }
      } else if (p.sh?.k !== 'mua' || !p.sh.cua || doiNha) {
        p.sh = { k: 'mua', cua: true, an: false, o: cua, vitri: [p.x, p.z], t: 18 };
        this.diTrucTiep(p, cua[0], cua[1], 2.0);
      } else {
        p.sh.t -= dt;
        p.sh.vitri = [p.x, p.z];
        if (Math.hypot(p.x - cua[0], p.z - cua[1]) < 0.38 || p.sh.t < 0) {
          [p.x, p.z] = [...cua];
          p.o = [...cua];
          p.way = null;
          p.sh.an = true;
          p.sh.vitri = [...cua];
        } else if (!p.way) this.diTrucTiep(p, cua[0], cua[1], 2.0);
      }
    }
  }
  update(dt, now, dem, nghi) {
    this.dem = dem;
    const F = this.g.folk,
      S = this.g.S();
    this.damBaoVat();
    this.g.hens.mua = S.weather === 'mua';
    if (this.capT > 0 && (this.capT -= dt) <= 0 && !this.dap) this.cap = null;
    if (F.canh?.()) {
      for (const p of F.all) if (p.sh?.k === 'mua' && p.sh.an) p.sh.an = false;
    } else this.giuCho();
    if (nghi) return;
    const toi = dem > 0.32;
    if (S.weather === 'mua') {
      this.truMua(dt);
      this.troChuyen(dt, toi);
      return;
    }
    if (F.all.some((p) => p.sh?.k === 'mua')) {
      if (S.stage >= 4 && F.sanNha !== toi) {
        F.sanNha = toi;
        this.doiT = 3;
      }
      const cua = this.g.nav.near(SPOT.nha.x + CUA_NHA[0], SPOT.nha.z + CUA_NHA[1]);
      const chuaHen = F.all
        .filter((p) => p.on && p.sh?.k === 'mua' && p.sh.an && p.sh.ra == null)
        .sort((a, b) => {
          const ca = F.cho(a),
            cb = F.cho(b);
          return Math.hypot(cb[0] - cua[0], cb[1] - cua[1]) - Math.hypot(ca[0] - cua[0], ca[1] - cua[1]);
        });
      const daHen = F.all.filter((p) => p.on && p.sh?.k === 'mua' && p.sh.an && p.sh.ra != null).length;
      chuaHen.forEach((p, i) => {
        p.sh.ra = 0.8 + (daHen + i) * 0.85 + ngau(0, 0.25);
      });
      for (const p of F.all)
        if (p.sh?.k === 'mua') {
          if (!p.on) {
            p.sh = { k: 'nha', t: ngau(3, 10) };
            continue;
          }
          if (p.sh.ra == null) {
            if (p.sh.cua && !p.sh.an) {
              p.way = null;
              p.sh.ra = ngau(0.1, 0.7);
            } else p.sh.ra = ngau(0.8, 4.2);
          }
          if ((p.sh.ra -= dt) <= 0) {
            if (p.sh.an) {
              [p.x, p.z] = [...cua];
              p.o = [...cua];
              p.pop = 0.35;
              p.sh.an = false;
            }
            p.home = F.cho(p);
            if (p.ten === 'molly') {
              this.di(p, ...p.home, 1.3);
              p.sh = { k: 'nha', t: 5 };
            } else this.veNha(p);
          }
        }
    }
    if (F.sanNha !== toi && S.stage >= 4 && (this.doiT = (this.doiT ?? 3) - dt) < 0) {
      this.doiT = 3;
      F.sanNha = toi;
      for (const p of F.all) {
        const cu = p.home;
        p.home = F.cho(p);
        if (p.on && p.sh.k === 'nha' && !p.way && Math.hypot(cu[0] - p.home[0], cu[1] - p.home[1]) > 0.3) this.veNha(p);
      }
    }
    const coMat = F.all.filter((p) => p.on && !(p.sh?.k === 'mua' && p.sh.an)),
      dangDi = coMat.filter((p) => p.way).length,
      xa = F.all.filter((p) => p.on && p.sh.k !== 'nha').length;
    const thieuDi = !toi && S.stage >= 2 && coMat.length >= 6 && dangDi < 2;
    /* ai nghỉ lâu nhất thì được đi trước; đang thiếu người bước đi thì cho người nghỉ lâu nhất đi ngay */
    let nhat = null,
      daiNhat = null;
    for (const p of F.all)
      if (p.on && p.pop >= 1 && !p.khach && p.ten !== 'molly' && p.sh.k === 'nha') {
        p.doi = (p.doi ?? ngau(0, 20)) + dt;
        if (!p.way && !(daiNhat?.doi >= p.doi)) daiNhat = p;
        if (p.ten !== 'arthur' && p.sh.t <= dt && !p.way && !(nhat?.doi >= p.doi)) nhat = p;
      }
    if (thieuDi) {
      if (daiNhat) {
        nhat = daiNhat;
        nhat.sh.t = 0;
      } else {
        const xongSom = F.all
          .filter((p) => p.on && p.ten !== 'molly' && p.sh.k === 'lam' && !p.way)
          .sort((a, b) => a.sh.t - b.sh.t)[0];
        if (xongSom && xongSom.sh.t < 6) xongSom.sh.t = 0;
      }
    }
    for (const p of F.all) {
      if (p.ten === 'ron' && p.duoi) {
        p.lam = p.den = null;
        p.sh = { k: 'nha', t: ngau(2, 5) };
        continue;
      }
      if (!p.on || p.pop < 1 || p.ten === 'molly' || p.sh.k === 'mua') continue;
      const s = p.sh;
      s.t -= dt;
      if (s.k === 'lua') continue; // đang ngồi quanh lửa trại, luatrai.js lo
      if (s.k === 'chup') {
        if (!p.way) p.s.flip = p.x > s.x;
        if (s.t < 0) this.veNha(p);
        continue;
      }
      if (s.k === 'nha') {
        if (s.t > 0 || p.way) continue;
        if (toi || S.stage < 2) {
          s.t = ngau(4, 10);
          continue;
        }
        if (thieuDi ? p !== nhat : p.ten !== 'arthur' && (xa >= DONG || p !== nhat)) continue;
        const cho = this.viecThoang(p.ten).filter(
            (v) =>
              (!thieuDi || !v.gan) &&
              (v.gan ||
                !F.all.some(
                  (q) =>
                    q !== p && q.on && Math.hypot((q.den?.[0] ?? q.x) - v.at[0], (q.den?.[1] ?? q.z) - v.at[1]) < 1.3,
                )),
          ),
          v = chon(cho);
        if (!v) {
          const d = this.diemDao(p);
          if (!d) {
            s.t = ngau(4, 8);
            continue;
          }
          p.den = d[0];
          p.doi = 0;
          this.di(p, ...d[0], 0.95);
          p.sh = { k: 'dao', d, b: 0, dung: false, t: 60 };
          return;
        }
        p.den = v.at;
        p.doi = 0;
        if (v.qua) {
          this.di(p, ...v.qua, 1.35);
          p.sh = { k: 'lay', v, t: 60 };
        } else {
          this.di(p, ...v.at, 1.25);
          p.sh = { k: 'di', v, t: 60 };
        }
        return;
      }
      if (s.k === 'lay') {
        if (!p.way || s.t < 0) {
          p.vac = HINH[s.v.vac] ? s.v.vac : null;
          this.di(p, ...s.v.at, 0.95);
          p.sh = { k: 'di', v: s.v, t: 60 };
        }
      } else if (s.k === 'di') {
        if (s.v.bo && this.g.cow.pos) this.goiBo();
        if (!p.way || s.t < 0) {
          p.way = null;
          p.vac = null;
          p.s.flip = s.v.mat;
          p.lam = HINH[s.v.hinh] ? s.v.hinh : null;
          p.sh = { k: 'lam', v: s.v, t: ngau(8, 16), h: 0 };
        }
      } else if (s.k === 'lam') {
        p.s.flip = s.v.mat;
        if (!p.lam && HINH[s.v.hinh]) p.lam = s.v.hinh;
        if (s.v.bo) this.goiBo();
        if (p.lam && (s.h -= dt) < 0) s.h = this.hat(p, s.v);
        if (s.t < 0 || (toi && s.t > 2 && (s.t = 2))) {
          p.lam = null;
          p.den = null;
          this.di(p, ...p.home, 1.3);
          p.sh = { k: 've', t: 60 };
        }
      } else if (s.k === 'dao') {
        if (toi) {
          p.den = null;
          this.di(p, ...p.home, 1.3);
          p.sh = { k: 've', t: 60 };
        } else if (!s.dung) {
          if (!p.way || s.t < 0) {
            p.way = null;
            s.dung = true;
            s.t = ngau(2, 4);
            s.mat = this.nhinDao(p);
            p.s.flip = s.mat;
          }
        } else {
          p.s.flip = s.mat;
          if (s.t <= 0) {
            if (s.b === 0) {
              s.b = 1;
              s.dung = false;
              s.t = 60;
              p.den = s.d[1];
              this.di(p, ...s.d[1], 0.95);
            } else {
              p.den = null;
              this.di(p, ...p.home, 0.95);
              p.sh = { k: 've', t: 60 };
            }
          }
        }
      } else if (s.k === 've' && (!p.way || s.t < 0)) p.sh = { k: 'nha', t: ngau(5, 12) };
    }
    this.troChuyen(dt, toi);
  }
  /** Bò Cúc lại gần rào cho Charlie chải, trừ khi đang ăn hoặc chờ vắt sữa. */
  goiBo() {
    const c = this.g.cow,
      S = this.g.S();
    if (S.cow.food > 0 || S.cow.milk > 0) return;
    c.wait = 3;
    if (!c.goal) c.goal = { x: PEN.x1 - 1.0, z: -2.5, face: 0.4 };
  }
  /** Vụn nhỏ của từng việc: thóc rơi, nước rót, tia phép. Trả về bao lâu nữa thì rơi tiếp. */
  hat(p, v) {
    const b = this.g.bits,
      x = p.x + v.mat * 0.75,
      z = p.z + 0.1,
      r = () => Math.random() - 0.5;
    if (v.hat === 'nuoc') {
      b.add(x + r() * 0.12, 0.85, z, v.mat * 0.35 + r() * 0.3, -0.5, r() * 0.3, 0.02, 0.055, 0.02, '#7fd3f7', 0.55);
      return 0.05;
    }
    if (v.hat === 'thoc') {
      for (let i = 0; i < 5; i++)
        b.add(
          x - v.mat * 0.1,
          0.95,
          z,
          v.mat * (0.7 + Math.random()),
          0.7 + Math.random() * 0.6,
          r() * 0.8,
          0.028,
          0.028,
          0.028,
          '#ffd257',
          0.9,
          4.5,
        );
      return 1.35;
    }
    if (v.hat === 'bua') {
      b.add(
        x + v.mat * 0.35,
        0.7,
        z,
        r() * 0.6,
        0.5 + Math.random() * 0.5,
        r() * 0.4,
        0.035,
        0.035,
        0.035,
        chon(['#ffe27a', '#fff6cf', '#ffc23c']),
        1.3,
        -0.2,
      );
      return 0.16;
    }
    if (v.hat === 'phep') {
      b.add(
        x,
        1.55,
        z,
        r() * 0.3,
        0.45,
        r() * 0.3,
        0.03,
        0.03,
        0.03,
        chon(['#bfe9ff', '#ffe27a', '#e3c8ff']),
        1.1,
        -0.2,
      );
      return 0.4;
    }
    if (v.hat === 'tia') {
      if (Math.random() < 0.5)
        for (let i = 0; i < 4; i++)
          b.add(x, 0.5, z, r() * 1.6, 0.6 + Math.random(), r(), 0.02, 0.02, 0.02, '#ffd98a', 0.4, 5);
      return 1.1;
    }
    return 9;
  }
  /** Lâu lâu một người đang trong tầm nhìn nói bâng quơ; hai người đứng gần thì đối đáp. */
  troChuyen(dt, toi) {
    if (this.dap && (this.dap.t -= dt) < 0) {
      this.g.noi(this.dap.ten, this.dap.l);
      this.g.folk.by[this.dap.ten].wave = 1.2;
      this.capT = 2.6 + this.dap.l.length * 0.055;
      this.dap = null;
      return;
    }
    if ((this.noiT -= dt) > 0) return;
    this.noiT = ngau(24, 46);
    if (!this.g.ranh()) return;
    const F = this.g.folk,
      thay = F.all.filter((p) => p.on && p.s.visible && !p.way && this.g.thay(p));
    if (!thay.length) return;
    const cap = DOI_DAP.filter(([a, b]) => {
      const p = F.by[a],
        q = F.by[b];
      return thay.includes(p) && thay.includes(q) && Math.hypot(p.x - q.x, p.z - q.z) < 4.2;
    });
    if (cap.length && Math.random() < 0.7) {
      const [a, b, x, y] = chon(cap);
      this.g.noi(a, x);
      this.cap = [a, b];
      this.capT = 6;
      this.dap = { ten: b, l: y, t: 2.6 };
      if (F.by[a].sh.k === 'nha') F.nhin(a, F.by[b].x > F.by[a].x ? 1 : -1);
      return;
    }
    const p = chon(thay);
    this.g.noi(p.ten, this.cau(p.ten));
  }
}
