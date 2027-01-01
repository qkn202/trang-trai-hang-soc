// Mặc áo cho Hang Sóc, nhà kho và năm căn nhà mua ở cửa hàng: đổi màu từng vùng trên tấm hình đã nướng, thay phần lợp
// mái bằng bộ mái khác. Luật và giá ở ao.js.
import * as THREE from '../vendor/three.min.js';
import { MAU, dangAo } from './ao.js';
import { bienThe, doiLuoi, loadBaked } from './baked.js';

const VUNG = [
    [1, 'm'],
    [2, 't'],
    [3, 'g'],
    [4, 'g'],
  ],
  GAMMA = 0.85,
  C = new THREE.Color();
const bang = () => ({ value: Array.from({ length: 5 }, () => new THREE.Vector4(0, 0, 0, 0)) });
/** Ghi màu của bộ áo a vào bảng v. sang: độ sáng trung bình của từng vùng trên ảnh gốc. */
function son(v, a, sang) {
  let co = false;
  for (const [i, loai] of VUNG) {
    const hex = MAU[loai][a[loai]]?.[1],
      L = sang?.[i - 1];
    if (!hex || !L) {
      v.value[i].w = 0;
      continue;
    }
    C.set(hex);
    const k = L ** -GAMMA * (0.76 + 0.24 * (C.r * 0.3 + C.g * 0.55 + C.b * 0.15));
    /* nắng trong cảnh đẩy màu đậm sáng thêm, trừ bớt cho khớp ô mẫu */
    v.value[i].set(C.r * k, C.g * k, C.b * k, 0.9);
    co = true;
  }
  return co;
}

export class AoNha {
  /** g: { moi, nhaCua, vuon, gl, bay(), san: { kiểu: lượt tải đã gọi từ lúc mở trang } } */
  constructor(g) {
    this.g = g;
    const { moi } = g;
    this.vNha = bang();
    this.vKho = bang();
    this.vMai = bang();
    this.kieu = '';
    this.bo = {};
    this.dau = '';
    for (const m of (this.nha = [moi.than, moi.mai, moi.tang, moi.mo])) m.material.u.uVung = this.vNha;
    moi.kho.goc = moi.kho.material;
    moi.kho.goc.u.uVung = this.vKho;
  }
  /** Mặc theo trại s; gọi lại bao nhiêu lần cũng được, không đổi thì không làm gì. thu: thứ đang ướm. */
  mac(s, thu = null) {
    const a = dangAo(s, 'nha', thu),
      b = dangAo(s, 'kho', thu),
      { vuon } = this.g,
      mua = Object.entries(vuon.nhaMua).map(([k, q]) => [k, q, dangAo(s, k, thu)]),
      dau = JSON.stringify([a.k, a.m, a.t, a.g, b.m, b.t, b.g, ...mua.map(([k, , c]) => [k, c.m, c.t, c.g])]);
    if (dau === this.dau) return;
    this.dau = dau;
    const { moi, nhaCua } = this.g;
    for (const [k, q, c] of mua) {
      const { u } = q.goc;
      if (!u.uVung.value.length) u.uVung = bang();
      const m = bienThe(q.goc, false, son(u.uVung, c, q.sang));
      vuon.parts[k][0][1] = m;
      vuon.im[k]?.list.forEach((x) => {
        x.material = m;
      });
    }
    const co = son(this.vNha, a, moi.sang?.nha);
    for (const m of this.nha) {
      m.coMau = co;
      nhaCua.vatLieu(m);
    }
    moi.kho.material = bienThe(moi.kho.goc, false, son(this.vKho, b, moi.sang?.kho));
    this.a = a;
    this.sonMai();
    void this.thayMai(a.k ?? '');
  }
  sonMai() {
    const b = this.bo[this.kieu];
    if (!b?.than) return;
    const co = son(this.vMai, { m: this.a.m }, b.sang?.nha);
    for (const m of [b.than, b.mai]) {
      m.coMau = co;
      this.g.nhaCua.vatLieu(m);
    }
  }
  /** Tải bộ mái k. Hình gồ ghề đến sau cũng được, noiSau như ở loadBaked. */
  tai(k, noiSau) {
    if (this.bo[k]?.than) return Promise.resolve(this.bo[k]);
    return (this.bo[k] ??= (this.g.san?.[k] ?? loadBaked(`mai${k}`, noiSau))
      .then(async (b) => {
        const { moi, gl } = this.g;
        for (const t of Object.values(b.anh))
          if (t.isTexture && !noiSau) {
            gl.initTexture(t);
            await new Promise((ok) => setTimeout(ok, 30));
          }
        for (const n of ['than', 'mai']) {
          const u = b[n].material.u,
            g = moi[n].material.u;
          for (const q of ['uMul', 'uGray', 'uGlow', 'uMo']) u[q] = g[q];
          u.uVung = this.vMai;
        }
        return (this.bo[k] = b);
      })
      .catch((e) => {
        delete this.bo[k];
        throw e;
      }));
  }
  /** Thay phần lợp: bỏ ngói của khối gốc, gắn bộ mái mới lên đúng khung cũ. */
  async thayMai(k) {
    if (k === this.muon) return;
    this.muon = k;
    if (k && !this.bo[k]?.than) {
      try {
        await this.tai(k);
      } catch (e) {
        console.warn('chưa tải được mái', k, e);
        if (this.muon === k) {
          this.muon = null;
          this.dau = '';
        }
        return;
      }
    }
    if (this.muon !== k || this.kieu === k) return;
    const { moi, nhaCua } = this.g,
      cu = this.bo[this.kieu];
    for (const n of ['than', 'mai']) {
      const m = moi[n];
      m.day ??= m.geometry;
      if (cu) {
        m.remove(cu[n]);
        nhaCua.khoi.splice(nhaCua.khoi.indexOf(cu[n]), 1);
      }
      doiLuoi(m, k ? (m.tran ??= m.day.khongMai()) : m.day);
      if (k) {
        m.add(this.bo[k][n]);
        nhaCua.khoi.push(this.bo[k][n]);
      }
    }
    this.kieu = k;
    this.sonMai();
    nhaCua.hienMo();
    this.g.bay();
  }
  /** Các khối mái đang gắn, để bộ lọc viền mực biết. */
  get khoi() {
    const b = this.bo[this.kieu];
    return b?.than ? [b.than, b.mai] : [];
  }
}
