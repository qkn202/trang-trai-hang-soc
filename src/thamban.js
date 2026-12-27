// Sang thăm trại bạn qua lò sưởi Floo: danh sách bạn, thanh lúc đang thăm, thiệp để lại. Luật ở banbe.js.
import { GIUP_NGAY, MOC_BAN, THIEP, canTuoi, conGiup, daGiup, loiGiup, timBan } from './banbe.js';
import { NHA } from './cup.js';
import { BAN_HINH } from './hinhban.js';
import { GOODS, ITEMS } from './rules.js';

const $ = (s) => document.querySelector(s), TIM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21S3 14.600 3 8.700C3 5.500 5.400 3.600 7.800 3.600c1.800 0 3.300 1 4.200 2.600.9-1.600 2.400-2.600 4.200-2.600 2.400 0 4.800 1.900 4.800 5.100C21 14.600 12 21 12 21Z"/></svg>';
const sach = (t) => String(t ?? '').replace(/[<>&"]/g, (c) => `&#${c.charCodeAt(0)};`);
export const dauNha = (b) => BAN_HINH[b.uid] ? `<i class="dauNha hinh" style="--c:${NHA[b.nha]?.mau ?? '#8a6238'}"><img src="${BAN_HINH[b.uid].mat}" alt=""></i>` : `<i class="dauNha" style="--c:${NHA[b.nha]?.mau ?? '#8a6238'}">${sach((b.ten ?? '?').trim()[0]?.toUpperCase())}</i>`;
export const timVe = (n) => `<span class="tim" role="img" aria-label="${n} trên 5 trái tim">${[0, 1, 2, 3, 4].map((i) => TIM.replace('<svg', `<svg class="${i < n ? 'on' : ''}"`)).join('')}</span>`;

export class ThamBan {
  /** g: S (trại của mình), open, sheet, snd, hint, hinh(món), mang (ds, tham, giup), sang(bạn, trại), ve(), luu, thu(uid) */
  constructor(g) {
    this.g = g; this.khach = null; this.ds = null; const e = (this.e = document.createElement('div')); e.id = 'tham'; e.hidden = true; e.innerHTML = '<header><i></i><span><b></b><small></small></span></header><p role="status"></p><nav><button class="plain" data-thiep>Để lại thiệp</button><button class="go" data-ve>Về nhà</button></nav>'; document.body.append(e);
    const l = (this.lua = document.createElement('div')); l.id = 'luaFloo'; l.hidden = true; l.innerHTML = '<i></i><i></i><i></i>'; document.body.append(l);
    e.querySelector('[data-ve]').onclick = () => { this.g.snd.pop(); this.ve(); }; e.querySelector('[data-thiep]').onclick = () => { this.g.snd.pop(); this.bangThiep(); };
  }
  /** Lửa xanh trùm màn hình, gọi doi() lúc kín hẳn rồi rút xuống. */
  async quaLua(doi) {
    const l = this.lua, cho = (ms) => new Promise((ok) => setTimeout(ok, ms)); l.hidden = false; l.className = ''; void l.offsetWidth; l.classList.add('len'); this.g.snd.floo?.(); await cho(620); try { await doi(); } finally { await cho(120); l.classList.add('tan'); await cho(700); l.hidden = true; l.className = ''; }
  }

  async mo() {
    const s = this.g.S(), b = s.ban; if (!b) return; const con = conGiup(s), moi = b.moi ?? 0; b.moi = 0; if (moi) this.g.luu();
    const m = MOC_BAN[b.moc], qua = m ? [m[1].bag && Object.entries(m[1].bag).map(([k, n]) => `${n} ${GOODS[k]}`).join(', '), m[1].mon && ITEMS[m[1].mon].vi.toLowerCase()].filter(Boolean).join(' và ') : '';
    const dau = `<div class="dauLon">${this.g.hinh('lofloo')}<h2>Lò sưởi Floo</h2></div><p>Ném một nhúm bột, đọc tên một người bạn, là sang tới trại của họ. ${con ? `Hôm nay giúp ${con === GIUP_NGAY ? `${GIUP_NGAY} trại đầu` : `thêm ${con} trại`} thì được 2 phân bón mỗi trại.` : 'Hôm nay giúp đủ rồi, sang chơi thì cứ thoải mái.'}</p>`;
    const so = b.so.length ? `<h3 class="tieu">Ai vừa ghé trại mình</h3>${b.so.slice(0, 6).map((o, i) => `<div class="row ghe ${i < moi ? 'moi' : ''}">${dauNha(o)}<span><b>${sach(o.ten)}</b><small>${loiGiup(o)}</small></span></div>`).join('')}` : '';
    const moc = m ? `<div class="row">${m[1].mon ? this.g.hinh(m[1].mon) : this.g.hinh('phan')}<span><b>Giúp bạn ${b.n} trên ${m[0]} lần</b><small>Tới ${m[0]} lần được ${qua}</small><i class="vach" style="--k:${Math.min(100, (b.n / m[0]) * 100)}%"></i></span></div>` : `<p class="phu">Bạn đã giúp ${b.n} lần. Cả làng Ottery đều biết tên bạn.</p>`;
    const ve = (than) => this.g.open(`${dau}${than}${moc}${so}`, (x) => { x.querySelectorAll('[data-sang]').forEach((n) => { n.onclick = () => this.sang(this.ds[+n.dataset.sang]); }); const l = x.querySelector('[data-lai]'); if (l) l.onclick = () => this.mo(); });
    ve('<p class="phu" role="status">Đang gọi tên các bạn vào ngọn lửa…</p>');
    try { const r = await this.g.mang.ds(); this.ds = [...(r.ban ?? []).map((x) => ({ ...x, quen: true })), ...(r.goiY ?? [])]; this.thu = !!r.thu; } catch (e) { console.warn('chưa lấy được bạn bè', e); if (this.g.sheet.open) ve('<p>Lửa chưa bén, mạng đang chập chờn.</p><button class="go wide" data-lai>Thử lại</button>'); return; }
    if (!this.g.sheet.open || !document.querySelector('#sheet .dauLon')) return; const hang = (x, i) => { const da = daGiup(s, x.uid), n = x.khat ?? 0; return `<button class="row dt" data-sang="${i}">${dauNha(x)}<span><b>${sach(x.ten)} ${timVe(timBan(s, x.uid))}</b><small>${da ? 'Hôm nay giúp rồi' : n ? `${n} luống đang khát` : 'Ruộng còn ướt, để lại thiệp cũng vui'}${x.cap ? `, trại cấp ${x.cap}` : ''}</small></span><em>Sang</em></button>`; };
    const Q = this.ds.map((x, i) => [x, i]), ban = Q.filter(([x]) => x.quen), goi = Q.filter(([x]) => !x.quen);
    ve(`${this.thu ? '<p class="phu">Bản thử chưa nối HPVN, nên đây là bạn học do máy dựng.</p>' : ''}${ban.map((q) => hang(...q)).join('')}${!ban.length && !goi.length ? '<p>Chưa có ai trong danh bạ. Kết bạn trên HPVN rồi quay lại đây nhé.</p>' : ''}${goi.length ? `<h3 class="tieu">Trại cùng nhà đang mở cửa</h3>${goi.map((q) => hang(...q)).join('')}` : ''}`);
  }

  async sang(b) {
    if (this.khach || this.ban) return; this.ban = true; this.g.sheet.close();
    try { let x; await this.quaLua(async () => { x = await this.g.mang.tham(b.uid); await this.g.sang({ ...b, ...(x.ban ?? {}) }, x.trai); this.khach = { b, tuoi: new Set(), gui: false, thiep: false, khat: canTuoi(this.g.dangXem()).length }; document.body.classList.add('tham'); document.querySelector('#hint').classList.remove('on'); /* lời nhắc của trại mình không theo sang nhà bạn */ this.e.hidden = false; this.veThanh(); }); }
    catch (e) { console.warn('chưa sang được', e); this.g.hint(`Lửa tắt giữa chừng, chưa sang được trại ${b.ten}. Thử lại sau nhé.`, 4.5); } finally { this.ban = false; }
  }
  veThanh() {
    const k = this.khach; if (!k) return; const e = this.e, n = canTuoi(this.g.dangXem()).length, da = daGiup(this.g.S(), k.b.uid); e.querySelector('header i').outerHTML = dauNha(k.b); e.querySelector('b').textContent = `Trại của ${k.b.ten}`; e.querySelector('small').textContent = [NHA[k.b.nha] && `Nhà ${NHA[k.b.nha].vi}`, k.b.cap && `cấp ${k.b.cap}`].filter(Boolean).join(', ');
    e.querySelector('p').textContent = n ? `${n} luống đang khát. Quét tay qua để tưới giúp.` : k.tuoi.size ? 'Tưới xong cả rồi. Cảm ơn bạn!' : da ? 'Hôm nay bạn đã giúp trại này.' : this.g.dangXem().weather === 'mua' ? 'Trời đang mưa, ruộng khỏi tưới. Để lại một tấm thiệp nhé.' : k.b.loi ?? 'Ruộng còn ướt. Để lại một tấm thiệp nhé.'; e.querySelector('[data-thiep]').hidden = k.thiep;
  }
  /** Vừa tưới xong luống i ở trại bạn. */
  tuoi(i) { const k = this.khach; if (!k) return; k.tuoi.add(i); this.veThanh(); if (!canTuoi(this.g.dangXem()).length) void this.gui(); }
  /** Báo máy chủ các luống đã tưới. Máy chủ nhận rồi mới có quà. */
  async gui() { const k = this.khach; if (!k || k.gui || !k.tuoi.size) return; k.gui = true; try { await this.g.mang.giup(k.b.uid, { viec: 'tuoi', luong: [...k.tuoi] }); this.qua(k); } catch (e) { k.gui = false; console.warn('chưa gửi được', e); this.g.hint('Mạng chập chờn, chưa báo được cho bạn. Lát về nhà sẽ thử lại.', 4); } }
  qua(k) { const r = this.g.thuong(k.b.uid); if (r) { this.g.snd.win(); const mon = r.mon ? ITEMS[r.mon].vi.toLowerCase() : ''; this.g.hint(r.phan || mon ? `Cảm ơn ${`${k.b.ten}`.trim()} đã đón khách! Bạn được ${[r.phan && `${r.phan} phân bón`, mon && `một ${mon}`].filter(Boolean).join(' và ')}.` : `${k.b.ten} sẽ thấy tên bạn khi về trại.`, 5); } this.veThanh(); }
  bangThiep() {
    const k = this.khach; if (!k) return; this.g.open(`<h2>Để lại thiệp cho ${sach(k.b.ten)}</h2><p>Chọn một tấm, cú sẽ gác nó trên bệ lò sưởi.</p>${Object.entries(THIEP).map(([id, t]) => `<button class="row dt thiep" data-t="${id}"><span><b>${t}</b></span></button>`).join('')}`, (x) => x.querySelectorAll('[data-t]').forEach((n) => { n.onclick = async () => { this.g.sheet.close(); k.thiep = true; this.veThanh(); try { await this.g.mang.giup(k.b.uid, { viec: 'thiep', thiep: n.dataset.t }); this.g.snd.pop(); if (!daGiup(this.g.S(), k.b.uid)) this.qua(k); else this.g.hint('Thiệp đã nằm trên bệ lò sưởi.', 3); } catch (e) { k.thiep = false; console.warn('chưa gửi được thiệp', e); this.g.hint('Mạng chập chờn, thiệp chưa gửi được.', 3.5); this.veThanh(); } }; }));
  }
  async ve() {
    const k = this.khach; if (!k || this.ban) return; this.ban = true; if (k.tuoi.size && !k.gui) await this.gui();
    try { await this.quaLua(async () => { this.khach = null; document.body.classList.remove('tham'); this.e.hidden = true; await this.g.ve(); }); } finally { this.ban = false; }
  }
}
