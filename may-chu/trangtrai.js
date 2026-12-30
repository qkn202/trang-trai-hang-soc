// Phần máy chủ của trang trại mới, viết sẵn để HPVN gắn vào Cloud Function. Không tự nối mạng, không tự giữ gì: kho dữ liệu và giờ đưa từ ngoài vào.
// Chỉ gồm việc mới hoặc đổi so với game cũ: load, save, restore, archive, metrics, bạn bè (friends, visit, help, thank, door, befriend, answer, unfriend) và nhóm giúp làng (village). Ví Gringotts và vé ván chơi giữ nguyên bản đang chạy; Cúp Nhà đổi luật, xem cupnha.js.
import * as R from '../src/rules.js';
import * as T from '../src/luattro.js';
import * as BB from '../src/banbe.js';
import * as NL from '../src/nhomlang.js';
import { kiem, kiemDoi } from '../src/kiem.js';
import { doiTrai } from '../src/doitrai.js';
import { capTrai } from '../src/cap.js';
import { choMayChu } from '../src/cup.js';

/** giupNgay: tưới giùm mấy trại một ngày (có quà ở GIUP_NGAY trại đầu). khach: nhớ mấy người vừa ghé. xinNgay, xinCho: lời kết bạn gửi một ngày, chờ trả lời. saiMa: gõ sai mã trại mấy lần một ngày. nghi: bị từ chối thì mấy ngày sau mới xin lại được. cua: danh sách mở cửa giữ mấy trại. */
export const GIOI = { to: 1_000_000, giupNgay: 10, nhanNgay: 12, thu: 60, soTuan: 400, metricsPhut: 6, banToiDa: BB.BAN_TOI_DA, thiepNgay: 20, khach: 40, xinNgay: 10, xinCho: 20, saiMa: 10, nghi: 30, cua: 300, cuaCu: 14, goiY: 8 };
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
 * kho.giaoDich(khoá[], async (ho: Map<khoá, hồ sơ>) => kết quả): đọc và ghi các hồ sơ trong một giao dịch; đổi thẳng vào đối tượng trong Map là được ghi.
 * kho.doc(khoá[]): Promise<Map>: chỉ đọc, không khoá, dùng cho danh sách và lúc sang chơi để không cản chủ trại đang lưu.
 * Khoá là uid, trừ bốn loại: `ma:<mã trại>` trỏ về uid, `cua:<nhà>` các trại đang mở cửa, `nhom:<mã>` một nhóm, `cua:nhom` các nhóm nhận người lạ. uid của HPVN không được có dấu hai chấm.
 * nguoi(uid): Promise<{ ten, nha, ban?: uid[], moCua?: boolean } | null>: hồ sơ thành viên của HPVN; ban và moCua chỉ cần khi HPVN đã có danh bạ riêng. goiY(uid): Promise<uid[]>: thêm người HPVN muốn gợi ý, bỏ trống cũng được.
 * van(uid, từ, đến): Promise<số ván thắng hợp lệ của từng trò theo vé ván chơi, hoặc null khi chưa phát vé>. Không bao giờ lấy số này từ yêu cầu của game.
 * ghiSo(tóm tắt, ngày): nơi cất số liệu, không kèm mã người chơi. bao(uid, lỗi): báo quản trị khi bản lưu sai luật.
 */
export function taoTrangTrai({ kho, nguoi, goiY = async () => [], van = async () => null, ghiSo = async () => {}, bao = async () => {}, gio = Date.now, ngau = Math.random }) {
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
  /** Thẻ tên một trại. Trả về null khi không phải thành viên hoặc chưa có trại bản mới. */
  const the = async (uid, h) => { const [n, s] = [await nguoi(uid), nay(h)]; return n && s ? { uid, ten: chu(n.ten, 40), nha: n.nha, cap: capTrai(s), khat: BB.canTuoi(s).length } : null; };
  const laUid = (u) => typeof u === 'string' && u.length > 0 && u.length <= 128 && !u.includes(':'), doc = async (u) => (await kho.doc([u])).get(u) ?? {}, tron = (L) => { const r = [...L]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(ngau() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  /** Danh bạ: người kết bạn trong game cộng người trong danh bạ HPVN, nếu HPVN có. */
  const banCua = (n, h) => [...new Set([...(n?.ban ?? []), ...(h.ban ?? [])])].filter(laUid).slice(0, GIOI.banToiDa), cungNhom = (a, b) => !!a.nhom && a.nhom === b.nhom, moCho = (n, h, nha) => !!nha && n.nha === nha && !!(n.moCua || h.moCua);
  /** Sang thăm được khi là bạn, cùng nhóm, hoặc trại đó mở cửa cho người cùng nhà. */
  const duocTham = async (uid, host) => { if (uid === host || !laUid(host)) return false; const [a, b, M] = await Promise.all([nguoi(uid), nguoi(host), kho.doc([uid, host])]), x = M.get(uid) ?? {}, y = M.get(host) ?? {}; return !!a && !!b && (banCua(a, x).includes(host) || cungNhom(x, y) || moCho(b, y, a.nha)); };
  const thuBan = (h, uid, n, viec) => boThu(h, BB.thuBan(uid, chu(n.ten, 40), n.nha, viec, gio()));
  /** Lời ngỏ đã có câu trả lời thì rút lá thư chưa đọc, để chủ trại khỏi thấy nó hiện lên sau. */
  const rutXin = (h, u) => { h.xin = (h.xin ?? []).filter((x) => x.uid !== u); if (h.thu) h.thu = h.thu.filter((x) => !(x.kind === 'ban' && x.viec === 'xin' && x.uid === u)); };
  /** Hai bên có tên nhau. Đầy danh bạ thì thôi. */
  const ketBan = (a, uid, b, u) => { if ((a.ban?.length ?? 0) >= GIOI.banToiDa || (b.ban?.length ?? 0) >= GIOI.banToiDa) return false; a.ban = [...new Set([...(a.ban ?? []), u])]; b.ban = [...new Set([...(b.ban ?? []), uid])]; rutXin(a, u); rutXin(b, uid); return true; };
  /** Mỗi trại một mã sáu ký tự, tạo lúc mở lò sưởi lần đầu. */
  const capMa = async (uid) => { for (let i = 0; i < 6; i++) { const ma = Array.from({ length: 6 }, () => BB.CHU_MA[Math.floor(ngau() * BB.CHU_MA.length)]).join(''), r = await kho.giaoDich([uid, `ma:${ma}`], async (M) => { const h = M.get(uid), k = M.get(`ma:${ma}`); if (h.ma) return h.ma; if (k.uid) return null; k.uid = uid; return (h.ma = ma); }); if (r) return r; } return null; };
  /** Ghi trại vào danh sách mở cửa của nhà, hoặc gỡ ra. */
  const ghiCua = (uid, nha, mo) => kho.giaoDich(nha ? [uid, `cua:${nha}`] : [uid], async (M) => { const h = M.get(uid), n = ngay(gio()); h.moCua = mo; h.cuaNgay = n; if (nha) { const c = M.get(`cua:${nha}`), L = Object.entries(c.ds ?? {}).filter(([u, d]) => u !== uid && n - d < GIOI.cuaCu).sort((a, b) => b[1] - a[1]).slice(0, GIOI.cua - 1); c.ds = Object.fromEntries(mo ? [[uid, n], ...L] : L); } return { mo }; });

  /* ---- nhóm giúp làng ---- */
  const khoaNhom = (id) => `nhom:${id}`, laNhom = (id) => typeof id === 'string' && /^[a-z0-9]{8}$/.test(id), maNhom = () => Array.from({ length: 8 }, () => 'abcdefghijkmnpqrstuvwxyz23456789'[Math.floor(ngau() * 32)]).join('');
  /** Trao quà của những nhóm đã góp vào hộp thư. Mỗi tuần nhiều nhất một phần quà xong đơn, dù đổi nhóm. */
  const traQua = (h, uid, L) => { for (const G of L) if (G?.nguoi) for (const q of NL.traNhom(G, uid)) { if (q.viec === 'xong' && (h.nhomTuan ?? -1) >= q.tuan) continue; if (q.viec === 'xong') h.nhomTuan = q.tuan; boThu(h, { kind: 'nhom', ...q, luc: gio() }); } };
  /** Danh sách nhóm nhận người lạ. */
  const ghiMo = (M, id, G) => { const c = M.get('cua:nhom'); if (!c) return; const n = ngay(gio()), ds = Object.fromEntries(Object.entries(c.ds ?? {}).filter(([k, d]) => k !== id && n - d < GIOI.cuaCu).slice(-GIOI.cua)); if (G.moi && Object.keys(G.nguoi).length && NL.conCho(G, n)) ds[id] = n; c.ds = ds; };
  /** Chạy f trên nhóm id trong một giao dịch, kèm các nhóm cũ còn quà chưa nhận. f trả về lỗi thì thôi. am: chạy ngầm lúc mở game, giữ lại lời báo mất chỗ cho lần người chơi mở bảng. */
  const chayNhom = async (uid, id, them, f, am = false) => { const h0 = await doc(uid), cu = (h0.nhomCu ?? []).filter((x) => x !== id); return kho.giaoDich([uid, ...(id ? [khoaNhom(id)] : []), ...cu.map(khoaNhom), ...them], async (M) => {
    const h = M.get(uid), G = id ? M.get(khoaNhom(id)) : null, s = traiCua(h), n = ngay(gio()), toi = await nguoi(uid); if (!s || !toi) return loi('Chưa có trại', 'NOT_FOUND');
    const the = (cu) => NL.theNhom(s, { ten: chu(toi.ten, 40), nha: toi.nha, cap: capTrai(s) }, n, cu), r = await f({ h, G, s, n, M, the }); if (r?.error) return r;
    if (G?.nguoi?.[uid]) { G.nguoi[uid] = the(G.nguoi[uid]); NL.xoayNhom(G, n); } else if (h.nhom === id) { h.nhom = null; if (id && r?.roi !== 1) h.matCho = 1; } for (const x of cu) if (M.get(khoaNhom(x)).nguoi) NL.xoayNhom(M.get(khoaNhom(x)), n); traQua(h, uid, [...(G ? [G] : []), ...cu.map((x) => M.get(khoaNhom(x)))]); h.nhomCu = [...new Set([...(h.nhomCu ?? [])])].filter((x) => { const g = M.get(khoaNhom(x)) ?? null; return !g || (g.don?.ai?.[uid] && !g.don.tra[uid]); }).slice(-3);
    const matCho = h.matCho; if (!am) delete h.matCho; return { ...r, nhom: h.nhom && G ? NL.xemNhom(G, id, uid, n) : null, ...(matCho ? { matCho: 1 } : {}), inbox: chuaDoc(h) };
  }); };
  const VIEC_NHOM = {
    /** Đang có nhóm thì xem nhóm. Chưa có thì xem nhóm nào có bạn mình. */
    async xem(uid) {
      const h = await doc(uid), r = await chayNhom(uid, h.nhom ?? null, [], async () => ({})); if (r.error || r.nhom) return r; const ban = banCua(await nguoi(uid), h), M = await kho.doc(ban), O = new Map(); for (const u of ban) { const id = M.get(u)?.nhom; if (id) O.set(id, [...(O.get(id) ?? []), u]); }
      const ids = [...O.keys()].slice(0, 6), Q = await kho.doc(ids.map(khoaNhom)), n = ngay(gio()), ds = ids.map((id) => [id, Q.get(khoaNhom(id))]).filter(([id, G]) => G?.nguoi && NL.conCho(G, n) && O.get(id).some((u) => G.nguoi[u])).map(([id, G]) => ({ id, ten: G.ten, so: Object.keys(G.nguoi).length, xong: G.xong, ban: O.get(id).filter((u) => G.nguoi[u]).map((u) => ({ uid: u, ten: G.nguoi[u].ten, nha: G.nguoi[u].nha })) })); return { ...r, ds };
    },
    async lap(uid, d) { const h = await doc(uid); if (h.nhom) return VIEC_NHOM.xem(uid); const id = maNhom(); return chayNhom(uid, id, ['cua:nhom'], async ({ h, G, n, M, the }) => { if (h.nhom || G.nguoi) return loi('Thử lại nhé', 'BUSY'); Object.assign(G, NL.nhomMoi(d.ten, d.moi === true, n)); NL.vaoNhom(G, uid, the(), n); h.nhom = id; ghiMo(M, id, G); return {}; }); },
    async vao(uid, d) {
      const h = await doc(uid), id = d.nhom; if (h.nhom) return VIEC_NHOM.xem(uid); if (!laNhom(id)) return loi('Không có nhóm này', 'NOT_FOUND'); const ban = banCua(await nguoi(uid), h);
      return chayNhom(uid, id, ['cua:nhom'], async ({ h, G, n, M, the }) => { if (h.nhom) return loi('Bạn đang ở một nhóm rồi', 'IN_GROUP'); if (!G.nguoi || !(G.moi || ban.some((u) => G.nguoi[u]))) return loi('Không có nhóm này', 'NOT_FOUND'); if (!NL.vaoNhom(G, uid, the(), n)) return loi('Nhóm vừa đủ người rồi', 'FULL_GROUP'); h.nhom = id; h.nhomCu = (h.nhomCu ?? []).filter((x) => x !== id); ghiMo(M, id, G); return {}; });
    },
    /** Vào một nhóm nhận người lạ; không nhóm nào còn chỗ thì lập nhóm mới, cũng nhận người lạ. */
    async ghep(uid) { const c = await doc('cua:nhom'), n = ngay(gio()); for (const [id] of tron(Object.entries(c.ds ?? {}).filter(([, d]) => n - d < GIOI.cuaCu)).slice(0, 4)) { const r = await VIEC_NHOM.vao(uid, { nhom: id }); if (!r.error) return r; } return VIEC_NHOM.lap(uid, { ten: Math.floor(ngau() * NL.TEN_NHOM.length), moi: true }); },
    async roi(uid) { const h = await doc(uid), id = h.nhom; if (!id) return VIEC_NHOM.xem(uid); const r = await chayNhom(uid, id, ['cua:nhom'], async ({ h, G, M }) => { if (h.nhom !== id) return loi('Thử lại nhé', 'BUSY'); if (G.nguoi) { delete G.nguoi[uid]; if (G.don?.ai?.[uid] && !G.don.tra[uid]) h.nhomCu = [...(h.nhomCu ?? []), id]; ghiMo(M, id, G); } return { roi: 1 }; }); return r.error ? r : VIEC_NHOM.xem(uid); },
    async mo(uid, d) { const h = await doc(uid), id = h.nhom; if (!id) return VIEC_NHOM.xem(uid); return chayNhom(uid, id, ['cua:nhom'], async ({ G, M }) => { if (!G.nguoi?.[uid]) return {}; G.moi = d.moi === true; ghiMo(M, id, G); return {}; }); },
    /** Góp hàng. Hàng phải nằm sẵn ở ô để riêng của bản lưu máy chủ đang giữ, nên game không tự khai được số lượng. d.ma: mã lần góp; đừng đặt tên ô là id, vì tin nhắn giữa trang chủ và game đã dùng id để đánh số. Gửi lại cùng mã thì trả lời như lần đầu. */
    async gop(uid, d, nonce) {
      const h = await doc(uid); if (h.phien !== nonce) return loi('Trang trại đang mở ở nơi khác', 'REPLACED'); const c0 = doc1(h.save)?.trai?.nhom?.cho; if (!c0 || c0.id !== d.ma) return loi('Bản lưu chưa có phần hàng này', 'NOT_SAVED'); if (h.nhomGop?.id === c0.id) { const r = await VIEC_NHOM.xem(uid); return r.error ? r : { ...r, nhan: h.nhomGop.n }; } if (!h.nhom) return loi('Bạn chưa ở nhóm nào', 'NOT_MEMBER');
      return chayNhom(uid, h.nhom, [], async ({ h, G, s, n }) => { const c = s.nhom?.cho; if (h.nhomGop?.id === d.ma) return { nhan: h.nhomGop.n }; if (!c || c.id !== d.ma) return loi('Bản lưu chưa có phần hàng này', 'NOT_SAVED'); if (!G.nguoi?.[uid]) return loi('Bạn chưa ở nhóm nào', 'NOT_MEMBER'); NL.xoayNhom(G, n); if (G.don?.tuan !== c.tuan) return loi('Đơn này đã khép lại', 'OLD_ORDER');
        const q = NL.gopNhom(G, uid, c.g, c.n, n, gio()); if (!q) return loi('Món này vừa đủ rồi', 'FULL'); h.nhomGop = { id: c.id, n: q }; h.gopNhom = { ...h.gopNhom, [c.g]: (h.gopNhom?.[c.g] ?? 0) + q }; return { nhan: q }; });
    },
  };
  /** Quà nhóm trong những thư bản mới vừa đọc, để kiem() biết là thật. */
  const tuNhom = (h, tu, den) => { const r = { n: 0, qua: {}, gop: h.gopNhom ?? {}, id: h.nhomGop?.id }; for (const x of (h.thu ?? []).filter((x) => x.kind === 'nhom' && x.seq > tu && x.seq <= den)) { r.n += x.viec === 'xong' ? 1 : 0; for (const [k, v] of Object.entries(x.qua ?? {})) r.qua[k] = (r.qua[k] ?? 0) + v; } return r; };
  /** Mỗi lần mở game: báo trại còn mở cửa, và bỏ quà nhóm vào hộp thư. Hỏng thì thôi, không được cản việc tải trại. */
  const truocTai = async (uid) => { const h = await doc(uid); if (h.moCua && h.cuaNgay !== ngay(gio())) await ghiCua(uid, (await nguoi(uid))?.nha, true); if (h.nhom || h.nhomCu?.length) await chayNhom(uid, h.nhom ?? null, [], async () => ({}), true); };
  const VIEC = {
    load: async (uid, nonce) => { await truocTai(uid).catch((e) => console.warn('chưa dọn được trước khi tải', e)); return kho.giaoDich([uid], async (M) => { const h = M.get(uid); h.phien = nonce; return { save: h.save ?? null, serverNow: gio(), features: ['restore', 'archive', 'friends', 'village', 'metrics'], inbox: chuaDoc(h), previousSaves: (h.cu ?? []).map(({ savedAt, level }) => ({ savedAt, level })) }; }); },
    save: async (uid, nonce, d) => { const ve = await van(uid); return kho.giaoDich([uid], async (M) => {
      const h = M.get(uid); if (h.phien !== nonce) return loi('Trang trại đang mở ở nơi khác', 'REPLACED'); if (typeof d.save !== 'string' || new TextEncoder().encode(d.save).length > GIOI.to) return loi('Quá lớn', 'TOO_LARGE');
      const moi = doc1(d.save), cu = doc1(h.save), t = gio(); if (moi?.game !== 'hang-soc-2' || !R.moTrai(structuredClone(moi.trai))) return loi('Bản lưu hỏng', 'BAD_SAVE'); if (cu && !cu.game && !h.kho) return loi('Chưa cất trại cũ', 'NEED_ARCHIVE');
      const thuTu = cu?.game ? cu.trai.thu ?? 0 : 0, nhanTien = tuThu(h, thuTu, moi.trai.thu ?? 0), nhom = tuNhom(h, thuTu, moi.trai.thu ?? 0), rieng = riengCua(uid, h), k = cu?.game ? kiem(dangGiu(cu), moi.trai, h.nhan ?? 0, t, ve, nhanTien, rieng, nhom) : h.mong ? kiemDoi(h.mong, moi.trai, h.moLuc, t, rieng) : kiem(R.newGame(0), moi.trai, h.nhan ?? 0, t, ve, nhanTien, rieng, nhom); const la = !cu && !h.mong ? k.loi.filter((x) => !/^(di-lui|gio)/.test(x)) : k.loi;
      if (la.length) { h.nghi = { luc: t, loi: [...new Set([...(h.nghi?.loi ?? []), ...la])].slice(0, 20) }; await bao(uid, la); } // vẫn cất trại, chỉ khoá đổi tiền
      if (h.save) { const L = h.cu ?? [], c = { savedAt: cu?.lastSavedAt ?? h.nhan ?? t, level: cu?.level ?? 1, save: h.save }; const g = L.find((x) => x.loai === 'gio'), n = L.find((x) => x.loai === 'ngay'); h.cu = [!g || t - g.savedAt > GIO ? { ...c, loai: 'gio' } : g, !n || t - n.savedAt > 24 * GIO ? { ...c, loai: 'ngay' } : n]; }
      h.save = goiLai(moi, t); h.nhan = t; h.lan = (h.lan ?? 0) + 1; return { serverNow: t, inbox: chuaDoc(h, moi) };
    }); },
    restore: (uid, nonce, d) => kho.giaoDich([uid], async (M) => { const h = M.get(uid); if (h.phien !== nonce) return loi('Trang trại đang mở ở nơi khác', 'REPLACED'); const c = (h.cu ?? []).find((x) => x.savedAt === d.savedAt); if (!c) return loi('Không có bản này', 'NOT_FOUND');
      /* Sickle đã đổi sang Galleon sau lúc cất bản cũ thì phải trừ ở bản cũ nữa, không thì mở lại bản cũ là có thêm tiền. */ const o = doc1(c.save), da = (h.rut ?? []).filter((x) => x.luc > c.savedAt).reduce((n, x) => n + x.n, 0); if (o?.game) { const con = dangGiu(o).xu - da; if (con < 0) return loi('Bản này cũ hơn lần đổi Sickle gần nhất', 'SPENT'); o.trai.xu = con; }
      h.hong = h.save; h.save = o?.game ? goiLai(o, gio()) : c.save; h.nhan = c.savedAt; h.gopNhom = { ...(o?.trai?.nhom?.gop ?? {}) }; /* hàng góp sau lúc cất bản cũ thì làng giữ, không tính là trại lấy lại hàng */ return {}; }),
    archive: (uid, nonce) => kho.giaoDich([uid], async (M) => { const h = M.get(uid), c = doc1(h.save); if (h.phien !== nonce) return loi('Trang trại đang mở ở nơi khác', 'REPLACED'); if (h.kho) return {}; if (!c || c.game) return loi('Không có trại cũ', 'NOT_FOUND'); h.kho = h.save; h.moLuc = gio(); h.mong = doiTrai(c, h.moLuc, R, T); return {}; }),
    /** Lò sưởi: mã trại, cửa trại, danh bạ, lời xin kết bạn, trại cùng nhà đang mở cửa. */
    friends: async (uid) => {
      const n = await nguoi(uid), h = await doc(uid); if (!n) return loi('Không có trại này', 'NOT_FOUND'); const ma = h.ma ?? (await capMa(uid)), hoSo = new Set(n.ban ?? []), ban = banCua(n, h), xin = (h.xin ?? []).map((x) => x.uid).filter((u) => !ban.includes(u)), t = ngay(gio()), cua = n.nha ? (await doc(`cua:${n.nha}`)).ds ?? {} : {};
      const them = [...new Set([...(await goiY(uid)), ...tron(Object.entries(cua).filter(([, d]) => t - d < GIOI.cuaCu).map(([u]) => u))])].filter((u) => laUid(u) && u !== uid && !ban.includes(u) && !xin.includes(u)).slice(0, GIOI.goiY * 2), M = await kho.doc([...ban, ...xin, ...them]), L = async (q) => (await Promise.all(q.map((u) => the(u, M.get(u) ?? {})))).filter(Boolean);
      const mo = (await Promise.all(them.map(async (u) => ((x) => x && moCho(x, M.get(u) ?? {}, n.nha) && u)(await nguoi(u))))).filter(Boolean).slice(0, GIOI.goiY); return { toi: { ma, moCua: !!(n.moCua || h.moCua) }, ban: (await L(ban)).map((b) => ({ ...b, ...(hoSo.has(b.uid) ? { hpvn: 1 } : {}) })), xin: await L(xin), goiY: await L(mo) };
    },
    visit: async (uid, _n, d) => { if (!(await duocTham(uid, d.hostUid))) return loi('Không có trại này', 'NOT_FOUND'); const M = await kho.doc([uid, d.hostUid]), h = M.get(d.hostUid) ?? {}, b = await the(d.hostUid, h); if (!b) return loi('Không có trại này', 'NOT_FOUND'); const quen = banCua(await nguoi(uid), M.get(uid) ?? {}).includes(d.hostUid); return { ban: { ...b, quen, daXin: !quen && !!h.xin?.some((x) => x.uid === uid) }, trai: BB.traiXem(nay(h)) }; },
    help: async (uid, _n, d) => {
      if (!(await duocTham(uid, d.hostUid))) return loi('Không có trại này', 'NOT_FOUND'); const toi = await nguoi(uid);
      return kho.giaoDich([uid, d.hostUid], async (M) => {
        const a = M.get(uid), h = M.get(d.hostUid), n = ngay(gio()), s = nay(h); if (!s) return loi('Không có trại này', 'NOT_FOUND'); if (a.giup?.ngay !== n) a.giup = { ngay: n, cho: [] }; if (h.nhanGiup?.ngay !== n) h.nhanGiup = { ngay: n, so: 0 };
        const t = BB.thuGiup(chu(toi.ten, 40), toi.nha, { ...d, uid, luc: gio() }), khoa = `${t.viec}:${d.hostUid}`; if (a.giup.cho.includes(khoa)) return loi('Hôm nay đã giúp trại này rồi', 'LIMIT'); if (t.viec === 'tuoi') { if (a.giup.cho.filter((x) => x.startsWith('tuoi')).length >= GIOI.giupNgay) return loi('Hôm nay đã giúp đủ lượt', 'LIMIT'); const kh = new Set(BB.canTuoi(s)); t.luong = t.luong.filter((i) => kh.has(i)); if (!t.luong.length) return loi('Ruộng còn ướt', 'NOT_NEEDED'); }
        if (t.viec !== 'tuoi' && a.giup.cho.length >= GIOI.thiepNgay) return loi('Hôm nay đã gửi đủ thiệp', 'LIMIT'); if (h.nhanGiup.so >= GIOI.nhanNgay) return loi('Hôm nay trại này đã đủ khách', 'HOST_FULL'); a.giup.cho.push(khoa); h.nhanGiup.so += 1; boThu(h, t);
        h.khach = Object.fromEntries([[uid, { luc: gio() }], ...Object.entries(h.khach ?? {}).filter(([u]) => u !== uid)].slice(0, GIOI.khach)); return { ok: true };
      });
    },
    /** Cảm ơn những người vừa ghé giúp, mỗi lần ghé một lời. Ai không ghé thì bỏ qua. */
    thank: async (uid, _n, d) => {
      const toi = await nguoi(uid); let n = 0; if (!toi) return loi('Không có trại này', 'NOT_FOUND'); for (const u of [...new Set(Array.isArray(d.uids) ? d.uids : [])].filter((x) => laUid(x) && x !== uid).slice(0, GIOI.nhanNgay)) n += (await kho.giaoDich([uid, u], async (M) => { const k = Object.hasOwn(M.get(uid).khach ?? {}, u) ? M.get(uid).khach[u] : null, h = M.get(u); if (!k || k.on || gio() - k.luc > BB.HAN_CAM_ON || !h.save) return 0; k.on = 1; thuBan(h, uid, toi, 'camon'); return 1; })) === 1 ? 1 : 0; return { gui: n };
    },
    /** Mở hay đóng cửa trại cho người cùng nhà. */
    door: async (uid, _n, d) => { const n = await nguoi(uid); return n ? ghiCua(uid, n.nha, d.open === true) : loi('Không có trại này', 'NOT_FOUND'); },
    /** Ngỏ lời kết bạn: bằng mã trại, hoặc với người vừa gặp (ghé trại mình, cùng nhóm, trại đang mở cửa). */
    befriend: async (uid, _n, d) => {
      const n = ngay(gio()), toi = await nguoi(uid); let host = d.hostUid, quaMa = false; if (!toi) return loi('Không có trại này', 'NOT_FOUND');
      if (host === undefined) { const ma = BB.docMa(d.code); host = await kho.giaoDich(ma ? [uid, `ma:${ma}`] : [uid], async (M) => { const h = M.get(uid); if (h.sai?.ngay !== n) h.sai = { ngay: n, n: 0 }; if (h.sai.n >= GIOI.saiMa) return 'het'; const u = ma && M.get(`ma:${ma}`).uid; if (!u) h.sai.n += 1; return u || ''; }); if (host === 'het') return loi('Hôm nay thử mã nhiều quá rồi', 'LIMIT'); if (!host) return loi('Không trại nào mang mã này', 'NO_CODE'); quaMa = true; }
      if (!laUid(host) || host === uid) return loi('Đây là mã trại của bạn', 'SELF'); const chu_ = await nguoi(host); if (!chu_) return loi('Không có trại này', 'NOT_FOUND');
      return kho.giaoDich([uid, host], async (M) => {
        const a = M.get(uid), b = M.get(host), ten = chu(chu_.ten, 40); if (!traiCua(b) || !traiCua(a)) return loi('Không có trại này', 'NOT_FOUND'); if (banCua(toi, a).includes(host)) return { ok: true, da: 1, ten }; if (!quaMa && !(Object.hasOwn(a.khach ?? {}, host) || cungNhom(a, b) || moCho(chu_, b, toi.nha) || a.xin?.some((x) => x.uid === host))) return loi('Không có trại này', 'NOT_FOUND');
        if (a.xin?.some((x) => x.uid === host)) { if (!ketBan(a, uid, b, host)) return loi('Danh bạ đã đầy', 'BOOK_FULL'); thuBan(b, uid, toi, 'nhan'); return { ok: true, da: 1, ten }; } if ((a.ban?.length ?? 0) >= GIOI.banToiDa) return loi('Danh bạ đã đầy', 'BOOK_FULL');
        if (b.xin?.some((x) => x.uid === uid)) return { ok: true, ten }; if (a.xinNgay?.ngay !== n) a.xinNgay = { ngay: n, n: 0 }; if (a.xinNgay.n >= GIOI.xinNgay) return loi('Hôm nay đã gửi nhiều lời kết bạn', 'LIMIT'); a.xinNgay.n += 1; if (n - (b.tuChoi?.[uid] ?? -999) < GIOI.nghi || (b.xin?.length ?? 0) >= GIOI.xinCho) return { ok: true, ten }; /* từng bị từ chối: không báo cho người xin biết */ b.xin = [...(b.xin ?? []), { uid, luc: gio() }]; thuBan(b, uid, toi, 'xin'); return { ok: true, ten };
      });
    },
    answer: async (uid, _n, d) => { if (!laUid(d.hostUid) || d.hostUid === uid) return loi('Không có lời này', 'NOT_FOUND'); const toi = await nguoi(uid), n = ngay(gio()); return kho.giaoDich([uid, d.hostUid], async (M) => { const a = M.get(uid), b = M.get(d.hostUid); if (!a.xin?.some((x) => x.uid === d.hostUid)) return loi('Không có lời này', 'NOT_FOUND'); if (d.ok === true) { if (!ketBan(a, uid, b, d.hostUid)) return loi('Danh bạ đã đầy', 'BOOK_FULL'); thuBan(b, uid, toi, 'nhan'); return { ok: true }; } rutXin(a, d.hostUid); a.tuChoi = Object.fromEntries([[d.hostUid, n], ...Object.entries(a.tuChoi ?? {}).filter(([, t]) => n - t < GIOI.nghi)].slice(0, 100)); return { ok: true }; }); },
    unfriend: async (uid, _n, d) => { if (!laUid(d.hostUid) || d.hostUid === uid) return loi('Không có trại này', 'NOT_FOUND'); return kho.giaoDich([uid, d.hostUid], async (M) => { const a = M.get(uid), b = M.get(d.hostUid); a.ban = (a.ban ?? []).filter((u) => u !== d.hostUid); if (b.ban) b.ban = b.ban.filter((u) => u !== uid); return { ok: true }; }); },
    village: async (uid, nonce, d) => (Object.hasOwn(VIEC_NHOM, d.viec) ? VIEC_NHOM[d.viec](uid, d, nonce) : loi('Chưa hỗ trợ', 'UNSUPPORTED')),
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
  const D = new Map(); let cho = Promise.resolve(); return { D, doc: async (ds) => new Map([...new Set(ds)].map((u) => [u, structuredClone(D.get(u) ?? {})])), giaoDich(ds, f) { const chay = async () => { const M = new Map([...new Set(ds)].map((u) => [u, structuredClone(D.get(u) ?? {})])), r = await f(M); if (!r?.error || r.code === 'LIMIT') for (const [u, h] of M) if (Object.keys(h).length) D.set(u, h); return r; }; const p = cho.then(chay, chay); cho = p.catch(() => 0); return p; } };
}
