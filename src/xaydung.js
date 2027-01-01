// Chế độ xây tự do: chọn món ở khay dưới, kéo trên lưới ô, xoay, đặt, bán lại hoặc cất.
import * as THREE from '../vendor/three.min.js';
import * as R from './rules.js';
import { U, clamp } from './kit.js';
import { center, snap, groundY, span, khung, Z0, C } from './dat.js';
import { muaDuoc } from './cap.js';
import { BangAo } from './bangao.js';
import { PHAN } from './ao.js';
import { GIONG } from './laigiong.js';
import { hinhChau } from './sogiong.js';

const BAN = Object.keys(R.ITEMS).filter((k) => !R.ITEMS[k].nha), so = (n) => n.toLocaleString('vi-VN');
const TRONG = new Set(['luong', 'gieng', 'tong', 'bunhin', 'den', 'cay']), laTrong = (k) => TRONG.has(k) || !!R.ITEMS[k].nhu;
const THE_XAY = [['tat', 'Tất cả'], ['san', 'Có sẵn'], ['trong', 'Trồng trọt'], ['trang', 'Trang trí']];
const dangCan = (S, k) => { if (R.ready(S) || !S.order.viec) return false; const v = S.order.viec[0]; if (v === k) return true; return v === 'xay' && k !== 'luong' && (S.order.kho ? !!(S.order.kho[k] && R.stock(S, k) > 0) || (!Object.keys(S.order.kho).some((q) => R.stock(S, q) > 0) && R.stock(S, k) > 0) : R.stock(S, k) > 0); };
/** Món rải liền tay: đặt xong một cái thì cầm sẵn cái kế. */
const NOI_TIEP = ['rao', 'da', 'hoa', 'den', 'raotrang', 'dagach'], RAI = new Set(['rao', 'da', 'raotrang', 'dagach', 'hoa']);
export class Xay {
  /** g: các món mượn của main (trạng thái, máy quay, âm thanh, lời nhắc). */
  constructor(g) {
    this.g = g; this.on = false; this.cam = null; this.k = 0; this.muc = 'tat'; this.khay = document.querySelector('#khay'); this.tay = document.querySelector('#tay'); this.the = document.createElement('div'); this.the.id = 'theXay'; this.the.setAttribute('role', 'tablist'); this.the.setAttribute('aria-label', 'Nhóm món xây'); this.the.hidden = true; this.khay.before(this.the); let d = null;
    this.the.addEventListener('click', (e) => { const b = e.target.closest('[data-muc]'); if (!b || b.dataset.muc === this.muc) return; this.muc = b.dataset.muc; this.g.snd.pop(); this.khay.scrollLeft = 0; this.ve(); });
    this.khay.addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-mon]'); if (b) d = { id: e.pointerId, x: e.clientX, y: e.clientY, k: b.dataset.mon, touch: e.pointerType === 'touch' }; });
    addEventListener('pointermove', (e) => { if (!d || d.id !== e.pointerId) return; if (!d.keo && d.y - e.clientY > 18 && d.y - e.clientY > Math.abs(e.clientX - d.x)) { d.keo = true; this.lay(d.k); } if (d.keo && this.cam) this.toi(e.clientX, e.clientY - (d.touch ? 46 : 0)); });
    addEventListener('pointerup', (e) => { if (d?.id === e.pointerId) { if (d.keo) this.tha(); d = null; } }); addEventListener('pointercancel', () => { d = null; });
    this.ao = new BangAo({ get S() { return g.S; }, khay: this.khay, tay: this.tay, snd: g.snd, ...g.ao });
    this.khay.addEventListener('click', (e) => { const a = e.target.closest('[data-ao]'), b = e.target.closest('[data-mon]'); if (a) this.ao.chon(a.dataset.ao); else if (e.target.closest('[data-hang]')) this.g.cuaHang(); else if (e.target.closest('[data-son]')) this.son('nha'); else if (b && !d?.keo) this.lay(b.dataset.mon); });
    this.khay.addEventListener('wheel', (e) => { if (!e.deltaX) { this.khay.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
    this.tay.addEventListener('click', (e) => { const v = e.target.closest('[data-v]')?.dataset.v, l = e.target.closest('[data-loai]')?.dataset.loai; if (v) this[v](); else if (l) this.ao.doiLoai(l); else if (e.target.closest('[data-mua]')) this.ao.mua(); });
  }
  get S() { return this.g.S; }
  open() { if (this.on) return; this.on = true; if (BAN.some((k) => dangCan(this.S, k) && ((this.muc === 'san' && !R.stock(this.S, k)) || (this.muc === 'trong' && !laTrong(k)) || (this.muc === 'trang' && laTrong(k))))) this.muc = 'tat'; document.body.classList.add('xay'); this.g.snd.pop(); this.ve(); this.noi(); }
  close() { if (!this.on) return; this.huy(); this.ao.dong(); this.the.hidden = true; this.on = this.xuyen = false; document.body.classList.remove('xay'); U.uO.value.set(0, 0, 0, 0); U.uVong.value.z = 0; this.g.snd.pop(); this.g.tatNhac(); }
  /** Mở khung kiểu mái và màu. Món đang cầm thì trả về chỗ trước. */
  son(cho = PHAN[this.cam?.k] ? this.cam.k : 'nha') { this.tuNgoai = !this.on; this.open(); this.huy(true); this.xuyen = false; this.g.snd.pop(); this.g.tatNhac(); this.ao.mo(cho); this.the.hidden = true; }
  /** Nút Xong và phím Esc: đang ở khung màu thì về khay xây, không thì rời chế độ xây. */
  xong() { if (!this.ao.on || this.tuNgoai) { this.tuNgoai = false; return this.close(); } /* vào thẳng từ thiệp quà hay cửa hàng thì bấm Xong một lần là về trại */ this.ao.dong(); this.g.snd.pop(); this.khay.scrollLeft = 0; this.ve(); }
  noi(t) { this.g.hint(t ?? 'Chọn món bên dưới rồi kéo trên cỏ. Bấm vào món đang có để dời.', 6); }
  ve() {
    if (this.ao.on) { this.the.hidden = true; return this.ao.ve(); }
    const S = this.S, hang = (k) => (dangCan(S, k) ? 0 : k === 'luong' && S.plots.length < Math.min(R.LUONG_NHA, R.maxLuong(S)) ? 0.5 /* chưa đủ luống thì thẻ Luống đất đứng đầu khay */ : R.stock(S, k) > 0 ? 1 : k === 'luong' && S.plots.length >= R.maxLuong(S) ? 3 : 2);
    const tatCa = BAN.filter((k) => (!R.ITEMS[k].ky && !R.ITEMS[k].mot && muaDuoc(S, k)) || R.stock(S, k) || (this.cam?.k === k && !this.cam.ref) || dangCan(S, k)).sort((a, b) => hang(a) - hang(b) || (hang(a) === 2 ? R.priceOf(S, a) - R.priceOf(S, b) : 0));
    const theo = { tat: tatCa, san: tatCa.filter((k) => R.stock(S, k) > 0 || (this.cam?.k === k && !this.cam.ref)), trong: tatCa.filter(laTrong), trang: tatCa.filter((k) => !laTrong(k)) };
    const coThe = THE_XAY.filter(([m]) => theo[m].length > 0); if (!theo[this.muc]?.length) this.muc = 'tat';
    this.the.hidden = coThe.length <= 1; if (!this.the.hidden) this.the.innerHTML = coThe.map(([m, t]) => `<button role="tab" data-muc="${m}" aria-selected="${this.muc === m}">${t}</button>`).join('');
    const phu = this.muc === 'tat' ? '<button class="mon ky" data-hang><img src="assets/mon/x-tiemweasley.webp" alt="" draggable="false"><b>Cửa hàng</b></button>' : '', son = this.muc === 'tat' && S.stage >= 1 ? `<button class="mon ky" data-son><img src="assets/mon/k-${S.ao?.nha?.k ?? 'ngoi'}.webp" alt="" draggable="false"><b>Kiểu mái và màu nhà</b></button>` : '';
    const thu = theo[this.muc].map((k) => { const can = dangCan(S, k), n = R.stock(S, k), gia = R.priceOf(S, k), full = k === 'luong' && S.plots.length >= R.maxLuong(S), ok = !full && (n || S.xu >= gia); return `<button class="mon ${ok ? '' : 'het'}${can ? ' can' : R.ITEMS[k].ky ? ' ky' : ''}" data-mon="${k}" aria-pressed="${this.cam?.k === k && !this.cam.ref}"><img src="${k.startsWith('chau_') ? this.g.icon('bon') : this.g.icon(k)}" alt="" draggable="false"><b>${R.ITEMS[k].vi}</b><small class="${can ? 'can' : ''}">${can ? 'Đang cần' : full ? 'Đủ rồi' : R.ITEMS[k].ky ? (['xe', 'chau'].includes(R.ITEMS[k].ky) ? `Đang có ${n}` : R.ITEMS[k].ky === 'rieng' ? 'Độc quyền' : 'Món kỷ niệm') : n ? `Có sẵn ${n}` : `${so(gia)} Sickle`}</small></button>`; }), dau = theo[this.muc].filter((k) => hang(k) === 0).length; this.khay.innerHTML = [...thu.slice(0, dau), son, ...thu.slice(dau), phu].join('');
    this.khay.querySelectorAll('[data-mon^="chau_"] img').forEach((e) => { const id = e.closest('[data-mon]').dataset.mon.slice(5); hinhChau(id, this.g.icon(GIONG[id][0])).then((u) => { e.src = u; }).catch(() => 0); });
    this.veTay();
  }
  /** Khung nút của món đang cầm. */
  veTay() {
    const S = this.S, c = this.cam; this.tay.hidden = !c; if (!c) return; const it = R.ITEMS[c.k], own = c.ref && R.boxOf(S, c.ref), keep = it.nha || (c.k === 'luong' && own?.crop);
    this.tay.innerHTML = `<p>${this.dangRai ? this.tinRai || 'Kéo một đường trên cỏ, nhấc tay là dừng' : c.het ? c.het : c.ok ? this.g.nhacNho?.(c) ?? (it.mot && !c.ref && !R.stock(S, c.k) ? `Bấm Đặt mới trả ${so(R.priceOf(S, c.k))} Sickle` : it.giup ?? it.dan ?? it.vi) : c.loi ?? 'Chỗ này vướng rồi'}</p>${it.xoay && !this.dangRai ? '<button data-v="xoay">Xoay</button>' : ''}${!c.ref && RAI.has(c.k) ? `<button data-v="rai" aria-pressed="${!!this.raiTay}">${this.raiTay ? 'Đặt từng món' : 'Rải theo tay'}</button>` : ''}${c.ref && S.stage >= 1 && (c.k === 'hangsoc' || PHAN[c.k]) ? '<button data-v="son">Đổi màu</button>' : ''}${c.nhin ? '<button data-v="nhin">Nhìn xuyên</button>' : ''}${!c.ok && !c.het && !this.dangRai ? '<button data-v="gan">Chỗ trống gần nhất</button>' : ''}<button data-v="${c.ref ? (keep ? 'huy' : 'bo') : 'huy'}">${!c.ref ? 'Thôi' : keep ? 'Trả lại' : own.cu ? 'Cất đi' : `Bán +${so(R.priceOf(S, c.k, 1))}`}</button><button data-v="dat" class="go" ${c.ok ? '' : 'disabled'}>Đặt</button>`;
  }
  /** Cầm một món mới, bóng mờ hiện ở ô trống gần giữa màn hình nhất. */
  lay(k, at) {
    const S = this.S, n = R.stock(S, k), gia = R.priceOf(S, k); if (!n && S.xu < gia) { this.noi(`Cần ${so(gia)} Sickle để dựng ${R.tenNho(k)}.`); this.g.snd.no(); return; } if (k === 'luong' && S.plots.length >= R.maxLuong(S)) { this.noi(`Trại đã đủ ${R.maxLuong(S)} luống.${R.maxLuong(S) < R.MAX_PLOTS ? ` Mở thêm khu đất thì có thêm ${R.LUONG_KHU} luống.` : ''}`); this.g.snd.no(); return; }
    if (this.cho(k, () => this.lay(k, at))) return; this.huy(true); const it = R.ITEMS[k], [x, z] = at ? center(it, at) : this.g.mid(); let o = null; if (at && R.canPut(S, k, at)) o = at; else for (let q = 0, best = 99, s0 = snap(it, 0, x, z); q < 900; q++) { const i = s0.i - 15 + (q % 30), j = s0.j - 15 + Math.floor(q / 30), d = Math.hypot(i - s0.i, j - s0.j); if (d < best && R.canPut(S, k, { i, j, r: 0 })) { best = d; o = { i, j, r: 0 }; } }
    o ??= R.choGan(S, k, [snap(it, 0, x, z).i, snap(it, 0, x, z).j]); // quanh đây kín thì tìm khắp trại
    this.nam(k, null, o ?? snap(it, 0, x, z)); this.g.snd.pop(); if (!o) { this.cam.het = `Hết chỗ trống ${it.w} x ${it.d} ô rồi, cất bớt đồ${(S.khu?.length ?? 0) < 4 ? ' hoặc mở thêm đất' : ''} nhé`; this.veTay(); } else if (!at) this.g.denGan?.(this.cam.x, this.cam.z);
  }
  /** Mô hình của món chưa tải xong thì đợi rồi mới cầm lên. */
  cho(k, lam) { const n = (this.lan = (this.lan ?? 0) + 1); if (this.g.co(k)) return false; this.noi(`Đang lấy ${R.tenNho(k)} ra…`); this.g.tai(k).then(() => { if (!this.on || n !== this.lan) return; if (this.g.co(k)) { this.noi(); lam(); } else this.noi('Mạng chậm quá, chưa lấy được. Bấm lại giúp nhé.'); }); return true; }
  nam(k, ref, o) { document.body.classList.add('dangdat'); /* đang cầm món: khay ẩn, chỉ còn một hàng nút sát đáy */ this.g.vuon.v = Math.abs(o.i * 7 + o.j * 3); this.cam = { k, ref, o: { i: o.i, j: o.j, r: o.r ?? 0 }, g: this.g.vuon.ghost(k, this.g.field) }; this.cu = ref && { ...this.cam.o }; if (k === 'hangsoc') { this.xuyen = false; this.cam.nhin = this.g.khuatNha(); } this.xem(true); }
  /** Món dưới ngón tay: thử vài độ cao vì nhà và cây đứng cao hơn mặt đất. */
  tim(px, py) { const m = R.taken(this.S), nha = this.g.trungNha?.(px, py); if (nha) return { do: this.S.do.findIndex((o) => o.k === nha) }; for (const y of [0.1, 0.7, 1.4, 2.1]) { const [x, z] = this.g.ground(px, py, y), ref = m.get(`${Math.floor(x / C)},${Math.floor((z - Z0) / C)}`); if (ref && (y < 1 || ['cay', 'kho', 'ga', 'lo', 'gieng', 'bunhin', 'den', 'coden', 'quanco', 'bunhin2', 'kinhlup', 'odenmau', 'cupnha', 'coixay', 'nhakinh', 'sanbong', 'xichdu', 'leutrai', 'chongchong', 'thungthu', 'giachoi', 'minphale'].includes(R.kindOf(this.S, ref)))) return ref; } return null; }
  /** Trả về true nếu cú chạm thuộc về món đang cầm hoặc vừa nhấc lên. */
  cham(px, py) {
    if (this.dangRai) { const [x, z] = this.g.ground(px, py, 0.1), it = R.ITEMS[this.cam.k], q = snap({ w: 1, d: 1 }, 0, x, z); this.vet = { n: 0, xu: 0, o: [q.i, q.j], het: '' }; this.lech = [0, 0]; this.cam.g.visible = false; this.g.snd.start?.(); if (it.w === 1) this.raiO(q.i, q.j, this.cam.o.r); return true; }
    if (this.cam) { const [w, d] = span(R.ITEMS[this.cam.k], this.cam.o), [x, z] = this.g.ground(px, py, 0.3), [cx, cz] = center(R.ITEMS[this.cam.k], this.cam.o); if (Math.abs(x - cx) < (w * C) / 2 + 0.7 && Math.abs(z - cz) < (d * C) / 2 + 0.9) { this.lech = [cx - x, cz - z]; return true; } }
    return false;
  }
  bam(px, py) { if (this.cam && !this.cam.ref && !this.ao.on) { this.toi(px, py, true); return; } /* đang cầm món mới: chạm đâu cũng là dời món đó tới, không nhấc nhầm đồ đã bày */ const ref = this.tim(px, py); if (this.ao.on) { const k = ref && R.kindOf(this.S, ref), cho = k === 'hangsoc' ? 'nha' : k; if (PHAN[cho] && cho !== this.ao.cho) { this.g.snd.pop(); this.ao.mo(cho); } return; } if (!ref) return; if (this.cho(R.kindOf(this.S, ref), () => this.bam(px, py))) return; this.huy(true); const o = R.boxOf(this.S, ref); this.nam(R.kindOf(this.S, ref), ref, o); this.g.lam(this.cam.ref); this.g.snd.pop(); this.ve(); }
  /** Đang bật rải theo tay và đang cầm một món rải được. */
  get dangRai() { return !!this.raiTay && !!this.cam && !this.cam.ref && RAI.has(this.cam.k) && !this.ao.on; }
  rai() { this.raiTay = !this.raiTay; this.tinRai = ''; this.g.snd.tick(); this.veTay(); }
  /** Ô đặt được mà món vẫn không dựng được thì nói lý do. */
  khongMua(k) { const S = this.S, it = R.ITEMS[k], gia = R.priceOf(S, k); return S.xu < gia ? `Cần ${so(gia)} Sickle để dựng ${R.tenNho(k)}.` : k === 'luong' ? `Trại đã đủ ${R.maxLuong(S)} luống.` : it.mot && R.soMon(S, k) ? `Trại đã có ${R.tenNho(k)} rồi.` : it.cap ? `Lên cấp ${it.cap} mới dựng được ${R.tenNho(k)}.` : `Chưa dựng được ${R.tenNho(k)}.`; }
  /** Rải một ô. Chỗ vướng thì bỏ qua, hết tiền thì thôi. */
  raiO(i, j, r) {
    const c = this.cam, v = this.vet, S = this.S, o = { i, j, r }; if (v.het || !R.canPut(S, c.k, o)) return false; const x0 = S.xu; if (!R.stock(S, c.k) && S.xu < R.priceOf(S, c.k)) { v.het = 'xu'; return false; } if (!R.stock(S, c.k) && v.xu + R.priceOf(S, c.k) >= (this.g.hoiTu ?? Infinity)) { v.het = 'nguong'; return false; } /* một đường kéo không tiêu tới mức phải hỏi lại, vì không hỏi được giữa lúc kéo */ if (!R.buyItem(S, c.k, o)) { v.het = this.khongMua(c.k); return false; }
    v.n++; v.xu += x0 - S.xu; c.o = o; const [x, z] = center(R.ITEMS[c.k], o); c.x = x; c.z = z; this.g.xong(c.k, x, z, null, x0 - S.xu); return true;
  }
  /** Ngón tay đi qua ô nào thì rải ô đó, kéo nhanh cũng không sót. Hàng rào tự quay theo hướng kéo. */
  raiToi(px, py) {
    const v = this.vet, it = R.ITEMS[this.cam.k], [x, z] = this.g.ground(px, py, 0.1), q = snap({ w: 1, d: 1 }, 0, x, z); let [i, j] = v.o; for (let n = 0; n < 60 && (i !== q.i || j !== q.j); n++) { const a = q.i - i, b = q.j - j, ngang = Math.abs(a) >= Math.abs(b); if (ngang) i += Math.sign(a); else j += Math.sign(b); if (it.w === 1) { this.raiO(i, j, this.cam.o.r); continue; } const s = Math.sign(ngang ? a : b); this.raiO(ngang ? (s > 0 ? i - 1 : i) : i, ngang ? j : s > 0 ? j - 1 : j, ngang ? 0 : 1); } v.o = [i, j];
  }
  toi(px, py, tam) { const c = this.cam; if (!c) return; if (this.vet) { this.ngon = [px, py]; document.body.classList.add('dangkeo'); return this.raiToi(px, py); } if (!tam) { this.ngon = [px, py]; document.body.classList.add('dangkeo'); } let [x, z] = this.g.ground(px, py, 0.1); if (!tam && this.lech) { x += this.lech[0]; z += this.lech[1]; } const K0 = (this.S.khu ?? []).map(khung), o = snap(R.ITEMS[c.k], c.o.r, clamp(x, Math.min(-10, ...K0.map((q) => q[0] - 0.5)), Math.max(10, ...K0.map((q) => q[1] + 0.5))), clamp(z, -15, 11)); if (o.i === c.o.i && o.j === c.o.j) return; c.o = o; this.g.snd.tick(); this.xem(); }
  tha() { const v = this.vet; if (v) { this.vet = null; this.truoc = null; const c = this.cam; if (c) { c.g.visible = true; const D = [[1, 0], [0, 1], [-1, 0], [0, -1], [2, 0], [0, 2], [-2, 0], [0, -2]].map(([a, b]) => ({ i: c.o.i + a, j: c.o.j + b, r: c.o.r })).find((o) => R.canPut(this.S, c.k, o)); if (D) c.o = D; } const noi = (q) => { this.tinRai = q; }; if (v.n) noi(`Đã rải ${v.n} ${{ da: 'ô đường đá', dagach: 'ô đường gạch', rao: 'đoạn hàng rào', raotrang: 'đoạn rào trắng', hoa: 'bụi hoa' }[c?.k] ?? 'món'}${v.xu ? `, hết ${so(v.xu)} Sickle` : ''}.${v.het === 'xu' ? ' Hết Sickle rồi.' : v.het === 'nguong' ? ' Kéo thêm một đường nữa nếu muốn rải tiếp.' : v.het ? ` ${v.het}` : ''}`); else noi(v.het === 'xu' ? 'Chưa đủ Sickle để rải tiếp.' : v.het || 'Chỗ này vướng rồi, kéo sang bãi cỏ trống nhé.'); if (c) { this.xem(true); this.ve(); } }
    this.lech = this.ngon = null; document.body.classList.remove('dangkeo'); }
  xem(now) {
    const c = this.cam, it = R.ITEMS[c.k], loi = R.vuong(this.S, c.k, c.o, c.ref), ok = !loi, [x, z] = center(it, c.o), [w, d] = span(it, c.o); c.x = x; c.z = z; if (c.ok !== ok || c.loi !== loi) { c.ok = ok; c.loi = loi; this.ve(); } else if (c.k === 'hangsoc') this.veTay();
    c.g.tint(ok); if (now) { c.g.position.set(x, groundY(x, z) + 0.12, z); c.g.rotation.y = -(c.o.r * Math.PI) / 2; c.g.theo?.(); } U.uO.value.set(c.o.i * C, Z0 + c.o.j * C, (c.o.i + w) * C, Z0 + (c.o.j + d) * C); U.uOk.value = ok ? 1 : 0; U.uVong.value.set(x, z, it.giup ? R.GAN : 0, 0);
  }
  xoay() { const c = this.cam; if (!c) return; const [x, z] = center(R.ITEMS[c.k], c.o); c.o = snap(R.ITEMS[c.k], (c.o.r + 1) % 4, x, z); this.g.snd.tick(); this.xem(); }
  /** da: đã hỏi lại chuyện trả tiền rồi. */
  dat(da) {
    const c = this.cam; if (!c?.ok) return; const S = this.S;
    if (!c.ref && da !== true && !R.stock(S, c.k)) return this.g.hoiTra(`Dựng ${R.tenNho(c.k)}`, R.priceOf(S, c.k), () => this.dat(true));
    if (c.ref) { const o = R.boxOf(S, c.ref), d = [c.o.i - o.i, c.o.j - o.j]; if (!R.moveItem(S, c.ref, c.o)) return; this.bo_(); this.g.xong(c.k, c.x, c.z, d); this.ve(); return; }
    const x0 = S.xu, ref = R.buyItem(S, c.k, c.o); if (!ref) { c.het = this.khongMua(c.k); this.veTay(); return this.g.snd.no(); } this.bo_(); this.g.xong(c.k, c.x, c.z, null, x0 - S.xu); if (!this.on) return;
    /* đặt liền tay: hàng rào và đường đá nối tiếp theo hướng vừa đi */
    if (!NOI_TIEP.includes(c.k) || !(R.stock(S, c.k) || S.xu >= R.priceOf(S, c.k))) { this.truoc = null; this.ve(); return; }
    const [w, dd] = span(R.ITEMS[c.k], c.o), p = this.truoc; let step = p && p.k === c.k && p.o.r === c.o.r ? [Math.sign(c.o.i - p.o.i) * w, Math.sign(c.o.j - p.o.j) * dd] : [w, 0]; if (step[0] && step[1]) step = [w, 0]; this.truoc = { k: c.k, o: c.o };
    /* ô kế bị chắn thì rẽ sang hai bên rồi lùi lại; bí hẳn thì vẫn cầm trên tay để kéo đi chỗ khác, không tự buông */
    const thu = [step, [Math.sign(step[1]) * w, Math.sign(step[0]) * dd], [-Math.sign(step[1]) * w, -Math.sign(step[0]) * dd], [-step[0], -step[1]]].map(([a, b]) => ({ i: c.o.i + a, j: c.o.j + b, r: c.o.r })), nx = thu.find((o) => R.canPut(S, c.k, o));
    this.nam(c.k, null, nx ?? thu[0]); this.ve(); if (!nx) this.noi('Bí lối rồi. Kéo sang chỗ khác để đặt tiếp, hoặc bấm Thôi.');
  }
  /** Đưa món đang cầm tới ô đặt được gần nhất (xoay thử nếu cần) rồi đưa máy quay tới đó. */
  gan() {
    const c = this.cam; if (!c) return; let o = null; for (let n = 0; n < (R.ITEMS[c.k].xoay ? 2 : 1) && !o; n++) o = R.choGan(this.S, c.k, [c.o.i, c.o.j], c.ref, (c.o.r + n) % 4);
    if (!o) { c.het = 'Hết chỗ trống rồi, cất bớt đồ hoặc mở thêm đất nhé'; this.g.snd.no(); return this.veTay(); } c.o = o; this.g.snd.pop(); this.xem(); this.g.denGan?.(c.x, c.z);
  }
  /** Trả nhà về chỗ rồi làm nhà mờ đi, để bấm được vào món nằm khuất phía sau. */
  nhin() { this.huy(true); this.xuyen = true; this.g.snd.tick(); this.ve(); this.noi('Đang nhìn xuyên nhà. Bấm vào món phía sau để dời.'); }
  bo() { const c = this.cam; if (!c?.ref) return this.huy(); const xu = R.removeItem(this.S, c.ref); if (xu === null) return this.g.snd.no(); this.bo_(); this.g.xong(null, c.x, c.z, null, -xu); this.ve(); }
  huy(im) { if (!this.cam) return; this.truoc = null; this.bo_(); this.g.lam(); if (!im) { this.g.snd.tick(); this.ve(); } }
  bo_() { this.tha(); document.body.classList.remove('dangdat'); this.g.scene.remove(this.cam.g); this.cam.g.tha?.(); this.cam = null; this.lech = null; U.uO.value.set(0, 0, 0, 0); U.uVong.value.z = 0; }
  update(dt, now) {
    this.k += ((this.on ? 1 : 0) - this.k) * Math.min(1, dt * 7); U.uLuoi.value = this.k < 0.01 ? 0 : this.k; const c = this.cam; if (!c) return;
    if (this.ngon) { const [x, y] = this.ngon, w = innerWidth, h = innerHeight, b = Math.min(70, w * 0.12), dx = x < b ? x - b : x > w - b ? x - w + b : 0, dy = y < 130 ? y - 130 : y > h * 0.7 ? y - h * 0.7 : 0; if (dx || dy) { this.g.pan(-dx * dt * 4, -dy * dt * 4); this.toi(x, y); } }
    const p = c.g.position, q = Math.min(1, dt * 18); p.x += (c.x - p.x) * q; p.z += (c.z - p.z) * q; p.y += (groundY(c.x, c.z) + 0.16 + Math.sin(now * 4) * 0.035 - p.y) * q; let d = -(c.o.r * Math.PI) / 2 - c.g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); c.g.rotation.y += d * q; c.g.theo?.();
  }
}
