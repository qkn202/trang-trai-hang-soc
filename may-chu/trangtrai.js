// Phần máy chủ của trang trại mới, viết sẵn để HPVN gắn vào Cloud Function. Không tự nối mạng, không tự giữ gì: kho dữ liệu và giờ đưa từ ngoài vào.
// Chỉ gồm việc mới hoặc đổi so với game cũ: load, save, restore, archive, friends, visit, help, metrics. Ví Gringotts và vé ván chơi giữ nguyên bản đang chạy; Cúp Nhà đổi luật, xem cupnha.js.
import * as R from '../src/rules.js';
import * as T from '../src/luattro.js';
import * as BB from '../src/banbe.js';
import { kiem, kiemDoi } from '../src/kiem.js';
import { doiTrai } from '../src/doitrai.js';
import { capTrai } from '../src/cap.js';
import { choMayChu } from '../src/cup.js';

export const GIOI = { to: 1_000_000, giupNgay: 3, nhanNgay: 12, thu: 60, soTuan: 400, metricsPhut: 6, banToiDa: 40, thiepNgay: 20 };
/** Cấp ghi ở ngoài bản lưu. Máy chủ tự tính, không tin số game gửi lên (quầy Gringotts mở theo số này). */
export const capLuu = (s) => Math.max(s.story + 1, s.cu?.cap ?? 0, s.story >= 9 ? Math.min(120, capTrai(s)) : 0);
const GIO = 3_600_000, loi = (error, code) => ({ error, code }), doc1 = (t) => { try { const o = JSON.parse(t); return o && typeof o === 'object' ? o : null; } catch { return null; } };
const ngay = (t) => R.ngayThat(t), chu = (t, n) => String(t ?? '').replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g, ' ').trim().slice(0, n);
/** Bản tóm tắt phiên chơi chỉ được mang số và chữ ngắn trong khuôn đã biết; thừa ô nào bỏ ô đó. */
export function locTomTat(x) {
  if (!x || x.game !== 'hang-soc-2') return null; const s = (v, m = 1e9) => (Number.isFinite(v) ? Math.max(0, Math.min(m, Math.round(v * 100) / 100)) : 0), bang = (o, n) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, v]) => /^[\w-]{1,24}$/.test(k) && Number.isFinite(v)).slice(0, n).map(([k, v]) => [k, s(v)])), d = x.device ?? {};
  return { v: 1, game: x.game, session: /^[a-z0-9]{4,12}$/.test(x.session) ? x.session : '', seq: s(x.seq, 1e4), seconds: s(x.seconds, 864e2), activeSeconds: s(x.activeSeconds, 864e2), device: { kind: d.kind === 'touch' ? 'touch' : 'mouse', width: s(d.width, 9999), ...bang(d, 14) }, ...Object.fromEntries(Object.entries(x).filter(([k, v]) => !['v', 'game', 'session', 'seq', 'seconds', 'activeSeconds', 'device', 'loi'].includes(k) && v && typeof v === 'object' && !Array.isArray(v)).slice(0, 6).map(([k, v]) => [k, bang(v, 60)])), loi: (Array.isArray(x.loi) ? x.loi : []).slice(0, 12).map((e) => ({ t: chu(e?.t, 220).replace(/https?:\/\/\S+/g, ''), n: s(e?.n, 1e6) })).filter((e) => e.t) };
}
/**
 * kho.giaoDich(uid[], async (ho: Map<uid, hồ sơ>) => kết quả): đọc và ghi các hồ sơ trong một giao dịch; đổi thẳng vào đối tượng trong Map là được ghi.
 * nguoi(uid): Promise<{ ten, nha, ban: uid[], moCua: boolean } | null>: hồ sơ thành viên của HPVN. goiY(uid): Promise<uid[]>: trại cùng nhà tự bật mở cửa.
 * van(uid, từ, đến): Promise<số ván thắng hợp lệ của từng trò theo vé ván chơi, hoặc null khi chưa phát vé>. Không bao giờ lấy số này từ yêu cầu của game.
 * ghiSo(tóm tắt, ngày): nơi cất số liệu, không kèm mã người chơi. bao(uid, lỗi): báo quản trị khi bản lưu sai luật.
 */
export function taoTrangTrai({ kho, nguoi, goiY = async () => [], van = async () => null, ghiSo = async () => {}, bao = async () => {}, gio = Date.now }) {
  const chuaDoc = (h, s = doc1(h.save)) => (h.thu ?? []).filter((t) => t.seq > (s?.hpvnInboxSeq ?? 0)), traiCua = (h) => { const o = doc1(h?.save); return o?.game === 'hang-soc-2' ? R.moTrai(structuredClone(o.trai)) : null; };
  /** Bỏ thư vào hộp. Đầy hộp thì bỏ thư đã đọc trước, rồi tới thư cũ không kèm tiền hay vật phẩm; thư Sickle/độc quyền chưa nhận không bao giờ bị bỏ. */
  const boThu = (h, t) => { h.seq = (h.seq ?? 0) + 1; h.thu = [...(h.thu ?? []), { ...t, seq: h.seq }]; const doc = doc1(h.save)?.hpvnInboxSeq ?? 0; for (const bo of [(x) => x.seq <= doc, (x) => x.kind !== 'sickles' && x.kind !== 'mon']) while (h.thu.length > GIOI.thu) { const i = h.thu.findIndex(bo); if (i < 0) break; h.thu.splice(i, 1); } };
  const riengCua = (uid, h) => [...new Set([...(Array.isArray(h?.rieng) ? h.rieng : []).filter((k) => !R.DOC_QUYEN[k] || R.laChuDocQuyen(k, uid)), ...Object.keys(R.DOC_QUYEN).filter((k) => R.laChuDocQuyen(k, uid))])];
  /** Trại máy chủ đang giữ, với số Sickle sau khi quầy Gringotts đã trừ ở ô galleons. */
  const dangGiu = (o) => ({ ...o.trai, xu: Math.max(0, Math.min(o.trai.xu ?? 0, Number.isFinite(o.galleons) ? Math.floor(o.galleons) : Infinity)) });
  /** Gói lại bản sẽ cất: mọi ô ngoài `trai` đều tính lại từ `trai`, để cấp, điểm Cúp và số Sickle ở ngoài không giả được. */
  const goiLai = (o, t) => { const s = R.moTrai(structuredClone(o.trai)); return JSON.stringify({ game: 'hang-soc-2', v: 1, phien: /^[\w-]{1,40}$/.test(o.phien ?? '') ? o.phien : '', lastSavedAt: Number.isFinite(o.lastSavedAt) ? Math.min(o.lastSavedAt, t + 300_000) : t, level: capLuu(s), galleons: Math.max(0, Math.floor(s.xu)), hpvnInboxSeq: Math.max(0, Math.floor(s.thu ?? 0)), trai: o.trai, ...choMayChu(s, t) }); };
  /** Sickle nhận qua thư giữa hai lần lưu: tính đúng những thư bản mới vừa đọc. */
  const tuThu = (h, tu, den) => (h.thu ?? []).filter((x) => x.kind === 'sickles' && x.seq > tu && x.seq <= den).reduce((n, x) => n + x.sickle, 0);
  /** Trại ở đúng giờ này: tính bù quãng chủ trại đi vắng, để khách thấy luống nào thật sự đang khát. Luống bạn khác vừa tưới giùm mà chủ chưa mở game cũng tính là ướt. */
  const nay = (h) => { const s = traiCua(h); if (s?.luc && gio() > s.luc) R.denGio(s, gio()); if (s) for (const x of chuaDoc(h)) if (x.kind === 'giup' && x.viec === 'tuoi') for (const i of x.luong ?? []) if (s.plots[i]?.crop) s.plots[i].wet = 1; return s; };
  const the = async (uid, h) => { const [n, s] = [await nguoi(uid), nay(h)]; return n && s ? { uid, ten: chu(n.ten, 40), nha: n.nha, cap: doc1(h.save).level, khat: BB.canTuoi(s).length } : null; };
  const duocTham = async (uid, host) => { if (uid === host) return false; const [a, b] = await Promise.all([nguoi(uid), nguoi(host)]); return !!a && !!b && ((a.ban ?? []).includes(host) || (b.moCua && a.nha === b.nha)); };
  const VIEC = {
    load: (uid, nonce) => kho.giaoDich([uid], async (M) => { const h = M.get(uid); h.phien = nonce; return { save: h.save ?? null, serverNow: gio(), features: ['restore', 'archive', 'friends', 'metrics'], inbox: chuaDoc(h), previousSaves: (h.cu ?? []).map(({ savedAt, level }) => ({ savedAt, level })) }; }),
    save: async (uid, nonce, d) => { const ve = await van(uid); return kho.giaoDich([uid], async (M) => {
      const h = M.get(uid); if (h.phien !== nonce) return loi('Trang trại đang mở ở nơi khác', 'REPLACED'); if (typeof d.save !== 'string' || new TextEncoder().encode(d.save).length > GIOI.to) return loi('Quá lớn', 'TOO_LARGE');
      const moi = doc1(d.save), cu = doc1(h.save), t = gio(); if (moi?.game !== 'hang-soc-2' || !R.moTrai(structuredClone(moi.trai))) return loi('Bản lưu hỏng', 'BAD_SAVE'); if (cu && !cu.game && !h.kho) return loi('Chưa cất trại cũ', 'NEED_ARCHIVE');
      const nhanTien = tuThu(h, cu?.game ? cu.trai.thu ?? 0 : 0, moi.trai.thu ?? 0), rieng = riengCua(uid, h), k = cu?.game ? kiem(dangGiu(cu), moi.trai, h.nhan ?? 0, t, ve, nhanTien, rieng) : h.mong ? kiemDoi(h.mong, moi.trai, h.moLuc, t, rieng) : kiem(R.newGame(0), moi.trai, h.nhan ?? 0, t, ve, nhanTien, rieng); const la = !cu && !h.mong ? k.loi.filter((x) => !/^(di-lui|gio)/.test(x)) : k.loi;
      if (la.length) { h.nghi = { luc: t, loi: [...new Set([...(h.nghi?.loi ?? []), ...la])].slice(0, 20) }; await bao(uid, la); } // vẫn cất trại, chỉ khoá đổi tiền
      if (h.save) { const L = h.cu ?? [], c = { savedAt: cu?.lastSavedAt ?? h.nhan ?? t, level: cu?.level ?? 1, save: h.save }; const g = L.find((x) => x.loai === 'gio'), n = L.find((x) => x.loai === 'ngay'); h.cu = [!g || t - g.savedAt > GIO ? { ...c, loai: 'gio' } : g, !n || t - n.savedAt > 24 * GIO ? { ...c, loai: 'ngay' } : n]; }
      h.save = goiLai(moi, t); h.nhan = t; h.lan = (h.lan ?? 0) + 1; return { serverNow: t, inbox: chuaDoc(h, moi) };
    }); },
    restore: (uid, nonce, d) => kho.giaoDich([uid], async (M) => { const h = M.get(uid); if (h.phien !== nonce) return loi('Trang trại đang mở ở nơi khác', 'REPLACED'); const c = (h.cu ?? []).find((x) => x.savedAt === d.savedAt); if (!c) return loi('Không có bản này', 'NOT_FOUND');
      /* Sickle đã đổi sang Galleon sau lúc cất bản cũ thì phải trừ ở bản cũ nữa, không thì mở lại bản cũ là có thêm tiền. */ const o = doc1(c.save), da = (h.rut ?? []).filter((x) => x.luc > c.savedAt).reduce((n, x) => n + x.n, 0); if (o?.game) { const con = dangGiu(o).xu - da; if (con < 0) return loi('Bản này cũ hơn lần đổi Sickle gần nhất', 'SPENT'); o.trai.xu = con; }
      h.hong = h.save; h.save = o?.game ? goiLai(o, gio()) : c.save; h.nhan = c.savedAt; return {}; }),
    archive: (uid, nonce) => kho.giaoDich([uid], async (M) => { const h = M.get(uid), c = doc1(h.save); if (h.phien !== nonce) return loi('Trang trại đang mở ở nơi khác', 'REPLACED'); if (h.kho) return {}; if (!c || c.game) return loi('Không có trại cũ', 'NOT_FOUND'); h.kho = h.save; h.moLuc = gio(); h.mong = doiTrai(c, h.moLuc, R, T); return {}; }),
    friends: async (uid) => { const n = await nguoi(uid), ban = (n?.ban ?? []).slice(0, GIOI.banToiDa), them = (await goiY(uid)).filter((u) => u !== uid && !ban.includes(u)).slice(0, 6); if (!ban.length && !them.length) return { ban: [], goiY: [] }; return kho.giaoDich([...ban, ...them], async (M) => { const L = async (q) => (await Promise.all(q.map((u) => the(u, M.get(u))))).filter(Boolean); return { ban: await L(ban), goiY: await L(them) }; }); },
    visit: async (uid, _n, d) => { if (typeof d.hostUid !== 'string' || !(await duocTham(uid, d.hostUid))) return loi('Không có trại này', 'NOT_FOUND'); return kho.giaoDich([d.hostUid], async (M) => { const h = M.get(d.hostUid), b = await the(d.hostUid, h); return b ? { ban: b, trai: BB.traiXem(nay(h)) } : loi('Không có trại này', 'NOT_FOUND'); }); },
    help: async (uid, _n, d) => {
      if (typeof d.hostUid !== 'string' || !(await duocTham(uid, d.hostUid))) return loi('Không có trại này', 'NOT_FOUND'); const toi = await nguoi(uid);
      return kho.giaoDich([uid, d.hostUid], async (M) => {
        const a = M.get(uid), h = M.get(d.hostUid), n = ngay(gio()), s = nay(h); if (!s) return loi('Không có trại này', 'NOT_FOUND'); if (a.giup?.ngay !== n) a.giup = { ngay: n, cho: [] }; if (h.nhanGiup?.ngay !== n) h.nhanGiup = { ngay: n, so: 0 };
        const t = BB.thuGiup(chu(toi.ten, 40), toi.nha, { ...d, luc: gio() }), khoa = `${t.viec}:${d.hostUid}`; if (a.giup.cho.includes(khoa)) return loi('Hôm nay đã giúp trại này rồi', 'LIMIT'); if (t.viec === 'tuoi') { if (a.giup.cho.filter((x) => x.startsWith('tuoi')).length >= GIOI.giupNgay) return loi('Hôm nay đã giúp đủ lượt', 'LIMIT'); const kh = new Set(BB.canTuoi(s)); t.luong = t.luong.filter((i) => kh.has(i)); if (!t.luong.length) return loi('Ruộng còn ướt', 'NOT_NEEDED'); }
        if (t.viec !== 'tuoi' && a.giup.cho.length >= GIOI.thiepNgay) return loi('Hôm nay đã gửi đủ thiệp', 'LIMIT'); if (h.nhanGiup.so >= GIOI.nhanNgay) return loi('Hôm nay trại này đã đủ khách', 'LIMIT'); a.giup.cho.push(khoa); h.nhanGiup.so += 1; boThu(h, t); return { ok: true };
      });
    },
    metrics: async (uid, _n, d) => { const x = locTomTat(d.summary); if (!x || JSON.stringify(x).length > 12_000) return {}; const qua = await kho.giaoDich([uid], async (M) => { const h = M.get(uid), p = Math.floor(gio() / 60_000); if (h.so?.p === p) { h.so.n += 1; return h.so.n > GIOI.metricsPhut; } h.so = { p, n: 1 }; return false; }); if (!qua) await ghiSo(x, ngay(gio())); return {}; },
  };
  return {
    /** uid phải lấy từ phiên đăng nhập của HPVN, không lấy từ dữ liệu game gửi lên. */
    async xuLy(uid, nonce, d) { const f = Object.hasOwn(VIEC, d?.op) ? VIEC[d.op] : null; if (!f) return loi('Chưa hỗ trợ', 'UNSUPPORTED'); const r = await f(uid, nonce, d); return r?.error ? r : { result: r }; },
    /** Gửi thư báo cho một người (hội, bảo trì, xin lỗi). Chỉ chữ, không kèm quà. */
    guiTin: (uid, { tieuDe, loi: chuThu, den, mo }) => kho.giaoDich([uid], async (M) => { boThu(M.get(uid), { kind: 'tin', luc: gio(), tieuDe: chu(tieuDe, 60), loi: String(chuThu ?? '').slice(0, 600), ...(den ? { den } : {}), ...(mo ? { mo } : {}) }); }),
    /** Quầy Gringotts gọi khi chuyển Sickle vào trại, để kiem() biết số tiền này là thật. */
    chuyenSickle: (uid, n) => kho.giaoDich([uid], async (M) => { const h = M.get(uid); boThu(h, { kind: 'sickles', sickle: n, galleons: n, at: gio() }); }),
    /** Trao vật phẩm độc quyền (ky === 'rieng', tối đa 1 cái; riêng minphale chỉ trao cho đúng 1 thành viên duy nhất) qua hộp thư máy chủ. */
    tangMon: (uid, k) => kho.giaoDich([uid], async (M) => {
      if (R.ITEMS[k]?.ky !== 'rieng') return loi('Không phải vật phẩm độc quyền', 'BAD_REQUEST');
      if (R.DOC_QUYEN[k] && !R.laChuDocQuyen(k, uid)) return loi('Vật phẩm này chỉ dành riêng cho tài khoản được chỉ định', 'FORBIDDEN');
      const h = M.get(uid);
      if ((h.rieng ?? []).includes(k)) return { daCo: true };
      h.rieng = [...(h.rieng ?? []), k];
      boThu(h, { kind: 'mon', mon: k, at: gio() });
      return { ok: true };
    }),
    /** Quầy Gringotts gọi khi đổi Sickle ra Galleon: trừ ở bản đang giữ và ghi lại để bản dự phòng cũng bị trừ. Trại đang bị nghi thì không đổi được. */
    rutSickle: (uid, n) => kho.giaoDich([uid], async (M) => { const h = M.get(uid), o = doc1(h.save); if (!o?.game || !Number.isSafeInteger(n) || n <= 0) return loi('Không đổi được', 'BAD_REQUEST'); if (h.nghi) return loi('Trại đang được kiểm tra', 'LOCKED'); if (o.level < 10) return loi('Trại chưa đủ cấp', 'LEVEL'); const con = dangGiu(o).xu; if (con < n) return loi('Chưa đủ Sickle', 'NOT_ENOUGH'); o.galleons = con - n; h.save = JSON.stringify(o); h.rut = [...(h.rut ?? []), { luc: gio(), n }].filter((x) => gio() - x.luc < 72 * GIO); return { con: con - n }; }),
  };
}
/** Kho trong bộ nhớ, dùng cho bài thử. Mỗi lần chỉ một giao dịch chạy, lỗi giữa chừng thì không ghi gì. */
export function khoNho() {
  const D = new Map(); let cho = Promise.resolve(); return { D, giaoDich(ds, f) { const chay = async () => { const M = new Map([...new Set(ds)].map((u) => [u, structuredClone(D.get(u) ?? {})])), r = await f(M); if (!r?.error || r.code === 'LIMIT') for (const [u, h] of M) if (Object.keys(h).length) D.set(u, h); return r; }; const p = cho.then(chay, chay); cho = p.catch(() => 0); return p; } };
}
