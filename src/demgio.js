// Thời gian còn lại của mọi việc đang chạy trong trại: thẻ giờ nhỏ nằm ngay tại chỗ làm, và bảng "Đang chờ" gom tất cả
// lại.
// dangChay, xongRoi, dangRanh là hàm thuần, chạy được trong Node; lớp DemGio lo phần vẽ. main.js cho biết chỗ đứng của
// từng việc.
import * as R from './rules.js';
import { DAT_MO, LON, gioTrai } from './cap.js';
import { DS, dangMo } from './luattro.js';

/** Khoảng thời gian viết gọn cho vừa cái thẻ: 0:45, 12:30, 3g20, 2 ngày. */
export function gon(sec) {
  const s = Math.max(0, Math.ceil(sec));
  if (s < 3600) return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const m = Math.round(s / 60),
    h = Math.floor(m / 60);
  return h < 48 ? `${h}g${String(m % 60).padStart(2, '0')}` : `${Math.round(h / 24)} ngày`;
}
/**
 * Khoảng thời gian viết bằng chữ mà vẫn khớp với thẻ giờ: dưới mười phút thì nói cả giây, để "1 phút 15 giây" không
 * thành "1 phút" ở chỗ này và "4 phút cho 3 mẻ" ở chỗ kia.
 */
export function gioRo(sec) {
  const s = Math.max(1, Math.ceil(sec - 1e-6));
  return s < 60 || s >= 600 ? R.doDai(s) : `${Math.floor(s / 60)} phút${s % 60 ? ` ${s % 60} giây` : ''}`;
}
const NOI = { oven: 'Lò gạch', vac: 'Vạc của Hermione', que: 'Ghế đan của bác Molly' };
/**
 * Mọi việc đang chạy, việc xong sớm đứng trước. k: khóa riêng, noi: chỗ làm, mon: hình món sẽ có, con: số giây còn lại
 * (chưa tính lần tưới sau), p: đã được mấy phần. kho: đất đang khô nên lớn rất chậm, tuoi: tưới ngay thì còn mấy giây.
 * thuong: đang được cả nhà giúp, bình thường phải mất chừng này giây.
 */
export function dangChay(s, may) {
  const N = R.nhip(s),
    L = [],
    them = (o) => L.push(o);
  s.plots.forEach((p, i) => {
    if (p.crop && p.g < 1)
      them({
        k: `luong${i}`,
        noi: 'luong',
        i,
        mon: p.crop,
        ten: R.CROPS[p.crop].vi,
        con: R.conLai(s, i),
        p: p.g,
        thuong: R.thuongCho(s, 'luong', i),
        ...(p.wet <= 0 && R.conLai(s, i) > R.conTuoi(s, i) ? { kho: true, tuoi: R.conTuoi(s, i) } : {}),
      });
  });
  if (s.cow?.food > 0)
    them({
      k: 'bo',
      noi: 'bo',
      mon: 'sua',
      ten: 'Cúc ăn xong thì có sữa',
      con: R.conBo(s),
      p: 1 - s.cow.food,
      thuong: R.thuongCho(s, 'bo'),
    });
  if (s.ga?.an > 0)
    them({
      k: 'ga',
      noi: 'ga',
      mon: 'trung',
      ten: 'Gà Dậu đẻ trứng',
      con: R.conGa(s),
      p: 1 - s.ga.an,
      thuong: R.thuongCho(s, 'ga'),
    });
  if (s.cuu?.an > 0)
    them({ k: 'cuu', noi: 'cuu', mon: 'len', ten: 'Cừu Ba Dư mọc lông', con: s.cuu.an * N.cuu, p: 1 - s.cuu.an });
  if (R.coMon(s, 'tao') && s.tao && s.tao.n < R.CAY_CHIN && s.do.filter((o) => o.k === 'cay').length > s.tao.n)
    them({
      k: 'tao',
      noi: 'tao',
      mon: 'tao',
      ten: 'Cây táo chín lứa nữa',
      con: R.conQuaTao(s),
      p: s.tao.p,
      thuong: R.thuongCho(s, 'tao'),
    });
  for (const o of ['oven', 'vac', 'que'])
    if (s[o]?.kind) {
      const n = s[o].cho?.length ?? 0;
      them({
        k: o,
        noi: o,
        mon: s[o].kind,
        ten: R.RECIPES[s[o].kind].vi,
        nho: NOI[o],
        con: R.conLo(s, o),
        p: s[o].p,
        thuong: R.meGiup(s, o)[0],
        ...(n ? { me: n + 1, het: R.conHet(s, o) } : {}),
      });
    }
  if (s.tho) {
    const ms = Math.max(0, s.tho.den - gioTrai(s, may)),
      dai = Math.max(1, s.tho.den - s.tho.tu);
    them({
      k: 'tho',
      noi: 'tho',
      mon: 'arthur',
      ten: `Thợ dựng ${(LON[s.tho.k]?.vi ?? DAT_MO[s.tho.k]?.vi ?? 'món lớn').replace(/^./, (c) => c.toLowerCase())}`,
      nho: `Bậc ${Math.min(3, R.bacLon(s, s.tho.k) + 1)}`,
      con: s.that ? ms / 1000 : (ms / 86_400_000) * R.DAY,
      p: 1 - ms / dai,
    });
  }
  return L.sort((a, b) => a.con - b.con);
}
/** Các luống cùng giống gom thành một dòng trong bảng: luống sớm nhất và luống sau cùng. */
export function gomLuong(L) {
  const ra = [],
    G = {};
  for (const v of L) {
    if (v.noi !== 'luong') {
      ra.push(v);
      continue;
    }
    const g = G[v.mon];
    if (g) {
      g.so++;
      g.giup += v.thuong ? 1 : 0;
      g.thuong ||= v.thuong;
      g.het = v.con;
      g.kho ||= v.kho;
    } else ra.push((G[v.mon] = { ...v, k: `giong-${v.mon}`, so: 1, het: v.con, giup: v.thuong ? 1 : 0 }));
  }
  return ra;
}
/** Việc đã xong, chỉ chờ tay người. */
export function xongRoi(s) {
  const L = [],
    G = {};
  s.plots.forEach((p, i) => {
    if (p.crop && p.g >= 1) (G[p.crop] ??= { k: `chin-${p.crop}`, noi: 'luong', i, mon: p.crop, so: 0 }).so++;
  });
  for (const g of Object.values(G))
    L.push({ ...g, ten: `${R.CROPS[g.mon].vi} chín rồi`, nho: `${g.so} luống chờ gặt` });
  if (s.cow?.milk > 0) L.push({ k: 'x-bo', noi: 'bo', mon: 'sua', ten: 'Cúc có sữa rồi', nho: 'Chạm vào Cúc để vắt' });
  if (s.ga?.trung > 0)
    L.push({ k: 'x-ga', noi: 'ga', mon: 'trung', ten: 'Gà Dậu đẻ trứng rồi', nho: 'Chạm vào chuồng gà để nhặt' });
  if (s.cuu?.len > 0)
    L.push({ k: 'x-cuu', noi: 'cuu', mon: 'len', ten: 'Cừu Ba Dư dày lông rồi', nho: 'Chạm vào Ba Dư để xén' });
  for (const o of ['oven', 'vac', 'que'])
    if (s[o]?.ready)
      L.push({ k: `x-${o}`, noi: o, mon: s[o].ready, ten: `${R.RECIPES[s[o].ready].vi} xong rồi`, nho: NOI[o] });
  return L;
}
/** Chỗ đang không làm gì, để người chơi biết còn giao thêm việc được. */
export function dangRanh(s) {
  const L = [],
    trong = s.plots.filter((p) => !p.crop).length;
  if (trong) L.push(`${trong} luống trống`);
  if (!(s.cow?.food > 0) && !(s.cow?.milk > 0)) L.push('Cúc đang đợi đậu');
  if (R.coMon(s, 'trung') && !(s.ga?.an > 0) && !(s.ga?.trung > 0)) L.push('gà Dậu đang đợi lúa mì');
  if (R.coKhu(s, 'doi') && !(s.cuu?.an > 0) && !(s.cuu?.len > 0)) L.push('cừu Ba Dư đang đợi lúa mì');
  if (!s.oven?.kind && !s.oven?.ready) L.push('lò gạch nguội');
  if (s.do.some((o) => o.k === 'vac') && !s.vac?.kind && !s.vac?.ready) L.push('vạc để không');
  return L;
}
/**
 * Khi thu nhỏ hết cỡ: các luống nằm cạnh nhau chung một thẻ. o(i): chỗ đứng [x, z] của luống i. Việc khác giữ nguyên.
 */
export function gomCum(L, o) {
  const luong = L.filter((v) => v.noi === 'luong'),
    ra = L.filter((v) => v.noi !== 'luong'),
    roi = new Set(luong);
  for (const v of luong) {
    if (!roi.delete(v)) continue;
    const cum = [v];
    for (const a of cum)
      for (const b of roi) {
        const [x, z] = o(a.i),
          [u, w] = o(b.i);
        if (Math.hypot(x - u, z - w) < 3.2) {
          roi.delete(b);
          cum.push(b);
        }
      }
    if (cum.length === 1) {
      ra.push(v);
      continue;
    }
    const uot = cum.filter((q) => !q.kho),
      som = (uot.length ? uot : cum).reduce((a, b) => (b.con < a.con ? b : a)),
      tam = cum.reduce(
        (t, q) => {
          const [x, z] = o(q.i);
          return [t[0] + x / cum.length, t[1] + z / cum.length];
        },
        [0, 0],
      );
    ra.push({
      ...som,
      k: `cum${Math.min(...cum.map((q) => q.i))}`,
      so: cum.length,
      thuong: cum.find((q) => q.thuong)?.thuong,
      c: [tam[0], 0.25, tam[1]],
    });
  }
  return ra.sort((a, b) => a.con - b.con);
}
/** Giờ trên đồng hồ lúc việc xong, chỉ dùng ở nhịp thật: 14:35, hoặc 6:10 mai. */
export function lucXong(may, con) {
  const VN = 7 * 3_600_000,
    a = new Date(may + VN),
    b = new Date(may + con * 1000 + VN),
    n = Math.floor(b.getTime() / 864e5) - Math.floor(a.getTime() / 864e5);
  return `${b.getUTCHours()}:${String(b.getUTCMinutes()).padStart(2, '0')}${n === 1 ? ' mai' : n > 1 ? `, ${n} ngày nữa` : ''}`;
}

export class DemGio {
  /** g: pic(món), cho(việc) trả [x, y, z] hoặc null, toi(việc), open, sheet, snd, gio() giờ máy chủ. */
  constructor(g) {
    this.g = g;
    this.lop = document.querySelector('#demGio');
    this.nut = document.querySelector('#dangCho');
    this.the = new Map();
    this.L = [];
    this.t = 0;
    this.nut.onclick = () => this.mo();
  }
  /**
   * Mỗi khung hình. ranh: người chơi đang nhìn trại, không có bảng hay cảnh nào che. the: Cài đặt có bật thẻ giờ không.
   * tranh: chỗ bong bóng đã chiếm, [tâm x, tâm y, nửa ngang, nửa cao].
   */
  ve(s, dt, ranh, the, toScreen, tranh) {
    if ((this.t -= dt) <= 0) {
      this.t = 0.25;
      this.L = dangChay(s, this.g.gio());
      const v = this.L.find((q) => !q.kho),
        x = xongRoi(s).length,
        chu = v ? gon(v.con) : x ? 'Xong' : this.L.length ? 'Khát' : '';
      this.nut.hidden = !chu;
      if (chu && this.chu !== chu) {
        this.chu = chu;
        this.nut.lastElementChild.textContent = chu;
        this.nut.setAttribute(
          'aria-label',
          v
            ? `Đang chờ, việc gần nhất còn ${R.doDai(v.con)}`
            : x
              ? 'Đang chờ, có việc đã xong'
              : 'Đang chờ, luống đang khát nước',
        );
      }
      if (this.g.sheet.open) this.bang(s);
      else if (ranh && the)
        this.o = [...document.querySelectorAll('#date,#order,#xu,#hint.on,#goods,#tray,#gatNut,nav button')]
          .map((e) => e.getBoundingClientRect())
          .filter((r) => r.width)
          .map((r) => [r.left + r.width / 2, r.top + r.height / 2, r.width / 2 + 2, r.height / 2 + 2]);
    }
    this.lop.hidden = !ranh || !the;
    if (!ranh) return;
    const nhanh = R.choNhanh(s);
    if (this.s === s && this.nhanh && !nhanh) this.bao = true;
    else if (this.s !== s) this.bao = false;
    this.s = s;
    this.nhanh = nhanh;
    if (this.bao && this.g.ranh()) {
      this.bao = false;
      this.g.doiNhip();
    } // vừa mở đủ trò: báo cho biết vì sao số giờ dài ra, đợi câu nhắc khác hiện xong
    if (!the) return;
    const co = new Set(),
      da = [...tranh, ...(this.o ?? [])]; // không đè bong bóng, không chui dưới các nút
    const xa = this.g.xa?.(),
      V = xa ? gomCum(this.L, this.g.luong) : this.L;
    for (const v of V) {
      const c = v.c ?? this.g.cho(v);
      if (!c) continue;
      const [x, y0] = toScreen(...c),
        y = y0 + (v.noi === 'luong' ? 13 : 0);
      if (x < 24 || y < 70 || x > innerWidth - 24 || y > innerHeight - 20) continue;
      let e = this.the.get(v.k);
      const w = (e?.w ?? 46) / 2,
        dung = (q) => da.some(([a, b, c, d]) => Math.abs(a - x) < c + w && Math.abs(b - q) < d + 12),
        y1 = [y, y + 25, y - 25].find((q) => q > 70 && q < innerHeight - 20 && !dung(q));
      if (y1 === undefined) continue;
      da.push([x, y1, w + 1, 12]);
      co.add(
        v.k,
      ); /* đụng thẻ khác thì né xuống hoặc lên một nấc; vẫn chật thì việc xong sớm hơn được hiện, việc kia nằm trong bảng */
      if (!e) {
        e = document.createElement('span');
        e.className = v.noi === 'luong' ? 'gioNho' : 'gioNho coHinh';
        if (v.noi !== 'luong') e.innerHTML = this.g.pic(v.mon);
        e.append(document.createElement('b'));
        e.mon = v.mon;
        this.lop.append(e);
        this.the.set(v.k, e);
      }
      if (e.mon !== v.mon) {
        e.mon = v.mon;
        const i = e.querySelector('img');
        if (i) i.outerHTML = this.g.pic(v.mon);
      }
      if (e.giup !== !!v.thuong) {
        e.giup = !!v.thuong;
        e.classList.toggle('duocGiup', e.giup);
        e.w = 0;
      }
      if (e.kho !== !!v.kho) {
        e.kho = !!v.kho;
        e.classList.toggle('khat', e.kho);
        e.w = 0;
      }
      const t = gon(v.kho ? v.tuoi : v.con),
        chu = v.so ? `${v.so} luống, sớm nhất ${t}` : t;
      if (e.chu !== chu) {
        e.lastElementChild.textContent = e.chu = chu;
        e.classList.toggle('ganXong', !v.kho && v.con <= 10);
        if (e.dai !== chu.length) {
          e.dai = chu.length;
          e.w = 0;
        }
      }
      if (!e.w) e.w = e.offsetWidth || 46;
      if (e.hidden) e.hidden = false;
      const cs = `${x.toFixed(1)}px ${y1.toFixed(1)}px`;
      if (e.cs !== cs) e.style.translate = e.cs = cs;
    }
    for (const [k, e] of this.the)
      if (!co.has(k)) {
        if (V.some((v) => v.k === k)) e.hidden = true;
        else {
          e.remove();
          this.the.delete(k);
        }
      }
  }
  dong(s) {
    const may = this.g.gio(),
      xong = xongRoi(s).map((v) => [
        v.k,
        `<button class="row cho xong" data-cho="${v.k}">${this.g.pic(v.mon)}<span><b>${v.ten}</b><small>${v.nho}</small></span><em>Tới</em></button>`,
        v,
      ]);
    const chay = gomLuong(dangChay(s, may)).map((v) => {
      const nho = [
        v.nho,
        v.thuong ? `Cả nhà đang giúp${v.giup < v.so ? ` ${v.giup} luống` : ''} (thường ${gioRo(v.thuong)})` : '',
        v.so > 1 ? `${v.so} luống${v.het - v.con > 5 ? `, luống sau cùng ${gon(v.het)}` : ''}` : '',
        v.me ? `${v.me} mẻ, xong hết sau ${gon(v.het)}` : '',
        v.kho
          ? `Đất khô nên lớn rất chậm, ${v.so > 1 ? 'tưới đi thì nhanh hơn' : `tưới ngay thì còn ${gon(v.tuoi)}`}`
          : s.that
            ? `Xong lúc ${lucXong(may, v.con)}`
            : '',
      ]
        .filter(Boolean)
        .join('. ');
      return [
        v.k,
        `<button class="row cho" data-cho="${v.k}">${this.g.pic(v.mon)}<span><b>${v.ten}</b>${nho ? `<small>${nho}</small>` : ''}<i class="vachCho" style="--k:${(Math.max(0, Math.min(1, v.p)) * 100).toFixed(1)}%"></i></span><em>${gon(v.con)}</em></button>`,
        v,
      ];
    });
    return [...xong, ...chay];
  }
  mo() {
    const { snd, open, S } = this.g;
    snd.start();
    snd.pop();
    this.ma = '';
    open('<h2>Đang chờ</h2><div id="bangCho"></div>');
    this.bang(S());
  }
  bang(s) {
    const b = document.querySelector('#bangCho');
    if (!b) return;
    const D = this.dong(s),
      ma = D.map((d) => d[0]).join(),
      ranh = dangRanh(s),
      cau = `${ranh.length ? `Đang rảnh: ${ranh.join(', ')}.` : 'Chỗ nào cũng đang có việc.'}${s.that ? '' : ' Đang mở bảng thì trại dừng lại chờ bạn.'}${R.choNhanh(s) ? ` Trại mới, cả nhà rảnh tay giúp nên mọi việc chỉ chờ một nửa. Đủ ${DS.length} trò (đã có ${dangMo(s).length}) thì cả nhà bận việc riêng, giờ về như thường.` : ''}`;
    if (ma !== this.ma || b.dataset.ranh !== cau) {
      this.ma = ma;
      b.dataset.ranh = cau;
      b.innerHTML = `${D.map((d) => d[1]).join('') || '<p>Chưa có việc nào đang chạy.</p>'}<p class="phu">${cau}</p>`;
      b.querySelectorAll('[data-cho]').forEach((e, i) => {
        e.onclick = () => {
          this.g.snd.pop();
          this.g.sheet.close();
          this.g.toi(D[i][2]);
        };
      });
      return;
    }
    const L = b.querySelectorAll('[data-cho]');
    D.forEach((d, i) => {
      const t = document.createElement('template');
      t.innerHTML = d[1];
      const moi = t.content.firstElementChild,
        cu = L[i];
      for (const q of ['em', 'small']) {
        const x = cu.querySelector(q),
          y = moi.querySelector(q);
        if (x && y && x.textContent !== y.textContent) x.textContent = y.textContent;
      }
      const v = cu.querySelector('.vachCho'),
        w = moi.querySelector('.vachCho');
      if (v && w) v.setAttribute('style', w.getAttribute('style'));
    });
  }
}
