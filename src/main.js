import * as THREE from '../vendor/three.min.js';
import * as R from './rules.js';
import * as K from './cap.js';
import * as B4 from './chuongbon.js';
import * as H5 from './hogluat.js';
import * as BEP from './bepluat.js';
import { U, mat, inkOf, nhinGan, clamp, lerp, smooth, ease } from './kit.js';
import { buildWorld, SPOT, PEN, HA, dich } from './world.js';
import { groundY, streamZ, GUONG, C, Z0 } from './dat.js';
import { Field, SIZE as CO_LUONG, flingGeometry } from './crops.js';
import { LOI_KHUAY, noiKhuay, theKhuay } from './khuay.js';
import { DatMoi, BIEN } from './datmoi.js';
import { BO, BO_CANH, boCua, canBo } from './bo.js';
import { SoTrai, huyCap } from './sotrai.js';
import { CuaHang } from './cuahang.js';
import { TranDau } from './trandau.js';
import { Cow, Folk, Hens, Gnome, Owl, Car, coMatLuc } from './actors.js';
import { Bits, Fling, Lap, Mam, Ngheo, Smoke, Sky, Tools, Thirst } from './fx.js';
import { VatLieu } from './vatlieu.js';
import * as LG from './donlang.js';
import * as GI from './chuyengiua.js';
import * as NC from './noichuyen.js';
import { Tuyet } from './tuyet.js';
import { chuKyHom, coQuaNgay, homNay, soXong } from './homnay.js';
import { loiDon } from './loidon.js';
import { loiCamOn } from './loicamon.js';
import { LuaTrai } from './luatrai.js';
import { Light, nightAt } from './light.js';
import { SinhHoat, taiDang } from './sinhhoat.js';
import { taiChuSau } from './chusau.js';
import { VatNho } from './vatnho.js';
import { Sound } from './audio.js';
import { loadBaked, bakedMat, loVien, nhanLoc } from './baked.js';
import { nhanTin, tinCon, trangTin } from './tin.js';
import { Meo } from './meo.js';
import { BAN_HINH, taiBanHinh } from './hinhban.js';
import * as L5 from './laigiong.js';
import { ViecDat, CHO_NAM, CHO_BAI, TOI } from './viecdat3d.js';
import { conKhuay, khuayVac, PHU_SA, conBoi, conHat, daBoi } from './viecdat.js';
import { mauDat } from './ao.js';
import { hinhGiong, moSoGiong } from './sogiong.js';
import { mauGiong } from './crops.js';
import { macSan, macDo, soanDo } from './tudo.js';
import { LOI_TET, tetCua } from './lichtet.js';
import { taiMatDat } from './matdat.js';
import { loadArt, loadArtSau, shareLight, PaintedCow, ICONS, Sprite, tex, HUONG } from './painted.js';
import { DongHo } from './dongho.js';
import { DemGio, dangChay, gioRo, gon } from './demgio.js';
import { Dua } from './phep.js';
import { Mua } from './mua.js';
import { Phao } from './phao.js';
import { TroiDem } from './troidem.js';
import { DenTroi } from './dentroi.js';
import * as TL from './thula.js';
import { chuyenNay, daNghe, nguoiKe, soMau } from './chuyenngay.js';
import * as T5 from './than.js';
import { Xay } from './xaydung.js';
import { CANH } from './chuyen.js';
import { moMang, chan } from './mang.js';
import { PhongTro } from './tro.js';
import { bacPhao, TRO, loiMoi, conMoi, conQua, dangMo, moDuoc, buKy } from './luattro.js';
import { HAN, NHA, TOP, TRAN, chuKy, ghiCup, gopNha, tinhVu, cupThu, bangThu, traoCup, soCup, phanCua } from './cup.js';
import { Cup3D } from './cup3d.js';
import { Bien3D, AnhTreo, BienNha } from './bien3d.js';
import { MayAnh } from './mayanh.js';
import * as A from './albumanh.js';
import * as BB from './banbe.js';
import { ThamBan } from './thamban.js';
import { BangNhom, loiQuaNhom, nhomMay } from './bangnhom.js';
import { DauKhach } from './daukhach.js';
import { nhanQuaNhom } from './nhomlang.js';
import { CD, itDong, moCaiDat, meoMoi, nhacRoi } from './caidat.js';
import { Nhip } from './nhip.js';
import { batBaoCao, demKhung, demMo, ghiLoi, soLoi } from './baocao.js';
import { Ket } from './ket.js';
import { BangCup } from './bangcup.js';
import { CuaKinh, BongRong } from './cuaso.js';
import { NhaCua } from './nhacua.js';
import { AoNha } from './aonha.js';

const $ = (s) => document.querySelector(s);
const KEY = 'hang-soc-ve-tay-v2';
let calm = itDong();
const small = Math.min(innerWidth, innerHeight) < 600;

/* ---------- trạng thái ---------- */
const mang = await moMang(); // null là bản thử: lưu trên máy, thời gian chạy nhịp nhanh
/* Bản công khai lưu ngay trên máy: bản chính ở KEY, bản trước (đã đọc lại được) ở KEY_TRUOC, bản hỏng cất ở KEY_HONG, thẻ nào đang giữ trại thì ghi tên ở KEY_PHIEN. */
const KEY_TRUOC = `${KEY}-truoc`, KEY_HONG = `${KEY}-hong`, KEY_PHIEN = `${KEY}-phien`, phien = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
let baoLuu = null, luuHong = '', thoiLuu = false, lucTruoc = 0;
const kho = (k) => { try { return localStorage.getItem(k); } catch { return null; /* máy không cho đọc */ } };
const docTrai = (t) => { try { return t ? B4.donCuoi(K.giuCap(R.moTrai(JSON.parse(t)))) : null; } catch { return null; } };
function load() {
  try { localStorage.setItem(KEY_PHIEN, phien); } catch { /* lần lưu đầu sẽ báo */ }
  const t = kho(KEY), s = docTrai(t), cu = kho(KEY_TRUOC) ?? '', i = cu.indexOf('|'); lucTruoc = +cu.slice(0, Math.max(0, i)) || 0; if (s || (!t && !cu)) return s;
  if (t) { const h = `${Date.now()}|${t}`; try { localStorage.setItem(KEY_HONG, h); } catch { /* hết chỗ thì dời hẳn sang, khỏi giữ hai lần */ try { localStorage.removeItem(KEY); localStorage.setItem(KEY_HONG, h); } catch { /* đành thôi */ } } }
  const s2 = docTrai(cu.slice(i + 1)), luc = new Date(lucTruoc);
  baoLuu = s2 ? ['Trại mở lại từ bản trước', `Bản lưu mới nhất bị hỏng, trại mở lại từ bản lưu lúc ${luc.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })} ngày ${luc.getDate()}/${luc.getMonth() + 1}.`] : ['Không mở được trại cũ', 'Bản lưu trên máy này bị hỏng nên bạn bắt đầu một trại mới. Bản hỏng vẫn được cất riêng, chưa bị xoá.']; return s2;
}
let S = (mang ? mang.trai : load()) ?? R.newGame(Date.now() % 1e6);
buKy(S);
const docMoi = mang ? R.capDocQuyen(S, mang.uid) : [];
let khach = null; // đang thăm trại bạn: { ban, nha: trại của mình }. Lúc đó S là trại bạn, chỉ để xem
const cuaMinh = () => khach?.nha ?? S;
const save = () => { if (mang) mang.ghi(cuaMinh()); else ghiMay(); };
function ghiMay() {
  if (thoiLuu) return; const ai = kho(KEY_PHIEN); if (ai && ai !== phien) { nhuongThe(); return; }
  const t = JSON.stringify(cuaMinh()), ghi = () => localStorage.setItem(KEY, t), day = (e) => e?.name === 'QuotaExceededError';
  try { try { ghi(); } catch (e) { if (!day(e) || !kho(KEY_TRUOC)) throw e; localStorage.removeItem(KEY_TRUOC); lucTruoc = Date.now(); ghi(); } luuHong = ''; } catch (e) {
    const moi = !luuHong; luuHong = day(e) ? 'Máy hết chỗ, chưa lưu' : 'Chưa lưu được'; if (moi) hint(day(e) ? 'Máy hết chỗ lưu, trại chưa lưu được. Bạn dọn bớt chỗ trên máy nhé, trại sẽ tự lưu lại.' : 'Trình duyệt không cho lưu, trại chưa lưu được. Đóng trang là mất phần vừa chơi.', 8); return;
  }
  if (Math.abs(Date.now() - lucTruoc) < 300_000) return; lucTruoc = Date.now(); if (docTrai(kho(KEY))) try { localStorage.setItem(KEY_TRUOC, `${lucTruoc}|${t}`); } catch { localStorage.removeItem(KEY_TRUOC); /* nhường chỗ cho bản chính */ }
}
/** Thẻ khác vừa mở trại này: thẻ này đứng hẳn và thôi lưu, để không ghi đè lên bản mới hơn. */
function nhuongThe() {
  if (thoiLuu) return; thoiLuu = true; gl.setAnimationLoop(null); snd.im = true; document.querySelectorAll('dialog[open]').forEach((d) => d.close());
  void chan('Trại đang mở ở thẻ khác', 'Mỗi trại chỉ chơi ở một thẻ một lúc. Những gì thẻ kia đã làm vẫn được giữ nguyên.', ['Chơi ở thẻ này']).then(() => location.reload());
}
/** Trại online đã xong chương một thì chạy theo giờ thật. */
let sleepTo = 0; const doiNhip = () => { if (mang && !S.that && R.xongChuong(S)) { R.vaoNhipThat(S, mang.gio()); sleepTo = 0; $('#sleep').classList.remove('busy'); return true; } return false; };
window.claude?.hot?.snapshot?.(() => { save(); return {}; });

/* ---------- cảnh ---------- */
const canvas = $('#view');
const gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.06;
gl.localClippingEnabled = true; gl.shadowMap.enabled = true; gl.shadowMap.autoUpdate = false; /* bóng đổ vẽ lại theo nhịp, xem nhip.js */ gl.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 4, 130);

/* hình nhỏ cho giao diện: vẽ sẵn từ chính mô hình trong game bằng thu/hinhmon.mjs */
const icon = Object.fromEntries([...['sua', 'banh', 'banhbi', 'man', 'ken', 'nhay', 'trung', 'tao', 'banhtao', 'keo', 'nuoc', 'sup', 'dautay', 'sam', 'len', 'aolen', 'phan', 'xu', 'xe', 'cup', 'tet-bao', 'tet-de', 'tet-ca', 'hog-lang', 'hog-bacaychoi', 'hog-buucuc'], ...Object.keys(R.ITEMS).filter((k) => (!R.ITEMS[k].nha || ['vac', 'cupnha', 'que', 'chuongcuu', 'kho'].includes(k)) && !k.startsWith('chau_')).map((k) => `x-${k}`)].map((k) => [k, `assets/mon/${k}.webp`]));
let san = false; // trại đã mở cho chơi
/** Bộ đồ cả nhà đang mặc: áo Tết nếu trại đã bật, còn lại theo mùa. */
const boAo = (s, vu) => (s.tet?.mac ? 'aotet' : vu === 3);
const KY = [...BO.kyniem, ...BO.suasang, ...BO.hoimua, 'dentroi', 'bigiai', 'kegiavi', ...BO.bansuoi, ...H5.MON_HOG, ...BEP.MON_QUAN, 'vac', 'chuongcuu', 'que']; // còn món nào trong khay thì nút Xây nhấp nháy
gl.setClearColor(0x000000, 0);

Object.assign(icon, ICONS, { cu: 'assets/cu-dau.webp', fleur: 'assets/mat-fleur.webp' });
const loi = (t) => { $('#boot').classList.remove('gone'); $('#boot p').textContent = t; };
const noiSau = [taiChuSau], maiSan = S.ao?.nha?.k ? { [S.ao.nha.k]: loadBaked(`mai${S.ao.nha.k}`, noiSau) } : {}, [moi, art] = await Promise.all([loadBaked('nha', noiSau), loadBaked('vuon', noiSau), macSan(boAo(S, R.vuCua(S))).then(() => loadArt(coMatLuc(S.stage, S.kim))), document.fonts?.load('800 40px "Be Vietnam Pro"', 'HANG SÓC').catch(() => 0)]).catch((e) => { loi(`Không tải được cảnh (${e?.message ?? e}). Tải lại trang giúp nhé.`); throw e; });
canvas.addEventListener('webglcontextlost', (e) => { ghiLoi('mất phần vẽ hình'); e.preventDefault(); save(); loi('Máy vừa ngắt phần vẽ hình. Tải lại trang để chơi tiếp, trại đã được lưu.'); });
const W = buildWorld(scene, moi, art), vuon = W.vuon, nav = vuon.nav, field = new Field(scene), cow = new Cow(scene), folk = Object.assign(new Folk(scene, nav), { may: cam }), veBo = new PaintedCow(scene, cow), hens = new Hens(scene, nav), lun = new Gnome(scene, nav), owl = new Owl(scene), car = new Car(W.xe, W.ban);
const mua = new Mua(scene), phao = new Phao(scene), troiDem = new TroiDem(scene), denTroi = new DenTroi(scene), bits = new Bits(scene, 700), fling = new Fling(scene, Object.fromEntries(Object.entries(flingGeometry).map(([k, f]) => [k, f()])), field.mat);
const cuaKinh = new CuaKinh(W.nha), bongRong = new BongRong(scene);
const anhTreo = new AnhTreo(scene), bien3 = new Bien3D(scene), bienNha = new BienNha(W.nha), cup3 = new Cup3D(scene), gioNay = () => (mang ? mang.gio() : Date.now());
folk.nhe = () => calm;
const sinh = new SinhHoat({ folk, cow, hens, bits, field, nav, S: () => S, noi: (t, l) => noiNho(t, l), mua: () => R.vuCua(S), chin: () => luongDay() >= 0 && S.plots.some((p) => p.crop && p.g >= 1), dondu: () => R.ready(S), ranh: () => !sheet.open && !mayAnh.on && !dang && !pho?.o && !xay.on && !view.film && !dua.on && !dangBan, thay: (p) => { const [x, y] = toScreen(...folk.dau(p.ten)); return x > 40 && x < innerWidth - 40 && y > 96 && y < innerHeight - 190; } });
const luaTrai = new LuaTrai({ scene, folk, nav, bits, S: () => S, ngay: () => K.ngayTrai(S), kin: () => { const m = R.taken(S); return (x, z) => { const q = m.get(`${Math.floor(x / C)},${Math.floor((z - Z0) / C)}`); return q ? R.kindOf(S, q) : null; }; }, di: (p, x, z) => sinh.di(p, x, z, 1.35), nha: (p) => sinh.veNha(p), tieng: (v) => snd.cui(v),
  mo: async () => { await taiBo('luatrai'); if (!vuon.anh.luatrai) throw new Error('chưa có mô hình bếp lửa'); vuon.v = 0; const g = vuon.ghost('luatrai', field), m = bakedMat(vuon.anh.luatrai); g.traverse((q) => { if (q.isMesh && q.material.map) { q.material = m; q.castShadow = true; } }); g.visible = false; return g; } });
const vatNho = new VatNho(scene, { bits, folk, S: () => S }); vatNho.meo = new Meo(scene, { nav, S: () => S, chim: vatNho, bits, tieng: () => snd.meo(), lua: () => luaTrai.dang });
const datMoi = new DatMoi({ scene, vuon, bits, base: W.base, gon: W.gon }), tuyet = new Tuyet({ scene, bits }), vatLieu = new VatLieu({ scene });
/** Bãi phù sa và vòng nấm hát ở hai khu đất cuối. */
const viecDat = new ViecDat({ scene, bits, get snd() { return snd; }, S: () => S, khach: () => !!khach, night: () => nightAt(S.t), toi: (x, z, gan) => nhinToi(x, z, gan), thay: (x, z) => trongKhung(x, 0.3, z), hint: (t, n) => hint(t, n), rung: (n) => buzz(n), xongBoi: (r) => xongBoi(r), xongHat: (r) => xongHat(r) });
const smoke = new Smoke(scene), sky = new Sky(scene, small ? 200 : 280), tools = new Tools(scene), thirst = new Thirst(scene, R.MAX_PLOTS), mam = new Mam(scene, R.MAX_PLOTS), lap = new Lap(scene, R.MAX_PLOTS), ngheo = new Ngheo(scene, R.MAX_PLOTS), light = new Light(scene, small ? 1536 : 2048), snd = new Sound(); light.initEnv(gl);
smoke.src = [
  { x: 0, y: 2.25, z: 0, every: 0.42, size: 0.2, on: () => !!S.oven.kind },
  { x: SPOT.nha.x + 1.07, y: 3.0, z: SPOT.nha.z + 0.62, every: 0.5, size: 0.3, on: () => S.stage >= 1 },
  { x: SPOT.xe.x - 0.6, y: 0.85, z: SPOT.xe.z + 0.55, every: 1.5, size: 0.13, on: () => S.stage >= 2 && !S.mill && !car.vang },
];
const nhaCua = new NhaCua({ W, moi, car, folk, smoke, cam, vuon, kinh: cuaKinh.g }), aoNha = new AoNha({ moi, nhaCua, vuon, gl, san: maiSan, bay: () => bay(xay.cam?.ref) }); folk.canh = () => !!dang || !!pho?.o;
if (S.ao?.nha?.k) await aoNha.tai(S.ao.nha.k, noiSau).catch(() => 0); // mái đã đổi thì mở trang là thấy ngay mái mới
/** Khớp mọi thứ trên đất với trạng thái: luống, đồ đạc, chỗ của lò, bò và gà. */
function bay(giau) {
  gopKy = null; if (san) void taiCan(); // vừa có món thuộc bộ chưa tải thì tải, xong tự bày lại
  aoNha.mac(S, xay.ao.thu); nhaCua.truoc(S, S.do[giau?.do]?.k); field.layout(S, giau?.luong ?? -1); vuon.apply(S, giau); nhaCua.sau(S); datMoi.dat(S, giau); tuyet.dat(khach ? null : S); cup3.dat(S, !!vuon.parts.cupnha && S.do[giau?.do]?.k !== 'cupnha'); bien3.dat(S, !!vuon.parts.bien && S.do[giau?.do]?.k !== 'bien'); treoAnh(S.do[giau?.do]?.k !== 'giaanh'); const at = (k) => R.center(R.ITEMS[k], S.do.find((o) => o.k === k)); let [x, z] = at('lo'); SPOT.oven.set(x - 0.12, 0, z + 0.1); if (S.do.some((o) => o.k === 'vac')) { const [a, b] = at('vac'); SPOT.vac.set(a, 0, b); } smoke.src[0].x = x - 0.4; smoke.src[0].z = z - 0.4; if (S.do.some((o) => o.k === 'que')) { const [a, b] = at('que'); SPOT.que.set(a, 0, b); } [x, z] = at('ga'); SPOT.ga.set(x, 0, z); [x, z] = at('kho'); SPOT.kho.set(x - 0.265, 0, z - 0.28);
  [x, z] = at('chuong'); const dx = x - (PEN.x0 + PEN.x1) / 2, dz = z - (PEN.z0 + PEN.z1) / 2; if (dx || dz) { PEN.x0 += dx; PEN.x1 += dx; PEN.z0 += dz; PEN.z1 += dz; cow.pos.x += dx; cow.pos.z += dz; cow.goal = null; }
  { const N = W.moi, L = [N.than, N.mai, N.tang, N.mo, N.hien, N.dong, N.kho, N.ga, ...aoNha.khoi]; for (const [k, q] of Object.entries(vuon.im)) if (k !== 'cay') L.push(...q.list); nhanLoc(L.filter((o) => o?.geometry?.vien)); }
}
/** Ảnh treo trên giá: tấm người chơi chọn, không thì tấm nhiều sao nhất có trên máy này. */
function treoAnh(hien = true) { if (khach || !vuon.parts.giaanh || !S.do.some((o) => o.k === 'giaanh')) { anhTreo.m.visible = false; return; } let K = {}; try { K = JSON.parse(localStorage.getItem(`${KEY}-anh`) ?? '{}'); } catch { /* chế độ riêng tư */ } const id = K[S.anhTreo] ? S.anhTreo : Object.keys(K).sort((a, b) => (S.anh?.[b] ?? 0) - (S.anh?.[a] ?? 0))[0]; anhTreo.dat(S, hien, K[id]); }
SPOT.que = new THREE.Vector3(99, 0, 99);
light.update(0, 0.3, 1, 'nang', true);


/* ---------- máy quay ---------- */
const YAW = 0.23, PITCH = 0.77, view = { d: 40, t: new THREE.Vector3(0, 0, 0), zoom: 1, pan: new THREE.Vector3(), film: null, goc: 0, gocDich: 0 }, GOC_MAX = 0.62;
let pho = null; // phố Hogsmeade (hogpho.js), có từ lần sang làng đầu tiên; pho.o là đang ở phố
/** Chuyện của trại (bảng, cảnh, quà, tiếng, lời nhắc trễ) chỉ diễn khi đang ở trại; lúc ở làng hay đang qua lửa thì đợi. veTrai: làm ngay nếu được, không thì đợi về. */
const oTrai = () => !pho?.o && !pho?.dang, veTrai = (f) => (oTrai() ? f() : void setTimeout(() => veTrai(f), 700));
const DIR = new THREE.Vector3(), RIGHT = new THREE.Vector3(), FWD = new THREE.Vector3(), v = new THREE.Vector3();
/** Hướng nhìn: goc là phần người chơi xoay thêm quanh trại, tối đa chừng 35 độ mỗi bên. */
function huongNhin(goc) { const y = YAW + goc, s = Math.sin(y), c = Math.cos(y), p = Math.cos(PITCH); DIR.set(s * p, Math.sin(PITCH), c * p); RIGHT.set(c, 0, -s); FWD.set(-s, 0, -c); HUONG.v = y; }
huongNhin(0);
const MEP_NAM = Array.from({ length: 57 }, (_, i) => { const x = -42 + i * 1.5; return [x, groundY(x, 24), 24]; });
const MEP_DONG = Array.from({ length: 21 }, (_, i) => { const z = -6 + i * 1.5; return [42, groundY(42, z), z]; });
const MEP_TAY = Array.from({ length: 21 }, (_, i) => { const z = -6 + i * 1.5; return [-42, groundY(-42, z), z]; });
/** Khoảng cách máy quay tối đa tại tâm (tx, tz) và góc xoay g để mép dưới mặt đất luôn nằm ngoài khung. */
function dMaxMep(tx, tz, g) {
  if (!innerWidth || !innerHeight || pho?.o) return 1e9;
  const y = YAW + g, sy = Math.sin(y), cy = Math.cos(y), sp = Math.sin(PITCH), cp = Math.cos(PITCH), th = Math.tan((FOV0 * Math.PI) / 360), th2 = th * 1.035, tw = th * (innerWidth / innerHeight) + 0.06, A = sp + th2 * cp, B = cp - th2 * sp;
  const ds = sy > 0.05 ? [...MEP_NAM, ...MEP_DONG] : sy < -0.05 ? [...MEP_NAM, ...MEP_TAY] : MEP_NAM;
  let dm = 1e9;
  for (let i = 0; i < ds.length; i++) {
    const [bx, by, bz] = ds[i], dx = bx - tx, dz = bz - tz, u = dx * sy + dz * cy, w = dx * cy - dz * sy, duoi = (u * A - by * B) / th2, ben = Math.abs(w) / tw + u * cp + by * sp;
    /* điểm mép đã khuất khi nằm dưới cạnh dưới HOẶC ngoài cạnh bên, lấy khoảng cách rộng hơn trong hai */
    if (duoi * th2 > 2) dm = Math.min(dm, Math.max(duoi, ben));
  }
  return dm;
}
/** Giữ kéo và thu nhỏ trong tầm mặt đất để mép dưới không bao giờ lọt vào dưới khay hạt. */
function khepNhin(xoay) {
  if (pho?.o) return pho.khep();
  if (!innerWidth || !innerHeight || view.film || dang || ngua || nguaDich) return;
  const rx = K.moRong(S) ? 12.5 : 8; view.pan.x = clamp(view.pan.x, -rx, rx); view.pan.z = clamp(view.pan.z, -8, 12.5);
  for (const g of [view.goc, view.gocDich]) {
    const d = view.d / view.zoom, dm = dMaxMep(view.t.x + view.pan.x, view.t.z + view.pan.z, g);
    if (d > dm) {
      const y = YAW + g, th2 = Math.tan((FOV0 * Math.PI) / 360) * 1.035, A = Math.sin(PITCH) + th2 * Math.cos(PITCH), du = ((d - dm) * th2) / A;
      view.pan.x = clamp(view.pan.x - du * Math.sin(y), -rx, rx); view.pan.z = clamp(view.pan.z - du * Math.cos(y), -8, 12.5);
    }
  }
  if (xoay) return; /* xoay thì máy quay tự lại gần lúc vẽ (placeCam), trả góc về là như cũ */
  let zMin = 0.72;
  for (const g of [view.goc, view.gocDich]) {
    const dm = dMaxMep(view.t.x + view.pan.x, view.t.z + view.pan.z, g);
    if (dm < 1e8) zMin = Math.max(zMin, view.d / dm);
  }
  view.zoom = clamp(view.zoom, Math.min(2.4, zMin), mayAnh.on ? 5 : 2.4);
}
/** Phóng to nhất được bao nhiêu lần. Phố có mức gần nhất riêng: màn dọc bắt đầu từ rất xa nên 2,4 lần chưa tới nơi. */
const zMax = () => (mayAnh.on ? 5 : pho?.o ? view.d / pho.ganNhat : 2.4);
/** Toạ độ màn hình ở góc nhìn mặc định (không kéo, không xoay, thu phóng 1). */
function chieuGoc(wx, wy, wz) {
  const th = Math.tan((FOV0 * Math.PI) / 360), tw = th * (innerWidth / innerHeight), dx = wx - view.t.x, dz = wz - view.t.z, sy = Math.sin(YAW), cy = Math.cos(YAW), sp = Math.sin(PITCH), cp = Math.cos(PITCH);
  const u = dx * sy + dz * cy, w = dx * cy - dz * sy, zd = Math.max(0.5, view.d - u * cp - wy * sp);
  return [(0.5 + w / (2 * zd * tw)) * innerWidth, (0.5 - (-u * sp + wy * cp) / (2 * zd * th)) * innerHeight];
}
/** Chọn khoảng cách sao cho ruộng, chuồng, lò và Hang Sóc nằm gọn giữa hai mép giao diện. */
const coGl = new THREE.Vector2();
function fit() {
  const w = innerWidth, h = innerHeight; if (w < 40 || h < 40) return; const tall = h > w * 1.1, flat = h < 520; { const net = Math.min(devicePixelRatio || 1, ratio); if (net !== gl.getPixelRatio() || gl.getSize(coGl).x !== w || coGl.y !== h) { gl.setPixelRatio(net); gl.setSize(w, h, false); } } /* cỡ không đổi thì không đụng khung vẽ, kẻo chớp trắng */ cam.aspect = w / h; cam.fov = 24; cam.updateProjectionMatrix(); if (pho?.o) return pho.fit();
  const top = tall ? 134 : flat ? 12 : 24, bot = tall ? 158 : flat ? 72 : 104, side = tall ? 2 : 30;
  const box = [-1 + (2 * side) / w, 1 - (2 * side) / w, -1 + (2 * bot) / h, 1 - (2 * top) / h];
  const pts = [[-2.9, 0, 9.1], [2.9, 0, 9.1], [-2.95, 0, 0.3], [4.0, 0.9, -2.2], [-3.7, 1.6, -3], ...(flat ? [] : [[-1.8, 4.2, -10.4], [3.4, 5.4, -11.6], [0.5, 7.9, -11.6]])].map((p) => new THREE.Vector3(...p));
  view.t.set(0, 0, 0); view.d = 40; huongNhin(0);
  for (let i = 0; i < 24; i++) {
    cam.position.copy(view.t).addScaledVector(DIR, view.d); cam.lookAt(view.t); cam.updateMatrixWorld();
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const p of pts) { v.copy(p).project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
    const s = Math.max((x1 - x0) / (box[1] - box[0]), (y1 - y0) / (box[3] - box[2])), hh = view.d * Math.tan((cam.fov * Math.PI) / 360);
    view.t.addScaledVector(RIGHT, ((x0 + x1 - box[0] - box[1]) / 2) * hh * cam.aspect).addScaledVector(FWD, (((y0 + y1 - box[2] - box[3]) / 2) * hh) / Math.sin(PITCH)); view.d *= lerp(1, s, 0.8);
  }
  /* điện thoại dọc: đẩy trại sang phải để góc trái của ruộng không nằm dưới nút đồng hồ, quét từ mép luống sẽ không bấm nhầm */
  if (tall) { cam.position.copy(view.t).addScaledVector(DIR, view.d); cam.lookAt(view.t); cam.updateMatrixWorld(); const X = (q) => ((v.set(...q).project(cam).x + 1) / 2) * w, thieu = Math.min(82 - X([-2.9, 0, 9.1]), w + 18 - X([4.0, 0.9, -2.2])); if (thieu > 0) view.t.addScaledVector(RIGHT, -(thieu / w) * 2 * view.d * Math.tan((cam.fov * Math.PI) / 360) * cam.aspect); }
  huongNhin(view.goc); khepNhin(); cam.position.copy(view.t).add(view.pan).addScaledVector(DIR, view.d / view.zoom); cam.lookAt(v.copy(view.t).add(view.pan)); cam.updateMatrixWorld();
}
let ratio = 2;
const nhip = new Nhip({ doi: (b) => vaoBac(b), luu: !/[?&]dung=/.test(location.search), may: { nhan: navigator.hardwareConcurrency, nho: navigator.deviceMemory, cham: matchMedia('(pointer:coarse)').matches, chip: tenChip() } });
function tenChip() { const g = gl.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); return e ? String(g.getParameter(e.UNMASKED_RENDERER_WEBGL)) : ''; }
const shake = { v: 0 };
let ganNhin = true;
function placeCam(dt, now) {
  const g = view.film || dang || dua.on || ngua || nguaDich ? 0 : view.gocDich; view.goc += (g - view.goc) * (1 - Math.exp(-dt * (calm ? 60 : 9))); if (Math.abs(g - view.goc) < 0.0008) view.goc = g; huongNhin(view.goc);
  let d = view.d / view.zoom, t = v.copy(view.t).add(view.pan);
  if (!view.film && !dang && !ngua && !nguaDich) d = Math.min(d, dMaxMep(t.x, t.z, view.goc));
  if (view.film) {
    const f = view.film; f.t += dt; const k = ease.io(clamp(Math.min(f.t / 0.9, (f.dur - f.t) / 0.9))); if (f.tu) { const q = ease.io(clamp(f.t / 1.5)); d = lerp(f.tu.d, f.d * f.gan, q); t.lerpVectors(f.tu.t, f.at, q); if (f.dur < 1e8) { d = lerp(view.d / view.zoom, d, k); t.lerp(tmpT.copy(view.t).add(view.pan), 1 - k); } } else { t.lerp(f.at, k); d = lerp(d, f.d, k); } f.now = { t: t.clone(), d }; if (f.t >= f.dur) view.film = null;
  }
  shake.v = Math.max(0, shake.v - dt * 3.2);
  cam.position.copy(t).addScaledVector(DIR, d); if (!calm) cam.position.addScaledVector(RIGHT, Math.sin(now * 61) * shake.v * 0.05).y += Math.sin(now * 47) * shake.v * 0.05;
  { const diem = (innerHeight * gl.getPixelRatio()) / (d * 0.4252); if (diem > 118 * (ganNhin ? 0.94 : 1)) { if (!ganNhin) nhinGan((ganNhin = true)); } else if (ganNhin) nhinGan((ganNhin = false)); } // một đơn vị đất hiện ra bao nhiêu điểm ảnh: ít thì bỏ những mặt quá nhỏ
  loVien(cam, Math.abs(g - view.goc) > 0.004);
  ngua += (nguaDich - ngua) * (1 - Math.exp(-dt * 2.6)); if (Math.abs(nguaDich - ngua) < 0.002) ngua = nguaDich;
  { const k = ngua ? ease.io(clamp(ngua)) : 0, doc = innerHeight > innerWidth, F = lerp(FOV0, doc ? 44 : 38, k); if (Math.abs(cam.fov - F) > 0.001) { cam.fov = F; cam.updateProjectionMatrix(); } /* lùi ra và mở ống kính: thấy trọn căn nhà, cả nhà đứng dưới sân, nửa trên là trời cho pháo */ if (k) { const lui = doc ? 26 : 24.5, day = Math.atan(Math.tan((doc ? 44 : 38) * Math.PI / 360) * (dang ? 0.84 : 1)) - Math.atan(6 / (lui - 5.1)); /* mép dưới khung dừng ở bờ suối, trước chuồng bò; có dải đen thì trừ dải đen */ cam.position.lerp(tmpT.set(SPOT.nha.x + (doc ? 1.2 : 1.9), 6, SPOT.nha.z + lui), k); t.lerp(tmpT.set(SPOT.nha.x + (doc ? 1.0 : 1.7), 6 + (lui + 3) * Math.tan(day), SPOT.nha.z - 3), k); } }
  cam.lookAt(t.clone()); cam.updateMatrixWorld(); troiDem.update(dt, smooth(0.35, 0.8, ngua), cam);
  scene.fog.near = Math.max(50, d + 9); scene.fog.far = scene.fog.near + 75; // sương bám theo khoảng cách máy quay, màn hình dọc không bị nhạt
  U.uInk.value = clamp((0.66 * 2 * d * Math.tan(0.2094)) / (innerHeight * Math.min(gl.getPixelRatio(), 2)), 0.005, 0.03); // viền mảnh, chừng gần một điểm ảnh, để đồ vật và nhân vật cùng một nét
}
const FOV0 = cam.fov, tmpT = new THREE.Vector3(); let ngua = 0, nguaDich = 0; // máy quay ngẩng lên trời, dùng cho pháo hoa
/** Máy quay cho cảnh kể chuyện: lướt từ chỗ đang đứng tới (x, y, z) rồi giữ ở đó tới khi có lệnh khác. */
const quay = (x, y, z, d, doc) => { const m = innerHeight > innerWidth, o = m && doc, f = view.film; view.film = { at: new THREE.Vector3(o?.x ?? x, o?.y ?? y, o?.z ?? z), d: o?.d ?? d, gan: m ? 1.18 : 0.92, dur: 1e9, t: 0, tu: f?.now ?? { t: view.t.clone().add(view.pan), d: view.d / view.zoom } }; };
/** Đưa máy quay lướt về một chỗ đứng mà không khoá tay người chơi: chạm hay lăn chuột là thôi ngay. */
let lan = null; const luotVe = (x, z, zoom) => { if (view.film || calm) { lan = null; view.pan.set(x, 0, z); view.zoom = zoom; khepNhin(); return; } lan = { t: 0, tu: [view.pan.x, view.pan.z, view.zoom], toi: [x, z, zoom] }; };
function luot(dt) { if (!lan) return; if (view.film || dang || pho?.o) { lan = null; return; } lan.t += dt; const k = ease.io(clamp(lan.t / 0.5)), [x, z, m] = lan.tu.map((a, i) => (k >= 1 ? lan.toi[i] : lerp(a, lan.toi[i], k))); view.pan.set(x, 0, z); view.zoom = m; if (k >= 1) { lan = null; khepNhin(); } }
for (const e of ['pointerdown', 'wheel']) canvas.addEventListener(e, () => { lan = null; }, { passive: true, capture: true });
const thaMay = () => { const f = view.film; if (f?.tu) { f.dur = f.t + 0.9; } };
const film = (at, d, dur) => { view.film = { at, d, dur, t: 0 }; };
const toScreen = (x, y, z) => { v.set(x, y, z).project(cam); return [((v.x + 1) / 2) * innerWidth, ((1 - v.y) / 2) * innerHeight]; };
const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
function ground(px, py, y = 0) { ray.setFromCamera({ x: (px / innerWidth) * 2 - 1, y: 1 - (py / innerHeight) * 2 }, cam); plane.constant = -y; return ray.ray.intersectPlane(plane, hit) ? [hit.x, hit.z] : [99, 99]; }

/* ---------- giao diện ---------- */
const pic = (k, alt = '') => `<img src="${icon[k]}" alt="${alt}">`;
const WX = {
  nang: '<circle cx="22" cy="22" r="6.5" fill="#f39a1f"/><g stroke="#f39a1f" stroke-width="2.6" stroke-linecap="round"><path d="M22 10v2M22 32v2M10 22h2M32 22h2M13.6 13.6l1.4 1.4M29 29l1.4 1.4M30.4 13.6 29 15M15 29l-1.4 1.4"/></g>',
  mua: '<path style="fill:#6b8fa6" d="M15 24a5 5 0 0 1 .7-9.9 7 7 0 0 1 13.3 1.8A4.2 4.2 0 0 1 28.600 24Z"/><g stroke="#3fa9dc" stroke-width="2.6" stroke-linecap="round"><path d="M17 28l-1 4M23 28l-1 4M29 28l-1 4"/></g>',
  suong: '<g stroke="#5a9ec2" stroke-width="2.6" stroke-linecap="round"><path d="M22 12v20M13.300 17l17.400 10M30.700 17 13.300 27"/></g><circle cx="22" cy="22" r="3" fill="#5a9ec2"/>',
  trang: '<path style="fill:#5f6fb4" d="M27.500 27.400A8.600 8.600 0 0 1 19 13.300a9.200 9.200 0 1 0 10.900 13.300 8.800 8.800 0 0 1-2.400.8Z"/><g fill="#f2b63c"><circle cx="28.500" cy="16" r="1.900"/><circle cx="32" cy="22.500" r="1.200"/></g>',
  tuyet: '<g fill="#7ea6c9"><circle cx="16" cy="16" r="3"/><circle cx="28" cy="19" r="3"/><circle cx="19" cy="27" r="3"/><circle cx="30" cy="30" r="2.200"/></g>',
};
let seed = 'lua', hintT = 0;
let khoi = []; // khung của mọi khối giao diện đang hiện, để bong bóng không đè lên
function hint(text, sec = 3.2) { const h = $('#hint'); h.textContent = text; h.classList.add('on'); hintT = sec; datKhung(); }
/** Thẻ đơn cao thêm một dòng thì lời nhắc lùi xuống, khay hạt cao thêm thì hai cột nút nhích lên: đo lại mỗi khi một trong ba khối đổi cỡ. */
function datKhung() {
  const o = $('#order').getBoundingClientRect(), h = $('#hint'), b = $('#hud'); if (!o.width) return; const f = $('footer').getBoundingClientRect(), g = $('#goods').offsetHeight ? $('#goods').getBoundingClientRect().top : f.top;
  b.style.setProperty('--duoi', `${Math.ceil(o.bottom)}px`); { const c = $('#cotPhai').getBoundingClientRect(); if (c.width) b.style.setProperty('--phai', `${Math.ceil(innerWidth - c.left)}px`); } b.style.setProperty('--chan', `${Math.ceil(f.bottom - Math.min(f.top, g))}px`); khoi = ['#order', '#date', '#xu', '#caiDat', '#goods', '#tray', ...(h.classList.contains('on') ? ['#hint'] : [])].map((k) => $(k)).concat(...document.querySelectorAll('nav button:not([hidden])')).map((e) => e.getBoundingClientRect()).filter((r) => r.width);
}
{ const ro = new ResizeObserver(datKhung); for (const k of ['#order', '#hint', 'footer', '#goods']) ro.observe($(k)); }
const seedNote = (c) => (R.hopMua(R.seasonOf(S), c) ? ['love', 'Đúng mùa'] : R.seasonFactor(R.seasonOf(S), c) <= 0.5 ? ['', 'Lớn chậm'] : ['', 'Trái mùa']);
const TEN = { molly: 'Bác Molly', arthur: 'Bác Arthur', ron: 'Ron', ginny: 'Ginny', fred: 'Fred', george: 'George', percy: 'Percy', charlie: 'Charlie', bill: 'Bill', harry: 'Harry', hermione: 'Hermione', luna: 'Luna', hagrid: 'Bác Hagrid', fleur: 'Fleur', neville: 'Neville' }, VIEC = { mua: 'Gọi mưa', den: 'Đặt đèn', lun: 'Ném thần lùn', gat: 'Gặt luống', xay: 'Bày thêm món', tuyet: 'Quét đống tuyết', bay: 'Bày món ra sân', chup: 'Chụp ảnh quanh trại', khuay: 'Khuấy vạc', nau: 'Nấu món trong bếp', nhuom: 'Nhuộm len', dong: 'Đóng đồ giỡn', rong: 'Cho bé rồng ăn' };
const hinhViec = (k) => (k === 'den' ? pic('x-den') : k === 'xay' || k === 'bay' ? pic('x-ghe') : k === 'tuyet' ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9.500 3.500 12 6l2.500-2.500M9.500 20.500 12 18l2.500 2.500" fill="none" stroke="#4f9fd0" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>' : k === 'chup' ? pic(icon['x-mayanh'] ? 'x-mayanh' : 'arthur') : k === 'khuay' ? pic(icon['x-vac'] ? 'x-vac' : 'keo') : k === 'gat' ? pic('lua') : k === 'nau' || k === 'nhuom' ? hinhBang(k === 'nau' ? 'banhmut' : 'lennhuom') : k === 'dong' ? pic('x-gx_den') : k === 'rong' ? '<img src="assets/thula/rong-dung.webp" alt="" style="object-fit:contain">' : k === 'lun' ? '<img src="assets/lun-chay.webp" alt="" style="object-fit:contain">' : DUA);
/** Dòng việc tay của giỏ hội hay chặng cưới: [việc, số lần], đã làm mấy lần. */
const viecRow = ([k, n], co) => `<span class="need ${co >= n ? 'ok' : ''}">${hinhViec(k)}${VIEC[k]} ${co}/${n}</span>`;
/** gon: dòng ngắn trên thẻ đơn, chỉ có hình. Trong bảng thì món còn thiếu là một nút, chạm vào được dẫn tới chỗ làm ra nó. */
const needRow = (o, gon) => (o.viec ? `<span class="need ${S.viec >= o.viec[1] ? 'ok' : ''}">${hinhViec(o.viec[0])}${VIEC[o.viec[0]]} ${Math.min(S.viec, o.viec[1])}/${o.viec[1]}</span>` : Object.entries(o.need).map(([k, n]) => { const du = S.bag[k] >= n, nut = !gon && !du && R.coMon(S, k); return `<${nut ? `button type="button" data-chi="${k}" aria-label="${Math.min(S.bag[k], n)} trên ${n} ${R.GOODS[k]}, chỉ cho tôi chỗ làm"` : 'span'} class="need ${du ? 'ok' : ''}">${pic(k, gon ? R.GOODS[k] : '')}${Math.min(S.bag[k], n)}/${n}${gon ? '' : ` ${R.GOODS[k]}`}</${nut ? 'button' : 'span'}>`; }).join(''));
const DUA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.200 21.300 2.700 19.800 13.600 8.900l1.500 1.500Z"/><path d="m17.500 2 1.100 3.400L22 6.500l-3.400 1.100-1.100 3.400-1.100-3.400L13 6.500l3.400-1.100ZM7.500 3l.7 2.100 2.100.7-2.100.7-.7 2.100-.7-2.100-2.100-.7 2.100-.7ZM19.500 14l.6 1.900 1.900.6-1.900.6-.6 1.900-.6-1.900-1.900-.6 1.900-.6Z"/></svg>';
let drawn = '', capVe = null, gioTrai = null, hangCo = null, kyHat = '', thuTuHat = []; const choGio = {}, anhGiong = {};
const soGio = (c) => Math.max(0, (S.bag[c] ?? 0) - (gioTrai === S ? choGio[c] ?? 0 : 0));
const capMep = (e) => { if (!e) return; const d = (e.id !== 'tray' || (e.classList.contains('dai') && getComputedStyle(e).overflowX !== 'visible')) && e.scrollWidth - e.clientWidth > 8; e.classList.toggle('moTrai', d && e.scrollLeft > 2); e.classList.toggle('moPhai', d && e.scrollLeft + e.clientWidth < e.scrollWidth - 2); };
for (const k of ['#tray', '#khay']) { const e = $(k); e.addEventListener('scroll', () => capMep(e), { passive: true }); new ResizeObserver(() => capMep(e)).observe(e); new MutationObserver(() => capMep(e)).observe(e, { childList: true }); }
let cungVe = '';
function drawHud() {
  if (khach) return;
  if (gioTrai !== S) { gioTrai = S; for (const k in choGio) delete choGio[k]; hangCo = null; }
  const dtHat = innerWidth < 760 || innerHeight <= 520, se = R.seasonOf(S), key = JSON.stringify([nightAt(S.t) > 0.75, !!sleepTo || R.nguDuoc(S), S.dem?.keo, S.day, S.weather, S.next, S.xu, S.bag, S.story, S.viec, S.order.need, S.cho, S.sang, S.nang, S.hoi, seed, S.mo, S.phep, S.kim, S.cuoi, S.giua, S.noi, S.dem?.don, K.capMo(S), S.co, !!S.that, mang?.tt, luuHong, S.lai?.chon, dtHat]);
  { const a = `${(113.1 * (S.that ? R.phanNgay(gioNay()) : S.t)).toFixed(1)} 113.1`; if (a !== cungVe) $('#arc').setAttribute('stroke-dasharray', cungVe = a); }
  const cap = K.moRong(S) ? K.capCua(S) : null, chon = coQuaNgay(S), sang = cap && (Object.keys(K.DAT_MO).some((k) => K.moDuoc(S, k)) || Object.keys(K.LON).some((k) => K.xayDuoc(S, k))), kc = cap && `${cap.cap},${Math.floor((cap.co / cap.can) * 60)},${sang},${choNhan()},${chon},${homNay(S) ? soXong(S) : ''}`;
  if (kc !== capVe) { capVe = kc; $('#trai').hidden = !cap || !soMo(); if (cap) { $('#trai i').innerHTML = huyCap(cap.cap, cap.co / cap.can); const q = choNhan(); $('#trai').classList.toggle('goi', !!sang && !q && !chon); $('#trai').classList.toggle('qua', q || chon); const hn = homNay(S), xn = hn ? soXong(S) : 0; $('#trai span').textContent = q ? 'Có quà' : chon ? 'Chọn quà' : hn && xn < hn.L.length ? `Việc ${xn}/${hn.L.length}` : 'Sổ trại'; $('#trai').setAttribute('aria-label', q ? `Nhận quà lên cấp ${cap.cap}` : chon ? 'Chọn quà hôm nay' : `Sổ trại, cấp ${cap.cap}${hn ? `, hôm nay xong ${xn} trên ${hn.L.length} việc` : ''}`); } }
  if (key === drawn) return; drawn = key;
  $('#wx').innerHTML = WX[S.weather === 'nang' && nightAt(S.t) > 0.75 ? 'trang' : S.weather]; $('#dayText').textContent = `Ngày ${S.day}, mùa ${se.vi}`; $('#nextText').textContent = mang?.tt === 'mat' ? 'Mất mạng, chưa lưu' : luuHong || `Mai: ${R.WEATHER[S.next].vi}`; $('#date').classList.toggle('mat', mang?.tt === 'mat' || !!luuHong); $('#date').classList.toggle('coHoi', R.duGio(S)); $('#sleep').hidden = !!S.that; $('#sleep').classList.toggle('het', !sleepTo && !R.nguDuoc(S)); $('#xuText').textContent = S.xu < 1e6 ? S.xu.toLocaleString('vi-VN') : `${(Math.floor(S.xu / 1e4) / 100).toLocaleString('vi-VN')} tr`;
  $('#needs').innerHTML = needRow(S.order, true); $('#who').textContent = `${TEN[S.order.who ?? 'molly']} ${S.order.viec ? 'nhờ' : 'cần'}`; $('#face').src = icon[S.order.who ?? 'molly'];
  { if (!khach && NC.moNoi(S)) save(); const m = khach ? null : NC.mucTieu(S), e = $('#truyen'); e.hidden = !m; if (m) { e.innerHTML = `<b>${m.chu}</b><i>${m.phu}</i>`; e.classList.toggle('goi', !!m.goi); } }
  const ready = R.ready(S); $('#order').classList.toggle('ready', ready); $('#give').textContent = ready ? 'Giao' : 'Xem'; folk.vui = S.stage < 1 ? 'ngu' : ready ? 'xong' : 'nau';
  $('#dua').hidden = !S.phep.hoc; $('#dua').classList.toggle('het', !R.canRain(S)); $('#dua').classList.toggle('goi', S.order.viec?.[0] === 'mua'); $('#xay').hidden = $('#cuaHang').hidden = !S.mo; $('#xay').classList.toggle('goi', ['den', 'xay'].includes(S.order.viec?.[0]) || KY.some((k) => S.co[k])); { const L = Object.values(B4.kimDu(S)); $('#kimSo').textContent = `${L.filter((v) => v === R.O_NHA).length}/${L.length}`; } $('#kimVe').innerHTML = veKim();
  const cay = Object.keys(R.CROPS).filter((c) => R.coMon(S, c)), hatMoi = cay.filter((c) => (R.MO[c] || R.MO_KHU[c]) && !(S.dem?.[c] > 0)) /* hạt vừa mở mà chưa gặt lần nào */, kh = `${S === gioTrai}|${cay.join(',')}|${dtHat ? 1 : 0}`;
  /* mỗi hạt một chỗ cố định, đổi mùa cũng không dời, để tay quen chỗ; hạt mới mở nằm cuối dãy và dãy tự cuộn tới đó */ const xepLai = kh !== kyHat; if (xepLai) { kyHat = kh; thuTuHat = [cay[0], 'phan', ...cay.slice(1)]; /* điện thoại và máy tính cùng một thứ tự */ }
  const tray = $('#tray'), cuonHat = tray.scrollLeft; tray.classList.toggle('dai', cay.length > 3); tray.innerHTML = thuTuHat.map((c) => {
    const [cls, note] = c === 'phan' ? ['', 'Bón đất'] : seedNote(c), n = soGio(c), giong = c !== 'phan' && S.lai?.chon?.[c], la = giong && L5.daCo(S, giong) ? giong : null, hinh = la && anhGiong[la] ? `<img src="${anhGiong[la]}" alt="">` : pic(c);
    if (la && !anhGiong[la]) void hinhGiong(la, icon[c]).then((u) => { anhGiong[la] = u; const im = $(`#tray [data-seed="${c}"] img`); if (im && S.lai?.chon?.[c] === la) im.src = u; }).catch(() => 0);
    return `<button class="seed" data-seed="${c}" aria-pressed="${seed === c}">${hinh}<b>${c === 'phan' ? 'Phân bò' : R.CROPS[c].vi}</b><small class="${cls}">${note}</small>${hatMoi.includes(c) ? '<em class="hatMoi">Mới</em>' : ''}<i class="${n ? '' : 'zero'}">${n}</i></button>`;
  }).join(''); tray.scrollLeft = xepLai ? (hatMoi.length ? 9999 : 0) : cuonHat; capMep(tray);
  const hang = Object.keys(R.GOODS).filter((k) => !R.CROPS[k] && k !== 'phan' && R.coMon(S, k)), dau = !hangCo, GH = $('#goods'); hangCo ??= new Set();
  for (const e of [...GH.children]) if (!hang.includes(e.dataset.good)) e.remove();
  hang.forEach((k, idx) => { const n = S.bag[k] ?? 0; let e = GH.querySelector(`[data-good="${k}"]`); if (!e) { e = document.createElement('span'); e.className = 'good zero'; e.dataset.good = k; e.innerHTML = `${pic(k, R.GOODS[k])}0`; e.onanimationend = () => e.classList.remove('moi'); GH.append(e); } if (GH.children[idx] !== e) GH.insertBefore(e, GH.children[idx] ?? null); if (e.lastChild.data !== String(n)) e.lastChild.data = String(n); if (n > 0) { if (!dau && !hangCo.has(k)) e.classList.add('moi'); e.classList.remove('zero'); hangCo.add(k); } else { e.classList.remove('moi'); e.classList.add('zero'); hangCo.delete(k); } });
}
const dangNum = [];
function num(px, py, text, sub = '') {
  const now = performance.now(); let x0 = clamp(px, 70, innerWidth - 70);
  const gop = dangNum.find((o) => !o.tan && now - o.t < 500 && o.text === text && o.sub === sub);
  if (gop) {
    gop.n += 1; gop.t = now; gop.chu.data = `${text} ×${gop.n}`;
    if (gop.anim) { gop.anim.onfinish = null; gop.anim.cancel(); }
    gop.anim = gop.e.animate([{ transform: `translate(${gop.x}px,${gop.y - 34}px) translate(-50%,-50%) scale(1.22)`, opacity: 1 }, { transform: `translate(${gop.x}px,${gop.y - 46}px) translate(-50%,-50%) scale(1)`, opacity: 1, offset: 0.72 }, { transform: `translate(${gop.x}px,${gop.y - 80}px) translate(-50%,-50%) scale(.95)`, opacity: 0 }], { duration: 1350, easing: 'ease-out', fill: 'both' });
    gop.anim.onfinish = () => gop.xoa(); return;
  }
  while (dangNum.filter((o) => !o.tan).length >= 6) {
    const cu = dangNum.find((o) => !o.tan); if (!cu) break; cu.tan = true;
    const op = getComputedStyle(cu.e).opacity || '1'; cu.e.animate([{ opacity: op }, { opacity: 0 }], { duration: 180, easing: 'ease-out', fill: 'forwards' }).onfinish = () => cu.xoa();
  }
  const e = document.createElement('div'), chu = document.createTextNode(text); e.className = 'num'; e.append(chu);
  if (sub) { const s = document.createElement('small'); s.textContent = sub; e.append(s); } $('#hud').append(e);
  const h = e.offsetHeight || (sub ? 52 : 30), w2 = (e.offsetWidth || 120) / 2 + 8, vua = (v) => (innerWidth > 2 * w2 ? clamp(v, w2, innerWidth - w2) : innerWidth / 2); x0 = vua(x0);
  /* chữ trước còn hiện (chưa tới 1,4 giây) mà chữ sau rơi gần đó thì xếp thành cột, kể cả lúc máy chậm làm chữ sau tới trễ */
  let cot = null; for (let i = dangNum.length - 1; i >= 0; i--) { const o = dangNum[i]; if (!o.tan && now - o.cuoi < 1400 && Math.abs(x0 - o.x) < 130 && (Math.abs(py - o.y0) < 100 || Math.abs(py - o.yCu) < 100)) { cot = o.goc; break; } }
  let x = x0, y = py, tre = 0;
  if (cot && !cot.tan) {
    x = vua(cot.x); const buoc = sub || cot.subCu ? Math.max(34, Math.ceil((cot.hCu + h) / 2) + 4) : 34;
    y = Math.min(innerHeight - 36, cot.yCu + buoc); cot.batDau = Math.max(now, cot.batDau) + 120; tre = cot.batDau - now;
    cot.yCu = y; cot.hCu = h; cot.subCu = !!sub; cot.cuoi = now;
  }
  { /* nút đồng hồ ở mép màn hình: chữ nổi (nở tới 1,15 lần, bay lên chừng 80 điểm) dạt sang bên cạnh, không đè lên nút */ const r = $('#kimBtn').getBoundingClientRect(), n = w2 * 1.15; if (r.width && x - n < r.right && x + n > r.left && y - 80 - h * 0.6 < r.bottom && y + h * 0.6 > r.top) x = vua(r.left + r.right < innerWidth ? r.right + n : r.left - n); }
  const muc = { e, chu, text, sub, n: 1, t: now, cuoi: now, x, y0: py, y, yCu: y, hCu: h, subCu: !!sub, batDau: now + tre, tan: false, anim: null, goc: null, xoa() { if (this.anim) { this.anim.onfinish = null; this.anim.cancel(); } this.e.remove(); const k = dangNum.indexOf(this); if (k >= 0) dangNum.splice(k, 1); } };
  muc.goc = cot && !cot.tan ? cot : muc; dangNum.push(muc);
  muc.anim = e.animate([{ transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(.4)`, opacity: 0 }, { transform: `translate(${x}px,${y - 34}px) translate(-50%,-50%) scale(1.15)`, opacity: 1, offset: 0.2 }, { transform: `translate(${x}px,${y - 46}px) translate(-50%,-50%) scale(1)`, opacity: 1, offset: 0.75 }, { transform: `translate(${x}px,${y - 80}px) translate(-50%,-50%) scale(.95)`, opacity: 0 }], { duration: 1500, delay: tre, easing: 'ease-out', fill: 'both' });
  muc.anim.onfinish = () => muc.xoa();
}
function fly(k, px, py, sel, n = 1, then) {
  let el = $(sel); if (!el) { for (let i = 0; i < n; i++) then?.(i === n - 1); return; } if (!el.offsetWidth) el = $('#tray'); const b = el.getBoundingClientRect(), tx = b.left + b.width / 2, ty = b.top + b.height / 2;
  for (let i = 0; i < n; i++) {
    const e = document.createElement('img'); e.src = icon[k]; e.className = 'fly'; $('#hud').append(e); const a = Math.random() * 6.3, r = 26 + Math.random() * 30, mx = px + Math.cos(a) * r, my = py + Math.sin(a) * r - 26; let xong = false;
    const ket = () => { if (xong) return; xong = true; e.remove(); snd.pop(); $(sel)?.animate([{ scale: '1' }, { scale: '1.14' }, { scale: '1' }], 180); then?.(i === n - 1); };
    const h = e.animate([{ transform: `translate(${px}px,${py}px) scale(.5)` }, { transform: `translate(${mx}px,${my}px) scale(1.15)`, offset: 0.36, easing: 'cubic-bezier(.6,0,.9,.6)' }, { transform: `translate(${tx}px,${ty}px) scale(.7)` }], { duration: 640 + i * 85, easing: 'ease-out', fill: 'forwards' }); h.onfinish = h.oncancel = ket;
  }
}
/* bong bóng chỉ hiện ở chỗ đang có việc */
const pins = {};
/** Ghim đi theo người. Người đi ngang ruộng thì ghim không được nằm trên luống. */
const PIN_NGUOI = /^(Trò|Hội mùa|Chuyện nhà|Bác Hagrid mở|Cày thêm)/; let neLuong = false, luongO = [], boCham = false; // neLuong: ghim đang xếp phải tránh hẳn mặt luống. luongO: bốn góc từng luống trên màn hình. boCham: cú chạm này đã trao cho ruộng hoặc thần lùn, ghim không nhận
/* Quét bắt đầu ngay trên bong bóng thì vẫn là quét ruộng hay kéo bản đồ. Chỉ chạm gọn mới là bấm bong bóng. */
{ let q = null; const trao = () => { const [pointerId, clientX, clientY, pointerType, button] = q; q = null; canvas.dispatchEvent(new PointerEvent('pointerdown', { pointerId, clientX, clientY, pointerType, button, isPrimary: true, bubbles: true })); };
  addEventListener('pointerdown', (e) => { if (!e.isTrusted) return; if (q && e.pointerId !== q[0]) trao(); boCham = false; if (!e.target.closest?.('#pins')) return; q = [e.pointerId, e.clientX, e.clientY, e.pointerType, e.button]; boCham = !khach && (trungLun(e.clientX, e.clientY, 4) || (PIN_NGUOI.test(e.target.closest('.pin')?.getAttribute('aria-label') ?? '') && field.at(...ground(e.clientX, e.clientY, 0.15)) >= 0)); if (boCham || touch.size || e.button === 2) trao(); }, true);
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => { q = null; }); addEventListener('pointermove', (e) => { if (q && e.pointerId === q[0] && Math.hypot(e.clientX - q[1], e.clientY - q[2]) >= 10) trao(); }); }
let theT = 0, soMep = 0, mepMoi = 0; // số bong bóng nép mép trong khung hình này, và trong đó bao nhiêu là lời mời
const O_LUONG = [-0.95, 0, 0.95].flatMap((a) => [-0.95, 0, 0.95].map((b) => [a, b])); // chín điểm trong một luống, để bong bóng né cả mặt luống chứ không chỉ né tâm
let viecO = []; // tâm chuồng gà, bò, lò, vạc và mặt các luống trên màn hình: bong bóng mời chơi và kể chuyện phải né, để không che chỗ làm việc
const matNguoi = []; // khuôn mặt mọi người trên màn hình: [giữa, đỉnh đầu, nửa bề ngang, chiều cao]. Bong bóng không được đè lên mặt ai
function doMat() { matNguoi.length = 0; for (const p of folk.all) if (p.on && p.s.visible) { const [x, y] = toScreen(...folk.dau(p.ten)); if (x < -40 || x > innerWidth + 40 || y < -40 || y > innerHeight + 40) continue; const [, c] = toScreen(p.x, groundY(p.x, p.z), p.z), h = Math.abs(c - y) * folk.mat(p.ten); matNguoi.push([x, y, h * 0.52, h]); } }
const cho2 = []; // chỗ các bong bóng đã chiếm trong khung hình này: [tâm x, tâm y, nửa ngang, nửa cao]
const THU_DAY = [0, 6, -6, 11, -11, 17, -17, 22, -22].flatMap((dx) => [0, -6, -12, -18, -24, -30].map((dy) => [dx, dy])).sort((a, b) => a[0] * a[0] + a[1] * a[1] - b[0] * b[0] - b[1] * b[1]);
const THU_NHO = [0, 4, -4, 9, -9, 14, -14];
/** Dấu đứng ở luống i có nhìn thấy trọn không: trong khung hình và không bị nút nào che. */
const dauTrong = (i) => { const f = field.plots[i], [a, b] = toScreen(f.x, 1.15, f.z - 0.15); return a > 26 && a < innerWidth - 26 && b > 60 && b < innerHeight - 26 && !khoi.some((r) => a + 24 > r.left && a - 24 < r.right && b + 24 > r.top && b - 24 < r.bottom); };
let taoKy = '';
/** Cây táo chín để chỉ cho người chơi: ưu tiên cây đang nằm trong khung hình. */
function cayGan() { let best = null, bd = 1e9; for (const o of S.do) if (R.cayChin(S, o)) { const [cx, cz] = R.center(R.ITEMS.cay, o), [x, y] = toScreen(cx, 2.5, cz), ngoai = Math.max(0, 40 - x, x - innerWidth + 40, 230 - y, y - innerHeight + 210), d = ngoai * 9 + Math.hypot(x - innerWidth / 2, y - innerHeight / 2) * 0.1; if (d < bd) { bd = d; best = o; } } return best; }
const trongMan = (a, b, d) => (d === 'nho' ? a >= 22 && a <= innerWidth - 22 && b >= 45 && b <= innerHeight - 8 : d === 'ngoai' ? a >= 40 && a <= innerWidth - 40 && b >= 74 && b <= innerHeight - 20 : a >= 32 && a <= innerWidth - 32 && b >= 64 && b <= innerHeight - 10);
const deGiao = (a, b, d) => (d === 'nho' ? khoi.some((r) => a + 22 > r.left && a - 22 < r.right && b + 2 > r.top && b - 45 < r.bottom) : khoi.some((r) => a + 29 > r.left && a - 29 < r.right && b + 3 > r.top && b - 61 < r.bottom));
const deViec = (a, b, d) => (d === 'nho' ? viecO.some(([m, n]) => Math.abs(m - a) < 26 && n > b - 49 && n < b + 4) : viecO.some(([m, n]) => Math.abs(m - a) < 34 && n > b - 66 && n < b + 6));
/** Ghim cỡ d đặt ở (a, b) có đè lên mặt luống nào không. */
function deLuong(a, b, d) {
  const w = d === 'nho' ? 19 : 29, l = a - w, r = a + w, t = b - (d === 'nho' ? 41 : 61), u = b - (d === 'nho' ? 1 : 0), G = [[l, t], [r, t], [r, u], [l, u]];
  return luongO.some((q) => !(q.every((o) => o[0] < l) || q.every((o) => o[0] > r) || q.every((o) => o[1] < t) || q.every((o) => o[1] > u) || q.some((o, i) => { const [m, n] = q[(i + 1) % 4], ben = (x, y) => (m - o[0]) * (y - o[1]) - (n - o[1]) * (x - o[0]), k = Math.sign(ben(...q[(i + 2) % 4])); return G.every((g) => ben(...g) * k < 0); })));
}
function sach(a, b, d) {
  if (!trongMan(a, b, d) || deGiao(a, b, d) || (neLuong && deLuong(a, b, d))) return false;
  const nho = d === 'nho', cy = nho ? b - 20.5 : b - 30.5, rw = nho ? 19 : d === 'ngoai' ? 33 : 29, rh = nho ? 21 : d === 'ngoai' ? 31.5 : 30.5;
  if (cho2.some(([mx, my, mw, mh]) => Math.abs(mx - a) < mw + rw && Math.abs(my - cy) < mh + rh)) return false;
  return nho ? !matNguoi.some(([m, n, w, h]) => Math.abs(m - a) < 17 + w && n + h > b - 40 && n + 5 < b - 6) : !matNguoi.some(([m, n, w, h]) => Math.abs(m - a) < 28 + w && n + h > b - 60 && n + 5 < b - 8);
}
function timDay(gx, gy, kViec, e) {
  if (!e.hidden && e.dang === 'day' && Math.abs(e.dx) <= 22 && e.dy <= 0 && e.dy >= -30 && sach(gx + e.dx, gy + e.dy, 'day') && (!kViec || !deViec(gx + e.dx, gy + e.dy, 'day'))) return [gx + e.dx, gy + e.dy, e.dx, e.dy];
  for (let i = 0; i < THU_DAY.length; i++) { const [dx, dy] = THU_DAY[i], X = gx + dx, Y = gy + dy; if (sach(X, Y, 'day') && (!kViec || !deViec(X, Y, 'day'))) return [X, Y, dx, dy]; }
  return null;
}
function timNho(gx, gy, kViec, e) {
  if (!e.hidden && e.dang === 'nho' && Math.abs(e.dx) <= 14 && e.dy === 0 && sach(gx + e.dx, gy, 'nho') && (!kViec || !deViec(gx + e.dx, gy, 'nho'))) return [gx + e.dx, gy, e.dx, 0];
  for (let i = 0; i < THU_NHO.length; i++) { const dx = THU_NHO[i], X = gx + dx; if (sach(X, gy, 'nho') && (!kViec || !deViec(X, gy, 'nho'))) return [X, gy, dx, 0]; }
  return null;
}
/** Tìm chỗ nép mép (hoặc ngay rìa khối giao diện đang đè lên chủ) cho bong bóng hạng 0. */
function choMep(x0, y0, mep, e, moi) {
  const tx = mep ? clamp(x0, 44, innerWidth - 44) : x0, ty = mep ? clamp(y0, 92, innerHeight - 52) : y0;
  for (let lan = 0; lan < (moi ? 1 : 2); lan++) { // lời mời không có chỗ trống thì thôi, không che chỗ làm việc
    if (!e.hidden && e.dang === 'ngoai' && Math.hypot(e.dx, e.dy) <= (mep ? 300 : 330) && sach(tx + e.dx, ty + e.dy, 'ngoai') && (lan || !deViec(tx + e.dx, ty + e.dy, 'ngoai'))) return [tx + e.dx, ty + e.dy, e.dx, e.dy];
    if (mep) { const doc = tx <= 46 || tx >= innerWidth - 46; for (let r = 0; r <= 300; r += 9) for (let s = 0; s < (r ? 2 : 1); s++) { const d = s ? -r : r, X = doc ? tx : tx + d, Y = doc ? ty + d : ty; if (Y >= 90 && Y <= innerHeight - 48 && sach(X, Y, 'ngoai') && (lan || !deViec(X, Y, 'ngoai'))) return [X, Y, X - tx, Y - ty]; } }
    for (let r = 12; r <= 330; r += 14) for (let i = 0; i < 16; i++) { const a = Math.ceil(i / 2) * (i % 2 ? 1 : -1) * (6.2832 / 16) - 1.5708, X = tx + Math.cos(a) * r, Y = ty + Math.sin(a) * r; if (sach(X, Y, 'ngoai') && (lan || !deViec(X, Y, 'ngoai'))) return [X, Y, X - tx, Y - ty]; }
  }
  return null;
}
/** Mũi tên của bong bóng nép mép: góc chỉ về chủ, --k là khoảng từ tâm ra tới viền bo góc theo góc đó, để mũi tên luôn mọc ra từ bong bóng. */
function muiTen(e, dx, dy) {
  if (!e.rong && !e.classList.contains('nho') && e.offsetWidth >= 56) e.rong = e.offsetWidth;
  const g = Math.atan2(dy, dx), c = Math.abs(Math.cos(g)), s = Math.abs(Math.sin(g)), w = (e.rong || 56) / 2, h = 26, r = 18; let k = Math.min(w / (c || 1e-6), h / (s || 1e-6));
  if (k * c > w - r && k * s > h - r) { const m = c * (w - r) + s * (h - r); k = m + Math.sqrt(Math.max(0, m * m - (w - r) ** 2 - (h - r) ** 2 + r * r)); }
  e.style.setProperty('--h', `${g.toFixed(2)}rad`); e.style.setProperty('--k', `${k.toFixed(1)}px`);
}
/** Mỗi khung hình các nơi gọi pin() để xin hiện bong bóng; xongPin() chọn ra mấy cái đáng làm nhất. Tin quan trọng (thư, giống mới, cân xong) đứng đầu, rồi tới thứ nhặt được ngay và đơn giao được, lời mời đứng sau. */
const xinPin = []; let pinCho = []; /* việc đang chờ mà chưa có chỗ hiện bong bóng: nằm ở thẻ Hôm nay của Sổ trại */ const hangPin = (n) => (/^(Thư|Giống|Bác Hagrid|Quán Ba)/.test(n) ? -1 : /^Kim/.test(n) ? -0.9 /* việc của truyện */ : /^Chuyện ở nhà/.test(n) ? -0.8 /* cả trò chỉ có ba lần */ : /^Cày/.test(n) ? 1.2 /* nằm đó tới khi bấm, nên đứng sau việc thu hoạch và việc có hẹn */ : /^(Lấy|Nhặt|Hái|Xén|Đơn chờ|Thả cá|Quét bụi|Xua dê)/.test(n) ? 0 : /^Chuyện/.test(n) ? 0.5 /* chuyện trong ngày đứng trước mọi lời mời */ : /^Làng/.test(n) ? -0.5 /* mỗi tuần một lần, xem rồi thì thôi */ : /^(Hội|Có bạn|Xe hàng|Trận)/.test(n) ? 1 : 2), NHIEU_PIN = 3, nhieuMep = () => (innerWidth < 760 || innerHeight < 500 ? 2 : 3), dungYen = (n) => /^(Xe hàng|Trận|Mở|Sửa|Bới|Vòng)/.test(n) /* lời mời của đồ vật, không phải của người đang đi lại */, hetMep = (h) => soMep >= nhieuMep() || (h > 0 && mepMoi > (h <= 1 ? 1 : 0)) /* việc mỗi tuần một lần thì hai cái cùng nép được */; // thư, giống mới, bác Hagrid không bao giờ bị giấu; lời mời của người ở ngoài khung thì mỗi lúc chỉ một cái, khi mép còn trống
function pin(name, on, ...a) { xinPin.push([name, !!on && !khach && !pho?.o && !viecDat.dangHat, ...a]); /* nấm đang hát thì bong bóng lui hết, kẻo che mất cây phải chạm */ }
/** Chọn những bong bóng được hiện. Lời mời của truyện nằm lại tới khi được bấm, nên khi có việc đang đợi thì chúng chỉ được hai chỗ, chỗ còn lại để lấy bánh, lấy sữa. */
function chonPin(L) { const xep = L.map((p, i) => [hangPin(p[0]) * 100 + i, p]).sort((a, b) => a[0] - b[0]), moi = xep.filter((p) => p[0] < 0), viec = xep.filter((p) => p[0] >= 0); return [...moi.slice(0, viec.length ? NHIEU_PIN - 1 : NHIEU_PIN), ...viec].slice(0, NHIEU_PIN).map((p) => p[1]); }
function xongPin() {
  { const n = CO_LUONG / 2; luongO = field.plots.slice(0, S.plots.length).map((f) => [[-n, -n], [n, -n], [n, n], [-n, n]].map(([a, b]) => toScreen(f.x + a, 0.15, f.z + b))).filter((q) => q.some(([x, y]) => x > -60 && y > -60 && x < innerWidth + 60 && y < innerHeight + 90)); }
  soMep = mepMoi = 0; const co = chonPin(xinPin.filter((p) => p[1]));
  for (const p of co) vePin(p[0], true, p[2], p[3], p[4]);
  for (const p of xinPin) if (!co.includes(p)) vePin(p[0], false, p[2], p[3], p[4]);
  pinCho = xinPin.filter((p) => p[1] && !co.includes(p)); xinPin.length = 0;
}
/** Ẩn hay hiện, chỉ đụng vào trang khi thật sự đổi: những chỗ này chạy mỗi khung hình. */
const an = (e, v) => { if (e.hidden !== v) e.hidden = v; };
function vePin(name, on, pos, html, act) {
  let e = pins[name]; if (!e) { e = pins[name] = document.createElement('button'); e.className = 'pin'; e.hidden = true; e.setAttribute('aria-label', name); e.o = [0, 0, 0, 0]; e.dang = ''; e.doiT = -9; e.dx = 0; e.dy = 0; $('#pins').append(e); }
  const show = on && !view.film && !dang && !mayAnh.on && !xay.on && !$('#sheet').open; if (!show) { an(e, true); return; }
  const [x0, y0] = toScreen(...pos), hang = hangPin(name), giu = !e.hidden && clock - e.doiT < 0.6, dem = giu && e.dang === 'ngoai' ? 18 : 0;
  const ngoaiMan = x0 < 6 + dem || x0 > innerWidth - 6 - dem || y0 < 62 + dem || y0 > innerHeight - 24 - dem;
  let dangMoi = '', chon = null; neLuong = PIN_NGUOI.test(name); let datRa = false;
  if (neLuong) { // người đang đi ngang ruộng thì ghim tạm ẩn; đứng hẳn lại sát ruộng thì ghim dạt ra ngoài khung ruộng
    if (!e.p0 || Math.hypot(pos[0] - e.p0[0], pos[2] - e.p0[2]) > 0.15 /* đứng nghiêng ngó thì đầu cũng xê dịch chút ít */) { e.diT = clock; e.p0 = pos; } const tren = !ngoaiMan && deLuong(x0, y0, 'nho'); if (tren) e.luongT = clock; if (clock - e.diT < 0.5 && clock - (e.luongT ?? -9) < 0.4) { an(e, true); return; } datRa = tren && !mepMoi;
  }
  if (ngoaiMan) {
    if (e.hidden && !(e.xinT > clock - 0.5)) e.choT = clock; e.xinT = clock; const tinh = dungYen(name);
    if (hetMep(hang) || (hang > 0 && !tinh && x0 > 0 && x0 < innerWidth && y0 > -20 && y0 < innerHeight)) { an(e, true); return; } // đầu chạm mép mà thân còn trong khung: bong bóng nép mép sẽ che đúng mặt người đó
    chon = choMep(x0, y0, true, e, hang > 0 && !(tinh && hang <= 1 && clock - e.choT > 3)) /* xe hàng, trận đấu: đợi ba giây mà mép vẫn kín thì được đứng sát chỗ làm việc */; if (!chon) { an(e, true); return; }
    dangMoi = 'ngoai'; soMep++; mepMoi += hang > 0;
  } else {
    for (let kViec = 1; kViec >= 0 && !chon; kViec--) {
      if (giu && e.dang === 'nho') { chon = timNho(x0, y0, kViec, e); if (chon) dangMoi = 'nho'; }
      if (!chon) { chon = kViec || hang <= 0 ? timDay(x0, y0, kViec, e) : null; /* lời mời của người đứng sát luống: chỉ dùng cỡ nhỏ ngay trên đầu họ */ if (chon) dangMoi = 'day'; else { chon = timNho(x0, y0, kViec, e); if (chon) dangMoi = 'nho'; } }
    }
    if (!chon) {
      const duoiGiao = !THU_NHO.some((dx) => trongMan(x0 + dx, y0, 'nho') && !deGiao(x0 + dx, y0, 'nho'));
      if ((!datRa && (!duoiGiao || hang > 0)) || hetMep(hang)) { an(e, true); return; } // lời mời của người đang nằm sau thanh giao diện thì đợi họ hiện ra
      chon = choMep(x0, y0, false, e, datRa); if (!chon) { an(e, true); return; }
      dangMoi = 'ngoai'; soMep++; mepMoi += hang > 0;
    }
  }
  const [x, y, dx, dy] = chon, o = e.o, lat = e.classList, vuaHien = e.hidden;
  o[0] = x; o[1] = dangMoi === 'nho' ? y - 20.5 : y - 30.5; o[2] = dangMoi === 'nho' ? 19 : dangMoi === 'ngoai' ? 33 : 29; o[3] = dangMoi === 'nho' ? 21 : dangMoi === 'ngoai' ? 31.5 : 30.5; cho2.push(o);
  e.dx = dx; e.dy = dy; if (e.h !== html) { e.innerHTML = e.h = html; e.rong = 0; } e.onclick = (v) => { if (!boCham || !v.detail) act(); };
  lat.toggle('nho', dangMoi === 'nho'); lat.toggle('ngoai', dangMoi === 'ngoai');
  if (vuaHien || e.dang !== dangMoi) { e.dang = dangMoi; e.doiT = clock; }
  e.style.translate = `${x}px ${y}px`; // dùng translate, không dùng transform: lúc nảy to nhỏ thì chỗ đứng không bị kéo theo
  if (vuaHien) { e.hidden = false; e.animate([{ scale: '.3' }, { scale: '1.12' }, { scale: '1' }], 260); }
  if (dangMoi === 'ngoai') muiTen(e, x0 - x, y0 - y + 34);
  else if (dangMoi === 'day') { if (!e.rong && e.offsetWidth >= 56) e.rong = e.offsetWidth; const w = Math.max(0, (e.rong || 56) / 2 - 18); e.style.setProperty('--lech', `${clamp(x0 - x, -w, w).toFixed(1)}px`); }
}
const sheet = $('#sheet');
function open(html, wire) { $('#sheetBody').innerHTML = `<button class="x" aria-label="Đóng">×</button>${html}`; $('#sheetBody .x').onclick = () => sheet.close(); wire?.($('#sheetBody')); if (!sheet.open) { sheet.showModal(); snd.giay(); } demMo($('#sheetBody h2')?.textContent.replace(/\d+/g, '').trim().slice(0, 24) || 'bảng'); sheet.scrollTop = 0; }
sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); const n = e.target.closest?.('[data-chi]'); if (n) { snd.start(); snd.pop(); chiDuong(n.dataset.chi); } });
/** Món của truyện không có chỗ đứng vì sân kín: nằm trong khay Xây, nhắc một lần mỗi lượt mở trại. */
const CAU_KHAY = { vac: 'Sân hết chỗ, cái vạc nằm trong khay Xây. Dọn một chỗ trống rồi đặt nhé.', chuongcuu: 'Sân hết chỗ, bãi cừu nằm trong khay Xây. Dọn một chỗ trống rồi đặt nhé.', que: 'Sân hết chỗ, ghế đan nằm trong khay Xây. Dọn một chỗ trống rồi đặt nhé.' }, daNhacKhay = new Set();
function nhacKhay() { const k = Object.keys(CAU_KHAY).find((q) => R.stock(S, q) > 0 && !daNhacKhay.has(q)); if (!k || !san || dang || khach || view.film || sheet.open || xay.on || hintT > 0) return; daNhacKhay.add(k); hint(CAU_KHAY[k], 7); }
/** Dẫn người chơi tới chỗ làm ra món k: hạt thì cầm sẵn trên tay, món nấu thì mở lò, còn lại đưa máy quay tới con vật hay cái cây. */
function chiDuong(k) {
  if (BEP.laMon(k) || BEP.laNl(k)) { void hogBang.moBep(k); return; }
  const o = R.RECIPES[k] && (R.RECIPES[k].o ?? 'oven'), cat = k === 'len' ? 'chuongcuu' : o; if (CAU_KHAY[cat] && R.stock(S, cat) > 0) { sheet.close(); xay.open(); hint(CAU_KHAY[cat], 6); return; }
  if (o && (o !== 'vac' || S.do.some((q) => q.k === 'vac'))) { openOven(o); const d = $('#sheetBody').querySelector(`[data-k="${k}"]`)?.closest('.row'); if (d) { d.scrollIntoView({ block: 'nearest' }); d.classList.add('vuaGiao'); } return; }
  sheet.close(); const T = R.GOODS[k];
  if (R.CROPS[k]) {
    const chin = S.plots.findIndex((p) => p.crop === k && p.g >= 1), lon = S.plots.findIndex((p) => p.crop === k), trong = S.plots.findIndex((p) => !p.crop), i = chin >= 0 ? chin : trong >= 0 ? trong : lon, f = field.plots[i]; if (chin < 0 && trong >= 0 && seed !== k) { $(`#tray [data-seed="${k}"]`)?.click(); $(`#tray [data-seed="${k}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center' }); }
    if (f && !luongTrong(i)) nhinToi(f.x, f.z); hint(chin >= 0 ? `Có ${T} chín sẵn rồi, quét ngang luống để gặt.` : trong >= 0 ? `Đã cầm hạt ${R.CROPS[k].vi.toLowerCase()} trên tay. Quét qua đất trống để gieo.` : lon >= 0 ? `${R.CROPS[k].vi} đang lớn, ${conCay(lon)}.${chuGiup('luong', lon)}` : `Luống nào cũng đang bận. Gặt xong thì gieo ${R.CROPS[k].vi.toLowerCase()} nhé.`, 5); return;
  }
  const cay = k === 'tao' ? cayGan() ?? S.do.find((q) => q.k === 'cay') : null, chuong = S.do.find((q) => q.k === 'chuongcuu'), C = { sua: [cow.pos.x, cow.pos.z, 'Cho bò Cúc ăn đậu, lát sau chạm vào là vắt được sữa.'], trung: [SPOT.ga.x, SPOT.ga.z, 'Rải lúa mì cho gà Dậu và hai cô bạn, trứng đẻ ngay trong chuồng.'], tao: cay ? [...R.center(R.ITEMS.cay, cay), R.cayChin(S, cay) ? 'Táo chín rồi, chạm vào cây để hái.' : 'Táo chưa chín. Cây nào đỏ quả thì chạm vào để hái.'] : [0, 0, 'Trồng một cây táo trong khay Xây trước đã nhé.'], len: chuong ? [...R.center(R.ITEMS.chuongcuu, chuong), 'Cho cừu Ba Dư ăn lúa mì, lông dày rồi thì xén.'] : null }[k];
  if (!C) { hint(`Kho đang thiếu ${T}.`, 3); return; } nhinToi(C[0], C[1]); hint(C[2], 5);
}

/** Chỗ đứng trong trại của một việc đang chạy, để treo thẻ giờ và để đưa máy quay tới. */
function choViec(v) {
  if (v.noi === 'luong') { const f = field.plots[v.i]; return f ? [f.x, 0.25, f.z] : null; } if (v.noi === 'bo') return [cow.pos.x, 1.7, cow.pos.z]; if (v.noi === 'ga') return [SPOT.ga.x, 1.6, SPOT.ga.z]; if (v.noi === 'cuu') return datMoi.tamCuu();
  if (v.noi === 'tao') { const o = S.do.find((q) => q.k === 'cay' && !R.cayChin(S, q)) ?? S.do.find((q) => q.k === 'cay'), c = o && R.center(R.ITEMS.cay, o); return c ? [c[0], 2.2, c[1]] : null; } if (v.noi === 'tho') { const c = datMoi.xayO; return c ? [c[0], 2.4, c[1]] : null; } const c = SPOT[v.noi]; return c ? [c.x, v.noi === 'oven' ? 1.6 : 1.5, c.z] : null;
}
const demGio = new DemGio({ get S() { return () => S; }, pic, cho: choViec, toi: (v) => { const c = choViec(v); if (c) nhinToi(c[0], c[2], 1.15); }, open, sheet, snd, gio: () => gioNay() });

/* ---------- Cúp Nhà ---------- */
let cupNay = null, cupLuc = -1e9, vuT = 2;
/** Lấy bảng tổng: từ máy chủ HPVN, hoặc bảng máy dựng ở bản thử. */
async function layCup(moi) {
  if (!moi && cupNay && clock - cupLuc < 60) return cupNay; cupLuc = clock; const dau = !cupNay, c = mang ? await mang.cup() : cupThu(S, gioNay()); if (!c) return cupNay; cupNay = c; bangCup.g.cup = c; if (!nghiTro) cup3.diem(c.tong, c.nhat, dau, c.khoa, c.dau); return c;
}
const cupHong = () => null;
const bangCup = new BangCup({ get S() { return S; }, open, sheet, snd, gio: gioNay, luu: save, cup: null, lay: layCup, bang: (id) => (mang ? mang.bang(id) : Promise.resolve(bangThu(S, id, S.nha ?? 'Gryffindor', gioNay()))), moi: (id) => { snd.start(); tro.moi(id); }, phao: () => { for (let i = 0; i < 6; i++) setTimeout(() => G.phao(i), i * 260); } });
const choCup = () => { const o = S.do.find((q) => q.k === 'cupnha'); return o ? R.center(R.ITEMS.cupnha, o) : null; };
function xemCup() { snd.start(); const p = choCup(); if (p && !calm && !view.film) { quay(p[0], 1.0, p[1] + 0.4, view.d * 0.36); sheet.addEventListener('close', thaMay, { once: true }); } layCup().catch(cupHong); bangCup.mo(); }
/** Giá đồng hồ cát hiện ra giữa sân, dùng trong cảnh cuối chương một. */
async function dungGia() { await taiBo('kyniem'); R.dungCup(S); bay(); const p = choCup(); if (!p) return; quay(p[0], 0.9, p[1] + 0.6, 17); await doi(0.7); snd.phep(); bits.burst(p[0], 0.9, p[1], 60, ['#ff5b4a', '#ffd35a', '#5b9cff', '#3fd98a', '#fff1d6'], { up: 3.4, out: 2.6, size: 0.05, life: 1.5, g: 4 }); cup3.n.fill(0); await layCup(true).catch(cupHong); await doi(2.6); }
/** Mỗi giây một lần: việc nhà nông thành mốc vụ mùa, hết tuần thì trao cúp. */
let mocCho = null; // mốc vụ mùa vừa đạt, chờ về trại mới báo
function viecCup(dt) {
  if ((vuT -= dt) > 0) return; vuT = 1; const g0 = gopNha(S, gioNay()).tong, n = tinhVu(S, gioNay()); if (!choCup()) return;
  if (n) { mocCho = { them: (mocCho?.them ?? 0) + gopNha(S, gioNay()).tong - g0, g0: mocCho?.g0 ?? g0 }; save(); layCup(true).catch(cupHong); }
  if (mocCho && oTrai()) { const { them, g0 } = mocCho; mocCho = null; hint(`Mốc vụ mùa ${S.vu.moc}! ${them > 0 ? `Thêm ${them} điểm cho ${NHA[cupNay?.nha]?.vi ?? 'Nhà bạn'}.` : g0 >= TRAN ? `Bạn đã góp đủ ${TRAN.toLocaleString('vi-VN')} điểm tuần này.` : `Tuần này đã đủ ${HAN} mốc tính điểm.`}`, 4.5); snd.win(); const [a, b] = toScreen(...((p) => [p[0], 1.2, p[1]])(choCup())); num(a, b, `Mốc ${S.vu.moc}`, 'vụ mùa'); }
  if (clock - cupLuc > (cupNay ? 300 : 20)) layCup(true).catch(cupHong); if (!oTrai() || dang || sheet.open || xay.on || dua.on || view.film || act.kind || vang || !cupNay || cupNay.pha === 'nghi') return;
  const le = traoCup(S, cupNay.nhat, gioNay()); if (le) { save(); drawn = ''; const p = choCup(); quay(p[0], 1.1, p[1] + 0.4, view.d * 0.4); sheet.addEventListener('close', thaMay, { once: true }); bangCup.le(cupNay, le.qua); }
}

/** Mùa đông mà thiếu đồ trồng không được: bác Hagrid mở hầm cho mượn. */
const cauHam = () => { const h = R.hangHam(S); return h ? `Trời lạnh nên cây lớn lâu lắm. Bác Hagrid còn ${Object.entries(h).map(([k, n]) => `${n} ${R.CROPS[k].unit}`).join(' với ')} để dành trong hầm.` : ''; };
/** Thẻ lời ở đầu bảng: dính trên cùng một lúc cho kịp đọc rồi thôi dính. Chạm vào thì cất luôn. */
function henThe(e, sec = 3.5) {
  if (!e) return; e.onclick = () => { e.onclick = null; e.classList.add('tan'); setTimeout(() => e.remove(), calm ? 0 : 180); };
  setTimeout(() => { if (!e.isConnected || !e.onclick) return; if (sheet.scrollTop < 6) { e.classList.add('yen'); return; } e.classList.add('tan'); setTimeout(() => { if (e.onclick) { e.classList.add('yen'); e.classList.remove('tan'); } }, calm ? 0 : 260); }, sec * 1000);
}
/** Báo tin: bảng đang mở thì tin nằm ngay trong bảng, vì chữ nhắc ở ngoài bị bảng che. ai: người nói. mung: rắc giấy màu. */
function bao(chu, sec = 4, { ai = null, mung = false } = {}) {
  if (!sheet.open) { hint(ai && /^\p{Ll}/u.test(chu) ? `${TEN[ai]} ${chu}` : chu, sec); return; } /* ngoài bảng không có tên người nói đứng trước, nên câu bắt đầu bằng chữ thường thì thêm tên vào */ const B = $('#sheetBody'); B.querySelector('.camOn')?.remove(); const e = document.createElement('div'); e.className = 'camOn'; e.setAttribute('role', 'status'); e.innerHTML = `${ai ? pic(ai, TEN[ai]) : ''}<p>${ai ? `<b>${TEN[ai]}</b> ` : ''}</p>`; e.lastChild.append(chu); B.querySelector('.x').after(e);
  if (mung && !calm) { const g = document.createElement('span'); g.className = 'giay'; g.innerHTML = Array.from({ length: 18 }, (_, i) => `<i style="--x:${Math.round(Math.random() * 200 - 100)}px;--y:${-30 - Math.round(Math.random() * 60)}px;--q:${Math.round(Math.random() * 540)}deg;left:${12 + i * 4.4}%"></i>`).join(''); e.append(g); setTimeout(() => g.remove(), 1500); } henThe(e, sec);
}
function nhayDong(sel) { const d = sel && $('#sheetBody')?.querySelector(sel); if (d) { d.classList.remove('vuaGiao'); void d.offsetWidth; d.classList.add('vuaGiao'); } }
/** Đang thiếu sữa cho các đơn, tính cả sữa để nướng bánh và nấu kẹo, mà đủ tiền sửa máng cỏ cho Cúc thì nên mách. */
function nenMang() {
  const g = R.giaNang(S, 'bo'); if (S.stage < 1 || g === null || S.xu < g) return false;
  const can = [S.order, ...(S.cho ?? [])].reduce((n, o) => n + Object.entries(o?.need ?? {}).reduce((m, [k, q]) => m + (k === 'sua' ? q : R.RECIPES[k]?.need.sua ? R.RECIPES[k].need.sua * Math.max(0, q - (S.bag[k] ?? 0) - R.trongLo(S, k)) : 0), 0), 0);
  return can > S.bag.sua + (S.cow.milk ? 1 + R.bac(S, 'bo') : 0);
}
const theMang = () => (nenMang() ? `<button class="row" data-mang>${pic('sua')}<span><b>Hay thiếu sữa?</b><small>Sửa máng cỏ cho Cúc, mỗi lần vắt được ${2 + R.bac(S, 'bo')} bình. Giá ${R.giaNang(S, 'bo').toLocaleString('vi-VN')} Sickle.</small></span><i class="nhan">Xem</i></button>` : '');
function theHam() { const h = R.hangHam(S); if (!h) return ''; return `<div class="row" data-dong="ham">${pic('hagrid', 'Bác Hagrid')}<span><b>Bác Hagrid mở hầm</b><small>Trời lạnh thế này cây lớn lâu lắm. Bác còn ${Object.entries(h).map(([k, n]) => `${n} ${R.CROPS[k].unit}`).join(' với ')} để dành, cháu lấy mà dùng.</small></span><button class="go" data-ham>Nhận</button></div>`; }
/** Mở bảng đơn rồi đưa đúng dòng vừa bấm vào giữa bảng và nháy sáng, khỏi phải cuộn tìm. */
function moDongDon(dong) { snd.start(); openOrder(); const sel = `[data-dong="${dong}"]`; $('#sheetBody').querySelector(sel)?.scrollIntoView({ block: 'center' }); setTimeout(() => nhayDong(sel), 260); }
function openOrder(vua) {
  const o = S.order, ok = R.ready(S), who = o.who ?? 'molly', phanPhu = !R.duSang(S, 'lon') && !R.duSang(S, 'qua') && S.cho?.some((_, i) => R.duCho(S, i)) ? `${donKhac()}${donSang()}` : `${donSang()}${donKhac()}`;
  const veLai = (dong) => { const y = sheet.scrollTop; openOrder(dong); sheet.scrollTop = y; };
  const cam = vuaGiao ? `<div class="camOn" role="status">${pic(vuaGiao[0], TEN[vuaGiao[0]])}<p><b>${TEN[vuaGiao[0]]}</b> ${vuaGiao[1]}</p></div>` : ''; vuaGiao = null;
  open(`${cam}<div class="speaker">${pic(who, TEN[who])}<div><h2>${TEN[who]}${theMam(o)}${theTim(o)}</h2><p>${loiDon(o)}</p></div></div><div class="row" data-dong="chinh"><span style="display:flex;flex-wrap:wrap;gap:6px 16px">${needRow(o)}${nhuDep(o)}${choLau(o)}</span></div>${!S.than && T5.kemDep(S, o) ? `<p class="nhoDep">Kèm thêm món có trái tim thì ${TEN[who].replace(/^Bác/, 'bác')} vui, thân rồi sẽ kể chuyện riêng. Tiền vẫn như cũ.</p>` : ''}<button class="go wide" ${ok || o.viec ? '' : 'disabled'}>${ok ? `Giao hàng, nhận ${R.tien(S, o)} Sickle` : o.viec ? (o.viec[0] === 'lun' ? 'Chỉ chỗ thần lùn' : 'Làm luôn') : `Chưa đủ hàng (trả ${R.tien(S, o)} Sickle)`}</button>${ok ? nutDep(o, -1, 'wide') : ''}${!ok && R.doiDuoc(S, -1) ? '<button class="plain" data-doi="-1">Đổi đơn khác</button>' : ''}${R.cuNghi(S) && !o.id ? `<p class="nhoDep">${LOI_CU_NGHI()}</p>` : ''}${R.dangGiup(S) && !ok ? `<p class="nhoDep">${S.story < R.CHUONG2 ? 'Người nhà về tới đâu xúm vào giúp tới đó: cây, sữa, trứng với món cho việc này chỉ vài phút là xong.' : 'Cả nhà lén giúp một tay: cây với món cho việc này chỉ vài phút là xong.'}</p>` : ''}${theHam()}${theMang()}${phanPhu}${R.nangMo(S) ? '<button class="row" id="suaSang"><span><b>Sửa sang Hang Sóc</b><small>Lò gạch, mương nước, chuồng cú và ba thứ nữa</small></span><i class="nhan">Xem</i></button>' : ''}`, (b) => { henThe(b.querySelector('.camOn')); if (vua) nhayDong(`[data-dong="${vua}"]`); const mg = b.querySelector('[data-mang]'); if (mg) mg.onclick = () => moSua('bo'); const ham = b.querySelector('[data-ham]'); if (ham) ham.onclick = () => { const h = R.xinHam(S); if (!h) return; snd.win(); drawn = ''; save(); veLai('chinh'); bao(`cho cháu ${Object.entries(h).map(([k, n]) => `${n} ${R.CROPS[k].unit}`).join(' với ')}. Lấy mà dùng!`, 4, { ai: 'hagrid' }); }; b.querySelectorAll('[data-cho]').forEach((x) => { x.onclick = () => { const i = +x.dataset.cho; giaoDon(i); veLai(`cho-${i}`); }; }); b.querySelectorAll('[data-dep]').forEach((x) => { x.onclick = () => { const i = +x.dataset.dep, r = giaoDep(i); if (!r) return snd.no(); if (r.moc !== null) return keThan(r); veLai(i < 0 ? 'chinh' : `cho-${i}`); }; }); b.querySelectorAll('[data-sang]').forEach((x) => { x.onclick = () => { const k = x.dataset.sang; if (k === 'qua') { sheet.close(); giaoLon(k); return; } giaoLon(k); veLai('sang'); }; }); b.querySelectorAll('[data-doi]').forEach((x) => { x.onclick = () => { if (!R.doiDon(S, +x.dataset.doi)) return; snd.pop(); owl.fly(); drawn = ''; save(); veLai(+x.dataset.doi < 0 ? 'chinh' : `cho-${+x.dataset.doi}`); const c = R.conDoi(S); bao(c ? `Cú mang đơn khác tới. Hôm nay còn đổi được ${c} lần.` : 'Cú mệt rồi, mai mới đổi đơn được tiếp.', 3.5); }; }); const ss = b.querySelector('#suaSang'); if (ss) ss.onclick = () => moSua(); b.querySelector('.go').onclick = () => { if (ok && !o.id) { give(); veLai('chinh'); return; } sheet.close(); if (ok) give(); else if (o.viec[0] === 'mua') moPhep(); else if (o.viec[0] === 'lun') chiLun(); else if (o.viec[0] === 'gat') hint('Luống nào chín cũng tính. Lúa mì là nhanh nhất.', 5); else xay.open(); }; });
}
/** Dãy ô của lò, vạc, ghế đan: mẻ đã xong, mẻ đang làm, mẻ xếp sẵn, ô còn trống. */
function dayLo(o) {
  const n = R.choLo(S, o); if (n < 2) return ''; const m = S[o], L = [...R.daXong(S, o).map((k) => [k, 'xong', 'đã xong']), ...(m.kind ? [[m.kind, 'nay', 'đang làm']] : []), ...(m.cho ?? []).map(([k]) => [k, '', 'xếp sẵn'])];
  return `<ol class="lo" aria-label="Các mẻ đang giữ">${Array.from({ length: n }, (_, i) => (L[i] ? `<li class="${L[i][1]}">${pic(L[i][0], `${R.RECIPES[L[i][0]].vi} ${L[i][2]}`)}</li>` : '<li class="trong"></li>')).join('')}</ol>`;
}
/** Lời báo giờ của một nơi đang làm. lam: đang nướng, đang nấu. */
const gioLo = (o, lam) => { const m = S[o], n = m.cho?.length ?? 0; return `${lam} ${R.RECIPES[m.kind].vi.toLowerCase()}, còn ${gioRo(R.conLo(S, o))}.${R.meGiup(S, o)[0] ? ` Cả nhà đang giúp (thường ${gioRo(R.meGiup(S, o)[0])}).` : ''}${n ? ` Cả ${n + 1} mẻ xong sau ${gioRo(R.conHet(S, o))}.` : R.choLo(S, o) > 1 ? ' Xếp thêm mẻ thì chúng tự nối nhau, bạn đi vắng cũng được.' : ''}`; };
const conCho = (o) => R.meLo(S, o) < R.choLo(S, o), lamThem = (o) => conCho(o) && R.choLo(S, o) > 1 && Object.entries(R.RECIPES).some(([k, r]) => (r.o ?? 'oven') === o && R.coMon(S, k) && R.has(S, r.need));
/** Vì sao giờ đang ngắn hơn thường: chỉ có chữ khi thứ đó đang được cả nhà giúp. */
const chuGiup = (noi, i) => { const n = R.thuongCho(S, noi, i); return n ? ` Cả nhà đang giúp (thường ${gioRo(n)}).` : ''; };
/** Giờ của một mẻ nếu bấm nấu bây giờ. Việc đã đủ mẻ thì mẻ nấu thêm chạy giờ thường, nói rõ để khỏi tưởng đồng hồ nhảy. */
const gioMon = (o, k) => { const n = R.thuongMon(S, k), g = gioRo(R.gioLam(S, k)), m = S[o]; return n ? `<small class="duocGiup"> Cả nhà đang giúp: ${g} (thường ${gioRo(n)})</small>` : `<small> ${R.meGiup(S, o).some((q, i) => q && (i ? m.cho[i - 1][0] : m.kind) === k) ? `Việc đã đủ mẻ, ${{ oven: 'nướng', que: 'đan' }[o] ?? 'nấu'} thêm mất ${g}` : g}</small>`; };
/** Nấu món k thì lấy mất hàng việc chính đang cần. L: [món, mấy cái]. can: chính món k là thứ việc chính còn thiếu. */
function layNau(k) {
  const m = S.order?.need ?? {}, r = R.RECIPES[k], L = Object.entries(r.need).filter(([q, n]) => m[q] && S.bag[q] - n < m[q]).map(([q, n]) => [q, Math.min(n, m[q] - S.bag[q] + n)]), lam = [...new Set(L.map(([q]) => ({ sua: 'vắt', trung: 'nhặt', tao: 'hái', len: 'xén' })[q] ?? (R.CROPS[q] ? 'trồng' : 'nấu')))].map((q) => `${q} thêm`).join(' và ');
  return L.length && R.has(S, r.need) ? { L, lam, chu: `${L.map(([q, n]) => `${n} ${R.GOODS[q]}`).join(' và ')} của việc ${TEN[S.order.who ?? 'molly'].replace(/^Bác/, 'bác')}`, can: (m[k] ?? 0) > S.bag[k] + R.trongLo(S, k) * (1 + ((r.o ?? 'oven') === 'oven' ? R.bac(S, 'lo') : 0)) } : null;
}
const nhacLay = (k) => { const y = layNau(k); return y?.can ? `<small class="luu">Dùng ${y.chu}, phải ${y.lam}.</small>` : ''; };
/** Bấm nấu: mẻ lấy hàng của việc chính để làm món khác thì hỏi lại, còn làm đúng món việc chính cần thì nấu luôn rồi nói rõ vì sao số trên đơn tụt. */
function nauMe(o, k, nau) {
  const y = layNau(k); if (!y) { nau(); return; } if (y.can) { nau(); bao(`Mẻ này dùng ${y.chu}. Nhớ ${y.lam} nhé.`, 5); return; } const lam = o === 'oven' ? 'nướng' : o === 'vac' ? 'nấu' : 'đan';
  snd.pop(); open(`<h2>Vẫn ${lam} ${R.RECIPES[k].vi.toLowerCase()}?</h2><p>Mẻ này dùng ${y.chu}. ${lam.replace(/^./, (c) => c.toUpperCase())} rồi thì phải ${y.lam}.</p><button class="go wide" id="vanNau">Vẫn ${lam}</button><button class="plain" id="thoiNau">Thôi</button>`, (b) => { b.querySelector('#thoiNau').onclick = () => openOven(o); b.querySelector('#vanNau').onclick = nau; });
}
/** Dòng "Lâu nhất" của một đơn còn thiếu hàng, chỉ ở nhịp giờ thật. */
const choLau = (o) => { const t = S.that && R.lauNhat(S, o); return !t || t.giay === Infinity ? '' : `<small class="choLau">${t.giay ? `Lâu nhất: ${R.GOODS[t.k]}, khoảng ${R.doDai(Math.ceil(t.giay / 60) * 60)}` : 'Món còn thiếu đã xong, ra lấy là đủ'}</small>`; };
/** Bảng lò, vạc, ghế đan đang mở: dòng giờ tự chạy, có mẻ xong thì cả bảng đổi theo mà giữ nguyên chỗ đang cuộn và nút đang chọn. */
let nhanBang = false, loT = 0; sheet.addEventListener('pointerdown', () => { nhanBang = true; }); for (const e of ['pointerup', 'pointercancel']) addEventListener(e, () => { nhanBang = false; }, true);
const loKy = (o) => [S[o].kind, S[o].cho?.length ?? 0, R.daXong(S, o).length].join(), loiLo = (o) => gioLo(o, o === 'que' ? 'Hai que đang tự đan' : o === 'vac' ? 'Đang nấu' : 'Đang nướng'), loiXong = (o) => `Xong rồi: ${[...new Set(R.daXong(S, o))].map((k) => R.RECIPES[k].vi.toLowerCase()).join(', ')}.`;
const nutLay = (o) => (R.daXong(S, o).length ? '<button class="go wide" data-lay>Lấy ra</button>' : ''), noiLay = (b, o) => { const e = b.querySelector('[data-lay]'); if (e) e.onclick = () => { sheet.close(); tapOven(o); }; };
function chayLo(dt) {
  if ((loT -= dt) > 0 || !sheet.open || nhanBang) return; loT = 0.25; const e = $('#sheetBody [data-lo]'), o = e?.dataset.lo; if (!o) return;
  if (e.dataset.ky === loKy(o)) { if (S[o].kind) { const t = loiLo(o); if (e.textContent !== t) e.textContent = t; } return; }
  const y = sheet.scrollTop, B = $('#sheetBody'), k = B.contains(document.activeElement) ? document.activeElement.dataset.k : null, tin = B.querySelector('.camOn'); openOven(o); if (tin) B.querySelector('.x').after(tin); if (k) B.querySelector(`[data-k="${k}"]`)?.focus({ preventScroll: true }); sheet.scrollTop = y;
}
/** Bảng lò gạch (oven) và vạc (vac): chọn mẻ, xem tay nghề từng món. */
function openOven(o = 'oven') {
  if (o === 'que') return openQue(); const V = o === 'vac', busy = S[o].kind, lam = V ? 'Nấu' : 'Nướng', at = SPOT[o];
  open(`${V && icon['x-vac'] ? `<div class="speaker vac">${pic('x-vac')}<div><h2>Vạc của Hermione</h2>` : `<h2>${V ? 'Vạc của Hermione' : 'Lò gạch'}</h2>`}<p data-lo="${o}" data-ky="${loKy(o)}">${busy ? loiLo(o) : R.daXong(S, o).length ? loiXong(o) : V ? `Khuấy ngược chiều kim đồng hồ, và đừng rời mắt.${S.khuay === K.ngayTrai(S) ? '' : ' Cho một mẻ vào là khuấy được.'}` : S.mill ? 'Có xe bay chở bột từ làng về nên nướng nhanh gấp đôi.' : 'Chọn một mẻ để nướng.'}</p>${V && icon['x-vac'] ? '</div></div>' : ''}${V && conKhuay(S) ? theKhuay(S.vac.kind) : ''}${dayLo(o)}${nutLay(o)}${Object.entries(R.RECIPES).filter(([k, r]) => (r.o ?? 'oven') === o && R.coMon(S, k)).map(([k, r]) => { const b = R.tayNghe(S, k), sau = R.TAY[b]; return `<div class="row cong">${pic(k)}<span><b>${r.vi}</b>${gioMon(o, k)}<span style="display:flex;flex-wrap:wrap;gap:2px 10px">${needRow(r)}</span>${nhacLay(k)}<span class="tay"><span class="bac">${R.TAY.map((_, q) => `<i class="${q < b ? 'on' : ''}"></i>`).join('')}</span><small>${sau ? `Còn ${sau - (S.dem?.[k] ?? 0)} mẻ lên bậc ${b + 1} (${lam.toLowerCase()} nhanh hơn ${(b + 1) * 12}%)` : `Tay nghề cao nhất (${lam.toLowerCase()} nhanh hơn 36%)`}</small></span></span><button class="go" data-k="${k}" ${conCho(o) && R.has(S, r.need) ? '' : 'disabled'}>${busy && conCho(o) && R.has(S, r.need) ? 'Xếp thêm' : lam}</button></div>`; }).join('')}${!V && !khach && BEP.bepMo(S) ? `<button class="row dt" id="veChan">${hinhBang('banhmut')}<span><b>Chạn bếp</b><small>Món hai tầng cho làng và cho quán, nấu xong cất ở đây</small></span><em>Mở</em></button>` : ''}`,
    (b) => { noiLay(b, o); const ch = b.querySelector('#veChan'); if (ch) ch.onclick = () => { snd.pop(); void hogBang.moBep(); }; const kh = b.querySelector('[data-khuay]'); if (kh) noiKhuay(kh, { nac: () => { snd.soi(); buzz(8); bits.burst(at.x - 0.1, 1, at.z + 0.1, 8, ['#c56bff', '#ff9ad8', '#ffe27a'], { up: 1.6, size: 0.035, g: 2 }); }, xong: () => xongKhuay() }); b.querySelectorAll('[data-k]').forEach((x) => { x.onclick = () => nauMe(o, x.dataset.k, () => { if (R.bake(S, x.dataset.k)) { if (lamThem(o) || (V && conKhuay(S))) { const y = sheet.scrollTop; openOven(o); sheet.scrollTop = y; } else sheet.close(); if (V) { snd.soi(); snd.phep(); } else { snd.lua(); if (S.mill) car.fly(); } bits.burst(at.x + (V ? -0.1 : 0.25), 1, at.z + (V ? 0.1 : 0.9), 16, V ? ['#c56bff', '#ff9ad8', '#ffe27a'] : ['#ffb02e', '#ff6a3c'], { up: 2, size: 0.035, g: 2 }); save(); } }); }); });
}
/** Đủ ba vòng: vạc sáng lên, Hermione nói một câu, có khi vớt được chút phấn giống lạ. */
function xongKhuay() {
  const r = khuayVac(S); if (!r) return ''; snd.win(); snd.phep(); buzz(14); drawn = ''; save(); const p = folk.by.hermione; if (p?.on) p.wave = 3; const f = r.phan; return `${LOI_KHUAY[K.ngayTrai(S) % LOI_KHUAY.length]}${f ? ` Vớt được 1 phấn ${L5.GIONG[f.id][2].toLowerCase()} (${f.n}/${f.can}).` : ''}`;
}
/** Ghế đan: que tự động của bác Molly, ba cuộn len một áo. */
function openQue() {
  const m = (S.que ??= { kind: null, p: 0, ready: null }), t = R.RECIPES.aolen, du = S.bag.len >= t.need.len;
  open(`<div class="speaker">${pic('molly', 'Bác Molly')}<div><h2>Ghế đan của bác Molly</h2><p data-lo="que" data-ky="${loKy('que')}">${m.kind ? loiLo('que') : R.daXong(S, 'que').length ? loiXong('que') : 'Đọc thần chú một lần, que tự đan tới hết áo. Bác chỉ việc ngồi uống trà.'}</p></div></div>${dayLo('que')}${nutLay('que')}<div class="row cong">${pic('aolen')}<span><b>Áo len</b><span class="need ${du ? 'ok' : ''}">${pic('len')}${Math.min(S.bag.len, t.need.len)}/${t.need.len} cuộn len</span></span><button class="go" data-dan ${du && conCho('que') ? '' : 'disabled'}>Đan</button></div>`, (b) => { noiLay(b, 'que'); b.querySelector('[data-dan]').onclick = () => nauMe('que', 'aolen', () => { if (!R.bake(S, 'aolen')) return; if (lamThem('que')) openQue(); else sheet.close(); snd.phep(); bits.burst(SPOT.que.x, 1.3, SPOT.que.z + 0.4, 30, ['#c8402e', '#ffd35a', '#fff1d6'], { up: 2.6, out: 1.6, size: 0.04, life: 1.1, g: 3 }); save(); }); });
}
function openMill() {
  open(`<div class="speaker">${pic('xe', 'Xe bay')}<div><h2>Sửa xe bay</h2><p>Chiếc Ford Anglia của bác Arthur rụng mất nửa số ốc. Bay được thì nó chở bột từ làng về, lò gạch nướng nhanh gấp đôi.</p></div></div><button class="go wide" ${S.xu >= R.MILL_COST ? '' : 'disabled'}>${S.xu >= R.MILL_COST ? `Mua phụ tùng, hết ${R.MILL_COST} Sickle` : `Cần ${R.MILL_COST} Sickle, bạn có ${S.xu}`}</button>`, (b) => { b.querySelector('.go').onclick = () => { if (!R.buildMill(S)) return; sheet.close(); film(new THREE.Vector3(SPOT.xe.x + 0.8, 1.4, SPOT.xe.z), innerHeight > innerWidth ? 26 : 20, 5); folk.by.arthur.wave = 4; setTimeout(() => { snd.big(); snd.thump(); bits.burst(SPOT.xe.x, 0.6, SPOT.xe.z, 60, ['#7fe0d6', '#ffe27a', '#ffffff'], { out: 3.4, up: 4, size: 0.06 }); }, 900); setTimeout(() => car.fly(), 2400); save(); }; });
}
/** Hội mùa: bảng năm giỏ, nằm trong phiếu mùa và mở được từ bong bóng của Luna. */
function theHoi() {
  const h = R.hoiNay(S); if (!h) return ''; const du = R.duGio(S), co = S.do.some((o) => o.k === h.mon) || R.stock(S, h.mon) > 0, veQua = (q, mon) => [...(mon && icon[`x-${mon}`] ? [`<span class="monQua">${pic(`x-${mon}`)}<b>${R.ITEMS[mon].vi}</b></span>`] : []), ...(q.giong ? [`<span class="monQua"><img data-giong="${q.giong}" src="${icon[L5.GIONG[q.giong][0]]}" alt="">+1 phấn ${L5.GIONG[q.giong][2].toLowerCase()}</span>`] : []), ...Object.entries(q.co ?? {}).map(([k, n]) => `<span class="monQua">${pic(`x-${k}`)}+${n} ${R.tenNho(k)}</span>`), ...Object.entries(q).filter(([k]) => k !== 'co' && k !== 'giong').map(([k, n]) => `<span class="monQua">${pic(k)}+${n} ${R.GOODS[k]}</span>`)].join(''), quaGio = h.het ? '' : `<div class="quaHoi"><div class="oQuaHoi"><small>${h.buoc < h.tong - 1 ? `Quà giỏ ${h.buoc + 1}` : 'Quà giỏ cuối'}</small><div>${veQua(h.qua, h.buoc === h.tong - 1 ? h.mon : null)}</div></div>${h.buoc < h.tong - 1 ? `<div class="oQuaHoi cuoi"><small>Quà giỏ cuối</small><div>${veQua(R.QUA_GIO[h.tong - 1], h.mon)}</div></div>` : ''}</div>`;
  return `<section class="hoi"><header>${icon[`x-${h.mon}`] ? pic(`x-${h.mon}`) : ''}<span><b>${h.vi}</b><small>${h.het ? 'Hội đã mở, cả làng cảm ơn bạn.' : `Giao đủ ${h.tong} giỏ để nhận ${co ? 'thêm ' : ''}${R.ITEMS[h.mon].vi.replace(/^./, (c) => c.toLowerCase())}, chỉ có ở mùa này.`}</small></span></header><ol>${h.gio.map((_, i) => `<li class="${i < h.buoc ? 'xong' : i === h.buoc ? 'nay' : ''}">${i < h.buoc ? '✓' : i + 1}</li>`).join('')}</ol>${h.het ? '' : `<div class="loiHoi">${pic('luna', 'Luna')}<p>${h.say}</p></div><span class="nhuHoi">${h.viec ? viecRow(h.viec, h.lam) : needRow({ need: h.need })}</span>${quaGio}${h.viec && !du && h.con > 0 ? `<button class="go wide" data-tay="${h.viec[0]}">Làm luôn</button>` : `<button class="go wide" data-hoi ${du ? '' : 'disabled'}>${h.con <= 0 ? 'Hôm nay đã giao, mai giao giỏ kế' : du ? (h.viec ? 'Xong việc, nhận quà' : `Giao giỏ ${h.buoc + 1}`) : 'Chưa đủ hàng'}</button>`}`}${theSap()}</section>`;
}
/** Sạp làng: chỗ gửi nông sản dư trong suốt mùa hội. Phần các đơn đang chờ đã được chừa lại. */
function theSap() {
  const h = R.sapNay(S), k = h.ke, truoc = h.moc ? R.SAP[h.moc - 1][0] : 0, L = R.thua(S).filter(([, n]) => n >= 3).slice(0, 4);
  return `<div class="sap"><b>Sạp làng</b><small>${k ? `Nông sản dư góp bao nhiêu cũng được. Thêm ${k[0] - h.n} món nữa thì làng gửi ${k[1].mon} ${R.tenNho(h.mon)}.` : `Bạn đã góp ${h.n} món, kệ nào cũng đầy. Cả làng cảm ơn bạn.`}</small>${k ? `<i class="vach" style="--k:${(((h.n - truoc) / (k[0] - truoc)) * 100).toFixed(0)}%"></i>` : ''}${L.map(([g, n]) => `<div data-dong="sap-${g}">${pic(g)}<span>Dư ${n} ${R.GOODS[g]}</span>${n > 10 ? `<button class="go nhe" data-sap="${g},${n}">Góp hết</button>` : ''}<button class="go" data-sap="${g},10">Góp ${Math.min(10, n)}</button></div>`).join('') || '<small>Kho chưa dư món nào. Phần của các đơn và giỏ hội đã được chừa lại.</small>'}</div>`;
}
/** Nút giao giỏ và nút góp sạp, dùng ở phiếu mùa và ở bảng của Luna. lai: vẽ lại đúng bảng đang mở. */
function noiHoi(b, lai) {
  const n = b.querySelector('[data-hoi]'); if (n) n.onclick = () => giaoHoi(lai); const t = b.querySelector('[data-tay]'); if (t) t.onclick = () => lamTay(t.dataset.tay); b.querySelectorAll('[data-giong]').forEach((e) => hinhGiong(e.dataset.giong, e.src).then((u) => { e.src = u; }).catch(() => 0));
  b.querySelectorAll('[data-sap]').forEach((x) => { x.onclick = () => { const [g, q] = x.dataset.sap.split(','), r = R.gopSap(S, g, +q); if (!r) return; snd.pop(); drawn = ''; save(); const y = sheet.scrollTop; lai(); sheet.scrollTop = y; nhayDong($('#sheetBody')?.querySelector(`[data-dong="sap-${g}"]`) ? `[data-dong="sap-${g}"]` : '.sap'); if (!r.qua.length) return; snd.win(); bao(`Làng gửi ${r.qua.map((e) => `${e.mon[1]} ${R.tenNho(e.mon[0])}`).join(' và ')}. Cảm ơn bạn!`, 4, { mung: true }); }; });
}
/** Luna nói một câu lúc nhận từng giỏ. */
const LOI_GIO = ['vừa buộc nơ vào giỏ, cái nơ nháy mắt lại.', 'đếm giỏ thứ hai bằng ngón chân cho đỡ mỏi tay.', 'thấy cả làng kéo ra ngửi. Quá nửa đường rồi!', 'treo giỏ này cao nhất, cho lũ Nargle khỏi với tới.'];
async function giaoHoi(lai) {
  const r = R.giaoGio(S); if (!r) return; snd.win(); const p = folk.by.luna; if (p?.on) p.wave = 4; const { co, giong, ...bag } = r.qua, L = [...Object.entries(bag).map(([k, n]) => `${n} ${R.GOODS[k]}`), ...Object.entries(co ?? {}).map(([k, n]) => `${n} ${R.tenNho(k)}`), ...(giong ? [`1 phấn ${L5.GIONG[giong][2].toLowerCase()}`] : [])].join(', '); drawn = ''; save();
  if (!r.mon) { if (lai && sheet.open) { const y = sheet.scrollTop; lai(); sheet.scrollTop = y; nhayDong(`.hoi li:nth-child(${S.hoi.buoc})`); } snd.phep(); bao(`${LOI_GIO[(S.hoi.buoc - 1) % LOI_GIO.length]} Phần của cậu: ${L}.`, 6, { ai: 'luna', mung: true }); return; } hint(`${r.vi}: nhận ${L}.`, 4);
  sheet.close();
  await taiBo(boCua(r.mon)); S.co[r.mon] -= 1; const o = R.datGan(S, r.mon, [3, 10]); if (!o) { S.co[r.mon] += 1; hint(`${R.ITEMS[r.mon].vi} nằm trong khay Xây.`, 5); save(); return; }
  save(); const [x, z] = R.center(R.ITEMS[r.mon], o); quay(x, 1.0, z, calm ? view.d : 13); await doi(calm ? 0.1 : 0.9); bay(); snd.phep(); snd.big(); for (let i = 0; i < 3; i++) bits.burst(x + (i - 1) * 0.7, 1.2 + i * 0.3, z, 50, ['#ffd35a', '#ff8a5a', '#8fe0c0', '#fff1d6', '#c58be6'], { up: 4, out: 2.6, size: 0.05, life: 1.6, g: 4 }); hint(`${R.ITEMS[r.mon].vi} đã dựng trong trại!`, 5); await doi(3.2); thaMay();
}
/** Việc tay k đang có ai chờ không: đơn, giỏ hội hôm nay, hay chặng cưới. */
const canTay = (k) => { if (S.order.viec?.[0] === k) return true; const h = R.hoiNay(S), c = B4.viecCuoi(S); return (!!h?.viec && h.con > 0 && h.viec[0] === k && h.lam < h.viec[1]) || (c?.k === k && !c.du) || (hogTay()?.[1] === k && !H5.viec5(S).du); };
/** Việc tay của chương năm làm ở trại (xếp thư thì chỉ làm ở bưu cục). */
const hogTay = () => { const v = H5.viec5(S); return v && v.k !== 'xep' ? [`g${S.hog.b}`, v.k, v.co, v.n, 'làng Hogsmeade'] : null; };
/** Đóng bảng rồi dẫn thẳng tới chỗ làm việc tay k. */
function chiLun() {
  if (!lun.running) { lun.nhanh = true; lun.come(); poof(lun.x, groundY(lun.x, lun.z), lun.z, 2); }
  lunSang = 12; lunChi = true; const [x, y] = toScreen(lun.x, 0.9, lun.z), [a, b, mx, my] = choMui(1.9, 110); if (a !== mx || b !== my /* mũi tên không đứng được ngay trên đầu nó, hoặc nó chạy vài bước là ra ngoài */ || !trongKhung(lun.x, 0.45, lun.z) || khoi.some((r) => x > r.left - 14 && x < r.right + 14 && y > r.top - 14 && y < r.bottom + 14)) nhinToi(lun.x, lun.z);
  hint('Kìa, thần lùn thò lên rồi! Chạm vào nó thật nhanh.', 5);
}
/** Còn mấy giây thần lùn chạy tới đâu lấp lánh tới đó, cho dễ thấy. */
let lunSang = 0;
/** Mũi tên chỉ trên đầu thần lùn: hiện từ lúc người chơi nhờ chỉ chỗ (lunChi) tới khi nó bị ném hay lặn, và với mọi con thò lên trong lúc truyện đang nhờ ném lùn. Nó chạy ra ngoài khung thì mũi tên nép ở mép, quay về phía nó. */
let lunChi = false; const MUI_LUN = document.createElement('div'); MUI_LUN.id = 'muiLun'; MUI_LUN.hidden = true; MUI_LUN.innerHTML = '<i></i>'; $('#hud').append(MUI_LUN);
/** Điểm trên đầu lùn, rồi chính điểm đó sau khi kẹp vào vùng vẽ được mũi tên. le: lề hai bên; con lùn mới thò lên chưa cao hẳn nên chiLun đưa sẵn chiều cao. */
const choMui = (cao = lun.cao, le = 30) => { const [a, b] = toScreen(lun.x, groundY(lun.x, lun.z) + cao + 0.25, lun.z); return [a, b, clamp(a, le, innerWidth - le), clamp(b, le > 30 ? 200 : 150, innerHeight - (le > 30 ? 230 : 170))]; };
/* Khung các nút ở hai cột bên màn hình: mũi tên không đè lên chữ của nút. Đo lại nhiều nhất hai lần mỗi giây. */
let nutBen = [], nutLuc = -1e9;
function veMuiLun() {
  if (!lun.running) lunChi = false; const co = lun.running && (lunChi || (S.order.viec?.[0] === 'lun' && !R.ready(S))) && !khach && !dang && !xay.on && !mayAnh.on && !dua.on && !sheet.open && oTrai(); if (MUI_LUN.hidden === co) MUI_LUN.hidden = !co; if (!co) return;
  if (performance.now() - nutLuc >= 500) { nutLuc = performance.now(); nutBen = [...document.querySelectorAll('#hud nav button:not([hidden])')].map((e) => e.getBoundingClientRect()).filter((r) => r.width); }
  let [a, b, x, y] = choMui(), ngoai, goc; const m = MUI_LUN.firstChild, l = m.offsetLeft, t = m.offsetTop, G = [[l, t - 12], [l + m.offsetWidth, t - 12], [l, t + m.offsetHeight], [l + m.offsetWidth, t + m.offsetHeight]]; // 12: biên độ nhún trong @keyframes muiLun
  for (let n = 0; ; n++) {
    ngoai = Math.hypot(a - x, b - y) > 24; goc = ngoai ? Math.atan2(b - y, a - x) - Math.PI / 2 : 0;
    const c = Math.cos(goc), s = Math.sin(goc), X = G.map(([u, w]) => u * c - w * s), Y = G.map(([u, w]) => u * s + w * c), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y);
    const r = n < 4 && nutBen.find((r) => x + x0 < r.right + 5.9 && x + x1 > r.left - 5.9 && y + y0 < r.bottom && y + y1 > r.top); if (!r) break;
    x = r.left + r.right > innerWidth ? r.left - 6 - x1 : r.right + 6 - x0;
  }
  MUI_LUN.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`; MUI_LUN.style.rotate = `${(goc * 57.3).toFixed(0)}deg`;
}
function lamTay(k) {
  sheet.close(); snd.start(); if (k === 'lun') chiLun(); else if (k === 'mua') moPhep(); else if (k === 'bay') xay.open(); else if (k === 'khuay') openOven('vac'); else if (k === 'chup') mayAnh.mo(); else if (k === 'nau' || k === 'nhuom') void hogBang.moBep(k === 'nhuom' ? 'lennhuom' : 'mon'); else if (k === 'dong') void hogBang.moXuong(); else if (k === 'rong') void hogBang.moRong();
  else hint({ gat: 'Luống nào chín cũng tính. Lúa mì là nhanh nhất.', tuyet: R.conTuyet(S) ? 'Kéo tay qua lại trên từng đống tuyết cho tan.' : 'Sân sạch bong rồi. Sáng mai có tuyết mới, mình quét tiếp.' }[k] ?? '', 5);
}
/** Đang làm việc tay cho ai thì báo đã được mấy lần, đủ thì nhắc quay lại nhận. */
let tayCu = {}, tayT = 0;
function soiTay() {
  if (khach) return; const h = R.hoiNay(S), c = B4.viecCuoi(S), nay = { trai: S }; if (h?.viec) nay.hoi = [`h${S.hoi.tuan}.${h.buoc}`, h.viec[0], h.lam, h.viec[1], h.vi]; if (c) nay.cuoi = [`c${S.cuoi.b}`, c.k, c.co, c.n, 'đám cưới']; nay.hog = hogTay();
  for (const id of ['hoi', 'cuoi', 'hog']) { const a = tayCu.trai === S ? tayCu[id] : null, b = nay[id]; if (!a || !b || a[0] !== b[0] || b[2] <= a[2]) continue; drawn = ''; capVe = null; if (b[2] < b[3]) { if (!$('#hint').classList.contains('on')) hint(`${VIEC[b[1]]} cho ${b[4]}: ${b[2]}/${b[3]}.`, 2.4); continue; } setTimeout(() => veTrai(() => { snd.win(); hint(id === 'hoi' ? `Đủ rồi! Báo cho Luna để nhận quà ${b[4]}.` : id === 'hog' ? 'Xong việc tay cho làng Hogsmeade rồi. Ghé lại xem còn thiếu gì nhé.' : 'Xong phần việc tay cho đám cưới rồi. Mở Sổ trại xem còn thiếu gì nhé.', 5); }), 1200); }
  tayCu = nay;
}
function openHoi() { snd.start(); open(theHoi(), (b) => noiHoi(b, openHoi)); }
function openSeasons() {
  const col = ['#e07f9b', '#5c9a3c', '#d9762a', '#5b86ad'], cur = R.vuCua(S), sau = (cur + 1) % 4, o = (i) => (i === cur ? 'đang ở' : mang ? (i === sau ? 'kế tiếp' : '') : 'xem thử');
  open(`<h2>Mùa ${R.SEASONS[cur].vi}, còn ${R.conMua(S)} ngày</h2>${hoiTet?.h && !khach ? `<button class="row dt du" id="xemTet">${pic('x-neu')}<span><b>Tết Hang Sóc</b><small>${hoiTet.h.ten}, đã xong ${hoiTet.h.b} trên 14 việc</small></span><em>Xem</em></button>` : ''}<p>${R.ghiChuMua(S)} </p>${theHoi()}<p>Kế tiếp là mùa ${R.SEASONS[sau].vi}. ${R.ghiChuMua(S, sau)}</p><div class="seasons">${R.SEASONS.map((x, i) => `<${mang ? 'span' : `button data-i="${i}"`} class="${i === cur ? 'cur' : ''}" style="--s:${col[i]}">${x.vi}<small>${o(i)}</small></${mang ? 'span' : 'button'}>`).join('')}</div>${mang ? (S.that ? '<p>Mỗi ngày trong trại là một ngày thật. Cứ thứ Bảy là đổi mùa, ngay sau ngày trao Cúp Nhà.</p>' : '') : '<button class="plain" id="again">Chơi lại từ đầu</button>'}`, (b) => {
    noiHoi(b, openSeasons); { const e = b.querySelector('#xemTet'); if (e) e.onclick = () => hoiTet.mo(); }
    if (mang) return; // nhảy mùa và chơi lại chỉ có ở bản thử
    b.querySelectorAll('[data-i]').forEach((x) => { x.onclick = () => { sheet.close(); if (+x.dataset.i !== cur) { R.jumpToSeason(S, +x.dataset.i); hint(`${R.SEASONS[+x.dataset.i].vi}: ${R.SEASONS[+x.dataset.i].note}`, 5); save(); } }; });
    b.querySelector('#again').onclick = () => open(`<h2>Bỏ trại này, chơi lại từ đầu?</h2><p>Trại đang ở ngày ${S.day}, có ${S.xu.toLocaleString('vi-VN')} Sickle. Xoá rồi thì không lấy lại được.</p><button class="go wide" id="giu">Giữ trại này</button><button class="plain" id="xoaHan">Xoá và chơi lại</button>`, (q) => { q.querySelector('#giu').onclick = () => sheet.close(); q.querySelector('#xoaHan').onclick = choiLai; }); const choiLai = () => { sheet.close(); S = R.newGame(Date.now() % 1e6); field.plots.forEach((p) => { p.cut = null; }); bay(); lun.k = 'an'; lun.t = 24; applyStage(false); guide = 0; dien('mo'); };
  });
}

/* ---------- lúc bạn đi vắng ---------- */
let vang = null; // { cach: giây vắng mặt, ev: các việc đã xảy ra }, chờ lúc rảnh màn hình mới hiện
/** Đưa trại tới giờ máy chủ. Trả về các việc vừa xảy ra trong khung hình này. */
function theoGio(dt, chay, tro = false) {
  if (khach) return []; // trại mình được tính bù khi về, trại bạn chỉ để xem
  if (!mang) return tro ? R.troiTiep(S, dt) : chay ? R.tick(S, dt) : [];
  const nay = mang.gio(), cach = (nay - (S.luc ?? nay)) / 1000;
  if (cach > 60) { const ev = R.denGio(S, nay); if (cach > 180) vang = { cach: cach + (vang?.cach ?? 0), ev: [...(vang?.ev ?? []), ...ev] }; field.acc = 9; if (clock > 1) { save(); mang.ngay(); } if (S.that) S.t = R.sangToi(nay, S.that.lech); return []; }
  if (S.that) { S.t = R.sangToi(nay, S.that.lech); return R.denGio(S, nay); }
  S.luc = nay; return tro ? R.troiTiep(S, dt) : chay ? R.tick(S, dt) : [];
}
function baoVang({ cach, ev }) {
  const dem = {}, dong = [], co = (k) => ev.some((e) => e.k === k), them = (p, chu) => dong.push(`<div class="row">${p}<span>${chu}</span></div>`);
  for (const p of S.plots) if (p.crop && p.g >= 1) dem[p.crop] = (dem[p.crop] ?? 0) + 1; if (co('ripe')) for (const [k, n] of Object.entries(dem)) them(pic(k), `${n} luống ${R.CROPS[k].vi.toLowerCase()} đã chín`);
  if (co('milk') && S.cow.milk) them(pic('sua'), 'Cúc có sữa rồi'); const me = (o, mot, nhieu) => { const L = R.daXong(S, o); if (co('bread') && L.length) them(pic(L[0]), L.length > 1 ? `${nhieu} xong ${L.length} mẻ` : mot(L[0])); }; me('oven', (k) => `Mẻ ${R.RECIPES[k].vi.toLowerCase()} đã chín`, 'Lò nướng'); me('vac', (k) => `${R.RECIPES[k].vi} đã nấu xong`, 'Vạc nấu'); if (co('trung') && S.ga.trung) them(pic('trung'), 'Gà Dậu đẻ trứng rồi'); if (co('len') && S.cuu?.len) them(pic('len'), 'Cừu Ba Dư dày lông lại rồi'); if (co('bread') && S.que?.ready) them(pic('aolen'), 'Áo len đan xong'); if (S.tho && gioNay() >= S.tho.den) them(pic('banh'), `Thợ xây xong ${K.LON[S.tho.k].ten[R.bacLon(S, S.tho.k)].toLowerCase()} rồi, ra xem nhé`); if (co('tao') && R.conTao(S)) them(pic('tao'), `${R.conTao(S)} cây táo đã chín`);
  const het = S.plots.filter((p) => p.hurt).length; if (co('frost') && het) them(`<svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">${WX.suong}</svg>`, `Sương giá làm héo ${het} luống. Đèn bão giữ ấm được luống ở gần.`);
  if (!dong.length) { hint('Mừng cháu về trại!', 3.5); return; }
  const mua = ev.some((e) => e.newSeason) ? `Mùa ${R.seasonOf(S).vi} đã về. ` : '';
  open(`<div class="speaker">${pic('molly', 'Bác Molly')}<div><h2>Cháu về rồi à!</h2><p>${mua}Cháu đi vắng ${R.doDai(cach)}, ở nhà có mấy việc này.</p></div></div>${dong.join('')}<button class="go wide">Ra trại</button>`, (b) => { b.querySelector('.go').onclick = () => sheet.close(); });
}

/* ---------- Hang Sóc đổi theo đơn ---------- */
{ const f = owl.fly.bind(owl); owl.fly = () => { snd.canh(); f(); }; }
const rising = []; let cao = 1; // cao: tầng ba đã mọc lên bao nhiêu, 0 là chưa có
function raise(g, anim) { g.visible = true; if (anim && !calm) { g.scale.setScalar(0.01); rising.push({ g, t: 0 }); } else g.scale.setScalar(1); }
function setCao(k) { cao = k; W.tang.visible = k > 0.01; W.tang.scale.set(1, Math.max(0.01, k), 1); moi.mai.position.set(HA[0] * (1 - k), HA[1] * (1 - k), HA[2] * (1 - k)); }
function applyStage(anim, n = S.stage, di = anim) {
  W.dongG.visible = n < 1; for (const m of [moi.than, moi.dong, moi.mai]) { const u = m.material.u; u.uGray.value = n < 1 ? 0.42 : 0; u.uMul.value.setScalar(n < 1 ? 0.88 : 1); u.uGlow.value = n < 1 ? 0 : 1; }
  cuaKinh.bat(n >= 5, anim && n === 5 && !calm); [[W.mo, 1], [W.tiec, 4], [W.hoi, 4]].forEach(([g, at]) => { if (n >= at) { if (!g.visible || !anim) raise(g, anim && n === at); } else g.visible = false; });
  if (anim && n === 3 && !calm) { setCao(0); rising.push({ t: 0, tang: true }); } else setCao(n >= 3 ? 1 : 0); const mayDung = /^thu-/.test(khach?.ban.uid ?? ''); W.aoLen(!mayDung); if (!anim) car.vang = n < 2 || mayDung; nav.chanThem('san', W.doSan()); folk.kim = { ...S.kim, fleur: B4.coFleur(S) ? 0 : 9 }; folk.khach = khach?.ban.uid ?? null; folk.stage(n, di); if (!di && !dang && S.gap) sinh.raSan(nightAt(S.t)); if (san) void dangCua(); if (pho?.o) pho.xep();
}
function doiNha(n) {
  applyStage(true, n); snd.big(); snd.thump(); shake.v = 1; if (n === 2 || n === 5) return; bits.burst(SPOT.nha.x, n === 3 ? 5.2 : 1.6, SPOT.nha.z + 2, n === 4 ? 150 : 90, ['#ffc23c', '#ff6a3c', '#7fe0d6', '#fff1d6', '#c58be6'], { out: 4.4, up: 6, size: 0.065, life: 1.9, g: 6, long: 0.4 });
}

/* ---------- diễn cảnh ---------- */
let dang = null, chay = false, toiT = 0, kimNow = { ...S.kim }; const hen = []; // hen: các lời hẹn chờ hết giờ hoặc chờ bấm
const doi = (sec) => new Promise((ok) => hen.push({ t: sec, ok })), cho = (sec) => new Promise((ok) => hen.push({ t: sec, ok, bam: true }));
const dongho = new DongHo($('#dongho')); let noiAi = null;
/** Nhà hay xe đã dời thì hai người nói chuyện có khi đứng cách nhau cả khoảng sân: máy quay lia sang người sắp nói. */
async function nhinNguoi(ai) { if (!view.film || !(dich.nha[0] || dich.nha[1] || dich.xe[0] || dich.xe[1])) return; const p = folk.by[ai], q = view.film.at, xa = Math.hypot(p.x - q.x, p.z - q.z); if (xa < 3.6 + view.film.d * 0.06) return; quay(p.x, 1.35, p.z + 1.0, 24); await doi(0.8); }
async function noi(ai, loi, dangMoi) {
  await nhinNguoi(ai); if (dangMoi) folk.dang(ai, dangMoi); const e = $('#loi'); e.querySelector('b').textContent = TEN[ai]; e.querySelector('p').textContent = loi; noiAi = ai; e.hidden = false; folk.noi(ai, 1.3 + loi.length * 0.05); datLoi(); e.animate([{ opacity: 0, scale: '.86' }, { opacity: 1, scale: '1' }], { duration: 220, easing: 'cubic-bezier(.2,1.5,.4,1)' }); snd.pop(); await cho(1.5 + loi.length * 0.052); e.hidden = true; noiAi = null; folk.noi(ai, 0);
}
/** Khung mặt của một người trên màn hình: [trái, trên, phải, dưới]. */
function khungMat(ten) { const [x, y, z] = folk.dau(ten), [a, b] = toScreen(x, y, z), p = folk.by[ten], cao = Math.max(24, folk.mat(ten) * (toScreen(p.x, p.x > 320 ? 0.05 : groundY(p.x, p.z), p.z)[1] - b)); return [a - cao * 0.55, b, a + cao * 0.55, b + cao]; }
/** Đặt bong bóng lời: trên đầu người nói; hết chỗ (màn thấp) thì rộng ra, sang trái, sang phải hoặc xuống dưới cằm. Không bao giờ che mặt người đang nói, và né mặt người khác. */
let loiCo = null; // cỡ bong bóng đã đo cho câu đang nói, theo từng bề rộng
function datLoi() {
  const e = $('#loi'), [x, y] = toScreen(...folk.dau(noiAi)), W = innerWidth, H = innerHeight, zo = +getComputedStyle(e).zoom || 1, thap = H <= 520, dinh = thap ? 30 : 56;
  const khoa = `${W}x${H}x${zo}|${e.querySelector('p').textContent}`; if (loiCo?.khoa !== khoa) loiCo = { khoa, co: {}, kieu: '' };
  const doCo = (rong) => loiCo.co[rong] ??= (e.style.maxWidth = rong ? `${rong / zo}px` : '', [e.offsetWidth * zo, e.offsetHeight * zo]);
  const mat = khungMat(noiAi), nut = $('#qua').getBoundingClientRect(), khac = folk.all.filter((p) => p.on && p.ten !== noiAi).map((p) => khungMat(p.ten)), giua = (mat[1] + mat[3]) / 2, ds = [];
  const tren = (kieu, rong, phat) => { const [w, h] = doCo(rong), l = clamp(x - w / 2, 12, W - w - 12); let d = 0; for (const [a, b, c] of khac) { const u = (a + c) / 2; if (u > l - 14 && u < l + w + 14 && b < y) d = Math.max(d, Math.min(64, y - b)); } /* nâng bong bóng lên khỏi mặt người đứng cạnh, đuôi dài theo */ const t = clamp(y - h - 16 - d, dinh, H - h - 70); ds.push({ kieu, rong, l, t, w, h, d, phat }); };
  const ben = (kieu, cho) => { if (cho < 190) return; const rong = doCo(0)[0] <= cho ? 0 : Math.floor(cho / 10) * 10, [w, h] = doCo(rong), t = clamp(giua - h / 2, dinh, H - h - 56); ds.push({ kieu, rong, l: kieu === 'trai' ? mat[0] - 16 - w : mat[2] + 16, t, w, h, d: 0, phat: 250 }); };
  tren('tren', 0, 0); if (thap) tren('rong', Math.min(560, W - 24), 120); ben('trai', mat[0] - 24); ben('phai', W - mat[2] - 24);
  { const [w, h] = doCo(0); if (mat[3] + 16 + h <= H - 56) ds.push({ kieu: 'duoi', rong: 0, l: clamp(x - w / 2, 12, W - w - 12), t: mat[3] + 16, w, h, d: 0, phat: 500 }); }
  const de = (q, [a, b, c, d]) => Math.max(0, Math.min(q.l + q.w, c) - Math.max(q.l, a)) * Math.max(0, Math.min(q.t + q.h, d) - Math.max(q.t, b));
  for (const q of ds) q.diem = (de(q, mat) > 0 ? 1e7 + de(q, mat) : 0) + khac.reduce((s, m) => s + de(q, m), 0) + de(q, [nut.left, nut.top, nut.right, nut.bottom]) + q.phat - (q.kieu === loiCo.kieu ? 1500 : 0); /* đang đứng đâu thì ở yên đó: người nhún hay máy quay trôi nhẹ không làm bong bóng nhảy qua lại */
  const q = ds.reduce((a, b) => (b.diem < a.diem ? b : a)), mw = q.rong ? `${q.rong / zo}px` : ''; loiCo.kieu = q.kieu; if (e.style.maxWidth !== mw) e.style.maxWidth = mw;
  for (const k of ['trai', 'phai', 'duoi']) e.classList.toggle(k, q.kieu === k);
  e.style.setProperty('--d', `${(q.d / zo).toFixed(0)}px`); e.style.transform = `translate(${q.l / zo}px,${q.t / zo}px)`; e.style.setProperty('--x', `${clamp((x - q.l) / zo, 26, q.w / zo - 26)}px`); e.style.setProperty('--y', `${clamp((giua - q.t) / zo, 24, q.h / zo - 24)}px`);
}
async function quayKim(ds, b, p, nhanh) { dongho.set(ds.length ? kimNow : B4.kimDu(S)); dongho.say(B4.cuoiXong(S) ? 'Đồng hồ nhà Weasley' : 'Đồng hồ chín kim', ''); dongho.open(); await doi(0.7); for (const [k, v] of ds) { kimNow[k] = v; dongho.spin(k, v); snd.tick(); await doi(nhanh ? 0.34 : 1.25); if (!nhanh) snd.chime(1); } dongho.say(b, p); await cho(1.8 + p.length * 0.05); dongho.close(); await doi(0.25); }
const G = {
  get S() { return S; }, folk, car, snd, dongho, doi, cho, noi, kim: quayKim, kimLai: (o) => Object.assign(kimNow, o), quay, nha: doiNha, rung: (v) => { shake.v = v; }, toi: (t) => { if (S.t < t) toiT = t; }, het: () => { hetChuong = true; },
  nhac: (k) => { nhacCanh = k; },
  no: (x, y, z, col, n) => bits.burst(x, y, z, n, col, { up: 3, out: 3, size: 0.11, life: 1.2, g: 4 }), sao: (ai) => { const [x, y, z] = folk.dau(ai); bits.burst(x + 0.7, y - 0.3, z, 26, ['#ffe27a', '#fff6cf', '#ffc23c'], { up: 3.4, out: 2.6, size: 0.045, life: 1.5, g: 2.5 }); },
  tim: (x, y, z) => { snd.win(); bits.burst(x, y, z, 34, ['#ff6a7c', '#ff9aa8', '#ffd1d8', '#ffe27a'], { up: 3.6, out: 2, size: 0.07, life: 2, g: 2.4 }); },
  /** Đặt tạm một món vào cảnh (không phải đồ của người chơi), hết cảnh thì cất. moc: mọc lên từ đất. */
  vat: (k, x, z, moc) => { if (!coHinh(k)) return null; vuon.v = 0; const g = vuon.ghost(k, field); g.traverse((q) => { if (q.isMesh) { q.castShadow = q.receiveShadow = true; if (q.material.u?.uMul) q.material.u.uMul.value.setScalar(1); } }); g.position.set(x, groundY(x, z), z); vatCanh.push(g); if (moc && !calm) { g.scale.setScalar(0.01); rising.push({ g, t: 0 }); } return g; },
  sanTiec: (v) => { W.tiec.visible = v; nav.chanThem('san', W.doSan()); /* cất bàn thì trả lại chỗ đứng */ },
  goc: (o) => { const P = field.plots, rx = P.reduce((a, p) => a + p.x, 0) / P.length, rz = Math.max(...P.map((p) => p.z)); return { ruong: [rx, rz + 1.9], bo: [cow.pos.x - 1, 1.2 + Math.max(cow.pos.z, 0)], song: [SPOT.molly.x - 3.4, SPOT.molly.z + 2.2], nha: [SPOT.molly.x + 0.6, SPOT.molly.z + 1.5], lo: [SPOT.oven.x + 0.4, SPOT.oven.z + 2.0], ban: [SPOT.tiec.x, SPOT.tiec.z + 2.4] }[o]; },
  /** Con dê của cụ Aberforth đứng cạnh nhóm người trong cảnh Tết. */
  de: (x, z) => hoiTet?.d3.dungYen(x, z),
  /** Mấy con vật lạ (thula3d.js) và cảnh của chúng đang diễn. */
  get thuLa() { return thuLa; }, thuDien: null,
  /** Máy quay phải lùi bao xa để thấy trọn một quãng rộng w. */
  daiKhung: (w) => w / 2 / (Math.tan((cam.fov * Math.PI) / 360) * cam.aspect * (innerHeight > innerWidth ? 1.18 : 0.92)),
  ngua: (v) => { nguaDich = v ? 1 : 0; }, phaoTroi: banTroi, denTroi, dem: (v) => { toiDich = v ? 1 : 0; }, soi: () => { snd.soi(); bits.burst(SPOT.vac.x, 1.1, SPOT.vac.z, 60, ['#6fe0a0', '#c56bff', '#ffe27a'], { up: 4.4, out: 1.6, size: 0.06, life: 1.5, g: 3 }); }, bay: () => bay(),
  nem: (cay, x, z, n) => { for (let i = 0; i < n; i++) setTimeout(() => { fling.add(cay, x + (Math.random() - 0.5) * 1.3, z + (Math.random() - 0.5) * 0.8, 0, 0); snd.cut(i, cay); }, i * 130); },
  /** Chùm mận bay buộc trên lưng ai đó. */
  chum: (ten, on) => { if (!chum) { chum = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.TextureLoader().load(icon.man) })); chum.material.map.colorSpace = THREE.SRGBColorSpace; chum.scale.setScalar(1.7); scene.add(chum); } chum.visible = on; chum.ai = ten; },
  not: (x, z, n) => { for (let i = 0; i < n; i++) setTimeout(() => bits.add(x + (Math.random() - 0.5) * 3, 1.2 + Math.random(), z + (Math.random() - 0.5), (Math.random() - 0.5) * 1.2, 2 + Math.random() * 1.4, 0, 0.07, 0.07, 0.07, ['#ffd257', '#ff9a4a', '#fff1d6', '#ff8ad0'][i % 4], 1.6, 0.8), i * 110); },
  thaDen: (ten) => { const [x, y] = toScreen(...folk.dau(ten)); denTroi.tha((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2 + 0.06, { xa: 24, co: 1.5, len: 0.3, dai: 7 }); },
  /** Bánh sinh nhật: đèn ấm của sân dời về ngay trên nến, nên mặt ai cũng sáng lên theo. */
  banhKem: (v) => {
    if (!v) { if (kem?.visible) { kem.visible = false; quang.visible = false; W.warm.position.copy(kem.cu); } return; }
    if (!coHinh('banhkem')) return; if (!kem) { vuon.v = 0; kem = vuon.ghost('banhkem', field); kem.traverse((q) => { if (q.isMesh) { q.material = bakedMat(vuon.anh.banhkem); q.material.u.uMul.value.setRGB(1.24, 1.16, 1.02); q.material.side = THREE.DoubleSide; } }); kem.scale.setScalar(1.5); kem.cu = W.warm.position.clone(); quang = new THREE.Sprite(new THREE.SpriteMaterial({ map: vangSang(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); quang.scale.setScalar(4.6); scene.add(quang); }
    const y = groundY(...v); kem.position.set(v[0], y, v[1]); kem.visible = quang.visible = true; quang.position.set(v[0], y + 2.0, v[1] + 0.2); W.warm.position.copy(W.nha.worldToLocal(new THREE.Vector3(v[0] + 0.2, y + 3.4, v[1] + 1.5))); rising.push({ g: kem, t: 0, to: 1.5 });
  },
  phao: (i) => { phao.ban(SPOT.nha.x + [-2.6, 2.4, 0.2, -3.4, 3.2, -1, 1.6, -2.2, 2.8, 0.4, -0.8][i % 11], 9.2 + Math.random() * 2.6, SPOT.nha.z - 4 - Math.random() * 3); setTimeout(() => snd.no2(), 400); }, cup: dungGia, cu: () => owl.fly(), rong: (...a) => bongRong.bay(...a), cua: () => { const v = cuaKinh.g.getWorldPosition(new THREE.Vector3()); return [v.x, v.y, v.z]; }, ruong: () => { const P = field.plots; return [P.reduce((a, p) => a + p.x, 0) / P.length, P.reduce((a, p) => a + p.z, 0) / P.length]; },
};
const vatCanh = []; let nhacCanh, hetChuong = false, kem = null, quang = null, chum = null;
const vangSang = () => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 2, 64, 64, 64); q.addColorStop(0, 'rgba(255,214,140,.55)'); q.addColorStop(0.3, 'rgba(255,170,80,.24)'); q.addColorStop(1, 'rgba(255,140,40,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); const m = new THREE.CanvasTexture(c); m.colorSpace = THREE.SRGBColorSpace; return m; }; // kem: bánh kem trong cảnh sinh nhật
/** Chạy một cảnh trong chuyen.js: ẩn giao diện, tạm dừng thời gian ở trại, xong thì trả máy quay. */
/** Các thứ mở dần (R.MO_DAN): xong việc nào thì người trong nhà giới thiệu đúng một thứ vừa mở, có nút xem thử ngay. */
const GIOI = {
  so: ['arthur', 'Sổ trại', () => 'Bác đóng cho trại một cuốn sổ đây. Giao đơn với gặt lúa thì trại lên cấp, mỗi cấp có một món quà.', 'Mở sổ', () => soTrai.mo('nay')],
  nang: ['molly', 'Sửa sang Hang Sóc', () => 'Có Sickle thì mình sửa nhà dần dần. Sửa máng cỏ thì Cúc cho thêm sữa, sửa lò thì mỗi mẻ thêm bánh.', 'Xem thử', () => moSua()],
  homnay: ['percy', 'Ba việc nhỏ', () => (homNay(S) ? `Tôi đã lập danh sách: ${S.that ? 'mỗi ngày' : 'mỗi mùa'} ba việc nhỏ. Làm đủ thì được chọn một món quà.` : 'Tôi đang lập danh sách: mỗi mùa ba việc nhỏ, làm đủ thì được chọn một món quà. Sang mùa mới là có.'), 'Xem danh sách', () => soTrai.mo('nay')],
  vun: ['hagrid', 'Vun gốc', () => 'Thấy mầm xanh nổi lên giữa luống thì cháu quét tay qua. Đất tơi ra là cây lớn nhanh hơn.'],
  hoi: ['luna', 'Hội mùa', () => 'Mùa nào cũng có một hội. Cậu mang vài giỏ nông sản tới, tớ gói quà cho cậu. Muốn xem thì chạm vào ngày tháng ở góc trên.', 'Xem giỏ đầu tiên', () => openHoi()],
  can: ['hagrid', 'Hội cân', () => 'Từ giờ gặt luống nào bác cân luống đó. Chăm khéo thì nặng, nặng thì có huy chương.', 'Xem sổ cân', () => moCan()],
  anh: ['arthur', 'Máy ảnh Muggle', () => 'Bác cho cháu mượn cái máy ảnh này. Chụp quanh trại, dán đầy album thì bác có quà.', 'Mở album', () => mayAnh.album()],
  floo: ['arthur', 'Lò sưởi Floo', () => 'Bác vừa dựng lò sưởi Floo trong sân. Chạm vào là sang được trại bạn bè.', 'Sang thử', () => void thamBan.mo()],
};
let choGioi = null, chamLuc = -9999; for (const k of ['pointerdown', 'pointerup', 'pointercancel']) addEventListener(k, () => { chamLuc = performance.now(); }, true); /* tính cả lúc nhả tay: quét lâu xong là vừa mới chạm */ // thẻ đang đợi: chỉ bật khi tay đang nghỉ và không có bảng, khay hay cảnh nào mở (viecTrai)
const ranTay = () => !sheet.open && !dang && !nghiTro && !xay.on && !dua.on && !mayAnh.on && !view.film && !act.kind && !vang && !dangBan && performance.now() - chamLuc > 900;
function gioiThieu(k) {
  if (sheet.open || dang || xay.on) { choGioi = k; return; } choGioi = null; if (k === 'luong') { if (S.mo && S.plots.length < LUONG_NHO) nhoCay(); return; } const g = GIOI[k]; if (!g) return; const [ai, ten, loi, nut, lam] = g; snd.pop();
  open(`<div class="speaker">${pic(ai, TEN[ai])}<div><h2>${ten}<em class="the">Mới mở</em></h2><p>${loi()}</p></div></div>${nut ? `<button class="go wide">${nut}</button><button class="plain">Để sau</button>` : '<button class="go wide">Nhớ rồi</button>'}`, (b) => { const p = b.querySelector('.plain'); if (p) p.onclick = () => sheet.close(); b.querySelector('.go').onclick = () => { sheet.close(); lam?.(); }; });
}
const soMo = () => R.daMo(S, 'so', S.capNhan !== undefined);
async function dien(ten) {
  if (dang) return; mayAnh.dong(); sinh.ve(); dang = ten; if (pho?.o && !ten.startsWith('hog')) pho.veNgay(); /* cảnh của trại thì về trại đã */ document.body.classList.add('canh'); $('#hint').classList.remove('on'); hintT = 0; xay.close(); if (sheet.open) sheet.close(); lun.k = 'an'; lun.t = 14;
  try { if (ten !== 'mo') await Promise.race([Promise.all([hinhDu, taiCan(), ...(BO_CANH[ten] ?? []).map(taiBo)]), doi(10)]); await (CANH[ten] ?? (ten.startsWith('hog') ? (await import('./hogcanh.js')).CANH_HOG : ten.startsWith('tet') ? (await import('./canhtet.js')).CANH_TET : ten === 'sv' ? (await import('./canhthu.js')).CANH_THU : ten === 'lang' || ten === 'noi' || ten.startsWith('giua') ? (await import('./canhlang.js')).CANH_LANG : (await import('./canhcuoi.js')).CANH_CUOI)[ten])(G); } catch (e) { console.error(e); }
  for (const g of vatCanh.splice(0)) scene.remove(g);
  nhacCanh = undefined; const boQua = chay; chay = false; snd.im = false; $('#loi').hidden = true; noiAi = null; dongho.close(); folk.tron(); for (const p of folk.all) { p.dang = null; p.cao = 0; } G.chum('ron', false); toiDich = nguaDich = 0; applyStage(false, S.stage, !boQua && !pho?.o); if (kem?.visible) { setTimeout(() => { if (!dang) G.banhKem(null); }, 60000); } kimNow = { ...S.kim }; thaMay(); dang = null; document.body.classList.remove('canh'); drawn = ''; if (ten === 'mo') { S.gap = true; guide = 0; guideT = 0.5; } doiNhip(); save();
  if (ten === 'ngay' && G.quaVat) { const [[k, n]] = Object.entries(G.quaVat); G.quaVat = null; snd.coin(); hint(`Nhận ${n} ${R.GOODS[k] ?? R.tenNho(k)}. Mai lại có chuyện mới.`, 4); }
  const vuaMo = ten === R.STORY[S.story - 1]?.id && Object.keys(R.MO_DAN).find((k) => k !== 'tet' && R.MO_DAN[k] === S.story); if (vuaMo === 'floo') dungFloo(); /* tự báo khi dựng được, đừng để tới sáng mai */
  if (vuaMo && !(vuaMo === 'floo' && !S.ban) && !hetChuong) { choGioi = vuaMo; trT = 0.35; } if (ten === 'mua') hint('Bấm nút Xây ở góc trái để dựng đèn.', 6); if (ten === 'man') hint('Luna có trò mới bên suối. Chạm vào Luna để chơi Bắn Cá.', 5); if (hetChuong) { hetChuong = false; setTimeout(ending, 900); }
}
const bamCanh = () => { const h = hen.find((q) => q.bam); if (h && !chay) h.t = Math.min(h.t, 0.01); };
$('#canh').addEventListener('pointerdown', (e) => { snd.start(); if (!e.target.closest('#qua')) bamCanh(); }); $('#dongho').addEventListener('pointerdown', () => { snd.start(); if (dang) bamCanh(); else dongho.close(); }); $('#qua').onclick = () => { if (!dang) return; chay = true; snd.im = true; };
$('#kimBtn').onclick = () => { snd.start(); if (dangMo(S).length) { tro.danhSach(); return; } xemKim(); };
const xemKim = () => { dongho.lang(H5.xong5(S)); const L = B4.kimDu(S), m = Object.keys(L).length; dongho.set(L); const n = Object.values(L).filter((v) => v === R.O_NHA).length; dongho.say(`${n} trên ${m} kim đang ở nhà`, m > 9 ? 'Có cả kim của Fleur, và kim của cháu.' : n < 9 ? 'Mỗi người về, Hang Sóc lại mọc thêm một phần.' : B4.cuoiMo(S) ? 'Cả nhà đông đủ, mà đồng hồ vẫn khẽ rung.' : 'Cả nhà đã đông đủ.'); dongho.open(); snd.chime(1); };

/* ---------- trò của người nhà và bạn bè ---------- */
/** Hình đồng hồ chín kim trên nút: ai về nhà thì kim người đó sáng vàng, ai còn đi xa thì kim xám. */
function veKim() {
  const L = B4.kimDu(S), m = Object.keys(L).length, kim = Object.keys(L).map((k, i) => { const nha = L[k] === R.O_NHA; return `<g transform="rotate(${((i + 0.5) * 360) / m} 24 24)"><path d="M24 8.500l2.700 5.200-1.500.4V24h-2.400v-9.900l-1.500-.4Z" fill="${nha ? (i % 2 ? '#e08a1e' : '#c9472c') : '#c3b08c'}"/></g>`; }).join('');
  return `<circle cx="24" cy="24" r="22" fill="#8a4f22"/><circle cx="24" cy="24" r="20" fill="#e9b13e"/><circle cx="24" cy="24" r="16.500" fill="#fff6df" stroke="#8a4f22" stroke-width="1.200"/>${kim}<circle cx="24" cy="24" r="3.200" fill="#5a2f14"/>`;
}
/** Chỗ bấm của từng trò trong trại, [x, cao, z]. */
const CHO = { xe: () => [SPOT.xe.x + 1.7, 1.5, SPOT.xe.z + 0.4], ban: () => [SPOT.tiec.x - 1.6, 1.5, SPOT.tiec.z + 0.6], ruong: () => [SPOT.nha.x + 2.4, 1.6, SPOT.nha.z + 3.1], rao: () => [4.9, 1.4, 7.6], kho: () => [SPOT.kho.x + 1.2, 2, SPOT.kho.z + 1.6], hop: () => [SPOT.nha.x - 2.4, 2, SPOT.nha.z + 2.8], chuong: () => [PEN.x1 + 0.6, 1.4, PEN.z1], cua: () => [SPOT.nha.x + 0.4, 4.4, SPOT.nha.z + 1.6], bep: () => [SPOT.nha.x, 4.4, SPOT.nha.z + 1.6], hien: () => [SPOT.nha.x + 3.4, 1.6, SPOT.nha.z + 3.6], suoi: () => [-1, 1.4, streamZ(-1) - 1.8] };
let nghiTro = false, troMo = null, viecTro = [];
/** Vừa ra khỏi một trò: những gì trại đã xong trong lúc đó, gói vào một câu. */
function baoTro() {
  const co = (k) => viecTro.some((e) => e.k === k), L = [], n = S.plots.filter((p) => p.crop && p.g >= 1).length; if (co('ripe') && n) L.push(`${n} luống chín`); if (co('milk') && S.cow.milk) L.push('Cúc có sữa'); if (co('trung') && S.ga.trung) L.push('gà Dậu đẻ trứng'); if (co('len') && S.cuu?.len) L.push('cừu Ba Dư dày lông lại'); if (co('bread') && ['oven', 'vac', 'que'].some((o) => S[o]?.ready)) L.push('có mẻ vừa xong');
  viecTro = []; return L.length ? `Trong lúc bạn chơi, trại vẫn chạy: ${L.join(', ')}.` : '';
}
const tro = new PhongTro({
  icon: (k) => icon[k], kim: () => { const L = B4.kimDu(S), xa = Object.keys(L).filter((k) => L[k] !== R.O_NHA).map((k) => `${TEN[k] ?? k} ${(R.CHO[L[k]] ?? 'đi xa').toLowerCase()}`); return [Object.keys(L).length - xa.length, Object.keys(L).length, xa]; }, xemKim: () => { sheet.close(); xemKim(); }, so: () => [daNghe(S).length, soMau(S)], moSo, moCan, can: () => (S.can ? [Object.values(S.can).reduce((a, d) => a + R.huyCua(d), 0), 3 * Object.keys(R.CAN).length] : null), cup: () => { sheet.close(); xemCup(); }, cupLoi: () => { const c = cupNay; return !c ? 'Bốn đồng hồ cát trước sân' : `Còn ${R.doDai((c.den - gioNay()) / 1000)}, ${c.dau ? `${NHA[c.dau].vi} dẫn đầu` : 'chưa nhà nào có điểm'}`; },
  gio: () => gioNay(), ghi: (id, man, moi, thi) => { const truoc = gopNha(S, gioNay()).tong, d = ghiCup(S, id, man, moi, gioNay(), thi), them = gopNha(S, gioNay()).tong - truoc, nha = NHA[cupNay?.nha]?.vi; cupLuc = -999; return thi && thi.khoa !== chuKy(gioNay()).khoa ? 'Đề tuần trước đã đóng nên ván này không tính điểm Cúp' : !nha ? '' : them ? `Thêm ${them} điểm Cúp cho ${nha}` : truoc >= TRAN && (d || moi) ? `Bạn đã góp đủ ${TRAN.toLocaleString('vi-VN')} điểm Cúp tuần này` : d ? `Ván này được ${d} điểm. Cúp Nhà chỉ cộng ${TOP} trò bạn cao điểm nhất trong tuần, trò này chưa lọt vào nên tổng chưa đổi` : moi && phanCua(S, id, gioNay()).man >= HAN ? `Trò này đã đủ ${HAN} màn tính điểm Cúp tuần này` : ''; },
  get S() { return S; }, R, open, sheet, hint, snd, save, ve: () => { drawn = ''; field.acc = 9; }, nghi: (v, id) => { nghiTro = v; troMo = id; document.body.classList.toggle('troi', v); snd.im = v; },
  bay: (id) => { const [x, y, z] = choTro(id); quay(x, y - 0.5, z, view.d * 0.42); return calm ? 0 : new Promise((ok) => setTimeout(ok, 520)); }, xong: () => { thaMay(); setTimeout(() => layCup(true).catch(cupHong), 900); setTimeout(() => { const t = baoTro(); if (t) hint(t, 5); else if (conQua(S)) hint(`Hôm nay còn ${conQua(S)} phần quà từ các trò.`, 3.5); }, 500); },
});

/* ---- hội cân nông sản: khoe lúc gặt, nhắc lúc chăm, sổ kỷ lục ---- */
const MAU_HUY = ['#c9793f', '#b9c3cc', '#f5b820'];
const huyVe = (n, i) => `<svg viewBox="0 0 30 38" aria-hidden="true" class="${n > i ? 'on' : ''}"><path d="M7 2h7l3 14h-6ZM23 2h-7l-3 14h6Z" fill="${n > i ? '#2f62a8' : '#dcc491'}"/><circle cx="15" cy="25" r="11" fill="${n > i ? MAU_HUY[i] : '#ead7ab'}"/><path d="M15 18.500l2 4.200 4.600.6-3.400 3.200.9 4.600-4.100-2.300-4.100 2.300.9-4.600-3.400-3.200 4.600-.6Z" fill="${n > i ? '#fff4da' : '#dcc491'}"/></svg>`;
function canThu(p, n) { const d = R.diemCan(S, p), L = R.nenLam(S, p), h = R.huyCua(d); return `Được ${n}, nặng chừng ${R.kgCua(p.crop, d)}${h ? `, cỡ ${R.HUY[h - 1][0]}` : ''}.${h < 3 && L[0] ? ` Muốn nặng thêm: ${L[0]}.` : ''}`; }
let gatLuc = 0;
function khoeCan(r, i, px, py) {
  gatLuc = performance.now(); // đang mải gặt thì bác Hagrid đứng chờ
  const c = r.can; if (!c) return; const kg = R.kgCua(r.crop, c.d), at = field.plots[i];
  if (c.moi) { setTimeout(() => { num(px, py, kg, R.CAN[r.crop][0].toLowerCase()); hint(`${R.CAN[r.crop][0]} này nặng ${kg}! Bác Hagrid muốn ghi sổ, chạm vào bác nhé.`, 6); choXem.can = { at: [at.x, 1.9, at.z], lam: () => moCan(kg, r.crop) }; }, 620); return; } // không tự bật bảng: người chơi đang mải gặt
  if (c.huy > c.huyCu) {
    setTimeout(() => { num(px, py, kg, `Huy chương ${R.HUY[c.huy - 1][0]}!`); snd.big(); buzz(40); bits.burst(at.x, 1.3, at.z, 26 + 18 * c.huy, [MAU_HUY[c.huy - 1], '#fff4da', '#2f62a8'], { out: 2.6, up: 4.2 }); }, 620);
    hint(c.bi ? 'Bác Hagrid tặng Quả bí giải nhất! Mở Xây để đặt trong vườn.' : `${R.CAN[r.crop][0]} nặng ${kg}, được huy chương ${R.HUY[c.huy - 1][0]}!`, 5);
  } else if (c.cu && c.d > c.cu) setTimeout(() => num(px, py, kg, 'kỷ lục mới'), 620);
}
/** Chuyện vừa có, chờ người chơi tự chạm vào bong bóng để xem. */
const choXem = { can: null, giong: null }, moXem1 = (k) => { const c = choXem[k]; choXem[k] = null; snd.start(); snd.pop(); c?.lam(); };
/** Sổ cân của bác Hagrid. lan: vừa được cân lần đầu thì bác tự giới thiệu. */
function moCan(lan, cay) {
  const co = Object.keys(R.CAN).filter((k) => R.coMon(S, k)), het = R.demVang(S) === Object.keys(R.CAN).length;
  open(`<div class="speaker"><img src="assets/mat-hagrid.webp" alt=""><div><h2>Sổ cân của bác Hagrid</h2><p>${lan ? `${R.CAN[cay][0]} này ${lan}! Để bác ghi sổ. Từ giờ gặt luống nào bác cân luống đó, nặng thì có huy chương.` : het ? 'Sáu huy chương Vàng! Bác chưa thấy vườn nào như vườn này.' : 'Nặng hay nhẹ là do tay người chăm. Bấm vào cây đang lớn, bác mách cho.'}</p></div></div>
  ${co.map((k) => { const d = S.can?.[k] ?? 0, h = R.huyCua(d), m = R.SEASONS.find((q) => R.hopMua(q, k)); return `<div class="row canr">${pic(k)}<span><b>${R.CROPS[k].vi}</b><small>${d ? `Kỷ lục ${R.kgCua(k, d)}` : 'Chưa cân lần nào'}</small><small>${h < 3 ? `${R.HUY[h][0]} từ ${R.kgCua(k, R.HUY[h][1])}, nặng nhất vào mùa ${m.vi}` : 'Đủ ba huy chương'}</small></span><i>${[0, 1, 2].map((i) => huyVe(h, i)).join('')}</i></div>`; }).join('')}
  <details class="chuyen"><summary><b>Làm sao cho nặng cân</b></summary><p><b>Nhiều nhất</b> đất màu mỡ lúc gặt, và tưới đều suốt lúc cây lớn.</p><p><b>Kế đó</b> trồng đúng mùa.</p><p><b>Thêm nữa</b> đổi giống sau mỗi vụ, đặt bù nhìn gần lúa, tổ ong gần cây khác, giếng gần củ nhảy, và gọi mưa thật đẹp lúc cây đang lớn.</p></details><button class="go wide">Đóng</button>`, (b) => { b.querySelector('.go').onclick = () => sheet.close(); });
}
/** Sổ chuyện nhà: đọc lại những mẩu đã nghe. */
function moSo() {
  const L = daNghe(S), N = NC.NOI.slice(0, S.noi?.n ?? 0), muc = (c) => `<details class="chuyen"><summary><span class="mat2">${[...new Set(c.loi.map(([t]) => t))].slice(0, 2).map((t) => `<img src="${icon[t] ?? `assets/mat-${t}.webp`}" alt="">`).join('')}</span><b>${c.ten}</b></summary>${c.loi.map(([t, l]) => `<p><b>${TEN[t]}</b> ${l}</p>`).join('')}</details>`; open(`<h2>Sổ chuyện nhà</h2><p>Đã nghe ${L.length} trên ${soMau(S)} mẩu. Mỗi ngày có một mẩu mới, tìm bong bóng ba chấm trong trại.</p>${L.map((c) => `<details class="chuyen"><summary><span class="mat2">${nguoiKe(c).map((t) => `<img src="${icon[t] ?? `assets/mat-${t}.webp`}" alt="">`).join('')}</span><b>${c.ten}</b></summary>${c.loi.map(([t, l]) => `<p><b>${TEN[t]}</b> ${l}</p>`).join('')}</details>`).join('') || '<p class="trong">Chưa có mẩu nào.</p>'}${N.length ? `<h3 class="tieu">Chuyện nối của đám cưới</h3><p class="phu">${N.length} trên ${NC.NOI.length} cảnh. Cứ giao vài đơn thì có cảnh tiếp.</p>${N.map(muc).join('')}` : ''}<button class="go wide">Đóng</button>`, (b) => { b.querySelector('.go').onclick = () => sheet.close(); });
}
/** Đơn này lấy mất hàng mà việc chính đang cần thì nói trước, để người chơi tự cân nhắc. */
function layMat(o) { const m = S.order.id && S.order.need; if (!m) return ''; const L = Object.entries(o.need).filter(([k, n]) => m[k] && S.bag[k] >= n && S.bag[k] - n < m[k]).map(([k]) => R.GOODS[k]); return L.length ? `<small class="luu">Giao rồi thì thiếu ${L.join(' và ')} cho ${TEN[S.order.who ?? 'molly']}.</small>` : ''; }
/** Lời nhờ sáng nay: đơn lớn hẹn hai ngày có quà kèm, và đơn trả bằng đồ thay Sickle. */
const tangVe = (t) => (t.phan ? `<span class="need ok kem">${pic('phan')}+${t.phan} phân bón</span>` : `<span class="need ok kem">${icon[`x-${t.mon[0]}`] ? pic(`x-${t.mon[0]}`) : ''}+${t.mon[1]} ${R.tenNho(t.mon[0])}</span>`);
function donSang() {
  const g = R.sangNay(S); if (!g) return ''; const nay = S.that?.ngay ?? S.day, hang = (k, o, the, nut, noi) => { const du = R.duSang(S, k), ai = o.who ?? 'molly'; return [du ? 1 : 0, `<div class="row don ${du ? 'du' : ''}" data-dong="sang-${k}">${pic(ai, TEN[ai])}<span><b>${TEN[ai]}<em class="the">${the}</em></b><small>${loiDon(o)}</small><span class="nhu">${needRow(o)}</span><span class="nhu">${tangVe(o.tra ?? { mon: o.tang })}</span>${layMat(o)}</span><div class="nut"><button class="go" data-sang="${k}" ${du ? '' : 'disabled'} aria-label="${du ? noi : `Chưa đủ hàng. ${noi}`}">${nut}</button></div></div>`]; };
  const L = []; if (g.lon) L.push(hang('lon', g.lon, nay >= g.lon.den ? 'Hẹn hết hôm nay' : 'Hẹn hết ngày mai', `${pic('xu')}${R.tienLon(S, g.lon)}`, `Giao đơn lớn, nhận ${R.tienLon(S, g.lon)} Sickle và quà`)); if (g.qua) L.push(hang('qua', g.qua, 'Đổi lấy đồ', 'Đổi', 'Đổi hàng lấy đồ, không có Sickle'));
  L.sort((a, b) => b[0] - a[0]);
  return `<h3 class="tieu" data-dong="sang">Lời nhờ sáng nay</h3><p class="phu">${L.length ? 'Làm hay không tùy bạn, quá hẹn thì cú mang đi, không mất gì.' : 'Xong cả rồi. Sáng mai cú mang lời nhờ mới tới.'}</p>${L.map((q) => q[1]).join('')}`;
}
function giaoLon(k) {
  const r = R.giaoSang(S, k); if (!r) return; owl.fly(); snd.win(); const ai = r.o.who ?? 'molly', [x, y] = toScreen(SPOT.cu.x, SPOT.cu.y + 0.4, SPOT.cu.z); if (r.xu) { num(x, y, `+${r.xu}`, `${TEN[ai]} cảm ơn`); fly('xu', x, y, '#xu', 5); snd.coin(); } const p = folk.by[ai]; if (p?.on) p.wave = 3;
  if (r.tra.phan) { num(x, y - (r.xu ? 46 : 0), `+${r.tra.phan}`, 'phân bón'); fly('phan', x, y, '[data-seed=phan]', Math.min(5, r.tra.phan)); } else hint(`${TEN[ai]} gửi ${r.tra.mon[1]} ${R.tenNho(r.tra.mon[0])}. Mở Xây để bày trong sân.`, 5); drawn = ''; save();
}
/** Giao đẹp (than.js): tim của người nhờ, món kèm, và nút gửi kèm. i = -1 là đơn chính. */
const TIM = '<svg class="traiTim" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 15.500 2.500 12 2.500 8.300A5 5 0 0 1 12 6a5 5 0 0 1 9.500 2.300C21.500 12 19 15.500 12 21Z"/></svg>';
const theTim = (o) => { const w = o.who ?? 'molly'; return T5.thanMo(S) && T5.THICH[w] && !o.id ? `<em class="the timSo" aria-label="Thân thiết ${T5.timCua(S, w)} trên ${T5.mocKe(S, w)} tim">${TIM}${T5.timCua(S, w)}/${T5.mocKe(S, w)}</em>` : ''; };
const theMam = (o) => (o.them ? '<em class="the">Cả mâm</em>' : '');
const nhuDep = (o) => { const d = T5.kemDep(S, o); if (!d) return ''; const co = Math.min(S.bag[d[0]], d[1]), du = co >= d[1], nut = !du && R.coMon(S, d[0]); return `<${nut ? `button type="button" data-chi="${d[0]}" aria-label="Món kèm để giao đẹp: ${co} trên ${d[1]} ${R.GOODS[d[0]]}, chỉ cho tôi chỗ làm"` : 'span'} class="need dep ${du ? 'ok' : ''}">${TIM}${pic(d[0])}${co}/${d[1]} ${R.GOODS[d[0]]}</${nut ? 'button' : 'span'}>`; };
const nutDep = (o, i, rong = '') => { const d = T5.kemDep(S, o); return d && T5.duDep(S, o) && R.has(S, o.need) ? `<button class="go dep ${rong}" data-dep="${i}" aria-label="Giao đẹp: kèm ${d[1]} ${R.GOODS[d[0]]}, thêm ${T5.timGui(S, o)} tim">Giao đẹp${rong ? `, kèm ${d[1]} ${R.GOODS[d[0]]}` : ''} <span>+${T5.timGui(S, o)}${TIM}</span></button>` : ''; };
function giaoDep(i) {
  const o = i < 0 ? S.order : S.cho?.[i], d = T5.kemDep(S, o); if (!d || !T5.duDep(S, o) || !R.has(S, o.need)) return null; if (i < 0) give(); else giaoDon(i); const r = T5.guiDep(S, o, d); if (!r) return null;
  vuaGiao = [r.w, T5.LOI_THICH[r.w]]; vayTay = r.w; drawn = ''; save(); return r;
}
/** Đủ tim: người đó kể một chuyện riêng và tặng một món bày sân. */
function keThan(r) {
  const c = T5.CHUYEN_THAN[r.w][r.moc], [k, n] = r.qua; vuaGiao = null; snd.big(); void chuan();
  open(`<div class="speaker">${pic(r.w, TEN[r.w])}<div><h2>${c[0]}</h2><p class="timLon">${TIM.repeat(r.moc + 1)}</p></div></div><p>${c[1]}</p><p>${c[2]}</p><div class="row">${soTrai.hinh(k)}<span><b>${n} ${R.tenNho(k)}</b><small>${TEN[r.w]} tặng, đã cất trong khay Xây</small></span></div><button class="go wide">Cảm ơn ${TEN[r.w].replace(/^Bác/, 'bác')}</button>`, (b) => { b.querySelector('.go').onclick = () => openOrder(); });
}
/** Sổ thân thiết: mỗi người mấy tim, chuyện nào đã nghe. */
function moThan() {
  open(`<h2>Thân thiết</h2><p>Đã nghe ${T5.daNgheThan(S)} trên ${T5.soChuyenThan(S)} chuyện riêng. Giao đơn mà kèm món người đó thích thì được tim, mỗi người mỗi ngày một lần.</p>${T5.aiThan(S).map((w) => { const b = T5.bacThan(S, w), t = T5.timCua(S, w), m = T5.mocKe(S, w); return `<details class="chuyen than"><summary><span class="mat2"><img src="${icon[w] ?? `assets/mat-${w}.webp`}" alt=""></span><b>${TEN[w]}<small>${b >= 3 ? 'Đã nghe đủ ba chuyện' : `${t} trên ${m} tim`}</small></b><span class="timLon" aria-hidden="true">${[0, 1, 2].map((i) => (i < b ? TIM : TIM.replace('class="traiTim"', 'class="traiTim rong"'))).join('')}</span></summary>${T5.CHUYEN_THAN[w].slice(0, b).map((c) => `<p><b>${c[0]}.</b> ${c[1]} ${c[2]}</p>`).join('')}${b < 3 ? `<p class="trong">Thích ${T5.THICH[w].filter(([k]) => R.coMon(S, k)).map(([k]) => R.GOODS[k]).join(', ')}.</p>` : ''}</details>`; }).join('')}<button class="go wide">Đóng</button>`, (b) => { b.querySelector('.go').onclick = () => sheet.close(); });
}
/** Các đơn cú chờ thêm, nằm dưới việc chính. */
/** Cú đã bay đủ CU_NGHI chuyến trong ngày: đơn vẫn giao được nhưng không còn Sickle. Nói rõ ngay trong bảng đơn, kẻo người chơi tưởng game hỏng. */
const LOI_CU_NGHI = () => `Hôm nay cú đã bay ${R.soNgay(S).don} chuyến, mệt quá nên nghỉ chở Sickle tới nửa đêm. Đơn vẫn giao được, quà kèm vẫn có.`;
function donKhac() { if (!S.cho?.length) return ''; const doi = Math.max(0, R.DON_DOI - R.soNgay(S).don), phan = R.phanNay(S), ds = S.cho.map((o, i) => [o, i, R.duCho(S, i)]).sort((a, b) => b[2] - a[2]); return `<h3 class="tieu">Đơn cú khác</h3><p class="phu">${doi ? `${doi} đơn nữa trong hôm nay được trả gấp đôi.` : phan === 0 ? 'Cú đang nghỉ chở Sickle tới nửa đêm, các đơn này cũng vậy.' : phan < 1 ? `Hôm nay cú đã bay ${R.soNgay(S).don} chuyến nên mệt, mỗi đơn chỉ còn trả ${Math.round(phan * 100)}% tới nửa đêm.` : 'Hôm nay đã nhận đủ phần trả gấp đôi.'}${S.cho.some((o) => R.kem(S, o)) ? ' Đơn có món mới được tặng kèm phân bón.' : ''}</p>${ds.map(([o, i, du]) => `<div class="row don ${du ? 'du' : ''}" data-dong="cho-${i}">${pic(o.who ?? 'molly', TEN[o.who ?? 'molly'])}<span><b>${TEN[o.who ?? 'molly']}${o.nho ? '<em class="the">Đơn nhỏ</em>' : ''}${theMam(o)}${o.nho ? '' : theTim(o)}</b><small>${loiDon(o)}</small><span class="nhu">${needRow(o)}${nhuDep(o)}${R.kem(S, o) ? `<span class="need ok kem">${pic('phan')}+1 phân bón</span>` : ''}</span>${choLau(o)}${layMat(o)}</span><div class="nut">${!du && R.conDoi(S) ? `<button class="doiDon" data-doi="${i}">Đổi đơn khác</button>` : ''}${nutDep(o, i)}<button class="go" data-cho="${i}" ${du ? '' : 'disabled'} aria-label="${du ? `Giao đơn này, nhận ${R.tien(S, o)} Sickle` : `Chưa đủ hàng, trả ${R.tien(S, o)} Sickle`}">${pic('xu')}${R.tien(S, o)}</button></div></div>`).join('')}`; }
function giaoDon(i) { const r = R.giaoCho(S, i); if (!r) return; owl.fly(); snd.win(); const [x, y] = toScreen(SPOT.cu.x, SPOT.cu.y + 0.4, SPOT.cu.z); num(x, y, `+${r.xu}`, `${TEN[r.o.who ?? 'molly']} cảm ơn`); fly('xu', x, y, '#xu', 5); snd.coin(); camOn(r.o.who ?? 'molly'); drawn = ''; save(); }
/** Lần trả từ chừng này Sickle trở lên thì hỏi lại một bước. */
const HOI_TRA = 1000; let chamSau = 0, giaoSau = 0, khaySau = 0; // ngay sau khi bảng hỏi hiện ra hoặc vừa mua xong, nút nằm dưới ngón tay không nhận cú chạm (chống bấm đúp)
/* giaoSau: vừa giao xong thì nút Giao đã đổi thành Xem của đơn kế; khaySau: vừa đặt xong thì khay Xây hiện lại đúng dưới ngón tay */
addEventListener('click', (e) => { const nay = performance.now(), o = e.target; if ((nay < chamSau && o.closest?.('#sheet, #tay') && !o.closest('.x')) || (nay < giaoSau && o.closest?.('#order')) || (nay < khaySau && o.closest?.('#khay'))) { e.stopPropagation(); e.preventDefault(); } }, true);
/** mua: việc trả tiền như cũ. ve: vẽ lại bảng đang đứng trước khi hỏi, không có thì đóng bảng. */
function hoiTra(ten, gia, mua, ve = () => sheet.close()) {
  if (gia < HOI_TRA || S.xu < gia) return mua();
  const y = sheet.open ? sheet.scrollTop : 0, lai = () => { ve(); sheet.scrollTop = y; };
  open(`<h2>${ten}?</h2><p>Giá <b>${gia.toLocaleString('vi-VN')} Sickle</b>. Mua xong bạn còn <b>${Math.floor(S.xu - gia).toLocaleString('vi-VN')} Sickle</b>.</p><button class="go wide" id="traCo">Mua</button><button class="plain" id="traThoi">Thôi</button>`, (b) => { b.classList.remove('tiem'); b.onclick = null; b.querySelector('#traThoi').onclick = () => { snd.tick(); lai(); }; b.querySelector('#traCo').onclick = () => { lai(); mua(); chamSau = performance.now() + 400; }; });
  chamSau = performance.now() + 400;
}
/** Sửa sang: sáu việc, mỗi việc vài bậc, giá tăng dần. */
function moSua(vua) {
  open(`<h2>Sửa sang Hang Sóc</h2><p>Bạn có ${S.xu.toLocaleString('vi-VN')} Sickle.</p>${Object.entries(R.NANG).map(([k, n]) => { const b = R.bac(S, k), g = R.giaNang(S, k); return `<div class="row nang" data-dong="${k}">${icon[`x-${n.mon}`] ? pic(`x-${n.mon}`) : ''}<span><b>${n.vi}</b><small>${b ? `Đang có: ${n.y(b).toLowerCase()}` : 'Chưa sửa lần nào'}${g === null ? '' : `<br>Bậc ${b + 1}: ${n.y(b + 1).toLowerCase()}`}</small><span class="bac">${n.gia.map((_, i) => `<i class="${i < b ? 'on' : ''}"></i>`).join('')}</span></span>${g === null ? '<b class="nhan">Đã xong</b>' : `<button class="go" data-nang="${k}" ${S.xu >= g ? '' : 'disabled'}>${pic('xu')}${g.toLocaleString('vi-VN')}</button>`}</div>`; }).join('')}${S.stage >= 1 ? `<button class="row dt" data-son><img src="assets/mon/k-${S.ao?.nha?.k ?? 'ngoi'}.webp" alt=""><span><b>Kiểu mái và màu nhà</b><small>Ngói, rơm, vảy cá hay cỏ hoa, sơn màu nào cũng được</small></span></button>` : ''}<button class="plain">Đóng</button>`,
    (b) => { b.querySelector('.plain').onclick = () => sheet.close(); const son = b.querySelector('[data-son]'); if (son) son.onclick = () => { sheet.close(); xay.son('nha'); }; b.querySelectorAll('[data-nang]').forEach((x) => { x.onclick = () => { const k = x.dataset.nang; hoiTra(`Sửa ${R.NANG[k].vi.replace(/^./, (c) => c.toLowerCase())} lên bậc ${R.bac(S, k) + 1}`, R.giaNang(S, k), () => { if (!R.nangCap(S, k)) return; snd.big(); snd.thump(); bits.burst(SPOT.nha.x, 2.2, SPOT.nha.z + 2.4, 60, ['#ffc23c', '#ff6a3c', '#7fe0d6', '#fff1d6'], { out: 3.4, up: 4.6, size: 0.05, life: 1.5, g: 6 }); bay(); drawn = ''; save(); moSua(k); }, () => moSua()); }; }); if (vua) b.querySelector(`[data-dong=${vua}]`)?.animate([{ background: '#ffe08a' }, { background: '#fbe6b8' }], 900); });
}
/** Việc truyện mới vừa tới làm giờ của mấy thứ tụt xuống: ghi lại, đợi cảnh diễn xong mới báo (baoGiup). */
let choGiup = null, nghiGio = 0;
const tongGio = (v) => v.het ?? v.con;
function ghiGiup(truoc) {
  const cu = new Map(truoc.map((v) => [v.k, tongGio(v)])), L = dangChay(S, gioNay()).filter((v) => cu.get(v.k) - tongGio(v) > 1 && (v.thuong || (['oven', 'vac'].includes(v.k) && R.meGiup(S, v.k).some(Boolean))));
  const mon = L.flatMap((v) => (['oven', 'vac'].includes(v.k) ? [v.mon, ...(S[v.k].cho ?? []).map(([k]) => k)].filter((_, i) => R.meGiup(S, v.k)[i]) : [v.mon])); choGiup = L.length ? { k: L.map((v) => v.k), mon: [...new Set(mon)].map((k) => R.GOODS[k]) } : null;
}
/** Màn hình đang trống: không bảng, khay hay cảnh nào mở. */
const manTrong = () => san && !sheet.open && !dang && !nghiTro && !xay.on && !dua.on && !mayAnh.on && !view.film && !vang && !dangBan;
/** Một lần cho mỗi việc: kể tên những thứ vừa được rút giờ, và chữ nổi ngay tại từng thứ còn đang chạy. */
function baoGiup() {
  const { k, mon } = choGiup, L = dangChay(S, gioNay()).filter((v) => k.includes(v.k) && v.thuong); choGiup = null; hint(`Cả nhà xúm vào giúp việc này: ${mon.join(', ').replace(/, ([^,]*)$/, ' và $1')} ${L.length ? 'sẽ xong sớm' : 'xong sớm rồi'}.`, 6);
  L.forEach((v, i) => setTimeout(() => veTrai(() => { const c = choViec(v), w = dangChay(S, gioNay()).find((q) => q.k === v.k); if (!c || !w || !manTrong()) return; const [x, y] = toScreen(...c); if (x > 0 && x < innerWidth && y > 90 && y < innerHeight - 60) num(x, y, `${R.GOODS[v.mon].replace(/^./, (q) => q.toUpperCase())} ${gon(w.con)}`, 'cả nhà giúp'); }), i * 520));
}
/** Sang chương bốn thì không còn ai giúp: bác Molly nói một lần cho mỗi trại (S.gioThuong), kèm con số thật và cách đỡ chờ sữa. */
function noiGioThuong() {
  S.gioThuong = 1; save(); snd.pop(); const N = R.nhip(S), n = 1 + R.bac(S, 'bo'), sua = R.giaNang(S, 'bo') !== null;
  open(`<div class="speaker">${pic('molly', 'Bác Molly')}<div><h2>Ai về việc nấy</h2><p>Xong tiệc rồi, cả nhà ai cũng có việc riêng, không còn xúm vào giúp cháu như trước nữa.</p></div></div><p>Từ giờ mọi thứ chạy theo giờ thường: Cúc ăn xong chừng ${gioRo(N.bo)} mới có ${n} bình sữa, một mẻ bánh mì chừng ${gioRo(R.gioLam(S, 'banh'))}, một mẻ bánh bí chừng ${gioRo(R.gioLam(S, 'banhbi'))}.</p>${sua ? `<p>Muốn đỡ chờ sữa thì sửa máng cỏ cho Cúc, mỗi lần vắt được ${n + 1} bình.</p><button class="go wide">Xem máng cỏ</button><button class="plain">Để sau</button>` : '<button class="go wide">Nhớ rồi</button>'}`, (b) => { const p = b.querySelector('.plain'); if (p) p.onclick = () => sheet.close(); b.querySelector('.go').onclick = () => { sheet.close(); if (sua) moSua('bo'); }; });
}
function give() {
  const o = S.order, gio0 = dangChay(S, gioNay()), r = R.deliver(S); if (!r) return openOrder(); giaoSau = performance.now() + 400; if (r.id) ghiGiup(gio0);
  const [x, y] = toScreen(SPOT.molly.x, 1.6, SPOT.molly.z); Object.entries(o.need).forEach(([k]) => { const [a, b] = [innerWidth / 2, innerHeight - 130]; const e = document.createElement('img'); e.src = icon[k]; e.className = 'fly'; $('#hud').append(e); e.animate([{ transform: `translate(${a}px,${b}px)` }, { transform: `translate(${x}px,${y}px) scale(.6)` }], { duration: 620, easing: 'ease-in' }).onfinish = () => e.remove(); });
  folk.by.molly.wave = 3.2; if (S.stage >= 3 && Object.keys(o.need).some((k) => k.startsWith('banh'))) folk.by.ron.wave = 5; owl.fly(); snd.win(); setTimeout(() => { fly('xu', x, y, '#xu', 5); snd.coin(); }, o.viec ? 60 : 620); save();
  if (r.id) void dien(r.id).then(() => { if (r.phan) { drawn = ''; bao(`cho cháu ${r.phan} bao phân bón. Luống nào đất nghèo thì cầm Phân bò quét lên nhé.`, 6, { ai: 'molly' }); } }); else camOn(o.who ?? 'molly');
}
/** Người nhờ cảm ơn bằng giọng của mình: đứng trong khung hình thì nói ngay trên đầu, không thì lời hiện ở dòng nhắc. */
let vuaGiao = null, vayTay = null; // đang mở bảng đơn thì câu cảm ơn nằm ngay đầu bảng; đóng bảng thì người đó vẫy tay
sheet.addEventListener('close', () => { vuaGiao = null; if (!vayTay || dang) return; const p = folk.by[vayTay]; vayTay = null; if (p?.on) vuiMung(p); });
function vuiMung(p) { p.wave = 3.2; if (!p.s.visible) return; const [x, y, z] = folk.dau(p.ten); bits.burst(x, y, z, 14, ['#ff8fa3', '#ffd166', '#fff1d6'], { up: 2.2, out: 1.3, size: 0.045, life: 1.1, g: 2.4 }); }
function camOn(ten) {
  if (sheet.open) { vuaGiao = [ten, loiCamOn(ten, S.dem?.don ?? 0)]; vayTay = ten; return; }
  const p = folk.by[ten], cau = loiCamOn(ten, S.dem?.don ?? 0);
  if (p?.on && p.s.visible) { vuiMung(p); $('#hint').classList.remove('on'); hintT = 0; noiNho(ten, cau); if (nhoAi === ten) return; }
  hint(`${TEN[ten]}: ${cau}`, 4.5);
}
function ending() {
  if (S.story >= R.STORY.length) { open(`<div class="speaker">${pic('molly', 'Bác Molly')}<div><h2>Hết chương ba</h2><p>Sinh nhật vui nhất của bác Molly, sau ${S.day} ngày và ${S.stats.harvests} lần thu hoạch.</p></div></div><p>Cây đèn trời đã dựng cạnh sân: chạm vào là thả được một ngọn. Người nhà bắt đầu nhờ những món mới, và mỗi món nấu nhiều thì lên tay nghề.</p><button class="go wide">Ở lại Hang Sóc</button>`, (b) => { b.querySelector('.go').onclick = () => sheet.close(); }); return; }
  if (S.story > R.CHUONG1) { open(`<div class="speaker">${pic('molly', 'Bác Molly')}<div><h2>Hết chương hai</h2><p>Chín kim cùng trỏ Ở nhà, sau ${S.day} ngày và ${S.stats.harvests} lần thu hoạch.</p></div></div><p>Cả tám trò của người nhà đã mở. Harry cũng vừa bày trò Dò Mìn, chạm vào Harry là chơi được. Mỗi ngày có một trò được mời với quà nhân đôi, thứ Sáu chốt Cúp Nhà, thứ Bảy đổi mùa. Mà khoan, Ginny đang đứng sau lưng mẹ, đặt ngón tay lên môi ra hiệu với bạn.</p><button class="go wide">Chơi tiếp</button>`, (b) => { b.querySelector('.go').onclick = () => sheet.close(); }); return; }
  open(`<div class="speaker">${pic('molly', 'Bác Molly')}<div><h2>Hết chương một</h2><p>Bốn kim đã về nhà sau ${S.day} ngày và ${S.stats.harvests} lần thu hoạch${S.stats.lun ? `. Bạn ném ${S.stats.lun} thần lùn vườn` : ''}.</p></div></div><p>Chương hai, năm kim còn lại: Fred và George đang quậy gì đó sau kho, còn ba người nữa ở rất xa. ${mang ? `Từ giờ trại chạy theo giờ thật: lúa chín sau vài phút, bí cần vài giờ, và cây vẫn lớn khi bạn đi vắng. Tuần này trên đồi là mùa ${R.seasonOf(S).vi}.` : 'Mỗi người về lại bày thêm một trò.'}</p><button class="go wide">Chơi tiếp</button>`, (b) => { b.querySelector('.go').onclick = () => sheet.close(); });
}

/* ---------- gọi mưa ---------- */
const dua = new Dua($('#phep'));
function moPhep() {
  if (dang || dua.on) return; if (!R.canRain(S)) { hint('Đũa cần nghỉ. Sáng mai mới gọi mưa được tiếp.'); snd.no(); return; } xay.close(); $('#hint').classList.remove('on'); hintT = 0; document.body.classList.add('phep'); snd.phep();
  dua.open({ tay: () => { snd.start(); snd.tick(); }, hut: () => { snd.no(); folk.by.arthur.wave = 1.5; $('#phepLoi').textContent = ['Gần đúng rồi! Vòng tròn trước, rồi kéo thẳng xuống.', 'Vẽ to hơn một chút, liền một nét nhé.'][Math.floor(Math.random() * 2)]; }, xong: (d) => { document.body.classList.remove('phep'); goiMua(d); } });
}
function goiMua(d) {
  const r = R.castRain(S, d); if (!r) return; const P = field.plots, x = P.map((p) => p.x), z = P.map((p) => p.z), a = Math.min(...x), b = Math.max(...x), c = Math.min(...z), e = Math.max(...z);
  mua.start({ x: (a + b) / 2, z: (c + e) / 2, w: (b - a) / 2 + 1.6, d: (e - c) / 2 + 1.6 }, r.tot); field.acc = 9; snd.sam(); snd.phep(); shake.v = 0.6; $('#phepLoi').textContent = 'Vẽ một vòng tròn, rồi kéo thẳng xuống.'; if (S.order.viec?.[0] !== 'mua') hint(r.tot ? 'Nét đũa tuyệt đẹp! Mưa kèm cầu vồng, cây lớn thêm một đoạn.' : 'Mưa rồi! Mọi luống đều đủ nước.', 5); save();
}
$('#dua').onclick = () => { snd.start(); moPhep(); }; $('#thoiPhep').onclick = () => { dua.close(); document.body.classList.remove('phep'); $('#phepLoi').textContent = 'Vẽ một vòng tròn, rồi kéo thẳng xuống.'; };

/* ---------- xây ---------- */
/** Câu nhắc lúc đang nhấc nhà: chỗ này nhà có che mất ruộng không. */
const nhacNho = (c) => { if (c.k !== 'hangsoc') return null; nhaCua.hop(c.x - 0.76, c.z + 0.255); const { luong, mon } = nhaCua.khuat(S); return luong ? `Nhà sẽ đứng chắn trước ${luong} luống. Chạm vào luống là nhìn xuyên qua được` : mon > 2 ? `Nhà sẽ đứng chắn trước ${mon} món` : null; };
/** Chỗ máy quay ngắm lúc đổi màu: x, độ cao, z, cự ly máy ngang, cự ly máy dọc, độ cao chùm sao mừng. */
const choSon = (cho) => { if (cho === 'nha') { const q = SPOT.nha, n = innerWidth > innerHeight; return [q.x, n ? 0.6 : 1.7, q.z, 38, 31, 3.4]; } if (cho === 'kho') return [SPOT.kho.x, 0.2, SPOT.kho.z, 23, 23, 1.4]; const [x, z] = R.center(R.ITEMS[cho], S.do.find((o) => o.k === cho)), cao = cho === 'choitra' || cho === 'nhahagrid' ? 0.9 : 1.4; return [x, cao, z - 0.4, 27, 25, cao + 1.4]; };
const xay = new Xay({
  tatNhac: () => { $('#hint').classList.remove('on'); hintT = 0; },
  ao: { mac: (thu) => aoNha.mac(S, thu), luu: () => { save(); drawn = ''; }, thoi: () => thaMay(), nhin: (cho) => { const [x, y, z, a, b] = choSon(cho), ngang = innerWidth > innerHeight; quay(x, y, z + (ngang ? 1.6 : 0.8), ngang ? a : b); },
    mung: (cho) => { const [x, , z, , , cao] = choSon(cho); snd.win(); snd.coin(); buzz(14); if (!calm) bits.burst(x, cao, z + 1.4, 70, ['#ffc23c', '#fff1d6', '#7fe0d6', '#e27c93'], { out: 3, up: 3.6, size: 0.05, life: 1.3, g: 5 }); } },
  get S() { return S; }, scene, vuon, field, snd, hint, ground: (...a) => ground(...a), pan: (dx, dy) => pan(dx, dy, (2 * (view.d / view.zoom) * Math.tan(0.2094)) / innerHeight), icon: (k) => icon[`x-${k}`] ?? icon[k], cuaHang: () => { xay.close(); cuaHang.mo(); }, denGan: (x, z) => { const [a, b] = toScreen(x, 1, z); if (a < 60 || a > innerWidth - 60 || b < 150 || b > innerHeight - 160) nhinToi(x, z); }, lam: (giau) => bay(giau), co: (k) => coHinh(k), trungNha: (px, py) => { ground(px, py); return nhaCua.trung(ray.ray) ?? vuon.trung(ray.ray); }, khuatNha: () => { const { luong, mon } = nhaCua.khuat(S); return luong + mon > 0; }, nhacNho, tai: (k) => taiBo(boCua(k)), mid: () => ground(innerWidth / 2, innerHeight * 0.52, 0),
  xong: (k, x, z, d, gia = 0) => { if (k) khaySau = performance.now() + 350; bay(); save(); if (k) { snd.thump(); snd.go(); buzz(14); bits.burst(x, 0.2, z, 22, ['#8a6238', '#b98a55', '#7aa04a', '#fff1d6'], { up: 2.2, out: 2, size: 0.05, life: 0.7 }); } if (gia < 0) { const [a, b] = toScreen(x, 0.6, z); num(a, b, `+${-gia}`, 'Sickle'); snd.coin(); } if (k && !d) veSauMua(); if (['den', 'xay'].includes(S.order.viec?.[0]) && R.ready(S)) xay.close(); },
});
/* Khay Xây chỉ liệt kê món dựng được, nên món của truyện đang nằm chờ (CAU_KHAY) được thêm vào đầu khay ở đây. */
{ const ve = xay.ve; xay.ve = function () { ve.call(this); if (this.ao.on || !['tat', 'san'].includes(this.muc)) return; const L = Object.keys(CAU_KHAY).filter((k) => R.stock(S, k) > 0); if (L.length) this.khay.insertAdjacentHTML('afterbegin', L.map((k) => `<button class="mon can" data-mon="${k}" aria-pressed="${this.cam?.k === k}"><img src="${icon[`x-${k}`]}" alt="" draggable="false"><b>${R.ITEMS[k].vi}</b><small class="can">Có sẵn 1</small></button>`).join('')); }; }
/** Cửa hàng Hẻm Xéo: món nào mua được thì mở Xây và cầm sẵn món đó, bấm Đặt mới trừ tiền. */
const cuaHang = new CuaHang({ get S() { return S; }, open, sheet, snd, hint, icon: (k) => icon[k], luu: () => { save(); drawn = ''; }, lay: (k) => { xay.open(); if (choXay) choXay.hang = true; xay.lay(k); }, son: (cho) => { const co = cho === 'nha' || cho === 'kho' || coHinh(cho); if (co) xay.son(cho); else { taiBo(boCua(cho)); hint('Nhà đang tải về, chờ chút rồi bấm lại nhé.'); } }, tai: (k) => { if (!coHinh(k)) taiBo(boCua(k)); }, sua: () => moSua(), get soTrai() { return soTrai; } });
/* Vào Xây thì nhớ chỗ máy quay đang đứng, bấm Xong là về đúng chỗ đó. Nhà mua ở cửa hàng đặt xong cũng vậy, sau khi kịp ngắm một chút. */
let choXay = null; { const mo = xay.open, dong = xay.close; xay.open = function () { if (!this.on) choXay = { x: view.pan.x, z: view.pan.z, zoom: view.zoom, hang: false }; mo.call(this); }; xay.close = function () { const c = this.on && choXay; dong.call(this); if (!c) return; choXay = null; if (!dang && !pho?.o) luotVe(c.x, c.z, c.zoom); }; }
const veSauMua = () => { const c = choXay; if (!c?.hang) return; c.hang = false; setTimeout(() => { if (choXay === c && !xay.cam && !dang) luotVe(c.x, c.z, c.zoom); }, 1100); };
$('#cuaHang').onclick = () => { snd.start(); snd.pop(); cuaHang.mo(); };
$('#xay').onclick = () => { snd.start(); xay.open(); }; $('#xongXay').onclick = () => xay.xong();

/* ---------- thao tác trên ruộng ---------- */
const act = { dau: null, xa: 0, ria: false, kind: null, x: 0, z: 0, n: 0, move: 0, done: new Set(), cho: -1, choT: 0, lien: 0, vun: 0, goc: null, gat: false }; // goc: lần chạm này bắt đầu ở luống chưa chín (xem, tưới, vun), gặp luống chín thì gặt, qua rồi làm tiếp việc cũ. gat: lần chạm này đã gặt gì chưa. cho: luống đã đủ để gặt, đang chờ xem có quét nốt không. lien: số luống gặt sạch liền tay. vun: số luống vừa vun trong lần chạm này. dang: luống đã quét dở từ lần chạm trước, gặt nốt được nhưng không tính là gặt sạch
const buzz = (ms) => { if (CD.rung) try { navigator.vibrate?.(ms); } catch { /* không có rung */ } };
const need = (p, i = S.plots.indexOf(p)) => (khach ? (p.crop && p.g < 1 && p.wet <= 0.35 ? 'tuoi' : 'xem') : p.crop && p.g >= 1 ? 'gat' : p.crop && p.wet <= 0.35 ? 'tuoi' : !p.crop ? (seed === 'phan' ? 'bon' : 'gieo') : seed === 'phan' && !(R.canVun(S, i) && (p.soil >= 3 || S.bag.phan < 1)) ? 'bon' : R.canVun(S, i) ? 'vun' : 'xem'); // đang cầm phân mà đất đã đủ màu mỡ thì xoa tay vẫn vun được mầm
/** Luống có việc nằm sát bên chỗ chạm: ngón tay đặt lệch mép một chút vẫn là muốn quét luống đó, không phải kéo cả trại. */
const luongRia = (x, z) => { let best = -1, bd = 0.6; field.plots.forEach((f, i) => { if (!S.plots[i] || need(S.plots[i], i) === 'xem') return; const d = Math.hypot(Math.max(0, Math.abs(x - f.x) - CO_LUONG / 2), Math.max(0, Math.abs(z - f.z) - CO_LUONG / 2)); if (d < bd) { bd = d; best = i; } }); return best; };
function begin(i, x, z) { field.liem = R.tamLiem(S); act.ria = false; act.kind = need(S.plots[i]); act.n = act.lien = act.vun = 0; act.vunO = null; act.daVun = new Set(); act.qua = {}; act.cho = -1; act.dang = new Set(field.plots.flatMap((f, q) => (f.cut && field.cutShare(q) > 0 ? [q] : []))); act.done.clear(); act.x = x; act.z = z; act.goc = ['xem', 'tuoi', 'vun'].includes(act.kind) ? act.kind : null; act.gat = false; act.tuoiKho = false; if (act.dau) return; /* đặt tay lên biểu tượng: chưa làm gì, đợi xem là chạm hay quét */ if (act.kind === 'xem') { info(i); if (khach) { act.kind = null; return; } } stroke(x, z, x, z); }
/** Luống i còn bao lâu nữa chín. Đất khô thì nói cả hai số: tưới ngay, và để vậy. */
const conCay = (i) => (S.plots[i].wet <= 0 && R.conLai(S, i) > R.conTuoi(S, i) ? `đất đang khô: tưới ngay thì còn ${gioRo(R.conTuoi(S, i))}, để vậy thì ${gioRo(R.conLai(S, i))}` : `còn ${gioRo(R.conLai(S, i))} nữa thì chín`);
/** Biểu tượng trên luống trống ở ngay dưới ngón tay: ['ngheo' | 'lap', luống]. Chạm trên mặt ruộng thì vùng chạm là 24 điểm ảnh quanh nó; chạm ngoài ruộng thì phải trúng đúng hình, kẻo cướp cú chạm của vạc, lò đứng cạnh. */
function trungDau(px, py) { if (!R.CROPS[seed]) return null; /* cầm phân bò thì chạm là bón luôn */ let best = null, bd = 24; const ngoai = field.at(...ground(px, py, 0.15)) < 0; for (const [ten, L] of [['lap', lap], ['ngheo', ngheo]]) L.d.forEach((o, i) => { if (!o.visible || L.k[i] < 0.5 || !S.plots[i]) return; const [a, b] = toScreen(o.position.x, o.position.y, o.position.z), d = Math.hypot(a - px, b - py); if (d <= bd && (!ngoai || d <= Math.abs(toScreen(o.position.x, o.position.y + o.scale.y / 2, o.position.z)[1] - b) + 2)) { bd = d; best = [ten, i]; } }); return best; }
let dauCu = null; // biểu tượng vừa giải thích: [luống, hạt đang cầm, lúc chạm]. Chạm lại chính luống đó trong 8 giây thì gieo
/** Chạm đơn vào biểu tượng thì chỉ nói nó là gì, hậu quả ra sao, chữa thế nào. Không gieo. */
function giaiDau([ten, i]) {
  if (!R.CROPS[seed]) return; dauCu = [i, seed, performance.now()]; const c = R.CROPS[seed].vi.toLowerCase(), dat = R.SOIL_NAMES[S.plots[i].soil]; snd.pop(); hint(ten === 'lap' ? `Dấu trồng lặp: vụ trước luống này đã trồng ${c}. Trồng ${c} nữa thì mất 1 phần thu hoạch. Nên chọn hạt khác bên dưới. Chạm lần nữa nếu vẫn muốn gieo.` : `Dấu đất nghèo: luống này đất ${dat}, gieo ${c} thì được ít hơn. Trồng đậu hoặc quét phân bò cho đất tốt lại. Chạm lần nữa nếu vẫn muốn gieo.`, 8);
}
function info(i) { const p = S.plots[i]; if (khach) { hint(p.crop ? `${R.CROPS[p.crop].vi} của ${khach.ban.ten}, ${p.g >= 1 ? 'chín rồi' : `lớn ${Math.floor(p.g * 100)}%`}.` : 'Luống này còn trống.', 3); return; } const y = R.yieldOf(S, p); hint(`${R.CROPS[p.crop].vi} ${conCay(i)}.${chuGiup('luong', i)} Đất ${R.SOIL_NAMES[p.soil]}. ${R.canVun(S, i) ? 'Quét ngang luống để vun gốc cho mau lớn. ' : ''}${S.can ? canThu(p, y.n) : `Sẽ được ${y.n}${y.why.length ? ` (${y.why.join(', ')})` : ''}.`}`, S.can ? 5.5 : 4.5); }
const VUN_DU = 1.4; // quét qua hơn nửa bề ngang luống là vun xong, quét ở chỗ nào trong luống cũng được
function stroke(x0, z0, x1, z1) {
  const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.ceil(L / 0.3)), dx = L ? ((x1 - x0) / L) * 2 : 0, dz = L ? ((z1 - z0) / L) * 2 : 0;
  for (let q = 1; q <= n; q++) {
    const x = lerp(x0, x1, q / n), z = lerp(z0, z1, q / n), i = field.at(x, z); if (act.cho >= 0 && i !== act.cho) gatXong(act.cho); if (i < 0) continue; const p = S.plots[i]; if (act.goc && !khach) { const k = need(p, i); act.kind = ['gat', 'tuoi', 'vun'].includes(k) ? k : act.goc; } /* đặt tay ở luống còn xanh rồi quét tiếp thì luống nào chín vẫn gặt, luống nào khát vẫn tưới */ const [px, py] = toScreen(field.plots[i].x, 0.6, field.plots[i].z);
    if (act.kind === 'gat' && p.crop && p.g >= 1) { act.gat = true;
      const crop = p.crop, cut = field.cutAt(i, crop, x, z); if (!cut.length) continue;
      chop(crop, cut, dx, dz, p.giong); snd.cut(act.n++, crop); buzz(7);
      const phan = field.cutShare(i); if (phan >= SACH) gatXong(i); else if (phan > (crop === 'lua' ? 0.6 : 0.55)) { act.cho = i; act.choT = 0.7; }
    } else if ((act.kind === 'vun' || act.kind === 'tuoi') && p.crop && p.g < 1) { /* một đường quét làm cả hai việc: luống khát thì tưới, luống có mầm thì vun luôn */
      if (!act.done.has(i)) { act.done.add(i); const kho = p.wet <= 0; /* đúng ngưỡng hiện giọt nước ở trại mình */ if (R.water(S, i)) { if (kho) act.tuoiKho = true; snd.splash(); buzz(8); if (khach) thamBan.tuoi(i); else { if (guide === 1) { guide = 2; guideT = 2; } save(); } } }
      if (khach || act.daVun.has(i) || !R.canVun(S, i)) continue; act.qua[i] = (act.qua[i] ?? 0) + L / n; if (!L) continue; if (act.n++ % 3 === 0) snd.la(); for (let k = 0; k < 3; k++) bits.add(x + (Math.random() - 0.5) * 0.5, 0.2, z + (Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 1.6, 1 + Math.random(), (Math.random() - 0.5) * 1.6, 0.035, 0.03, 0.035, k % 2 ? '#8a5c38' : '#7cc04a', 0.6, 5);
      if (act.qua[i] < VUN_DU) continue; act.daVun.add(i); act.vun += 1; const g0 = p.g; if (!R.vunGoc(S, i)) continue; field.acc = 9; snd.seed(); snd.pop(); buzz(12); act.vunO = [px, py, Math.round((p.g - g0) * 100)]; bits.burst(field.plots[i].x, 0.7, field.plots[i].z, 20, ['#7cc04a', '#b8e07a', '#8a5c38'], { out: 1.9, up: 2.4 }); if (p.g >= 1) snd.coin(); save();
    } else if (act.kind === 'gieo' && !p.crop && !act.done.has(i)) {
      act.done.add(i); const yeu = R.datYeu(p, seed); if (!R.sow(S, i, seed)) continue;
      const la = L5.gieoGiong(S, i); field.planted(i, seed, x, z, clock); field.acc = 9; snd.seed(); if (la) { snd.phep(); bits.burst(field.plots[i].x, 0.6, field.plots[i].z, 40, [L5.GIONG[la][3], '#fff6cf', '#ffe27a'], { out: 2, up: 3.4, g: 2, life: 1.4 }); hint('Có mầm lạ lẫn trong luống này! Chăm kỹ rồi gặt nhé.', 6); } buzz(10); for (let k = 0; k < 22; k++) bits.add(x, 0.95, z, (Math.random() - 0.5) * 3.4, 0.6 + Math.random(), (Math.random() - 0.5) * 3.4, 0.03, 0.03, 0.03, k % 2 ? '#f2cf86' : '#a5673f', 0.8);
      if (la); else if (p.last === seed /* gieo xong mà vẫn còn dấu giống cũ là có bị tính lặp */) { if (meoMoi('lap1') || meoMoi('lap2') || meoMoi('lap3')) hint('Trồng lặp giống cũ: mất 1 phần thu hoạch. Luống nào có hai mũi tên xoay vòng thì đổi giống khác nhé.', 5); } else if (guide === 2) guide = 3; else if (yeu && meoMoi('datyeu')) hint(`Đất ${R.SOIL_NAMES[p.soil]} nên vụ này được ít hơn. Vụ sau trồng đậu hoặc bón phân trước nhé.`, 6); save();
    } else if (act.kind === 'bon' && !act.done.has(i)) {
      act.done.add(i); if (R.fertilize(S, i)) { snd.seed(); num(px, py, 'Đất tốt lên', R.SOIL_NAMES[p.soil]); bits.burst(field.plots[i].x, 0.7, field.plots[i].z, 34, ['#6d4528', '#8a5c38', '#7cc04a'], { out: 2.2, up: 2.2 }); save(); } else { hint(S.bag.phan ? 'Đất này đã màu mỡ rồi.' : 'Hết phân. Cho bò Cúc ăn đậu để có thêm.'); snd.no(); }
    }
  }
}
/** Quét đống tuyết dưới tay: kéo qua lại cho tan. Hết cả sân thì nặn thêm một phần người tuyết. */
function quetDong(x, z, d) {
  const q = tuyet.cham(x, z); if (q < 0) return; const [a, y, b] = tuyet.o[q]; if (Math.random() < 0.3) snd.la(); if (!tuyet.quet(q, d)) return; const r = R.quetTuyet(S, q); if (!r) return; snd.pop(); buzz(12); bits.burst(a, y + 0.4, b, 26, ['#ffffff', '#dcebf8', '#f4faff'], { up: 3, out: 2.4, size: 0.06, life: 1, g: 5 }); tuyet.dat(S); const [px, py] = toScreen(a, 0.7, b); drawn = '';
  if (r.con) { num(px, py, 'Sạch', `còn ${r.con} đống`); save(); return; }
  num(px, py, `+${r.phan}`, 'phân bón'); fly('phan', px, py, '[data-seed=phan]', r.phan); snd.win(); save(); if (!r.nan) { hint('Sân sạch bong. Người tuyết đứng gác, bạn cứ yên tâm nướng bánh.', 5); return; }
  const n = tuyet.nguoi(); if (n) { quay(n[0], 0.8, n[2], calm ? view.d : view.d * 0.6); setTimeout(() => { bits.burst(n[0], 1.4, n[2], 40, ['#ffffff', '#dcebf8', '#ffe27a'], { up: 3.6, out: 2.6, size: 0.06, life: 1.4, g: 4 }); snd.big(); }, 700); setTimeout(thaMay, 3400); }
  hint(['Tuyết quét được vừa đủ nặn thân người tuyết. Mai quét tiếp nhé!', 'Người tuyết có mình và hai tay rồi. Còn thiếu mỗi cái đầu.', 'Người tuyết xong rồi! Chạm vào để đổi khăn bốn Nhà. Harry gửi thêm một chiếc đèn, mở Xây để bày.'][r.nan - 1], 6);
}
/** Chạm người tuyết: chưa xong thì nhắc, xong rồi thì đổi khăn. */
function chamTuyet() { snd.start(); const n = tuyet.nguoi(); if (!R.doiKhan(S)) { hint(R.conTuyet(S) ? 'Quét hết tuyết trong sân thì nặn tiếp được.' : 'Mai có tuyết mới, mình nặn tiếp.'); snd.pop(); return; } snd.pop(); tuyet.dat(S); bits.burst(n[0], 1.7, n[2], 14, ['#ffffff', '#ffe27a'], { up: 2, out: 1.6, size: 0.05, life: 0.9, g: 3 }); hint(`Khăn nhà ${['Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'][S.tuyet.khan]}.`, 2.5); save(); }
/** Dời hẳn khung nhìn tới (a, c), máy quay thả ra là đứng yên. gan: phóng gần ít nhất chừng này. */
function nhinToi(a, c, gan = 0) {
  const rx = K.moRong(S) ? 12.5 : 8.5; if (gan && view.zoom >= gan && Math.hypot(a - view.t.x - view.pan.x, c - view.t.z - view.pan.z) < 2.2) return; view.gocDich = 0; if (gan) view.zoom = Math.max(view.zoom, gan); const dm = dMaxMep(a, c, 0); if (dm < 1e8 && view.d / view.zoom > dm) view.zoom = clamp(view.d / (dm * 0.96), 0.72, 2.4);
  view.pan.set(clamp(a - view.t.x, -rx, rx), 0, clamp(c - view.t.z, -8, 12.5)); khepNhin(); quay(view.t.x + view.pan.x, view.t.y, view.t.z + view.pan.z, view.d / view.zoom); setTimeout(thaMay, 700);
}
/** Bới xong ụ phù sa: người nhận ra món đó kể một câu. */
function xongBoi(r) {
  save(); drawn = ''; if (!r.mon) { const [x, y] = toScreen(CHO_BAI[0], 0.9, CHO_BAI[1]); if (r.phan) num(x, y, `Phấn ${r.phan.n}/${r.phan.can}`, L5.GIONG[r.phan.id][2].toLowerCase()); hint('Lần này suối mang tới một nhúm phấn lạ. Sổ giống có thêm phấn rồi.', 4); return; }
  const [, ten, ai, loi] = r.mon; setTimeout(() => { if (sheet.open || dang) return; open(`<div class="speaker">${pic(ai, TEN[ai])}<div><h2>${ten}</h2><p>${loi}</p></div></div><p class="phu">Món thứ ${daBoi(S).length} trên ${PHU_SA.length} suối để lại.${r.mau ? ` Đủ ${r.mau} món, bác Arthur pha được màu sơn ${mauDat('p', r.mau)}. Vào Xây để sơn nhà.` : ''}</p><button class="go wide">Cất vào sổ</button>`, (b) => { b.querySelector('.go').onclick = () => sheet.close(); }); }, 700);
}
function xongHat(r) {
  save(); drawn = ''; const [x, y] = toScreen(CHO_NAM[2][0], 1.2, CHO_NAM[2][1]); if (r.phan) num(x, y, `Phấn ${r.phan.n}/${r.phan.can}`, L5.GIONG[r.phan.id][2].toLowerCase());
  hint(r.mau ? `Thuộc ${r.so} bài rồi! Nấm tặng màu sơn ${mauDat('n', r.mau)}. Vào Xây để sơn nhà.` : r.moi ? `Cháu thuộc bài “${r.ten}” rồi. Mai nấm dạy bài khác.` : `Cả vòng nấm hát lại bài “${r.ten}” cho cháu nghe.`, 5);
}
/** Từ bảng Hôm nay tới thẳng chỗ làm việc đó. */
function lamViec(k) {
  if (k === 'don' || k === 'lon' || k === 'qua') { openOrder(); if (k !== 'don') $(`[data-sang=${k}]`)?.closest('.row').scrollIntoView({ block: 'center' }); return; }
  if (k === 'hoi') { openHoi(); return; } sheet.close();
  if (k === 'tuyet') { const q = tuyet.o?.findIndex((_, i) => !(S.tuyet.quet & (1 << i))) ?? -1; if (q < 0) { hint('Sân sạch rồi. Mai có tuyết mới.'); return; } const [a, , c] = tuyet.o[q]; nhinToi(a, c); hint('Kéo tay qua lại trên đống tuyết cho tan.', 4); return; }
  if (k === 'phusa') { nhinToi(...CHO_BAI, 1.4); hint('Chạm vào ụ phù sa để bới.', 4); return; }
  if (k === 'tro') { const id = loiMoi(S); if (id) tro.moi(id); return; } if (k === 'tho') { if (S.tho) soTrai.lon(S.tho.k); return; } if (k === 'anh') { mayAnh.mo(); return; } if (k === 'mua') moPhep();
}
/** Quét sạch tới mức này trong một lần chạm thì tính là gặt khéo. */
const SACH = 0.9;
/** Gặt xong luống i: phần còn sót tự rụng theo. Quét sạch thì nông sản nặng cân hơn, sạch liền mấy luống thì nặng thêm nữa. */
function gatXong(i) {
  act.cho = -1; const p = S.plots[i], f = field.plots[i]; if (!p?.crop || p.g < 1) return; const crop = p.crop, [px, py] = toScreen(f.x, 0.6, f.z), sach = field.cutShare(i) >= SACH && !act.dang?.has(i); act.lien = sach ? act.lien + 1 : 0; const lien = act.lien, kheo = sach ? Math.min(1, 0.4 + 0.3 * (lien - 1)) : 0;
  const rest = field.leftover(i), gi = p.giong, ph = L5.thuPhan(S, i), lc = R.bacLiem(S), r = R.harvest(S, i, kheo), gm = L5.ghiGiong(S, i, gi), tr = S; if (gioTrai !== S) { gioTrai = S; for (const k in choGio) delete choGio[k]; hangCo = null; } choGio[crop] = (choGio[crop] ?? 0) + r.n; save(); baoLai(ph, gm, px, py, i); if (R.bacLiem(S) > lc) { snd.big(); setTimeout(() => { num(innerWidth / 2, innerHeight * 0.4, 'Liềm sắc hơn', `bậc ${R.bacLiem(S)}`); hint('Tay quen việc rồi: từ giờ mỗi đường quét rộng hơn hẳn.', 5); }, 900); } if (crop === 'lua') field.cutAt(i, crop, f.x, f.z, 9); field.cleared(i); field.acc = 9;
  rest.forEach((c, j) => setTimeout(() => { chop(crop, [c], 0, 0, gi); if (j % 4 === 0) snd.cut(act.n++, crop); }, j * 14));
  setTimeout(() => { num(px, py, `+${r.n}`, sach && r.can ? (lien > 1 ? `gặt sạch liền ${lien} luống` : 'gặt sạch') : r.why[0] ?? ''); fly(crop, px, py, `[data-seed=${crop}]`, r.n, (cuoi) => { if (gioTrai === tr) { choGio[crop] = Math.max(0, (choGio[crop] ?? 0) - 1); const b = $(`[data-seed="${crop}"] i`); if (b) { const m = soGio(crop); b.textContent = m; b.classList.toggle('zero', !m); } } if (cuoi) save(); }); snd.win(); if (sach && r.can) bits.burst(f.x, 0.8, f.z, 10 + 8 * Math.min(3, lien), ['#ffe27a', '#fff6cf', '#ffc23c'], { out: 2.2, up: 3.2, size: 0.045, life: 1.1, g: 3 }); buzz(24); shake.v = 0.7; khoeCan(r, i, px, py); }, 120 + rest.length * 14);
  if (guide === 0 && (R.ready(S) || !S.plots.some((q) => q.crop && q.g >= 1))) { guide = 1; guideT = 1.2; hintT = 0.01; } if (!sach && r.can && !r.can.moi && meoMoi('gatsach')) setTimeout(() => hint('Quét kín cả luống trong một lần chạm thì nông sản nặng cân hơn. Liền tay mấy luống càng nặng.', 6), 1600);
}
/** Nhấc tay: gặt nốt luống đang chờ, còn luống quét dở thì nói rõ là chưa xong. */
function nhacTay(cham) {
  if (act.kind === 'gat' || act.gat) { if (act.cho >= 0) gatXong(act.cho); else { const i = field.plots.findIndex((f, q) => S.plots[q]?.crop && S.plots[q].g >= 1 && f.cut && field.cutShare(q) > 0); if (i >= 0) { const f = field.plots[i], [a, b] = toScreen(f.x, 0.6, f.z); if (cham) num(a, b, 'Quét ngón tay', 'qua luống để gặt'); else num(a, b, 'Còn nữa', 'quét thêm một đường'); snd.pop(); } } }
  if (act.vunO) num(act.vunO[0], act.vunO[1], `+${act.vunO[2]}%`, act.vun > 1 ? `${act.vun} luống lớn thêm` : 'cây lớn thêm'); act.vunO = null;
  if (act.kind === 'vun' && !act.vun && !act.gat) { const i = field.at(act.x, act.z); if (cham && i >= 0) info(i); else if (i >= 0) hint('Quét ngang cả luống thì mới vun xong gốc.', 3); }
  act.cho = -1;
}
/** Báo phấn lai và giống mới sau khi gặt. */
function baoLai(ph, gm, x, y, i) {
  if (gm?.nhuom) { setTimeout(() => { num(x, Math.max(y - 40, Math.min(210, innerHeight * 0.46)), `Giỏ ${gm.nhuom}/${gm.can}`, L5.GIONG[gm.id][2]); if (gm.nhuom >= gm.can) { snd.win(); hint(`Bác Molly nấu xong nồi sơn màu ${L5.GIONG[gm.id][2].toLowerCase()}. Vào Xây, chạm Hang Sóc rồi Đổi màu để sơn.`, 6); } }, 1750); return; }
  if (gm) { snd.big(); bits.burst(field.plots[i].x, 1.2, field.plots[i].z, 60, [L5.GIONG[gm.id][3], '#fff6cf', '#ffc93f'], { out: 3, up: 4.6 }); void taiBo('giong'); void hinhGiong(gm.id, icon[L5.GIONG[gm.id][0]]).then((hinh) => { const q = field.plots[i]; choXem.giong = { hinh, at: [q.x, 1.9, q.z], lam: () => { moSoGiong(SO5, gm.id); for (const [, m] of gm.qua) if (m.mon) hint(`${R.ITEMS[m.mon].vi} nằm trong khay Xây rồi.`, 5); } }; }); setTimeout(() => { num(x, y, L5.GIONG[gm.id][2], 'giống mới!'); hint(`${L5.GIONG[gm.id][2]}, giống mới của trại! Chạm vào bong bóng để ghi vào sổ.`, 6); }, 1750); return; }
  if (!ph) return; const [c, b] = L5.GIONG[ph.id].map((k) => R.CROPS[k]?.vi.toLowerCase());
  if (ph.kho) { if (!S.lai?.nhac && ph.n === 0) { cuaMinh().lai ??= { phan: {}, co: [], chon: {}, moc: 0 }; S.lai.nhac = 1; hint(`${b[0].toUpperCase()}${b.slice(1)} trồng cạnh ${c} mà tưới đều thì lai được giống lạ đấy.`, 6); } return; }
  setTimeout(() => num(x, Math.max(y - 40, Math.min(210, innerHeight * 0.46)), `Phấn ${ph.n}/${ph.can}`, `${c} × ${b}`), 1750); if (ph.du) setTimeout(() => hint(`Đủ phấn rồi! Gieo ${c} lần tới sẽ mọc ra giống lạ.`, 6), 2300); else if (ph.n === 1 && !S.lai?.co?.length) setTimeout(() => hint(`Phấn ${b} dính sang ${c}! Gặt thêm ${ph.can - 1} lần như vậy là có giống lạ.`, 6), 2300);
}
const SO5 = { get S() { return S; }, open, sheet, snd, hint, icon: (k) => icon[k], luu: () => { drawn = ''; save(); } };
function chop(crop, pts, dx, dz, giong) {
  const mg = giong ? mauGiong(giong) : null, col = mg ? [L5.GIONG[giong][3], '#63a84a', '#fff4da'] : { lua: ['#ffc93f', '#f2b134', '#fff0b8'], dau: ['#e8503a', '#63a84a', '#f0743c'], bi: ['#ff8a1f', '#62a546', '#ffb35c'], dautay: ['#e5322d', '#6fae43', '#ff8a7a'], sam: ['#c9a06a', '#5aa85a', '#8f6636'], man: ['#f7a13a', '#5aa765', '#ffd08a'], ken: ['#ffd83a', '#ff9a1f', '#fff2a8'], nhay: ['#8a4fc0', '#b98be0', '#6fb060'] }[crop];
  for (const [x, z] of pts) { fling.add(crop, x, z, dx, dz, mg); const n = crop === 'lua' ? 4 : crop === 'ken' ? 5 : 7; for (let i = 0; i < n; i++) bits.add(x, 0.5 + Math.random() * 0.4, z, dx * 0.7 + (Math.random() - 0.5) * 2.2, 1.6 + Math.random() * 2.4, dz * 0.7 + (Math.random() - 0.5) * 2.2, 0.028, crop === 'lua' ? 0.06 : 0.035, 0.028, col[i % 3], 0.9, 6); }
}

/** Câu nói bâng quơ trên đầu một người trong lúc chơi: không chặn tay, tự tan. */
let nhoAi = null, nhoT = 0, dangChao = false; const daNoi = new Map();
{ const chao0 = sinh.chao.bind(sinh); sinh.chao = (ten) => { dangChao = true; try { chao0(ten); } finally { dangChao = false; } }; }
{ lun.cho = (x, z, R0) => {
  if (!khoi.length) datKhung();
  let tot = null, xaTot = -1e9;
  for (const le of [28, 14]) for (let i = 0; i < 36; i++) {
    const a = Math.random() * 6.2832, d = 1.4 + Math.random() * R0, px = clamp(x + Math.cos(a) * d, -7, 7), pz = clamp(z + Math.sin(a) * d, -3.4, 9.6);
    if (!lun.nav.free(px, pz)) continue;
    const [sx, sy] = chieuGoc(px, groundY(px, pz) + 0.45, pz);
    if (sx < 38 || sx > innerWidth - 38 || sy < 72 || sy > innerHeight - 72) continue;
    let gan = 1e9; for (const r of khoi) gan = Math.min(gan, Math.max(r.left - sx, sx - r.right, r.top - sy, sy - r.bottom));
    if (gan >= le) return [px, pz];
    if (gan > xaTot) { xaTot = gan; tot = [px, pz]; }
  }
  return tot ?? lun.nav.near(x, z);
}; }
const deThoai = (l, t, w, h) => {
  const hEl = $('#hint');
  if (hintT > 0 || hEl.classList.contains('on')) { const r = hEl.getBoundingClientRect(); if (r.width && l < r.right + 6 && l + w > r.left - 6 && t < r.bottom + 6 && t + h + 9 > r.top - 6) return true; }
  for (const p of document.querySelectorAll('#pins .pin:not([hidden])')) { const r = p.getBoundingClientRect(); if (r.width && l < r.right + 6 && l + w > r.left - 6 && t < r.bottom + 8 && t + h + 9 > r.top - 6) return true; }
  return false;
};
const lapThoai = (l) => { const cu = daNoi.get(l); return !!cu && Math.max(clock - cu[0], (performance.now() - cu[1]) / 1000) < 600; };
function noiNho(ten, l) {
  const e = $('#thoai'); if (!l) { nhoAi = null; e.hidden = true; return; }
  let cau = l;
  if (dangChao && lapThoai(cau)) { for (let i = 0; i < 6 && lapThoai(cau); i++) cau = sinh.cau(ten) || cau; }
  if (!dangChao && lapThoai(cau)) { nhoAi = null; e.hidden = true; queueMicrotask(() => { if (!nhoAi) { sinh.dap = null; sinh.cap = null; sinh.capT = 0; sinh.noiT = Math.min(sinh.noiT, 5); } }); return; }
  e.innerHTML = `<b>${TEN[ten] ?? ''}</b> ${cau}`; e.hidden = false;
  const [x, y] = toScreen(...folk.dau(ten)), w = e.offsetWidth, h = e.offsetHeight, lx = clamp(x - w / 2, 10, innerWidth - w - 10), ty = clamp(y - h - 12, 64, innerHeight - h - 60);
  const ngoai = y < 40 || y > innerHeight || x < 0 || x > innerWidth;
  if (ngoai || deThoai(lx, ty, w, h)) {
    nhoAi = null; e.hidden = true;
    if (dangChao) folk.noi(ten, cau.length * 0.05);
    else queueMicrotask(() => { if (!nhoAi) { sinh.dap = null; sinh.cap = null; sinh.capT = 0; sinh.noiT = Math.min(sinh.noiT, 5); } });
    return;
  }
  daNoi.set(cau, [clock, performance.now()]); nhoAi = ten; nhoT = 2.2 + cau.length * 0.055; folk.noi(ten, cau.length * 0.05);
  e.style.transform = `translate(${lx}px,${ty}px)`; e.style.setProperty('--x', `${clamp(x - lx, 20, w - 20)}px`);
  e.animate([{ opacity: 0, scale: '.86' }, { opacity: 1, scale: '1' }], { duration: 200, easing: 'cubic-bezier(.2,1.4,.4,1)' });
}
function datNho(dt) { if (!nhoAi) return; const e = $('#thoai'), [x, y] = toScreen(...folk.dau(nhoAi)), w = e.offsetWidth, h = e.offsetHeight, l = clamp(x - w / 2, 10, innerWidth - w - 10), ty = clamp(y - h - 12, 64, innerHeight - h - 60); if ((nhoT -= dt) < 0 || dang || sheet.open || xay.on || view.film || y < 40 || y > innerHeight || x < 0 || x > innerWidth || deThoai(l, ty, w, h)) { nhoAi = null; e.hidden = true; return; } e.style.transform = `translate(${l}px,${ty}px)`; e.style.setProperty('--x', `${clamp(x - l, 20, w - 20)}px`); }

/* chạm vào vật */
/** Trò do người đang đứng trong sân giữ: chạm vào người là được mời chơi. */
const NGUOI = Object.entries(TRO).map(([id, t]) => [id, t.ai]), coTro = (ai) => NGUOI.some(([id, a]) => a === ai && moDuoc(S, id)), /* Harry và Luna chưa mở trò thì chạm vào chỉ chào */ choTro = (k) => (folk.by[TRO[k].ai]?.on ? folk.dau(TRO[k].ai) : CHO[TRO[k].cho]());
/** Chỗ đang có việc chờ tay người chơi được nhường trước người đứng chắn: thu hoạch nhường nhiều, cho ăn (tốn đồ) nhường ít. Chỉ nhường trước người; giữa hai đồ vật thì vật nào gần ngón tay hơn vẫn được. */
const nhuong = (k, vat) => (k === 'ga' && S.ga.trung > 0) || (k === 'cow' && S.cow.milk > 0) || ((k === 'oven' || k === 'vac') && S[k]?.ready) || (k === 'cay' && R.coMon(S, 'tao') && R.cayChin(S, vat)) ? 0.6 : (k === 'ga' && R.coMon(S, 'trung') && S.ga.an <= 0 && S.bag.lua > 0) || (k === 'cow' && !(S.cow.food > 0) && S.bag.dau > 0) ? 0.3 : 0;
/** Chỗ làm việc: chạm trúng thân nó thì là việc của nó, kể cả lúc chưa có gì chờ, trừ khi chạm đúng vào mặt người đứng chắn phía trước. */
const LAM_VIEC = new Set(['oven', 'vac', 'cow', 'ga', 'trai:que', 'trai:cuu']);
const aiO = (k, x) => { const p = /^(ng|ky)-/.test(k) && folk.by[k.startsWith('ng-') ? k.slice(3) : TRO[k.slice(3)]?.ai]; return p && Math.abs(p.x - x) < 0.01 ? p : null; };
/** Thân của mấy chỗ làm việc, tính từ chân: [x0, x1, cao, z0, z1]. Chạm vào đâu trên thân cũng là chạm nó, kể cả khi mèo nằm ngủ sát bên. */
const THAN = { oven: [-1, 1, 1.75, -0.8, 0.9], cow: [-0.95, 0.95, 1.5, -0.4, 0.4], ga: [-1.35, 1.35, 0.8, -1, 1.05], vac: [-0.5, 0.5, 1, -0.5, 0.5] }, hopThan = new THREE.Box3();
const trungThan = (k, x, z) => { const h = THAN[k], y = groundY(x, z); if (!h) return false; hopThan.min.set(x + h[0], y, z + h[3]); hopThan.max.set(x + h[1], y + h[2], z + h[4]); return !!ray.ray.intersectBox(hopThan, hit); };
/** Chạm vào mặt ruộng, khung gỗ hay ngọn cây ở mép trên luống: người đang đi ngang không được nhận cú chạm này. */
const trenRuong = (px, py) => { const [x, z] = ground(px, py, 0.15); return field.at(x, z, 0.6) >= 0; };
function tapThing(px, py) {
  const gia = vuon.parts.cupnha && choCup(), ruong = trenRuong(px, py); let coThan = false;
  const H = [
    ...(gia ? [['cup', gia[0], 0.8, gia[1], 44]] : []),
    ...S.do.flatMap((o) => { const it = R.ITEMS[o.k]; if (!it.ky || !coHinh(o.k)) return []; const [x, z] = R.center(it, o); return [[TRO[it.ky] ? `ky-${it.ky}` : `mon-${it.ky}`, x, o.k === 'otrung' ? 0.35 : 0.8, z, 34]]; }),
    ...S.do.filter((o) => o.k === 'cay').map((o) => { const [x, z] = R.center(R.ITEMS.cay, o); return ['cay', x, 1.35, z, R.coMon(S, 'tao') ? 44 : 1, o]; }), ['ga', SPOT.ga.x, 0.8, SPOT.ga.z, 48], ...(S.do.some((o) => o.k === 'vac') ? [['vac', SPOT.vac.x, 0.7, SPOT.vac.z, 46]] : []), ...choTrai(), ...(hoiTet?.d3.cho() ?? []), ...(tuyet.nguoi() ? [['tuyet', ...tuyet.nguoi(), 40]] : []),
    ...(luaTrai.dang ? [['lua', luaTrai.dang[0], 0.6, luaTrai.dang[1], 40]] : []), ...(vatNho.meo.co ? [['meo', vatNho.meo.x, 0.3, vatNho.meo.z, 26]] : []), ['cow', cow.pos.x, 0.8, cow.pos.z, 50], ['oven', SPOT.oven.x, 0.9, SPOT.oven.z, 50], ...(thuLa?.cho() ?? []), ['molly', SPOT.molly.x, 0.9, SPOT.molly.z, 44], ['nha', SPOT.nha.x, 2.4, SPOT.nha.z + 1.4, 84], ...(BEP.xuongMo(S) ? [['kho', SPOT.kho.x, 1.3, SPOT.kho.z + 0.8, 54]] : []), ...(S.stage >= 2 ? [['xe', SPOT.xe.x, 0.8, SPOT.xe.z, 54]] : []), ...['harry', 'hermione', 'luna', 'hagrid'].filter((t) => folk.by[t]?.on && folk.by[t].s.visible && !coTro(t)).map((t) => [`ng-${t}`, folk.by[t].x, 1.0, folk.by[t].z, t === 'hagrid' ? 46 : 34]), ...NGUOI.filter(([id, ai]) => folk.by[ai].on && folk.by[ai].s.visible && (!TRO[id].mo || moDuoc(S, id))).map(([id, ai]) => [`ky-${id}`, folk.by[ai].x, 1.0, folk.by[ai].z, 38]),
  ].map(([k, x, y, z, r, vat]) => { const p = aiO(k, x), [a, b] = toScreen(x, y, z), [c, d] = p ? toScreen(...folk.dau(p.ten)) : [a, b], l = (c - a) ** 2 + (d - b) ** 2, t = l ? Math.min(1, Math.max(0, ((px - a) * (c - a) + (py - b) * (d - b)) / l)) : 0; /* người thì đo tới cả đoạn từ ngực lên đầu, để chạm vào mặt vẫn trúng người */ const than = trungThan(k, x, z); coThan ||= than; return [k, Math.hypot(a + (c - a) * t - px, b + (d - b) * t - py) / (r * Math.max(1, view.zoom) * (innerWidth > 760 ? 1.25 : 1)), x, z, vat, p, t, than]; }).filter((a) => (a[1] < 1 || a[7]) && !(ruong && (a[5]?.way || a[5]?.duoi))).map(([k, xa, x, z, vat, p, t, than]) => [k, xa, x, z, vat, !!p, than ? xa * 0.5 : xa + (p?.way ? 0.25 : k === 'meo' ? (coThan ? 0.35 : -0.3) : 0), !!p && t > 0.55 && xa < 0.6 /* trúng mặt, không phải trúng ngực */, than]).sort((a, b) => a[6] - b[6]);
  /* vật gần nhất với người gần nhất: vật đang có việc chờ thì được cộng thêm phần nhường; chú mèo nhỏ cũng được nhường khi đứng sát người */
  const vat = H.find((a) => !a[5]), ng = H.find((a) => a[5]), T = !vat || !ng ? vat ?? ng : (vat[8] ? vat[1] : vat[6]) - Math.max(nhuong(vat[0], vat[4]), LAM_VIEC.has(vat[0]) && (vat[8] || vat[1] < 0.75) && !ng[7] ? (vat[8] ? 9 : 0.75) : 0) <= ng[6] ? vat : ng;
  if (T?.[0].startsWith('ng-')) { snd.start(); snd.pop(); sinh.chao(T[0].slice(3)); return; }
  if (T?.[0].startsWith('ky-')) { snd.start(); snd.pop(); bits.burst(T[2], 1, T[3], 10, ['#ffe27a', '#fff6cf', '#ffc23c'], { up: 2, size: 0.05, g: 1.5, life: 1 }); tro.moi(T[0].slice(3)); return; }
  if (T?.[0] === 'mon-floo') { snd.start(); snd.pop(); void thamBan.mo(); return; }
  if (T?.[0] === 'mon-xuong') { snd.start(); const o = S.do.find((q) => { const [a, b] = R.center(R.ITEMS[q.k], q); return R.ITEMS[q.k].ky === 'xuong' && a === T[2] && b === T[3]; }); gion?.cham(o); return; }
  if (T?.[0] === 'kho') { snd.start(); snd.pop(); void hogBang.moXuong(); return; }
  if (T?.[0].startsWith('mon-')) { snd.start(); snd.pop(); bits.burst(T[2], 1, T[3], 10, ['#ffe27a', '#fff6cf', '#ffc23c'], { up: 2, size: 0.05, g: 1.5, life: 1 }); ({ tet: () => chamTet(T[2], T[3]), hog: () => chamHog(T[2], T[3]), nang: () => moSua(), giong: () => moSoGiong(SO5), hoi: openHoi, anh: () => { const c = S.do.find((o) => o.k === 'mayanh'), [a, b] = c ? R.center(R.ITEMS.mayanh, c) : [99, 99]; if (Math.hypot(a - T[2], b - T[3]) < 0.4) mayAnh.mo(); else mayAnh.album(); }, cuoi: () => { const o = S.do.filter((q) => R.ITEMS[q.k].ky === 'cuoi').sort((a, b) => Math.hypot(R.center(R.ITEMS[a.k], a)[0] - T[2], R.center(R.ITEMS[a.k], a)[1] - T[3]) - Math.hypot(R.center(R.ITEMS[b.k], b)[0] - T[2], R.center(R.ITEMS[b.k], b)[1] - T[3]))[0]; if (o?.k === 'dongho10') xemKim(); else hint({ leucuoi: 'Vết vá hình con rồng nằm ở mặt sau.', sannhay: 'Percy vẫn lén tập bước nhảy ở đây lúc không ai nhìn.', banhcuoi: 'Ron thề là chỉ liếm một chút kem ở tầng dưới.' }[o?.k] ?? 'Đám cưới vui thật.', 4); }, sao: banPhao, truyen: () => { const [u, w] = toScreen(T[2], 1.7, T[3]); denTroi.tha((u / innerWidth) * 2 - 1, 1 - (w / innerHeight) * 2, { xa: 30, co: 1.5 / Math.sqrt(view.zoom), len: 0.2, dai: 9 }); snd.phep(); hint('Ngọn đèn bay lên, mang theo một điều ước.', 3.5); }, cap: () => vuiDo(T[2], T[3]), xe: () => vuiDo(T[2], T[3]), cu: () => hint(`${S.nha ? `Nhà ${NHA[S.nha]?.vi ?? ''}. ` : ''}Hang Sóc, có người ở từ lâu lắm rồi.`, 3.5) })[T[0].slice(4)]?.(); return; }
  if (T?.[0].startsWith('trai:')) { snd.start(); snd.pop(); bamTrai(T[0].slice(5)); return; }
  if (T?.[0] === 'tuyet') { chamTuyet(); return; }
  if (T?.[0] === 'lua') { snd.start(); const ai = luaTrai.chao(); if (ai) sinh.chao(ai); return; }
  if (T?.[0].startsWith('thu:')) { chamThu(T[0].slice(4)); return; }
  if (T?.[0] === 'meo') { snd.start(); vatNho.meo.chao(); return; } if (T?.[0] === 'cup') { xemCup(); return; }
  if (T?.[0] === 'cay') return tapCay(T[4]); if (T?.[0] === 'ga') return tapGa(); if (T?.[0] === 'vac') return tapOven('vac');
  if (T?.[0] === 'cow') tapCow(); else if (T?.[0] === 'oven') tapOven(); else if (T?.[0] === 'molly' || T?.[0] === 'nha') openOrder(); else if (T?.[0] === 'xe') { if (!S.mill) openMill(); else { car.fly(); folk.by.arthur.wave = 2.5; snd.start(); snd.big(); } }
}

/* ---------- sổ trại: cấp, khu đất, món lớn, xe hàng ---------- */
/** Tải thêm bộ mô hình khi trại tới lúc cần, xong thì bày lại. */
const daTai = {}, daCo = new Set();
function taiBo(bo) {
  return (daTai[bo] ??= hinhDu.then(() => loadBaked(bo)).then(async (a) => { for (const t of Object.values(a.anh)) if (t.isTexture) { gl.initTexture(t); await new Promise((ok) => setTimeout(ok, 30)); } /* mỗi nhịp chỉ đưa một tấm lên card đồ hoạ */ vuon.them(a); daCo.add(bo); fit(); bay(xay.cam?.ref); if (xay.on) xay.ve(); drawn = ''; }).catch((e) => { console.warn('chưa tải được', bo, e); delete daTai[bo]; }));
}
const taiCan = (s = S) => Promise.all(canBo(s).map(taiBo)), coHinh = (k) => !boCua(k) || daCo.has(boCua(k));
/* ---------- máy ảnh Muggle của bác Arthur ---------- */
/** Mọi thứ chụp được đang có trên màn hình: { id, o: tâm trên màn hình, cao: cỡ trên màn hình, dep: đúng khoảnh khắc ba sao }. */
function vatChup() {
  const L = [], night = nightAt(S.t), xien = (S.t > 0.2 && S.t < 0.34) || (S.t > 0.62 && S.t < 0.76), nguoi = folk.all.filter((p) => p.on && p.s.visible && !(p.sh?.k === 'mua' && p.sh.an)); // ai đang trú trong nhà thì không có trong ảnh
  const them = (id, x, y, z, h, dep) => { const [a, b] = toScreen(x, y, z), [c, d] = toScreen(x, y + h, z), cao = Math.hypot(c - a, d - b); if (a < -80 || a > innerWidth + 80 || b < -80 || d > innerHeight + 80) return; L.push({ id, o: [(a + c) / 2, (b + d) / 2], cao, dep: !!dep }); }, gan = (x, z, r) => nguoi.some((p) => Math.hypot(p.x - x, p.z - z) < r);
  for (const p of nguoi) { const [a, b] = toScreen(p.x, groundY(p.x, p.z), p.z), [c, d] = toScreen(...folk.dau(p.ten)), cao = Math.hypot(c - a, d - b); L.push({ id: `p-${p.ten}`, o: [(a + c) / 2, (b + d) / 2], cao, dep: p.ten === 'molly' ? ['molly-mung', 'molly-om', 'molly-chao'].includes(p.s.ten) : /^(viec|vui)-|-mung$|-an$/.test(p.s.ten) }); }
  L.forEach((v, i) => { v.che = L.some((w, j) => j !== i && nguoi[j].z > nguoi[i].z + 0.05 && Math.abs(w.o[0] - v.o[0]) < v.cao * 0.24 && w.o[1] - v.o[1] < v.cao * 0.62); });
  them('bo', cow.pos.x, 0.1, cow.pos.z, 1.5, cow.lie > 0.7 || S.cow.food > 0); for (const h of hens.all) if (h.s.visible) { const q = h.s.mesh.position; them('ga', q.x, q.y, q.z, 0.8, h.peck > 0); } if (lun.k !== 'an') { const q = lun.s.mesh.position; them('lun', q.x, q.y, q.z, 0.9, lun.k === 'bay'); }
  { const q = owl.s.mesh.position; them('cu', q.x, q.y, q.z, 0.85, owl.t < 3.4); } for (const b of vatNho.buom) if (b.co > 0.6) them('buom', b.x, b.y - 0.15, b.z, 0.3, b.dau > 0); for (const c of vatNho.chim) if (c.k !== 'di') them('chim', c.x, c.y, c.z, 0.42, c.k === 'len'); if (vatNho.ca.visible) { const q = vatNho.ca.position; them('ca', q.x, q.y - 0.2, q.z, 0.5, true); }
  if (S.do.some((o) => o.k === 'chuongcuu')) for (const c of datMoi.cuu) them('cuu', c.x, 0.1, c.z, 1.0, (S.cuu?.len ?? 0) > 0); if (vatNho.meo?.co) { const q = vatNho.meo; them('meo', q.x, 0, q.z, 0.75, q.k === 'ngu'); }
  S.plots.forEach((p, i) => { if (p.crop && p.g >= 1) { const f = field.plots[i]; them(`r-${p.crop}`, f.x, 0.1, f.z, 1.5, xien); } }); for (const o of S.do) if (R.cayChin(S, o)) { const [x, z] = R.center(R.ITEMS.cay, o); them('r-tao', x, 0.2, z, 2.6, xien); }
  { const x = SPOT.nha.x, z = SPOT.nha.z, k = L.length; them('nha', x, 0.2, z, S.stage >= 3 ? 7.4 : 4.6, false); const n = L[k]; if (n) { L.length = k; n.dep = nguoi.filter((p) => { const [a, b] = toScreen(...folk.dau(p.ten)), g = mayAnh.khung(); return Math.max(Math.abs(a - g.x), Math.abs(b - g.y)) < g.c / 2; }).length >= 3; const B = [['xuan', 'ha', 'thu', 'dong'][R.vuCua(S)]]; if (S.weather === 'mua') B.push('mua'); if (S.weather === 'tuyet') B.push('tuyet'); if (night > 0.6) B.push('dem'); else if (S.t > 0.18 && S.t < 0.3) B.push('sang'); else if (S.t > 0.64 && S.t < 0.78) B.push('chieu'); for (const q of B.reverse()) L.push({ ...n, id: `t-${q}` }); } }
  them('n-cau', -1, 0.2, streamZ(-1), 2.4, gan(-1, streamZ(-1), 2.2)); for (const [k, h] of [['coixay', 4.4], ['nhakinh', 2.6], ['sanbong', 3.4], ['leucuoi', 2.5], ['sannhay', 2.4], ['dongho10', 2.1]]) { const o = S.do.find((q) => q.k === k); if (o && (k !== 'sannhay' || night > 0.45)) { const [x, z] = R.center(R.ITEMS[k], o); them(`n-${k}`, x, 0.1, z, h, gan(x, z, 2.6)); } }
  if (R.bacLon(S, 'guong')) them('n-guong', GUONG.x, 0, streamZ(GUONG.x), 2.8, gan(GUONG.x, streamZ(GUONG.x), 3)); if (datMoi.xeO) them('n-xehang', datMoi.xeO[0], 0.1, datMoi.xeO[1], 2.4, gan(datMoi.xeO[0], datMoi.xeO[1], 2.6)); return L;
}
let mayCu = null;
const mayAnh = new MayAnh({ get S() { return S; }, canvas, snd, hint, open, sheet, khoa: `${KEY}-anh`, treo: () => treoAnh(), vat: vatChup, diem: (o) => toScreen(...o), nham: ([x, y, z], px, py) => { const a = ground(innerWidth / 2, innerHeight / 2, view.t.y), b = ground(px, py, y); view.pan.set(x + a[0] - b[0] - view.t.x, 0, z + a[1] - b[1] - view.t.z); khepNhin(); }, icon: (k) => icon[k], luu: () => { drawn = ''; save(); }, ve: () => gl.render(scene, cam), tenMon: (k) => R.ITEMS[k].vi, hinhMay: () => icon['x-mayanh'] ?? icon.arthur, ngay: () => `Hang Sóc, ngày ${S.day}, mùa ${R.seasonOf(S).vi}`,
  mo: () => { thaMay(); view.film = null; mayCu = { zoom: view.zoom, pan: view.pan.clone() }; view.zoom = Math.max(view.zoom, innerHeight > innerWidth ? 1.9 : 2.1); $('#hint').classList.remove('on'); hintT = 0; taiBo('anh'); }, dong: () => { if (mayCu) { view.zoom = mayCu.zoom; view.pan.copy(mayCu.pan); mayCu = null; } chuan(); treoAnh(); } });

/* ---------- chương bốn: đám cưới Bill và Fleur ---------- */
/** Đủ hình cho cảnh cưới rồi mới diễn. */
async function dienCuoi(n) { if (dang) return; hint('Chờ một chút, cả nhà đang ra sân.', 2.5); await Promise.all([dangCua(() => true), taiBo('cuoi'), ...(BO_CANH[`cuoi${n}`] ?? []).map(taiBo)]); for (let i = 0; i < 40 && (dang || sheet.open); i++) await doi(0.1); await dien(`cuoi${n}`); applyStage(false); }
/** Đã chở hàng sang làng: diễn cảnh ngắn rồi báo quà. */
async function xongLang(r) {
  save(); drawn = ''; snd.go(); if (!dang) await dien('lang'); const [k, n] = r.don.tang, them = r.phan ? `, thêm 1 phấn ${L5.GIONG[r.phan.id][2].toLowerCase()}` : ''; snd.win(); hint(`${r.don.tin} Có ${n} ${R.tenNho(k)} trong khay Xây${them}.`, 6);
  if (r.mau) setTimeout(() => hint(`Làng tặng màu sơn ${mauDat('l', r.mau).replace(/^./, (c) => c.toLowerCase())}. Vào Xây, chạm Hang Sóc rồi Đổi màu để sơn.`, 6), 6500);
}
/** Chuyện ở cấp 8, 10, 12. */
async function xemGiua() { const c = GI.giuaCho(S); if (!c || dang) return; await dien(c.id); if (!GI.xemGiua(S)) return; save(); drawn = ''; snd.win(); hint(`Có ${c.tang[1]} ${R.tenNho(c.tang[0])} trong khay Xây. Sổ trại ghi thêm một chuyện.`, 5); }
/** Chuyện nối (noichuyen.js): giao đủ vài đơn thì có một cảnh. */
async function xemNoi() { const c = NC.noiCho(S); if (!c || dang) return; await dien('noi'); if (!NC.xemNoi(S)) return; save(); drawn = ''; snd.win(); const m = NC.canhNoi(S); if (c.i < 2 && m) hint('Giao thêm vài đơn là có chuyện tiếp. Mục tiêu nằm ngay dưới đơn ở góc trên.', 5); }
const diTruyen = () => { const m = NC.mucTieu(S); if (m) ({ noi: () => void xemNoi(), thu: () => void moCuoi(), cuoi: () => void xongCuoi(), giua: () => void xemGiua(), so: () => soTrai.mo() })[m.di](); };
async function moCuoi() { if (!B4.moCuoi(S)) return; save(); drawn = ''; await dienCuoi(0); hint('Việc cần nhờ nằm ở đầu Sổ trại, góp dần dần thôi nhé.', 5); }
async function xongCuoi() {
  const n = B4.buocCuoi(S) + 1, c = B4.xongChang(S); if (!c) return; save(); drawn = ''; await dienCuoi(n);
  if (c.qua) { snd.win(); hint(`${R.ITEMS[c.qua].vi} nằm trong khay Xây rồi. Bày ở đâu tùy cháu.`, 6); } else if (n === 1) hint('Fleur dọn tới Hang Sóc ở rồi. Chạm vào Fleur để chơi Xếp Kệ.', 5); else hint(c.tin, 4);
}
/* ---------- chương năm và làng Hogsmeade ---------- */
/** Bảng của làng: tải lúc mở lần đầu. Phố 3D (hogpho.js) tự gắn vào G.pho; chưa có thì mọi việc làm từ trại. */
let hogTai = null, hogXem = '', hogNgay = 0; try { hogNgay = +localStorage.getItem('hang-soc-hog-xem') || 0; } catch { /* máy không cho nhớ thì mỗi lần mở trang nhắc một lần */ } const goiHog = (ten, ...a) => (khach ? null : (hogTai ??= import('./hogbang.js').then(({ HogBang }) => new HogBang({ get S() { return S; }, get pho() { return G.pho; }, open, sheet, snd, hint, calm: () => calm, luu: luuBang, hinh: hinhBang, ten: (k) => TEN[k] ?? k, lamTay: (k) => lamTay(k), tenTay: (k) => VIEC[k], hinhTay: hinhViec, dien: dienHog, rung: buzz, moRong: () => hogBang.moRong(), xay: () => { const mo = () => { sheet.close(); xay.open(); }; if (!G.pho.o) return mo(); sheet.close(); void G.pho.ve().then(mo); } }))).then((b) => b[ten](...a)).catch((e) => { console.warn('chưa mở được bảng của làng', e); hogTai = null; hint('Chưa mở được, thử lại sau nhé.', 3); }));
/** Mở bảng quán hay bưu cục: ghi là đã xem để bong bóng ở trại lui, và tải trước phố nếu sắp sang làng. */
const moBangHog = (ten, ...a) => { if (!khach && H5.hogMo(S)) { hogDaXem(ten === 'moQuan'); G.pho.tai(); } return goiHog(ten, ...a); };
const hogBang = { moThu: () => goiHog('moThu'), moQuan: () => moBangHog('moQuan'), moBuuCuc: (the) => moBangHog('moBuuCuc', the), moBep: (k) => goiHog('moBep', k), moXuong: () => goiHog('moXuong'), moTau: () => goiHog('moTau'), moNam: () => goiHog('moNam'), moRong: async () => { await taiThuLa(); if (thuBang) await thuBang.moRong(); else hint('Chưa mở được, thử lại sau nhé.', 3); } };
document.addEventListener('error', (e) => { const m = e.target; if (m.tagName !== 'IMG' || !/mon\//.test(m.src)) return; if (/hog-lang/.test(m.src)) m.src = icon['x-lofloo']; else if (/hog-/.test(m.src)) m.style.display = 'none'; else if (H5.MON_HOG.some((k) => m.src.includes(`x-${k}.`))) m.style.visibility = 'hidden'; }, true); // hình của làng chưa tải được thì mượn hình lò sưởi hoặc để trống, không hiện khung hỏng
let gion = null; // trò của đồ giỡn, tải sau khi trại đủ hình
let sapCanh = null; // cảnh làng sắp diễn: bản lưu đã sang chặng mới, phố chưa được bày sẵn món mà cảnh sắp trao
async function dienHog(id) { if (dang) return; sapCanh = `hog${id}`; try { hint('Chờ một chút, mọi người đang tới.', 2.5); await dangCua(() => true); for (let i = 0; i < 40 && (dang || sheet.open); i++) await doi(0.1); await dien(`hog${id}`); } finally { sapCanh = null; } }
/** Đường sang phố: tải hogpho.js và bộ hình của phố ở lần đi đầu tiên, trong lúc lửa xanh còn che màn hình. */
let phoTai = null; const layPho = () => (phoTai ??= import('./hogpho.js').then(async ({ Pho }) => { const p = new Pho({ get S() { return S; }, scene, cam, gl, view, light, folk, sinh, smoke, bits, lop: [bits.m, smoke.m, sky.m, sky.la, sky.gan, sky.xa, sky.vong], snd, hint, hinh: hinhBang, bang: hogBang, lua: (f) => thamBan.quaLua(f), quay, doi, toScreen, tia: (px, py) => { ground(px, py); return ray.ray; }, pin: (ten, on, ...a) => xinPin.push([ten, on, ...a]), bay: () => bay(), applyStage: () => applyStage(false), fit, khach: () => !!khach, canh: () => dang ?? sapCanh,
  dong: () => { if (sheet.open) sheet.close(); xay.close(); mayAnh.dong(); lun.k = 'an'; lun.t = 14; mode = null; act.kind = null; noiNho('molly', ''); $('#hint').classList.remove('on'); hintT = 0; drawn = ''; } }); await p.tai(); return (pho = p); }).catch((e) => { phoTai = null; throw e; }));
const sangPho = async () => { if (pho?.o) return; if (khach || thamBan.ban || dangBan || nghiTro) { hint('Về lại sân trại mình đã, rồi hẵng sang làng nhé.', 4); return; } try { if (!pho) hint('Đang nhóm lửa xanh, chờ một chút nhé.', 6); await layPho(); await pho.vao(); } catch (e) { if (dang) throw e; console.warn('chưa sang được làng', e); hint('Lửa tắt giữa chừng, chưa sang được làng. Thử lại sau nhé.', 4.5); } };
G.pho = { get o() { return !!pho?.o; }, vao: sangPho, ve: async () => { await pho?.ve(); }, hop: (ai, noi) => pho.hop(ai, noi), tan: () => pho?.tan(), cham: (x, y) => pho?.cham(x, y), get ban() { return pho; } };
/** Tải trước phố, chỉ khi trại đã góp đủ chặng đầu (sắp đi chuyến đầu) hoặc đã đi rồi. */
G.pho.tai = () => { if (!khach && H5.hogMo(S) && (H5.buoc5(S) > 0 || !Object.keys(H5.thieu5(S)).length)) void layPho().catch(() => 0); };
/** Cảnh đợi phố tối đa tám giây, bấm Bỏ qua thì thôi đợi ngay; false thì diễn ở trại. */
G.pho.cho = () => new Promise((ok) => { if (pho) return ok(true); const t0 = performance.now(), xong = (v) => { clearInterval(h); ok(v); }, h = setInterval(() => { if (chay || performance.now() - t0 > 8000) xong(false); }, 100); layPho().then(() => xong(true), () => xong(false)); });
/** Có việc gì của làng đang đợi người chơi không. Thư đã xem rồi thì thôi nhắc, tới khi có lá mới. */
const hogThu = () => [...H5.thuCho(S), ...H5.camOnCho(S)].join();
/** quan: vừa mở bảng quán, tức đã đọc lời nhờ hôm nay. */
function hogDaXem(quan) { hogXem = hogThu(); if (!quan) return; hogNgay = K.ngayTrai(S); try { localStorage.setItem('hang-soc-hog-xem', hogNgay); } catch { /* không nhớ được thì thôi */ } }
function hogCho() {
  if (!H5.hogMo(S) || G.pho?.o) return false; const c = H5.chang5(S); if (c && hogNgay !== K.ngayTrai(S)) return true; /* mỗi ngày nhắc tới khi mở bảng, để khỏi quên chương */ if (hogThu() && hogThu() !== hogXem) return true;
  return !!c && !H5.conNgay5(S) && (H5.viec5(S)?.du ?? true) && (H5.thuCan5(S)?.du ?? true) && Object.entries(H5.thieu5(S)).every(([g, n]) => BEP.coHang(S, g) - (S.order.need?.[g] ?? 0) >= n);
}
/** Bong bóng ở lò sưởi là lối duy nhất vào bảng của làng, nên có người đứng cạnh lò thì nó nhích sang chỗ trống chứ không ẩn đi. */
let hogO = 0; const CHO_HOG = [[0, 2.9], [0, 3.7], [1.1, 2.9], [-1.1, 2.9], [1.6, 3.7], [-1.6, 3.7], [0, 4.5]];
function choHog(a, b) { const duoc = ([x, y]) => { const [u, w] = toScreen(a + x, y, b); return sach(u, w, 'day') && !deViec(u, w, 'day'); }; if (!duoc(CHO_HOG[hogO])) hogO = Math.max(0, CHO_HOG.findIndex(duoc)); const [x, y] = CHO_HOG[hogO]; return [a + x, y, b]; }
function chamHog(x, z) { const xa = (o) => { const [a, b] = R.center(R.ITEMS[o.k], o); return Math.hypot(a - x, b - z); }, o = S.do.filter((q) => R.ITEMS[q.k].ky === 'hog').sort((a, b) => xa(a) - xa(b))[0]; hint({ hopthu: 'Trong hộp có tờ giấy của Percy: “Đã kiểm tra. Trống đúng quy định.”', thungbia: 'Thùng vẫn còn ấm. Ron bảo chỉ ngửi thôi, chưa uống.', denbuucuc: 'Đèn sáng thế này thì con cú nào cũng tìm được đường.', ghemuriel: 'Ghế êm lắm. Cứ như dì Muriel đang nhìn mình ngồi.', dengiay: 'Đèn giấy của Gabrielle đung đưa. Người ở xa cũng thấy.',
  densach: 'Đèn đủ sáng để đọc thêm một trang. Hermione nói câu đó từ ba chương trước.', kekeo: 'Hũ nào cũng còn nguyên. Ron nhìn thôi mà hũ đã vơi.', phaotim: 'Hộp pháo màu tím khẽ rung. Fred dặn đừng ngồi lên.', muvui: 'Lồng đèn rung rung mỗi lần Tiệm Giỡn có người cười.', leurong: 'Trên vải lều còn vết cháy tròn, vừa bằng cái hắt hơi của bé rồng.', trungda: 'Quả trứng đá này không nở đâu. Bác Hagrid vẫn đắp chăn cho nó.',
  gheban: 'Ghế khán đài, chỗ nhìn rõ nhất. Ginny bảo hôm đó nghe được cả tiếng cháu hò.', congco: 'Cổng treo cờ của làng. Góc cờ bị con dê gặm mất một miếng.', denga: 'Đèn hiệu nhà ga, bác Arthur sửa bằng đúng một sợi dây và rất nhiều hy vọng.', dongholang: 'Đồng hồ này chỉ đúng giờ cơm. Mấy giờ khác nó đoán.', bepkeo: 'Kệ gia vị của bác Rosmerta. Lọ nào cũng ghi tên, trừ cái lọ bác giấu.', chongbay: 'Ông Lovegood bảo nó quay là vì có con gì vô hình đang thổi.', bonngay: 'Suỵt, bồn cây đang ngáy. Giáo sư Sprout dặn cứ ngồi cạnh nó một lúc.', trungrong: 'Ngựa đá từ trại rồng Romania. Dưới bụng có năm chữ ký giành chỗ nhau.', maivang: 'Cành mai của cô Mai. Vàng nhất là mấy hôm gió ấm.' }[o?.k] ?? '', 4); }
/** Tải trước phần hình của món k mà người chơi đang xem trong sổ (bỏ trống: chỉ những gì trại cần). */
const chuan = (k) => Promise.all([taiCan(), ...[k === 'cuoi' || k === 'anh' ? k : boCua(k)].filter(Boolean).map(taiBo)]);
let xemRoi = false, xemSo = 0; // xemSo tăng khi cảnh khác đã giành máy quay, bảng đóng thì không trả về nữa
/** Đưa máy quay tới chỗ đang nói tới, đóng bảng thì trả về. */
function xemCho(k) {
  if (calm || (view.film && !xemRoi)) return; const [x, z, d] = k === 'xe' ? [...(datMoi.xeO ?? [0, 0]), 0.42] : [BIEN[k][0] * 1.22, BIEN[k][1] + (innerHeight > innerWidth ? 2.4 : 0), 0.62]; quay(x, 0.4, z, view.d * d); if (xemRoi) return; xemRoi = true; const so = ++xemSo;
  sheet.addEventListener('close', () => { xemRoi = false; if (so === xemSo) thaMay(); }, { once: true });
}
/* ---------- sang thăm trại bạn ---------- */
function doiTraiXem() { bienNha.dat(khach?.ban.ten); luaTrai.don(); field.plots.forEach((p) => { p.cut = null; }); field.acc = 9; hen.length = 0; act.kind = null; mode = null; view.pan.set(0, 0, 0); view.zoom = 1; view.film = null; lun.k = 'an'; lun.t = 24; bay(); datMoi.veHoang(); applyStage(false); sinh.ve(); /* đang đi dở ở trại kia thì thôi, đứng lại chỗ của mình ở trại này */ for (const p of folk.all) if (p.on && p.sh?.k !== 'mua') { p.way = null; p.den = null; p.sh = { k: 'nha', t: 2 + Math.random() * 6 }; } sinh.raSan(nightAt(S.t)); for (const p of folk.all) if (p.on && (field.at(p.x, p.z) >= 0 || !nav.free(p.x, p.z))) { [p.x, p.z] = nav.thoang(p.x, p.z, 4); p.o = [p.x, p.z]; } sinh.noiT = 5; fit(); hintT = 0.01; drawn = ''; }
/** Chạm lúc đang thăm: chào người, vuốt bò, chạm lò sưởi thì về. */
function tapKhach(px, py) {
  const gan = (x, y, z, r) => { const [a, b] = toScreen(x, y, z); return Math.hypot(a - px, b - py) < r * Math.max(1, view.zoom); }, n = folk.all.find((p) => p.on && gan(p.x, 1.0, p.z, 38)); snd.start(); if (n && n.ten !== 'molly') { snd.pop(); sinh.chao(n.ten); return; }
  if (gan(cow.pos.x, 0.8, cow.pos.z, 50)) { snd.moo(); bits.burst(cow.pos.x, 1.7, cow.pos.z, 10, ['#ff8fa3', '#ffd0da'], { up: 1.8, size: 0.06, g: 0.6, life: 1.2 }); hint(`Bò nhà ${khach.ban.ten} cũng thích được gãi cổ.`, 3); return; }
  const gx = S.do.find((o) => { if (R.ITEMS[o.k].ky !== 'xuong') return false; const [a, b] = R.center(R.ITEMS[o.k], o); return gan(a, 0.8, b, 34); }); if (gx && gion) { gion.cham(gx); return; }
  const lo = S.do.find((o) => o.k === 'lofloo'); if (lo && gan(R.center(R.ITEMS.lofloo, lo)[0], 0.9, R.center(R.ITEMS.lofloo, lo)[1], 50)) { void thamBan.ve(); return; } const [x, z] = ground(px, py); bits.burst(x, 0.3, z, 6, ['#8cc05a', '#fff1d6'], { up: 1.4, size: 0.04, g: 3, life: 0.7 });
}
const tuoiRoi = new Set(), khoaTuoi = (uid) => `${uid}${cuaMinh().that?.ngay ?? cuaMinh().day}`;
/** Bản thử: bạn học do máy dựng. Nối HPVN thì hỏi máy chủ. */
const banMay = { ds: async () => ({ thu: true, ban: BB.BAN_THU.map((b) => ({ uid: b.uid, ten: b.ten, nha: b.nha, cap: b.cap, loi: b.loi, giay: b.giay, khat: BB.canTuoi(traiMay(b)).length })) }), tham: async (uid) => ({ trai: BB.traiXem(traiMay(BB.BAN_THU.find((b) => b.uid === uid))) }), giup: async (uid, d) => { if (d.viec === 'tuoi') tuoiRoi.add(khoaTuoi(uid)); }, camOn: async () => ({}) };
const traiMay = (b) => { const s = BB.traiThu(b, cuaMinh().that?.ngay ?? cuaMinh().day, cuaMinh()); if (tuoiRoi.has(khoaTuoi(b.uid))) s.plots.forEach((p) => { p.wet = 1; }); return hoiTet?.h ? hoiTet.trangTri(s, b) : s; };
const hinhBang = (k) => { const s = icon[k] ?? icon[`x-${k}`]; return s ? `<img src="${s}" alt="">` : k === 'bo' ? BO_VANG : BEP.laNl(k) || BEP.laMon(k) ? `<img src="assets/bep/${k}.webp" alt="">` : ''; }, BO_VANG = '<svg class="bepBo" viewBox="0 0 64 64" aria-hidden="true"><path d="M4 45c0-4 13-7 28-7s28 3 28 7-13 9-28 9S4 49 4 45Z" fill="#f4ead2" stroke="#6b3f1c" stroke-width="2.600"/><path d="M13 27 36 17l17 6v14L30 47 13 40Z" fill="#f7c948" stroke="#6b3f1c" stroke-width="2.800" stroke-linejoin="round"/><path d="M13 27 36 17l17 6-23 10Z" fill="#ffe487"/><path d="M30 33v14M13 27l17 6 23-10" fill="none" stroke="#c98f1e" stroke-width="2.200" stroke-linejoin="round"/><path d="M20 26.500 34 20.500" stroke="#fff6cf" stroke-width="3" stroke-linecap="round"/></svg>', luuBang = () => { drawn = ''; save(); };
/** Quà nhóm làng tới: cú mang vào, kể một câu, đồ nằm sẵn trong khay Xây. */
function nhanNhom(L) { const T = cuaMinh(), r = nhanQuaNhom(T, L); if (!r.length) return; luuBang(); veTrai(() => { owl.fly(); snd.win(); hint(loiQuaNhom(r.find((t) => t.viec === 'xong') ?? r[0]), 7); }); }
/** Nhóm giúp làng. Nối HPVN thì cần máy chủ khai báo `village`; bản thử thì bốn bạn học do máy dựng cùng góp. */
const noiNhom = mang ? mang.nhom : nhomMay({ S: cuaMinh, luu: save, may: BB.BAN_THU.map(({ uid, ten, nha, cap }) => ({ uid, ten, nha, cap })), nhan: nhanNhom, tet: () => hoiTet?.h?.nam ?? null });
const bangNhom = noiNhom ? new BangNhom({ S: cuaMinh, noi: noiNhom, hinh: hinhBang, ten: (w) => TEN[w ?? 'molly'], gio: () => gioNay(), snd, hint, luu: luuBang, veLai: () => thamBan.lai(), sang: (p) => void thamBan.sang(p), tet: () => (hoiTet?.h ? hoiTet : null), xong: () => { snd.big(); shake.v = 0.4; } }) : null;
if (bangNhom) { setTimeout(() => { if (cuaMinh().nhom) void bangNhom.tai(); }, 9000); setInterval(() => { if (bangNhom.v?.nhom && !document.hidden) void bangNhom.tai(); }, 6e5); }
sheet.addEventListener('scroll', () => sheet.classList.toggle('cuon', sheet.scrollTop > 46), { passive: true }); /* cuộn xuống thì hàng thẻ dính lên đầu bảng, phải chừa chỗ cho nút đóng */
/** Dấu khách trong sân: bình tưới cạnh luống, thiệp trên bệ lò. Chạm bình là gửi lời cảm ơn. */
const dauKhach = new DauKhach({ scene }), dauO = (d) => dauKhach.o.find((o) => o.d === d);
function camOnXong(L) { for (const d of L) { const o = dauO(d); if (o) bits.burst(o.x, o.y + 0.5, o.z, 16, ['#ff6a7c', '#ff9aa8', '#ffd1d8', '#ffe27a'], { up: 2.6, out: 1.2, size: 0.055, life: 1.5, g: 2 }); } bayDau(); }
function bayDau() { dauKhach.dat(khach || !S.ban ? [] : BB.dauKhach(S, gioNay()), field.plots, vuon.parts.lofloo && S.do.find((o) => o.k === 'lofloo')); }
function tapDau(px, py) { if (!dauKhach.o.length) return false; const o = dauKhach.bam(px, py, toScreen, 30 * Math.max(1, view.zoom)); if (!o) return false; snd.start(); if (o.d.uid) void thamBan.camOn([o.d.uid]); else { o.d.on = 1; camOnXong([o.d]); save(); } return true; }
const thamBan = new ThamBan({ S: cuaMinh, tet: () => !!hoiTet?.h, gio: () => gioNay(), nhom: bangNhom, camOnXong: (L) => camOnXong(L), dangXem: () => S, get sangLang() { return G.pho && (() => G.pho.vao()); }, open, sheet, snd, hint, luu: luuBang, hinh: hinhBang, mang: mang?.ban ?? banMay, thuong: (uid) => { const r = BB.ghiGiup(cuaMinh(), uid); save(); return r; },
  sang: async (ban, trai) => { pho?.veNgay(); const xem = BB.moXem(trai), cu = khach, nha = khach?.nha ?? S, dang = S; await Promise.all([taiCan(xem), taiBanHinh(ban.uid), xem.ao?.nha?.k && aoNha.tai(xem.ao.nha.k).catch(() => 0)]); if (sheet.open) sheet.close(); khach = { ban, nha }; S = xem; try { doiTraiXem(); } catch (e) { S = dang; khach = cu; doiTraiXem(); throw e; } hoiTet?.toiTrai(ban); const chu = BAN_HINH[ban.uid]; if (!chu && ban.giay) setTimeout(() => { if (khach?.ban.uid === ban.uid) hint(`Mẩu giấy ${ban.ten} cài trên cổng: “${ban.giay}”`, 6); }, 1500); if (chu) setTimeout(() => { if (khach?.ban.uid !== ban.uid || !folk.by[chu.ten].on) return; folk.by[chu.ten].wave = 2.6; noiNho(chu.ten, chu.chao[Math.floor(Math.random() * chu.chao.length)]); }, 1500); },
  ve: async () => { S = khach.nha; khach = null; doiTraiXem(); save(); } });
/** Lò sưởi tự có sau chương một, khi sổ trại đã mở và chỗ bạn bè dùng được. */
function dungFloo() {
  if (!R.daMo(S, 'floo', S.ban) || khach || (mang && !mang.ban)) return; const moi = BB.dungFloo(S); if (moi) { save(); void taiBo('floo'); }
  if (BB.flooKhay(S)) { if (!S.ban?.n && !S.ban?.xem) hint('Lò sưởi Floo đã tới, nhưng sân kín chỗ nên đang nằm trong khay Xây. Dọn một khoảng trống rồi đặt ra nhé.', 8); /* chưa mở lò lần nào thì mỗi sáng nhắc lại; tự cất đi thì thôi */ } else if (moi) hint('Lò sưởi Floo vừa dựng trong sân. Chạm vào là sang được trại bạn bè.', 7);
}
/* ---------- hội Tết ---------- */
/** Tới dịp Tết mới tải phần này (hoitet.js và hai bộ hình). Bản thử mở sớm được bằng ?tet=1. */
const TET_XEM = /[?&]tet=1\b/.test(location.search); let hoiTet = null, tetT = 1, tetTai = null, khachTet = null;
/** Có người ghé trại mình trong dịp Tết: người đầu tiên trong ngày tính là xông đất. Hội chưa tải xong thì nhớ tên lại. */
function khachXongDat() { if (khachTet && hoiTet?.h && !khach && !dang && oTrai()) { hoiTet.khachToi(khachTet); khachTet = null; } }
/* ---------- sinh vật huyền bí (thula.js) ---------- */
/** Hình, lời và bảng của chúng chỉ tải khi trại đã có, hoặc sắp có, con đầu tiên. */
let thuLa = null, thuBang = null, thuTai = null;
function taiThuLa() {
  return (thuTai ??= dayDu.then(() => Promise.all([import('./thula3d.js'), import('./thulabang.js')])).then(([a, b]) => {
    thuLa = new a.ThuLa(scene, { nav, S: () => S, bits, snd, xe: () => datMoi.xeO, rung: (v) => { if (!calm) shake.v = v; } });
    thuBang = new b.BangThu({ get S() { return S; }, open, sheet, snd, hint, icon: (k) => icon[k], ten: (k) => TEN[k], tim: TIM, thuLa: () => thuLa, luu: () => { drawn = ''; save(); }, veSo: () => soTrai.mo('suu') });
  }).catch((e) => { console.warn('chưa tải được mấy con vật', e); setTimeout(() => { thuTai = null; }, 20000); }));
}
/** Một con mới tới, hoặc một chuyện mới của con đang ở: diễn cảnh rồi ghi sổ. */
async function xemThuLa() {
  if (dang || khach) return; await taiThuLa(); const c = TL.thuDen(S), k = c ? null : TL.chuyenThu(S), con = c ?? k?.con; if (!con || !thuLa || dang) return;
  try { await thuLa.tai(con.id); } catch { hint('Chưa tải được hình, thử lại sau nhé.', 4); return; } G.thuDien = { con, i: c ? 0 : k.i }; await dien('sv'); thuLa.het();
  if (c) { if (!TL.nhanThu(S, con.id)) return; save(); drawn = ''; snd.win(); thuBang.moThu(con.id, { moi: true }); return; }
  const r = TL.xemThu(S, con.id); if (!r) return; save(); drawn = ''; snd.win(); hint(`Có ${r.qua[1]} ${R.tenNho(r.qua[0])} trong khay Xây. ${con.ten} được thêm một tim.`, 5);
}
/** Chạm vào con vật: đói thì mở thẻ cho ăn, no rồi thì vuốt. */
function chamThu(id) {
  snd.start(); if (!khach && TL.chuyenThu(S)?.con.id === id) { void xemThuLa(); return; } thuLa.chao(id); if (!khach && TL.duAn(S, id)) thuBang.moThu(id); else hint(thuBang.vuot(id), 3.5);
}
const dipTet = (s) => R.daMo(s, 'tet', s.tet) && ((!!s.tet && !s.tet.het) || (s.that ? !!tetCua(s.that.ngay) : !s.tet?.het && (TET_XEM || !!tetCua(R.ngayThat(gioNay())))));
function moTet() {
  const s = cuaMinh(); if (!san || dang || khach || !dipTet(s)) return;
  return (tetTai ??= Promise.all([import('./hoitet.js'), import('./tet.js'), taiBo('tetqua'), taiBo('tet')]).then(([{ HoiTet }, { moThu }]) => {
    if (!s.that && moThu(s, tetCua(R.ngayThat(gioNay()))?.nam ?? 2027)) save();
    hoiTet = new HoiTet({ san: { scene, vuon, bits, nav, smoke, get snd() { return snd; }, calm: () => calm }, S: cuaMinh, khach: () => !!khach, gio: () => gioNay(), calm: () => calm, dangCanh: () => !!dang || !!view.film || !oTrai(), ranh: () => san && oTrai() && !sheet.open && !mayAnh.on && !dang && !xay.on && !view.film && !dua.on && !dangBan && !act.kind && !nghiTro && !khach,
      open, sheet, snd, hint, bao, luu: luuBang, hinh: pic, ten: (k) => TEN[k], needRow, pin, than: () => $('#sheetBody'), dien, bay: () => bay(xay.cam?.ref), nhin: (x, z, d) => nhinToi(x, z, d), no: (x, y, z, n) => bits.burst(x, y, z, n, ['#ff5a3c', '#ffd35a', '#fff1d6', '#c8281e'], { up: 3, out: 1.6, size: 0.05, life: 1.3, g: 3.4 }), so: (p, a, b) => { const [x, y] = toScreen(...p); num(x, y, a, b); },
      choMolly: () => [SPOT.molly.x - 1.3, 2.7, SPOT.molly.z + 0.5], coBan: () => R.daMo(S, 'floo', S.ban) && (!mang || !!mang.ban), moBan: () => void thamBan.mo(), coNhom: () => !!(bangNhom && cuaMinh().nhom), moNhom: () => void thamBan.mo('nhom'), doiAo: () => {}, bayMon: (k) => { xay.open(); if (k) xay.lay(k); }, moAnh: (dich) => mayAnh.mo(dich), tuHop: (x, z) => sinh.tuHop(x, z), vietNet: moNet, nut: nutTet });
  }).catch((e) => { console.warn('chưa mở được hội Tết', e); setTimeout(() => { tetTai = null; }, 20000); }));
}
/** Nút Tết ở cột trái chỉ có trong mười bốn ngày hội. */
function nutTet(v) { const e = $('#tet'); e.hidden = !v; snd.tet = !!v; if (!v) return; e.classList.toggle('goi', v.goi); e.classList.toggle('qua', v.qua); }
$('#tet').onclick = () => hoiTet?.mo();
function chamTet(x, z) { const o = S.do.filter((q) => R.ITEMS[q.k].ky === 'tet').map((q) => [q, R.center(R.ITEMS[q.k], q)]).sort((a, b) => Math.hypot(a[1][0] - x, a[1][1] - z) - Math.hypot(b[1][0] - x, b[1][1] - z))[0]?.[0]; if (o?.k === 'neu' && hoiTet?.h && !khach) hoiTet.neu(); else if (o) hint(LOI_TET[o.k], 4); }
/** Vẽ một nét đũa theo mẫu net rồi gọi xong: câu đối Tết của Ginny. */
function moNet(net, loi, xong) {
  if (dang || dua.on) return; const cu = $('#phepLoi').textContent; xay.close(); $('#hint').classList.remove('on'); hintT = 0; $('#phepLoi').textContent = loi; document.body.classList.add('phep'); snd.phep();
  dua.open({ net, tay: () => { snd.start(); snd.tick(); }, hut: () => { snd.no(); $('#phepLoi').textContent = `Gần đúng rồi, vẽ theo vệt sáng nhé. ${loi}`; }, xong: () => { document.body.classList.remove('phep'); $('#phepLoi').textContent = cu; xong(); } });
}
const soTrai = new SoTrai({ get S() { return S; }, tet: () => (khach ? null : hoiTet?.h), moTet: () => hoiTet?.mo(), open, sheet, snd, hint, icon: (k) => icon[k], ten: (w) => TEN[w ?? 'molly'], luu: () => { drawn = ''; capVe = null; save(); }, gio: () => gioNay(), chuan, xem: xemCho, phat: moKhu, khoiCong, moCuoi: () => moCuoi(), xongCuoi: () => xongCuoi(), xongLang: (r) => void xongLang(r), moHog: () => hogBang.moQuan(), bep: hinhBang, moBep: (k) => hogBang.moBep(k), moXuong: () => hogBang.moXuong(), moTau: () => hogBang.moTau(), moNam: () => hogBang.moNam(), moTin: () => moTin(), nhom: () => (S.ban && bangNhom ? bangNhom : null), moNhom: () => void thamBan.mo('nhom'), flooKhay: () => (!mang || !!mang.ban) && BB.flooKhay(S), datFloo: () => { sheet.close(); xay.open(); xay.lay('lofloo'); }, pinCho: () => pinCho, moThan: () => moThan(), moThu: () => taiThuLa().then(() => thuBang?.moSo()), moDon: () => openOrder(), moCan: () => moCan(), lamTay: (k) => lamTay(k), tenTay: (k) => VIEC[k], hinhTay: (k) => hinhViec(k), moTro: () => tro.danhSach(), moLo: (o) => openOven(o), ngamSao: () => { sheet.close(); const o = S.do.find((q) => q.k === 'kinhthienvan'); if (!o) { hint('Mở Xây để đặt kính thiên văn ra sân nhé.', 4); return; } const [a, c] = R.center(R.ITEMS.kinhthienvan, o); quay(a, 0.8, c, view.d * 0.45); setTimeout(thaMay, 2600); hint(VUI.kinhthienvan(), 4.5); }, album: () => mayAnh.album(), giong: () => moSoGiong(SO5), chupDuoc: () => A.anhDuoc(S), lamViec, sonNha: (c) => { xay.son('nha'); if (c) { xay.ao.doiLoai(c[0]); const e = xay.khay.querySelector(`[data-ao="${c[1]}"]`); if (e) xay.khay.scrollLeft = e.offsetLeft - xay.khay.clientWidth / 2 + e.offsetWidth / 2; } }, daChonQua: (q) => { const b = $('#trai').getBoundingClientRect(), x = b.left + b.width / 2, y = b.bottom; if (q.phan) { num(x, y + 70, `+${q.phan}`, 'phân bò'); fly('phan', x, y, '[data-seed=phan]', q.phan); } else if (q.mon) hint(`Nhận ${q.ten}. Mở Xây để bày trong sân.`, 4.5); else if (q.giong) hint(`Thêm 1 phấn cho ${L5.GIONG[q.giong][2].toLowerCase()}!`, 4.5); } });
for (const g of [xay.g, xay.ao.g, cuaHang.g, soTrai.g]) g.hoiTra = hoiTra, g.hoiTu = HOI_TRA;
$('#trai').onclick = async () => { snd.start(); const dau = S.capNhan === undefined, r = K.nhanCap(S); if (!r) { snd.pop(); if (coQuaNgay(S)) soTrai.chonQua(); else soTrai.mo(); return; } save(); drawn = ''; snd.big(); const cham = setTimeout(() => hint('Đang bê quà ra, chờ một chút nhé…', 5), 350); await chuan(); clearTimeout(cham); $('#hint').classList.remove('on'); hintT = 0; soTrai.len(r, dau); dungFloo(); };
/** Mở một khu: máy quay tới nơi, bụi rậm rạp xuống, đất trống hiện ra. */
async function moKhu(k) {
  const [bx, bz] = BIEN[k]; xemSo++; await chuan(); document.body.classList.add('xemPhao'); quay(bx * 1.24, 0.3, bz, calm ? view.d : view.d * 0.56); await doi(calm ? 0.1 : 0.9); datMoi.phatQuang(k); snd.phep(); for (let i = 0; i < 4; i++) setTimeout(() => { snd.la(); snd.go(); }, i * 420); await doi(1.4); bay(); datMoi.veHoang(); await doi(1.3); snd.big(); shake.v = 0.5;
  for (let i = 0; i < 3; i++) bits.burst(bx * 1.24 + (i - 1) * 2, 0.8, bz + (i % 2) * 2, 36, ['#ffd35a', '#8cc05a', '#fff1d6', '#f29ab4'], { up: 4, out: 3, size: 0.05, life: 1.5, g: 4 }); document.body.classList.remove('xemPhao'); hint({ ao: 'Bãi ven ao đã quang! Hạt dâu tây có sẵn trong khay.', doi: 'Ba Dư dẫn cả đàn cừu tới ở luôn. Chạm vào để xén len.', sau: 'Đất đen bên suối! Luống đặt ở đây lâu khô gấp đôi.', rung: 'Bìa rừng đã quang! Nhân sâm có sẵn trong khay, nhổ lúc trời tối thì được thêm.' }[k], 6); await doi(1.6); thaMay(); drawn = '';
}
const choLon = (k) => (k === 'guong' ? [GUONG.x, streamZ(GUONG.x)] : (() => { const o = S.do.find((q) => q.k === k); return o ? R.center(R.ITEMS[k], o) : null; })());
/** Chỗ để vật liệu của món đang góp tiền: cạnh món đó, chưa có món thì ở chỗ sẽ dựng. */
const DS_GOP = [...Object.keys(K.LON), 'rung'], choGop = (k) => { if (k === 'rung') return [BIEN.rung[0] - 1.6, BIEN.rung[1] + 1.2]; if (k === 'guong') return [GUONG.x - 2.2, streamZ(GUONG.x) + 1.9]; const it = R.ITEMS[k], c = choLon(k); if (c) return [c[0], c[1] + it.d * 0.365 + 0.75]; const [i, j] = K.LON[k].canh, q = R.choGan(S, k, [i, j]); return R.center(it, q ?? { i, j, r: 0 }); };
/** Chỗ góp của từng công trình, nhớ lại tới khi sân đổi (bay() xoá sổ này): tìm chỗ trống là việc nặng, không làm mỗi khung hình. */
let gopNho = {}, gopKy = null; const choGopNho = (k) => { if (gopKy?.[0] !== S || gopKy[1] !== S.do.length || gopKy[2] !== S.plots.length) { gopNho = {}; gopKy = [S, S.do.length, S.plots.length]; } return gopNho[k] ??= choGop(k); };
/** Thợ vừa nhận việc. */
async function khoiCong(k) { await chuan(k); bay(); const [x, z] = choLon(k); quay(x, 1.0, z, calm ? view.d : view.d * 0.48); await doi(calm ? 0.1 : 0.8); snd.phep(); snd.go(); bits.burst(x, 0.7, z, 70, ['#d9b98a', '#8a6238', '#ffe27a', '#fff1d6'], { up: 3.4, out: 3, size: 0.07, life: 1.2, g: 4 }); for (let i = 1; i < 5; i++) setTimeout(() => snd.go(), i * 260); hint(`Thợ đã bắt tay ${R.bacLon(S, k) < 3 ? 'xây ' : ''}${K.tenChang(S, k).toLowerCase()}. Còn ${soTrai.con()}.`, 5); await doi(2.4); thaMay(); }
/** Thợ vừa xong một chặng. */
async function xongXay(k) {
  await chuan(k); const b = R.bacLon(S, k), d = K.LON[k]; bay(); drawn = ''; save(); const [x, z] = choLon(k); quay(x, 1.4, z, calm ? view.d : view.d * 0.5); await doi(calm ? 0.1 : 0.9); snd.big(); snd.thump(); shake.v = 0.8; for (let i = 0; i < 4; i++) bits.burst(x + (i - 1.5) * 0.9, 1 + (i % 2) * 1.4, z + 0.6, 46, ['#ffd35a', '#ff8a5a', '#8fe0c0', '#fff1d6', '#c58be6'], { up: 4.4, out: 3, size: 0.055, life: 1.7, g: 4 });
  const n = K.tuBo(S, k); hint(n ? `${d.vi}: tu bổ xong lần ${n}! ${K.khenTu(n)}` : `${d.vi}: xong ${d.ten[b - 1].toLowerCase()}! ${d.y[b - 1]}.`, 7); await doi(3.2); thaMay();
}
function tapCuu() {
  snd.start(); const c = datMoi.tamCuu(), [x, y] = toScreen(...c), n = S.cuu?.len, k = R.chamCuu(S); for (const q of datMoi.cuu) if (Math.random() < 0.7) q.vui = 0.7; snd.be();
  if (k === 'len') { snd.win(); num(x, y, `+${n}`, 'cuộn len'); fly('len', x, y, '[data-good=len]', n); for (const q of datMoi.cuu) for (let i = 0; i < 9; i++) bits.add(q.x + (Math.random() - 0.5) * 0.6, 0.7, q.z + (Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 2, 1.4 + Math.random() * 1.4, (Math.random() - 0.5) * 1.4, 0.08, 0.07, 0.08, i % 2 ? '#fff8ea' : '#efe2c8', 1.3, 1.6); drawn = ''; save(); return; }
  if (k === 'an') { hint(`Cừu Ba Dư ăn lúa rồi. Chừng ${R.doDai(S.cuu.an * R.nhip(S).cuu)} nữa lông mọc lại.`); save(); return; }
  hint(S.cuu?.an > 0 ? `Lông đang mọc, còn ${R.doDai(S.cuu.an * R.nhip(S).cuu)}. Cả đàn mặc tạm áo len của Ron.` : `Cừu Ba Dư đòi ${R.AN_CUU} bó lúa mì mới chịu mọc lông.`);
}
/** Món mua ở xe hàng: chạm vào thì mỗi món đáp lại một câu. */
const VUI = { thungthu: 'Hộp thư trống. Cú vừa lấy hết rồi.', chongchong: 'Chong chóng quay tít. Gió đang thổi từ phía suối.', boncham: 'Một chú chim sẻ vừa tắm xong, nước bắn tung tóe.', tuonglun: 'Bức tượng nháy mắt. Chắc là hoa mắt thôi.', giachoi: 'Cây chổi ngoài cùng hơi rung. Nó muốn bay.', banan: 'Còn thiếu món chính. Chắc bác Molly đang bưng ra.', xichdu: 'Xích đu tự đung đưa. Luna bảo có người đang ngồi.', leutrai: 'Bên ngoài bé tí, bên trong ba phòng ngủ một cái bếp.',
  cotco: 'Lá cờ của trại bay phần phật. Percy đứng nghiêm chào mỗi sáng.', phuonghoang: 'Chú chim hát một khúc ngắn. Nghe xong thấy ấm cả người.', daiphun: () => { nuocBan = 1; return 'Trái Snitch vẫy cánh, nước bắn tung lên.'; },
  vong: () => ['Ron ngủ quên, bánh còn dở trên tay.', 'Hermione đọc tới trang bốn trăm rồi thiếp đi.', 'Mèo Crookshanks chiếm võng. Đừng hòng ai lay.', 'Bác Arthur nằm nghĩ xem vì sao máy bay Muggle không rơi.', 'Võng trống. Nằm một lát đi, ruộng vẫn còn đó.', 'Luna nằm ngược đầu, bảo vậy mới thấy đúng bầu trời.', 'Harry vừa chợp mắt được năm phút.'][S.day % 7],
  kinhthienvan: () => (nightAt(S.t) < 0.35 ? 'Ban ngày chỉ thấy mây. Tối hãy ngắm.' : ['Chòm Sư Tử. Neville nhận ra ngay.', 'Chòm Thiên Nga đang bay dọc dải Ngân Hà.', 'Sao Thiên Lang, sáng nhất trời đêm.', 'Chòm Thợ Săn với ba ngôi sao thẳng hàng.', 'Chòm Đại Hùng. Bác Hagrid gọi là con gấu của bác.', 'Sao Hôm vừa lặn sau đồi.', 'Có vệt sao băng! Ước nhanh đi.', 'Chòm Con Rồng cuộn quanh sao Bắc Cực. Charlie thích nhất chòm này.'][S.day % 8]),
  cupvang: () => `Trên cúp khắc: ${S.stats.harvests.toLocaleString('vi-VN')} lần thu hoạch, ${(S.dem?.don ?? 0).toLocaleString('vi-VN')} đơn đã giao, trại cấp ${K.capTrai(S)}.` };
let nuocBan = 0;
function vuiDo(x, z) { const o = S.do.find((q) => VUI[q.k] && Math.hypot(R.center(R.ITEMS[q.k], q)[0] - x, R.center(R.ITEMS[q.k], q)[1] - z) < 0.1); if (o) hint(typeof VUI[o.k] === 'function' ? VUI[o.k]() : VUI[o.k], 4); }
/** Các chỗ bấm được của phần dài hạn: [tên, x, cao, z, bán kính]. */
function choTrai() {
  if (!K.moRong(S)) return []; const L = [], c = datMoi.tamCuu(); if (S.cuu && c) L.push(['trai:cuu', c[0], 0.5, c[2], 74]); if (SPOT.que.x < 90) L.push(['trai:que', SPOT.que.x, 0.6, SPOT.que.z, 44]); if (datMoi.xeO) L.push(['trai:xe', datMoi.xeO[0], 0.9, datMoi.xeO[1], 70]);
  if (datMoi.bien) for (const k in BIEN) if (!R.coKhu(S, k)) L.push([`trai:dat:${k}`, BIEN[k][0], 0.9, BIEN[k][1], 50]); for (const k in K.LON) { const p = (R.bacLon(S, k) || S.tho?.k === k) && choLon(k); if (p) L.push([`trai:lon:${k}`, p[0], 1.1, p[1], k === 'sanbong' || k === 'nhakinh' ? 84 : 64]); } return [...L, ...viecDat.cho()];
}
function bamTrai(t) { const [a, k] = t.split(':'); if (a.startsWith('tet-')) hoiTet?.bam(a, k); else if (a === 'phusa' || a === 'nam') viecDat.bam(a, k); else if (a === 'cuu') tapCuu(); else if (a === 'que') tapOven('que'); else if (a === 'xe') soTrai.xe(); else if (a === 'dat') soTrai.dat(k); else if (k === 'sanbong' && K.coTran(S)) xemTran(); else soTrai.lon(k); }
const trongKhung = (...p) => { const [x, y] = toScreen(...p); return x > 36 && x < innerWidth - 36 && y > 90 && y < innerHeight - 150; };
/** Bong bóng nhắc việc, chỉ hiện khi việc đó làm được ngay. */
const BANG_TIN = { cup: () => xemCup(), hoi: () => openHoi(), album: () => mayAnh.album(), so: () => $('#date').click(), ban: () => void thamBan.mo() };
function moTin() { snd.start(); snd.pop(); S.tin.moi = 0; save(); open(trangTin(S, gioNay(), pic('cu', 'Cú đưa thư')), (b) => { const n = b.querySelector('[data-mo]'); if (n) n.onclick = () => { sheet.close(); BANG_TIN[n.dataset.mo]?.(); }; }); }
/** Đầu chương hai: bác Arthur nhờ cày thêm cho đủ tám luống, vì nhiều người chơi không biết là mua thêm được. Bấm rồi mà chưa cày thì mai bác nhắc lại. */
const LUONG_NHO = 8; let cayNgay = -1;
function nhoCay() {
  snd.start(); cayNgay = S.day; const n = S.plots.length, gia = R.stock(S, 'luong') ? 0 : R.priceOf(S, 'luong');
  open(`<div class="speaker">${pic('arthur', TEN.arthur)}<div><h2>Cày thêm luống</h2><p>Nhà đông dần rồi, ${n} luống sao mà đủ ăn. Cháu cày thêm cho được ${LUONG_NHO} luống nhé.</p></div></div><div class="row">${pic('x-luong')}<span><b>Đang có ${n} luống</b><small>Trại cày được tới ${R.maxLuong(S)} luống. Nằm ở đầu khay Xây, lúc nào mua cũng được.</small></span></div><button class="go wide">${gia ? `Cày luống mới, ${gia} Sickle` : 'Bày luống đang có'}</button><button class="plain">Để sau</button>`, (b) => { b.querySelector('.plain').onclick = () => sheet.close(); b.querySelector('.go').onclick = () => { sheet.close(); xay.muc = 'trong'; xay.open(); xay.lay('luong'); }; });
}
function pinTrai() {
  if (!calm) { // giọt nước quanh đài phun, đốm lửa quanh phượng hoàng ban đêm
    const f = vuon.parts.daiphun && S.do.find((q) => q.k === 'daiphun'), h = vuon.parts.phuonghoang && nightAt(S.t) > 0.3 && S.do.find((q) => q.k === 'phuonghoang'), r = () => Math.random() - 0.5;
    if (f && (nuocBan > 0 || Math.random() < 0.35)) { const [a, b] = R.center(R.ITEMS.daiphun, f); for (let n = nuocBan > 0 ? 26 : 1; n--;) { const g = Math.random() * 6.28; bits.add(a + Math.cos(g) * 0.42, 1.12, b + Math.sin(g) * 0.42, Math.cos(g) * 0.4, (nuocBan > 0 ? 2.2 : 0.7) * Math.random(), Math.sin(g) * 0.4, 0.028, 0.034, 0.028, Math.random() < 0.5 ? '#bfeeff' : '#ffffff', 0.7, 4.5); } nuocBan = 0; }
    if (h && Math.random() < 0.22) { const [a, b] = R.center(R.ITEMS.phuonghoang, h); bits.add(a + r() * 1.3, 1.3 + Math.random() * 0.6, b + r() * 0.3, r() * 0.2, 0.35, 0.05, 0.03, 0.03, 0.03, Math.random() < 0.5 ? '#ffb13a' : '#ff6a2a', 1.4, -0.25); }
  }
  pin('Bới bãi phù sa', conBoi(S), [CHO_BAI[0], 1.5, CHO_BAI[1]], pic('arthur'), () => { snd.start(); viecDat.bam('phusa'); }); pin('Vòng nấm đang hát', conHat(S) && R.coKhu(S, 'rung') && nightAt(S.t) > TOI && !viecDat.dangHat, [CHO_NAM[2][0], 1.7, CHO_NAM[2][1]], pic('luna'), () => { snd.start(); viecDat.bam('nam', 2); });
  pin('Thư từ HPVN', !khach && S.tin?.moi > 0 && tinCon(S, gioNay()).length > 0, [SPOT.nha.x - 1.6, 1.9, SPOT.nha.z + 2.5], pic('cu'), moTin);
  { const o = S.ban && vuon.parts.lofloo && S.do.find((q) => q.k === 'lofloo'), [a, b] = o ? R.center(R.ITEMS.lofloo, o) : [0, 0]; pin('Có bạn ghé trại', !!o && (S.ban.moi > 0 || !S.ban.n && !S.ban.xem), [a, 2.9, b], pic('x-lofloo'), () => { snd.start(); S.ban.xem = 1; save(); void thamBan.mo(); }); if (o && !calm && Math.random() < 0.28) bits.add(a - 0.05 + (Math.random() - 0.5) * 0.36, 0.42, b + 0.36, (Math.random() - 0.5) * 0.12, 0.5 + Math.random() * 0.4, 0.05, 0.035, 0.05, 0.035, ['#3fd07c', '#8bf5ae', '#eafff0'][Math.floor(Math.random() * 3)], 0.55, -0.4); }
  { const mo = B4.cuoiDuoc(S) && !B4.cuoiMo(S), xong = B4.xongDuoc(S), c = B4.chang(S), M = SPOT.molly; const o = [M.x + 0.9, 2.9, M.z]; /* hai tên là hai bong bóng: mỗi cái phải được gọi mỗi lần vẽ, không thì cái cũ kẹt lại trên màn hình */ pin('Thư của Bill', mo && !!icon.fleur, o, pic('bill'), () => { snd.start(); moCuoi(); }); pin('Kim thứ mười', !mo && xong && !!icon.fleur, o, pic(c?.who ?? 'bill'), () => { snd.start(); soTrai.cuoi(); }); }
  { const M = SPOT.molly, o = vuon.parts.lofloo && S.do.find((q) => q.k === 'lofloo'), [a, b] = o ? R.center(R.ITEMS.lofloo, o) : [M.x - 0.7, M.z]; pin('Thư của bà Rosmerta', H5.hogDuoc(S) && !H5.hogMo(S), [M.x - 0.7, 3.1, M.z], pic('cu'), () => { snd.start(); hogBang.moThu(); }); pin('Làng Hogsmeade', hogCho(), choHog(a, b), pic('hog-lang'), () => { snd.start(); hogBang.moQuan(); }); }
  { if (!khach) LG.moLang(S); const c = LG.donLang(S), M = SPOT.molly, moi = !!c && S.lang.xem !== S.lang.n; pin('Làng Ottery nhờ', !khach && !!c && (moi || LG.duLang(S)), [M.x - 2.3, 2.6, M.z + 0.5], pic('cu'), () => { snd.start(); soTrai.lang(); }); const g = khach ? null : GI.giuaCho(S); const nc = g || khach ? null : NC.noiCho(S); pin('Chuyện ở nhà', !!g || !!nc, [M.x + 2.4, 2.7, M.z + 0.4], pic(g?.who ?? nc?.loi[0][0] ?? 'arthur'), () => { snd.start(); void (GI.giuaCho(S) ? xemGiua() : xemNoi()); }); }
  { const c = khach ? null : TL.thuDen(S), k = khach || c ? null : TL.chuyenThu(S), M = SPOT.molly, id = khach || !thuLa ? null : (TL.THU.find((q) => TL.duAn(S, q.id) && thuLa.dau(q.id))?.id ?? null); pin('Chuyện con vật lạ', !!thuLa && !!(c || k), (k && thuLa?.dau(k.con.id)) || [M.x + 4.1, 2.5, M.z + 1.0], pic((c ?? k?.con)?.who ?? 'hagrid'), () => { snd.start(); void xemThuLa(); });
    pin('Cho con vật ăn', !!id && k?.con.id !== id, id ? thuLa.dau(id) : [0, 0, 0], id ? `<img src="assets/thula/${id}-dung.webp" alt="">` : '', () => { snd.start(); thuBang.moThu(id); }); }
  bayDau(); vatLieu.dat(khach ? [] : DS_GOP.map((k) => [k, S.tho?.k === k || R.coKhu(S, k) ? 0 : K.soPhan(S, k)]).filter(([, n]) => n > 0).map(([k, n]) => [k, n, choGopNho(k)]));
  { const p = folk.by.arthur, M = SPOT.molly; pin('Cày thêm luống', !khach && S.mo && S.story >= R.MO_DAN.luong && S.plots.length < LUONG_NHO && S.plots.length < R.maxLuong(S) && cayNgay !== S.day && (R.stock(S, 'luong') > 0 || S.xu >= R.priceOf(S, 'luong')), p?.on ? folk.dau('arthur') : [M.x - 1.6, 2.6, M.z + 0.5], pic('x-luong'), nhoCay); }
  const mo = K.moRong(S); for (const k in BIEN) pin(`Mở ${K.DAT_MO[k].vi}`, mo && !!datMoi.bien && K.moDuoc(S, k) && trongKhung(BIEN[k][0], 1.9, BIEN[k][1]), [BIEN[k][0], 1.9, BIEN[k][1]], pic(k === 'doi' ? 'len' : k === 'sau' ? 'x-luong' : k === 'ao' ? 'dautay' : 'sam'), () => { snd.start(); soTrai.dat(k); });
  const x = datMoi.xeO; pin('Xe hàng Hẻm Xéo', !!x && S.xeGhe !== K.tuanTrai(S), x ? [x[0], 2.7, x[1]] : [0, 0, 0], '<img src="assets/hinh-xehang.webp" alt="">', () => { snd.start(); S.xeGhe = K.tuanTrai(S); soTrai.xe(); }); const p = K.coTran(S) ? choLon('sanbong') : null; pin('Trận Quidditch', !!p, p ? [p[0], 3.4, p[1]] : [0, 0, 0], pic('ginny'), () => { snd.start(); xemTran(); });
}
const tranDau = new TranDau({ scene, bits, snd, folk });
/** Trận thứ Bảy: xem một lần mỗi tuần, tỉ số do tuần quyết định nên ai cũng thấy như nhau. */
async function xemTran() {
  if (dang || view.film || tranDau.on) return; await chuan('sanbong'); const r = K.xemTran(S), c = choLon('sanbong'); if (!r || !c) return; save(); drawn = ''; const T = $('#tran'), [x, z] = [c[0], c[1] + 0.32]; document.body.classList.add('xemPhao'); quay(x, 1.55, z, innerHeight > innerWidth ? 18.5 : 11); T.querySelector('button').onclick = () => { tranDau.bo = true; };
  await tranDau.chieu({ x, z, kq: r, coMat: (t) => !!folk.by[t]?.on, doi, noi: (t) => hint(t, 3), bang: (h) => { T.hidden = !h; if (h) T.querySelector('p').innerHTML = h; } }); document.body.classList.remove('xemPhao'); thaMay(); await doi(0.6); num(innerWidth / 2, innerHeight * 0.5, `+${r.phan}`, 'phân bón'); hint(`Bác Hagrid tặng ${r.phan} phân bón cho khán giả ngoan. Thứ Bảy tuần sau lại đấu.`, 5); drawn = '';
}
/** Mỗi giây một lần: thợ xong việc, trại lên cấp. */
let trT = 1.5, baoCap = 0, phoThu = false; const choNhan = () => K.moRong(S) && K.capTrai(S) > (S.capNhan ?? 1);
function viecTrai(dt) {
  if ((trT -= dt) > 0) return; trT = 1; if (choGioi && ranTay()) { gioiThieu(choGioi); return; } if (choGiup && manTrong() && hintT <= 0) baoGiup(); if (!phoThu && manTrong() && H5.hogMo(S) && !H5.buoc5(S) && !Object.keys(H5.thieu5(S)).length) { phoThu = true; void dayDu.then(() => G.pho.tai()); } /* đủ hàng chặng đầu: tải phố lúc rảnh để lần đầu sang làng không phải chờ */ /* đợi ba giây trống để không chen trước bảng Hết chương ba */ nghiGio = S.that && S.story >= R.STORY.length && !S.gioThuong && manTrong() && ranTay() /* đang quét dở hay vừa nhả tay thì đếm lại từ đầu */ ? nghiGio + 1 : 0; if (nghiGio > 3 && ranTay()) { noiGioThuong(); return; } if (!K.moRong(S) || dang || nghiTro || !soMo()) return; if (!daTai.khudat) chuan(); const ban = sheet.open || mayAnh.on || xay.on || dua.on || view.film || act.kind || vang || dangBan;
  if (!ban) { const k = K.xongTho(S, K.gioTrai(S, gioNay())); if (k) { xongXay(k); return; } } if (ban || performance.now() - gatLuc < 1800 || hintT > 0 || !choNhan() || baoCap === K.capTrai(S)) return;
  /* chỉ báo và để huy hiệu mời bấm, không tự mở thiệp chắn giữa lúc người chơi đang làm việc */
  baoCap = K.capTrai(S); drawn = ''; snd.win(); $('#trai').animate?.([{ scale: '1' }, { scale: '1.35' }, { scale: '1' }], { duration: 620, easing: 'cubic-bezier(.2,1.6,.4,1)' }); hint(S.capNhan === undefined ? 'Sổ trại có sẵn món quà đầu tiên. Bấm huy hiệu nhận quà bên phải nhé.' : `Trại lên cấp ${baoCap}! Bấm huy hiệu để nhận quà.`, 5);
}

/** Bắn một quả vào khoảng trời đang thấy. u, w: chỗ nở trên màn hình (-1 tới 1), kieu: xem phao.js. */
const tia = new THREE.Vector3();
function banTroi(u, w, kieu = 'cau', co = 1) {
  w = 0.33 + clamp(w, 0, 0.8) * 0.26; /* luôn nở dưới dải đen trên cùng và trên nóc nhà */ tia.set(u, w, 0.5).unproject(cam).sub(cam.position).normalize(); const xa = 31; phao.ban(cam.position.x + tia.x * xa, cam.position.y + tia.y * xa, cam.position.z + tia.z * xa, calm && !['tim', 'chuw'].includes(kieu) ? 'lieu' : kieu, cam, co * (innerHeight > innerWidth ? 0.95 : 1.36)); if (!nghiTro) snd.no2();
}
/* Hộp pháo hoa: ban ngày thì Fred tung Bột Tối Peru cho trời sập tối trước. Góp được nhiều sao thì pháo nhiều kiểu hơn. */
let toi = 0, toiDich = 0, dangBan = false;
const KIEU = [['cau', 'cau', 'lieu'], ['vong', 'tim'], ['chuw', 'lieu'], ['snitch', 'vong'], ['phuong', 'kylan'], ['rong']];
async function banPhao() {
  const o = S.do.find((q) => q.k === 'phaohoa'); if (!o || dangBan || dang || view.film) return; dangBan = true; const [x, z] = R.center(R.ITEMS.phaohoa, o), b = Math.max(1, bacPhao(S)), sang = nightAt(S.t) < 0.6, G = gl.domElement; document.body.classList.add('xemPhao');
  hint(sang ? 'Fred tung một nắm Bột Tối Peru. Nhìn lên trời!' : 'Châm ngòi rồi! Nhìn lên trời!', 4); if (sang) { snd.phep(); for (let i = 0; i < 40; i++) bits.add(x, 0.8, z, (Math.random() - 0.5) * 5, 1 + Math.random() * 2.4, (Math.random() - 0.5) * 5, 0.2, 0.16, 0.2, ['#2a2238', '#1b1626', '#3d3352'][i % 3], 1.5, 0.4); }
  toiDich = 1; quay(x, 1.6, z, innerHeight > innerWidth ? 17 : 14); folk.all.forEach((p, i) => { if (p.on) p.wave = 2 + (i % 4); }); await doi(1.7); nguaDich = 1; await doi(calm ? 0.4 : 1.5);
  const DS = KIEU.slice(0, b).flat(), n = calm ? 5 : 8 + b * 3, doc = innerHeight > innerWidth, ngang = doc ? 0.46 : 0.66, ban = (...a) => { banTroi(...a); bits.burst(x + (Math.random() - 0.5) * 1.1, 1.1, z, 8, ['#ffd35a', '#ff8a5a', '#fff1d6'], { up: 5, out: 0.8, size: 0.04, life: 0.6, g: 3 }); };
  for (let i = 0; i < n; i++) { const kieu = i < 2 ? 'cau' : i % 2 ? DS[(i * 5 + b) % DS.length] : 'cau', hinh = !['cau', 'vong', 'lieu'].includes(kieu); ban(hinh ? (i % 4 < 2 ? -0.3 : 0.3) * (doc ? 0.6 : 1) : (((i * 0.618) % 1) * 2 - 1) * ngang, hinh ? 0.45 : 0.18 + ((i * 0.37) % 1) * 0.58, kieu); await doi(hinh ? 1.3 : 0.46); }
  const to = [null, 'tim', 'chuw', 'snitch', 'phuong', 'rong'][b - 1]; if (to) { await doi(0.7); ban(0, 0.44, to, doc ? 1.05 : 1.25); await doi(2.2); } for (let i = 0; i < (calm ? 1 : 5); i++) { ban((i / 2 - 1) * ngang, 0.6 - Math.abs(i - 2) * 0.15, i % 2 ? 'cau' : 'lieu', 1.1); await doi(0.09); }
  await doi(2.6); nguaDich = 0; await doi(0.9); toiDich = 0; thaMay(); document.body.classList.remove('xemPhao'); dangBan = false; const T = [0, 90, 240, 500, 1000, 2000][b]; hint(T ? `Góp đủ ${T.toLocaleString('vi-VN')} sao ở các trò, Fred thêm pháo mới.` : 'George bảo: hết pháo to hơn rồi. Tạm thời thôi.', 4.5);
}
/** Chạm có trúng thần lùn không: đo tới cả đoạn từ chân lên đầu, them là số điểm ảnh được lệch ra ngoài thân. */
function trungLun(px, py, them) {
  if (!lun.running) return false; const g = groundY(lun.x, lun.z), [a, b] = toScreen(lun.x, g, lun.z), [c, d] = toScreen(lun.x, g + lun.cao, lun.z), l = (c - a) ** 2 + (d - b) ** 2, t = l ? clamp(((px - a) * (c - a) + (py - b) * (d - b)) / l) : 0;
  return Math.hypot(a + (c - a) * t - px, b + (d - b) * t - py) <= them + Math.sqrt(l) * 0.28;
}
/** Ném thần lùn vườn qua hàng rào, bác Molly trả công. */
function tapGnome(px, py) {
  if (!trungLun(px, py, 40)) return false; const [x, y] = toScreen(lun.x, 0.45, lun.z);
  snd.start(); if (!lun.toss()) return false; const cong = R.tossGnome(S); snd.no(); snd.win(); buzz(20); num(x, y - 10, cong ? `+${cong}` : 'Vèo!', cong ? 'Vèo!' : ''); if (cong) fly('xu', x, y, '#xu', 1); if (S.stats.lun === 1) hint('Đuổi được một thần lùn! Nó sẽ còn quay lại.', 4); save(); return true;
}
function choBoAn() { if (!R.feedCow(S)) return false; cow.pet(); snd.moo(); hint(S.that ? `Cúc đang ăn đậu. Chừng ${gioRo(R.conBo(S))} nữa có sữa và phân bón.${chuGiup('bo')}` : 'Cúc đang ăn đậu. Lát nữa có sữa và phân bón.'); save(); return true; }
function aiCanDau() {
  if ((S.order?.need?.sua ?? 0) > S.bag.sua + (S.cow.milk || 0)) return null; // việc chính đang thiếu sữa: cho Cúc ăn là đúng, đừng can
  const h = R.hoiNay(S), ds = [S.order && [TEN[S.order.who ?? 'molly'], S.order.need?.dau ?? 0], ...(S.cho ?? []).map((o) => [TEN[o.who ?? 'molly'], o.need?.dau ?? 0]), S.sang?.lon && [TEN[S.sang.lon.who ?? 'molly'], S.sang.lon.need?.dau ?? 0], h && !h.het && [TEN.luna, h.need?.dau ?? 0]].filter((q) => q && q[1] > 0);
  let con = S.bag.dau - 1; for (const [ten, n] of ds) if ((con -= n) < 0) return ten;
  return null;
}
function tapCow() {
  snd.start(); const [x, y] = toScreen(cow.pos.x, 1.1, cow.pos.z);
  if (R.milkCow(S)) { cow.pet(); snd.win(); num(x, y, `+${1 + R.bac(S, 'bo')}`, 'sữa và phân'); fly('sua', x, y, '[data-good=sua]'); fly('phan', x, y, '[data-seed=phan]'); save(); return; }
  if (S.bag.dau >= 1 && !(S.cow.food > 0)) {
    const ai = aiCanDau();
    if (ai) {
      const e = $('#chan'), ngoai = (ev) => { if (ev.target === e) e.querySelector('button')?.click(); }, phim = (ev) => { if (ev.key === 'Escape') e.querySelector('button')?.click(); };
      e.addEventListener('click', ngoai); addEventListener('keydown', phim);
      void chan('Cho Cúc ăn?', `Đậu này đang để dành cho đơn của ${ai}. Vẫn cho Cúc ăn?`, ['Để dành', 'Cho Cúc ăn']).then((i) => { e.removeEventListener('click', ngoai); removeEventListener('keydown', phim); if (i === 1) choBoAn(); });
      return;
    }
    if (choBoAn()) return;
  }
  cow.pet(); snd.moo(); bits.burst(cow.pos.x, 1.6, cow.pos.z, 7, ['#ff6a7c', '#ff9aa8'], { up: 2, size: 0.06, g: 1.5, life: 1.2 }); hint(S.cow.food > 0 ? `Cúc đang nhai, còn ${gioRo(R.conBo(S))} nữa thì có sữa.${chuGiup('bo')}${nenMang() ? ' Sửa máng cỏ thì mỗi lần vắt được thêm một bình, xem trong bảng đơn.' : ''}` : R.hangHam(S)?.dau ? cauHam() : 'Cúc thích đậu lắm. Trồng đậu cho Cúc đi.', 5);
}
function tapOven(o = 'oven') {
  snd.start(); if (o === 'que') S.que ??= { kind: null, p: 0, ready: null }; const L = R.daXong(S, o), loai = [...new Set(L)], bac = loai.map((q) => R.tayNghe(S, q)); if (!R.takeBread(S, o)) return openOven(o); const at = SPOT[o], [x, y] = toScreen(at.x, 1, at.z), n = 1 + (o === 'oven' ? R.bac(S, 'lo') : 0); snd.win(); loai.forEach((q, i) => { const m = n * L.filter((e) => e === q).length; setTimeout(() => { num(x, y + i * 58, `+${m}`, R.RECIPES[q].vi.toLowerCase()); fly(q, x, y, `[data-good=${q}]`, m); }, i * 420); }); save();
  const k = loai.find((q, i) => R.tayNghe(S, q) > bac[i]); if (k) { hint(`Lên tay nghề ${R.RECIPES[k].vi.toLowerCase()}! Từ giờ món này xong nhanh hơn.`, 5); snd.big(); bits.burst(at.x, 1.4, at.z, 40, ['#ffd257', '#fff1d6', '#ff9a4a'], { up: 4, out: 2.4, size: 0.05, life: 1.4, g: 4 }); }
}
/** Chuồng gà: nhặt trứng hoặc rải lúa mì. */
function tapGa() {
  snd.start(); snd.ga(); const [x, y] = toScreen(SPOT.ga.x, 1, SPOT.ga.z), n = S.ga.trung, k = R.chamGa(S); if (k === 'trung') { snd.win(); num(x, y, `+${n}`, 'trứng'); fly('trung', x, y, '[data-good=trung]', n); save(); return; }
  if (k === 'an') { for (let i = 0; i < 18; i++) bits.add(SPOT.ga.x - 0.3, 0.9, SPOT.ga.z + 0.5, (Math.random() - 0.3) * 2.4, 1.4 + Math.random(), (Math.random() - 0.3) * 2.4, 0.03, 0.03, 0.03, ['#ffd257', '#e8b04a'][i % 2], 0.9, 6); hint(`Gà Dậu mổ lúa rồi.${S.that ? ` Chừng ${gioRo(R.conGa(S))} nữa là có trứng.${chuGiup('ga')}` : ' Lát nữa có trứng.'}`); save(); return; }
  hint(!R.coMon(S, 'trung') ? 'Gà Dậu nhìn bạn rất nghiêm. Chưa tới lúc đẻ trứng.' : S.ga.an > 0 ? `Gà Dậu đang đẻ, đừng nhìn. Còn ${gioRo(R.conGa(S))}.${chuGiup('ga')}` : 'Gà Dậu đòi một bó lúa mì mới chịu đẻ.');
}
/** Cây táo: rung cho rụng hai quả. */
function tapCay(o) {
  snd.start(); const [cx, cz] = R.center(R.ITEMS.cay, o); snd.la(); for (let i = 0; i < 9; i++) bits.add(cx + (Math.random() - 0.5) * 1.4, 1.5 + Math.random() * 0.7, cz + (Math.random() - 0.5), (Math.random() - 0.5) * 0.8, 0.2, (Math.random() - 0.5) * 0.8, 0.05, 0.012, 0.04, ['#6fae43', '#8cc05a'][i % 2], 1.3, 1.6);
  const n = R.cayChin(S, o) ? R.haiTao(S, o) : 0; if (!n) { hint(!R.coMon(S, 'tao') ? 'Táo còn xanh. Chờ ít hôm nữa.' : S.that && S.tao?.n < R.CAY_CHIN ? `Cây này vừa hái xong. Còn ${gioRo(R.conQuaTao(S))} nữa có thêm cây chín.${chuGiup('tao')}` : 'Cây này vừa hái xong, quả mới đang lớn.'); return; }
  const [x, y] = toScreen(cx, 1.6, cz); snd.thump(); snd.win(); num(x, y, `+${n}`, 'táo'); fly('tao', x, y, '[data-good=tao]', n); for (let i = 0; i < 5; i++) bits.add(cx + (Math.random() - 0.5) * 1.2, 1.7, cz + 0.3, (Math.random() - 0.5), 0.5, 0.6, 0.09, 0.09, 0.09, '#e0402e', 0.8, 9); save();
}

/* ---------- ngón tay ---------- */
const touch = new Map(); let mode = null, start = null, pinch = 0, van = 0, vanDau = 0;
/** Xoay quanh trại. Hai ngón vặn, chuột phải kéo ngang, hoặc phím Q và E; nút la bàn trả về hướng cũ. */
const xoayNhin = (d) => { if (pho?.o) return; view.gocDich = clamp(view.gocDich + d, -GOC_MAX, GOC_MAX); khepNhin(true); }, gocTay = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]), LB = $('#laBan'); LB.onclick = () => { snd.pop(); view.gocDich = 0; khepNhin(true); luotVe(0, 0, Math.min(view.zoom, 1.3)); };
/** La bàn: hiện khi đã xoay hoặc đã kéo xa giữa trại, bấm vào là thẳng góc và về giữa trại. */
function veLaBan() { const xa = !pho?.o && !mayAnh.on && !xay.on && Math.hypot(lan?.toi[0] ?? view.pan.x, lan?.toi[1] ?? view.pan.z) > 5, on = (Math.abs(view.gocDich) > 0.05 || xa) && !view.film && !dang && !dua.on; if (LB.hidden === on) LB.hidden = !on; if (on) LB.firstElementChild.style.rotate = `${(view.goc * 57.3).toFixed(1)}deg`; }
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
/** Nhà đã dời tới trước ruộng thì lúc cần (đang xây, tay hay chuột ở chỗ khuất) nhìn xuyên qua được. */
let re = null; canvas.addEventListener('pointermove', (e) => { re = e.pointerType === 'mouse' && !touch.size ? [e.clientX, e.clientY] : null; }); canvas.addEventListener('pointerleave', () => { re = null; });
function canXuyen() {
  if ((!dich.nha[0] && !dich.nha[1]) || dang || view.film) return false; if (xay.on) { const c = xay.cam; return c?.k !== 'hangsoc' && (xay.xuyen || (!!c && nhaCua.che(c.x, c.z))); }
  if (mode === 'act') return nhaCua.che(act.x, act.z); if (chonO >= 0 && field.plots[chonO]) return nhaCua.che(field.plots[chonO].x, field.plots[chonO].z); if (!re) return false; const [x, z] = ground(...re, 0.15); return field.at(x, z) >= 0 && nhaCua.che(x, z);
}
canvas.addEventListener('pointerdown', (e) => {
  snd.start(); try { canvas.setPointerCapture(e.pointerId); } catch { /* bỏ qua */ } touch.set(e.pointerId, [e.clientX, e.clientY]);
  if (touch.size === 2) { const [a, b] = [...touch.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); van = gocTay(a, b); vanDau = 0; if (act.cho >= 0) gatXong(act.cho); mode = 'pinch'; act.kind = null; return; } if (e.button === 2) { mode = dang || view.film || pho?.o ? null : 'xoay'; start = null; return; }
  if (mayAnh.on) { mayAnh.nhamT = 0; start = null; mode = 'pan'; return; } if (dang) return; if (view.film) { if (!khach && tapGnome(e.clientX, e.clientY)) { mode = null; return; } /* máy quay còn đang lướt tới thần lùn mà chạm trúng thì vẫn tính */ view.film.t = Math.max(view.film.t, view.film.dur - 0.9); return; }
  if (pho?.o) { start = [e.clientX, e.clientY]; mode = 'pan'; return; }
  if (xay.on) { start = [e.clientX, e.clientY]; mode = xay.cham(e.clientX, e.clientY) ? 'keo' : 'pan'; return; }
  start = [e.clientX, e.clientY]; act.xa = 0; act.dau = null; if (!khach && tapGnome(e.clientX, e.clientY)) { mode = null; return; } if (!khach) act.dau = dauKhach.bam(e.clientX, e.clientY, toScreen, 30 * Math.max(1, view.zoom)) ? ['khach'] : trungDau(e.clientX, e.clientY); /* biểu tượng và bình tưới của khách chỉ nhận chạm đơn, quét qua thì vẫn là làm ruộng */ let [x, z] = ground(e.clientX, e.clientY, 0.15), i = field.at(x, z); { const o = act.dau && act.dau[0] !== 'khach' ? act.dau[1] : i; if (dauCu && dauCu[0] === o && dauCu[1] === seed && performance.now() - dauCu[2] < 8000) { if (act.dau && act.dau[0] !== 'khach') { act.dau = null; if (i !== o) { i = o; ({ x, z } = field.plots[o]); } /* biểu tượng nổi cao hơn mặt đất: gieo đúng luống của nó */ } } dauCu = null; } vatNho.duoi(x, z); const r = i < 0 ? luongRia(x, z) : -1; if (i >= 0) { mode = 'act'; begin(i, x, z); } else if (!khach && tuyet.cham(x, z) >= 0) { mode = 'tuyet'; act.x = x; act.z = z; snd.start(); quetDong(x, z, 0.52); } else if (r >= 0) { mode = 'act'; begin(r, x, z); act.ria = true; } else mode = 'pan';
});
canvas.addEventListener('pointermove', (e) => {
  const o = touch.get(e.pointerId); if (!o) return; const p = [e.clientX, e.clientY]; touch.set(e.pointerId, p); if (start) act.xa = Math.max(act.xa, Math.hypot(p[0] - start[0], p[1] - start[1])); const unit = ((2 * view.d) / view.zoom) * Math.tan((cam.fov * Math.PI) / 360) / innerHeight;
  if (mode === 'pinch' && touch.size === 2) { const [a, b] = [...touch.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); view.zoom = clamp(view.zoom * (d / pinch), 0.72, zMax()); pinch = d; pan((p[0] - o[0]) * 0.5, (p[1] - o[1]) * 0.5, unit); const g = gocTay(a, b), q = Math.atan2(Math.sin(g - van), Math.cos(g - van)); van = g; vanDau += q; if (Math.abs(vanDau) > 0.14) xoayNhin(q); /* vặn rõ tay mới xoay, chụm để phóng thì đứng yên */ }
  else if (mode === 'xoay') xoayNhin(-(p[0] - o[0]) * 0.0045);
  else if (mode === 'keo') xay.toi(p[0], p[1]);
  else if (mode === 'pan') pan(p[0] - o[0], p[1] - o[1], unit);
  else if (mode === 'tuyet') { const L = e.getCoalescedEvents?.(); /* máy chậm gộp nhiều lần kéo vào một khung, phải tính đủ từng lần */ for (const q of L?.length ? L : [e]) { const [x, z] = ground(q.clientX, q.clientY, 0.15), d = Math.hypot(x - act.x, z - act.z); if (d <= 0.02) continue; act.x = x; act.z = z; quetDong(x, z, Math.min(0.5, d)); } }
  else if (mode === 'act' && act.kind && act.dau && act.xa < 10); // tay còn đứng trên biểu tượng
  else if (mode === 'act' && act.kind) { act.dau = null; const L = e.getCoalescedEvents?.(); for (const q of L?.length ? L : [e]) { const [x, z] = ground(q.clientX, q.clientY, 0.15); act.move = Math.min(1, act.move + Math.hypot(x - act.x, z - act.z)); stroke(act.x, act.z, x, z); act.x = x; act.z = z; if (act.ria && field.at(x, z) >= 0) { act.ria = false; tatDay(); } } if (act.ria && start && Math.hypot(p[0] - start[0], p[1] - start[1]) > 34) { mode = 'pan'; act.kind = null; act.ria = false; start = null; } /* kéo mãi không vào luống thì là đang kéo trại */ }
});
function pan(dx, dy, u) { view.pan.addScaledVector(RIGHT, -dx * u).addScaledVector(FWD, (dy * u) / Math.sin(PITCH)); khepNhin(); }
const end = (e) => { if (!touch.delete(e.pointerId)) return; if (act.dau && act.xa < 10 && (mode === 'act' || mode === 'pan' || mode === 'tuyet')) { if (act.dau[0] === 'khach') tapDau(e.clientX, e.clientY); else giaiDau(act.dau); act.dau = null; act.kind = null; if (!touch.size) mode = null; return; } act.dau = null; if (mode === 'act' && act.kind) { if (act.xa > 10) quetLuc = performance.now(); else if (!act.ria) moNho(field.at(act.x, act.z)); } if ((mode === 'pan' || (mode === 'act' && act.ria)) && start && Math.hypot(e.clientX - start[0], e.clientY - start[1]) < 9) { if (pho?.o) { if (!dang) pho.cham(e.clientX, e.clientY); } else if (xay.on) xay.bam(e.clientX, e.clientY); else if (khach) tapKhach(e.clientX, e.clientY); else if (!dang) tapThing(e.clientX, e.clientY); } if (mode === 'keo') xay.tha(); if (mode === 'act' && act.kind && !act.ria) nhacTay(!!start && Math.hypot(e.clientX - start[0], e.clientY - start[1]) < 12); if (mode === 'act' && act.tuoiKho && act.xa <= 10) nhacKho(); if (!touch.size) { mode = null; act.kind = null; } };
canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', (e) => { touch.delete(e.pointerId); act.dau = null; if (act.cho >= 0) gatXong(act.cho); mode = null; act.kind = null; });
canvas.addEventListener('wheel', (e) => { e.preventDefault(); view.zoom = clamp(view.zoom * Math.exp(-e.deltaY * 0.0012), 0.72, zMax()); khepNhin(); }, { passive: false });
for (const k of ['touchstart', 'touchmove']) canvas.addEventListener(k, (e) => e.preventDefault(), { passive: false }); // Safari trong khung nhúng hay giành thao tác vuốt để cuộn trang
addEventListener('resize', () => fit()); if (window.ResizeObserver) new ResizeObserver(() => fit()).observe(document.documentElement);

/** Vừa cầm hạt c mà luống trống đang nghèo màu, hoặc vụ trước đã trồng đúng giống này: nói ngay, trước khi gieo. */
const truocGieo = (c) => {
  if (guide <= 2) return ''; const T = S.plots.filter((p) => !p.crop), y = T.filter((p) => R.datYeu(p, c)).length, l = T.filter((p) => R.lapGiong(p, c)).length, ten = R.CROPS[c].vi.toLowerCase();
  return y ? `${y > 1 ? `${y} luống trống` : 'Luống trống'} đang nghèo đất, gieo ${ten} thì được ít. ${S.bag.phan ? 'Bón phân trước, hoặc trồng đậu.' : 'Trồng đậu trước cho đất tốt lại.'}` : l && l === T.length ? `Vụ trước đã trồng ${ten}, trồng lại thì mất 1 phần. Đổi giống khác nhé.` : '';
};
$('#tray').addEventListener('click', (e) => { const b = e.target.closest('[data-seed]'); if (!b) return; seed = b.dataset.seed; snd.start(); snd.pop(); hint(seed === 'phan' ? 'Quét lên luống nghèo để đất tốt lại.' : truocGieo(seed) || `${R.CROPS[seed].vi}: ${{ dau: 'trả màu cho đất, bò rất thích', bi: 'ăn nhiều màu đất, giá cao', lua: 'ăn ít màu đất, dùng nướng bánh', man: 'ăn nhiều màu đất, hái là bay lên trời', ken: 'quét liền tay thì thổi thành bài', nhay: 'vừa lớn vừa xới đất, chịu được lạnh', dautay: 'gieo một lần, hái ba lượt', sam: 'nhổ lúc trời tối được thêm 1, chịu được lạnh' }[seed]}${S.that ? `. Đủ nước thì ${R.doDai(R.gioCay(S, seed))} là chín` : ''}.`); });
$('#order').onclick = (e) => { snd.start(); if (e.target.closest('#truyen')) return void diTruyen(); R.ready(S) && e.target.closest('#give') ? give() : openOrder(); }; // chỉ chạm đúng nút Giao mới giao; chạm mặt người nhờ thì mở tờ đơn ra đọc
$('#date').onclick = openSeasons;
const ket = new Ket({ S: () => S, mang, open, sheet, sua: () => moSua(), xong: (chu) => { snd.coin(); snd.win(); hint(chu, 5); drawn = ''; save(); } }); $('#xu').onclick = () => { snd.start(); snd.pop(); ket.mo(); };
if (mang) { mang.lay = cuaMinh; mang.thu((L) => { const T = cuaMinh(), gh = BB.nhanGiup(T, (Array.isArray(L) ? L : []).filter((e) => Number.isSafeInteger(e?.seq) && e.seq > (T.thu ?? 0)), gioNay()); khachTet = gh.ra.find((o) => o.viec === 'tuoi' || o.viec === 'thiep')?.ten ?? khachTet; if (gh.ra.length) veTrai(() => hint(`${gh.ra[0].ten} ${BB.loiGiup(gh.ra[0])}${gh.ra.length > 1 ? `, và ${gh.ra.length - 1} lượt ghé nữa` : ''}.`, 5.5)); if (nhanTin(T, (Array.isArray(L) ? L : []).filter((e) => e?.seq > (T.thu ?? 0)), gioNay())) veTrai(() => owl.fly()); nhanNhom((Array.isArray(L) ? L : []).filter((e) => Number.isSafeInteger(e?.seq) && e.seq > (T.thu ?? 0))); const mon = R.nhanMon(T, L, mang.uid); if (mon.length) veTrai(() => { owl.fly(); snd.win(); hint(`Bạn nhận được vật phẩm độc quyền: ${mon.map((k) => R.ITEMS[k].vi).join(', ')}! Mở khay Xây để đặt nhé.`, 6); }); const n = R.nhanThu(T, L); if (n) veTrai(() => { hint(`Gringotts chuyển ${n.toLocaleString('vi-VN')} Sickle vào trại.`, 5); fly('xu', innerWidth / 2, innerHeight / 2, '#xu', 5); snd.coin(); }); drawn = ''; save(); }); if (docMoi.length) { save(); hint(`Bạn có vật phẩm độc quyền: ${docMoi.map((k) => R.ITEMS[k].vi).join(', ')} trong khay Xây.`, 6); } }
const noiAm = (m) => hint(['Đã tắt hết âm thanh.', 'Đã tắt nhạc, còn tiếng động và tiếng suối.', 'Đã bật nhạc và tiếng động.'][m], 2.5);
const caiDat = () => { snd.start(); snd.pop(); moCaiDat({ open, sheet, snd, soLoi, mang: !!mang, khi: (k) => { if (k === 'dong') calm = itDong(); if (k === 'hinh') datNet(); if (k === 'chu') datKhung(); } }); };
$('#caiDat').onclick = caiDat;
/** Đưa mức hình của nhịp vẽ vào cảnh: độ nét, tấm bóng đổ, viền mực. */
function datNet() { nhip.datCo(CD.hinh); }
function vaoBac(b) { half = b.net < 1.3; ratio = b.net; inkOf().visible = b.vien; light.envScale = b.net <= 1 && !b.vien ? 0.55 : 1; const m = light.sun.shadow, to = b.to || (small ? 1536 : 2048); if (m.mapSize.x !== to) { m.mapSize.setScalar(to); m.radius = Math.max(0.9, (1.7 * to) / 2048); m.map?.dispose(); m.map = null; } gl.shadowMap.needsUpdate = true; fit(); }
$('#sleep').onclick = () => { snd.start(); if (sleepTo || S.that) return; if (!R.nguDuoc(S)) { snd.no(); hint(`Trời còn sáng, chưa ngủ được. Chừng ${R.doDai(R.conNgu(S))} nữa là chập tối.`, 3.5); return; } sleepTo = S.day + 1; $('#sleep').classList.add('busy'); };
/* ---------- chơi ruộng bằng bàn phím ---------- */
/* Nút nhổ cây: hiện cạnh luống vài giây sau khi chạm vào cây đang lớn, để ai gieo nhầm còn sửa được. Bấm thì hỏi lại rồi mới nhổ. */
const NB = document.createElement('button'); NB.id = 'nhoBo'; NB.hidden = true; NB.textContent = 'Nhổ cây'; $('#hud').append(NB); let nhoO = -1, nhoGio = 0;
function veNho(dt) { const q = nhoO >= 0 && (nhoGio -= dt) > 0 && !khach && !dang && !xay.on && !mayAnh.on && !sheet.open && !view.film && S.plots[nhoO]?.crop && S.plots[nhoO].g < 1 ? field.plots[nhoO] : null; NB.hidden = !q; if (!q) { nhoO = -1; return; } const [x, y] = toScreen(q.x, 0.3, q.z); NB.style.translate = `${clamp(x, 64, innerWidth - 64).toFixed(1)}px ${Math.max(120, y - 52).toFixed(1)}px`; }
NB.onclick = () => { const i = nhoO, p = S.plots[i]; if (!p?.crop || p.g >= 1) return; snd.start(); const ten = R.CROPS[p.crop].vi; open(`<h2>Nhổ ${ten.toLowerCase()} ở luống này?</h2><p>Cây đang lớn ${Math.floor(p.g * 100)}% sẽ mất, không được gì. Luống trống lại ngay để gieo giống khác.</p><button class="go wide" id="nhoCo">Nhổ cây</button><button class="plain" id="nhoThoi">Thôi, để nó lớn</button>`, (b) => { b.querySelector('#nhoThoi').onclick = () => sheet.close(); b.querySelector('#nhoCo').onclick = () => { sheet.close(); if (!R.nhoBo(S, i)) return; field.cleared(i); nhoO = -1; snd.thump(); const q = field.plots[i]; bits.burst(q.x, 0.6, q.z, 18, ['#6d4528', '#8a5c38', '#7cc04a'], { out: 1.8, up: 2 }); save(); drawn = ''; hint(`Đã nhổ ${ten.toLowerCase()}. Luống trống rồi, gieo giống khác nhé.`, 4); }; }); };
const TD = document.createElement('div'); TD.id = 'tieuDiem'; TD.hidden = true; TD.setAttribute('role', 'status'); TD.innerHTML = '<span></span>'; $('#hud').append(TD); let chonO = -1;
const tenViec = (i) => { const p = S.plots[i], k = need(p); return p.crop ? `${R.CROPS[p.crop].vi}${k === 'gat' ? ' chín, Enter để gặt' : k === 'tuoi' ? ' khát, Enter để tưới' : k === 'bon' ? ', Enter để bón phân' : k === 'vun' ? ', Enter để vun gốc' : `, lớn ${Math.floor(p.g * 100)}%`}` : k === 'bon' ? 'Đất trống, Enter để bón phân' : `Đất trống, Enter để gieo ${R.CROPS[seed].vi.toLowerCase()}`; };
function veChonO() { const p = chonO >= 0 && S.plots[chonO] && !dang && !xay.on && !mayAnh.on && !sheet.open && !view.film ? field.plots[chonO] : null; TD.hidden = !p; if (!p) return; const [x, y] = toScreen(p.x, 0.3, p.z); TD.style.translate = `${x}px ${y}px`; const t = tenViec(chonO); if (TD.firstChild.textContent !== t) TD.firstChild.textContent = t; }
/** Vừa chạm đơn vào luống i: cây đang lớn thì cho hiện nút Nhổ cây. Cú chạm dính ngay sau một đường quét thì không tính. */
/** Lần đầu trong mỗi lần mở trang chạm đơn mà tưới được một luống có giọt nước thì nói giọt nước là gì. Đang có lời báo khác thì để lần sau. */
let daNhacKho = false; function nhacKho() { if (daNhacKho || khach || guide < 3 || S.story >= R.CHUONG2 || hintT > 0) return; daNhacKho = true; hint('Giọt nước là luống đang khát, cây lớn chậm. Bạn vừa tưới xong rồi.', 5); }
let quetLuc = -1e9; function moNho(i) { if (!khach && ['xem', 'vun'].includes(act.kind) && !act.gat && !act.vun && S.plots[i]?.crop && S.plots[i].g < 1 && performance.now() - quetLuc > 500) { nhoO = i; nhoGio = 6; } }
/** Đi tới luống gần nhất theo hướng mũi tên trên màn hình. */
function diO(dx, dy) {
  const P = S.plots.map((_, i) => toScreen(field.plots[i].x, 0.3, field.plots[i].z)); if (chonO < 0 || !P[chonO]) { chonO = Math.max(0, S.plots.findIndex((p) => ['gat', 'tuoi'].includes(need(p)))); veChonO(); return; }
  const [x, y] = P[chonO]; let best = -1, bd = 1e9; P.forEach(([a, b], i) => { const u = a - x, w = b - y, doc = u * dx + w * dy, ngang = Math.abs(u * dy) + Math.abs(w * dx); if (i !== chonO && doc > 8 && doc + ngang * 2.2 < bd) { bd = doc + ngang * 2.2; best = i; } }); if (best >= 0) { chonO = best; snd.pop(); } veChonO();
}
/** Làm trọn việc của luống đang chọn: vài đường quét ngang, như ngón tay. */
function lamO() { const p = field.plots[chonO]; if (!p || !S.plots[chonO]) return; snd.start(); begin(chonO, p.x - 0.95, p.z - 0.75); if (!act.kind || act.kind === 'xem') { moNho(chonO); act.kind = null; return; } for (let q = 0; q < 6 && act.kind; q++) { const z = p.z - 0.75 + q * 0.3; stroke(p.x - 0.95, z, p.x + 0.95, z); } nhacTay(false); act.kind = null; veChonO(); }
const MUI_TEN = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
addEventListener('keydown', (e) => { const o = document.activeElement; if (dang || pho?.o || sheet.open || xay.on || dua.on || mayAnh.on || nghiTro || e.metaKey || e.ctrlKey || e.altKey) return; if (MUI_TEN[e.key]) { e.preventDefault(); diO(...MUI_TEN[e.key]); } else if ((e.key === 'Enter' || e.key === ' ') && chonO >= 0 && (!o || o === document.body || o === canvas)) { e.preventDefault(); lamO(); } else if (e.key === 'Escape') { chonO = -1; veChonO(); } });
canvas.addEventListener('pointerdown', () => { chonO = nhoO = -1; NB.hidden = TD.hidden = true; });
addEventListener('keydown', (e) => { const k = e.key.toLowerCase(); if ((k !== 'q' && k !== 'e') || sheet.open || dang || dua.on || nghiTro || e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return; xoayNhin(k === 'q' ? -0.2 : 0.2); });
addEventListener('keydown', (e) => { if (khach) { if (e.key === 'Escape' && !sheet.open) void thamBan.ve(); return; } if (mayAnh.on) { if (e.key === 'Escape') mayAnh.dong(); else if (e.key === ' ' && !mayAnh.dangIn) { e.preventDefault(); mayAnh.chup(); } return; } if (dang) { if (e.key === ' ' || e.key === 'Enter') bamCanh(); return; } if (pho?.o) { if (e.key === 'Escape' && !sheet.open) void pho.ve(); else if (MUI_TEN[e.key] && !sheet.open) { e.preventDefault(); view.pan.x += MUI_TEN[e.key][0] * 2.5; view.pan.z += MUI_TEN[e.key][1] * 2; pho.khep(); } return; } if (xay.on) { if (e.key === 'Escape') xay.cam ? xay.huy() : xay.xong(); if (e.key === 'r') xay.xoay(); if (e.key === 'Enter') xay.dat(); return; } if (sheet.open || dua.on) return; const k = [...document.querySelectorAll('[data-seed]')][+e.key - 1]; if (+e.key > 0 && k) k.click(); if (e.key === 'n') $('#sleep').click(); if (e.key === 'm') { snd.start(); noiAm(snd.doiMuc()); } if (e.key === 'c') caiDat(); if (e.key === 'b' && S.mo) xay.open(); if (e.key === 'r' && S.phep.hoc) moPhep(); });

/* ---------- lời dẫn cho người mới ---------- */
let loaiCham = ''; addEventListener('pointerdown', (e) => { if (e.pointerType) loaiCham = e.pointerType; document.documentElement.classList.remove('phim'); }, { passive: true, capture: true });
addEventListener('keydown', (e) => { if (!e.metaKey && !e.ctrlKey && !e.altKey) document.documentElement.classList.add('phim'); }, { passive: true, capture: true });
const theoTay = (tay, chuot) => ((loaiCham ? loaiCham !== 'mouse' : matchMedia('(pointer:coarse)').matches) ? tay : chuot);
let guide = (S.stats?.harvests ?? 0) >= 3 ? 9 : S.story === 1 && !S.plots.some((p) => p.crop && p.g >= 1) ? 1 : 0, guideT = 0, lanDay = 0, dayCu = -1, yen = 0, hienDay = false, traiCham = null, cauDay = '';
const hatKhac = () => {
  if (guide !== 2 || S.story > 1 || !S.plots.some((p) => !p.crop)) return null;
  const ds = Object.keys(R.CROPS).filter((c) => c !== seed && R.coMon(S, c) && S.plots.some((p) => !p.crop && p.last !== c && R.tocMua(S, p, c) > 0));
  return ds.find((c) => R.hopMua(R.seasonOf(S), c)) ?? ds[0] ?? null;
};
const GUIDE = [() => theoTay('Lúa chín rồi! Quét ngón tay qua luống vàng để gặt.', 'Lúa chín rồi! Giữ chuột rồi quét qua luống vàng để gặt.'), () => 'Luống có giọt nước đang khát. Quét qua để tưới.', () => { const c = luongDay() < 0 ? hatKhac() : null; return c ? `Chọn hạt ${R.CROPS[c].vi.toLowerCase()} bên dưới để không bị trồng lặp giống cũ.` : 'Chọn hạt bên dưới rồi quét qua đất trống để gieo.'; }];
const luongTrong = (i) => { const f = field.plots[i]; if (!f) return false; const [x, y] = toScreen(f.x, 0.3, f.z); return x > 36 && x < innerWidth - 36 && y > (innerHeight < 520 ? 64 : 114) && y < innerHeight - (innerHeight < 520 ? 74 : 140); };
/** Luống cần làm ở bước hướng dẫn này: 0 lúa chín, 1 luống khát, 2 đất trống không bị trồng lặp. */
const luongDay = () => (guide === 0 ? ((S.stats?.harvests ?? 0) >= 3 ? -1 : S.plots.findIndex((p, i) => p.crop && p.g >= 1 && ((S.story === 0 && traiCham !== S && !(S.stats?.harvests > 0)) || luongTrong(i)))) : S.story > 1 ? -1 : guide === 1 ? S.plots.findIndex((p) => p.crop && p.g < 1 && p.wet <= 0) : seed !== 'phan' ? S.plots.findIndex((p) => !p.crop && p.last !== seed && R.tocMua(S, p, seed) > 0) : -1);
const TAY = document.createElement('div'); TAY.id = 'chiTay'; TAY.hidden = true; TAY.innerHTML = '<svg viewBox="0 0 48 56" aria-hidden="true"><path d="M18 5c2.800 0 4.700 2 4.700 4.700v14.600l1.300-.3c1.600-.4 3.200.3 4 1.600 1.300-1 3.200-1 4.500.2.500.4.8 1 1 1.500 1.300-.6 2.900-.4 4 .7.8.8 1.200 1.900 1.200 3v7.300C38.700 46.600 33 53 25.200 53c-5.400 0-9-2.400-11.700-6.800L6.300 34.500c-1.300-2.200-.8-4.700 1-6 1.700-1.200 4-.9 5.500.6l.6.6V9.700C13.400 7 15.200 5 18 5Z" fill="#fff4da" stroke="#5a2f14" stroke-width="2.600" stroke-linejoin="round"/></svg>'; $('#hud').append(TAY);
const tatDay = () => { traiCham = S; hienDay = false; yen = 0; TAY.hidden = true; if (cauDay && $('#hint').textContent === cauDay) { $('#hint').classList.remove('on'); hintT = 0; } };
for (const k of ['pointerdown', 'keydown', 'wheel']) addEventListener(k, () => { yen = 0; if (k !== 'pointerdown') hienDay = false; }, { passive: true, capture: true });
addEventListener('pointermove', () => { if (!hienDay || touch.size) { yen = 0; if (touch.size) hienDay = false; } }, { passive: true, capture: true });
canvas.addEventListener('pointerdown', (e) => { if (dang || view.film || xay.on || mayAnh.on || khach) return; const [x, z] = ground(e.clientX, e.clientY, 0.15); if (field.at(x, z) >= 0) tatDay(); });
/** Bàn tay mẫu quét ngang luống, để người mới thấy phải làm gì mà không cần đọc. */
function chiTay(i) {
  const co = i >= 0 && !act.kind; an(TAY, !co); if (TAY.classList.contains('tren')) TAY.classList.remove('tren'); if (!co) return; const f = field.plots[i], t = calm ? 0.5 : (clock * 0.42) % 1, k = clamp((t - 0.08) / 0.78), q = k * 3, h = Math.floor(Math.min(q, 2.999)), u = smooth(0, 1, q - h);
  /* luống nằm sát mép dưới thì dồn đường quét lên nửa trên, để bàn tay không che lời nhắc và giỏ hàng */
  const de = (z) => { const [a, b] = toScreen(f.x, 0.45, f.z + z); return khoi.some((r) => a + 60 > r.left && a - 60 < r.right && b + 46 > r.top && b - 6 < r.bottom); }; let hut = 0; while (hut < 1.4 && de(0.72 - hut)) hut += 0.2;
  const z = Math.max(-0.8, 0.72 - hut) - h * 0.72 * Math.max(0, 1 - hut / 1.5), x = (h % 2 ? -1 : 1) * (u * 2 - 1) * 0.86, [a, b] = toScreen(f.x + x, 0.45, f.z + z); TAY.style.transform = `translate(${a - 14}px,${b - 4}px) rotate(-14deg)`; TAY.style.opacity = khoi.some((r) => a + 30 > r.left && a - 14 < r.right && b + 46 > r.top && b - 6 < r.bottom) ? 0 : calm ? 1 : Math.min(1, t * 12, (1 - t) * 9);
}
const CAU_GIAO = 'Đủ 6 bó rồi! Bấm Giao cho bác Molly.';
function coach(dt) {
  if (act.kind) tatDay();
  if (guide === 0 && (S.stats?.harvests ?? 0) >= 3) guide = S.story <= 1 ? 1 : 9;
  if (guide > 0 && guide < 3 && S.story > 1) guide = 9;
  if (guide <= 2 && cauDay !== CAU_GIAO && $('#hint').classList.contains('on') && $('#hint').textContent === cauDay) { const m = GUIDE[guide](); if (m !== cauDay) $('#hint').textContent = cauDay = m; }
  const nghi = guide > 2 || khach || view.film || dang || mayAnh.on || xay.on || dua.on || sheet.open || !!sleepTo, giao = !nghi && S.story === 0 && R.ready(S);
  if (nghi) { yen = 0; hienDay = false; }
  if (giao) { const r = $('#give').getBoundingClientRect(), k = calm ? 0 : Math.abs(Math.sin(clock * 3.4)); TAY.hidden = false; TAY.classList.add('tren'); TAY.style.opacity = 1; TAY.style.transform = `translate(${r.right - 8 + k * 10}px,${r.top + r.height / 2 - 28}px) rotate(-70deg)`; /* chỉ từ bên phải sang, để không che chữ trên nút và lời nhắc ở dưới */ if ((guideT -= dt) < 0 || (cauDay !== CAU_GIAO && cauDay && $('#hint').textContent === cauDay)) { cauDay = CAU_GIAO; hint(cauDay, 6); guideT = 9; } return; }
  if (cauDay === CAU_GIAO) { if ($('#hint').textContent === cauDay) { $('#hint').classList.remove('on'); hintT = 0; } cauDay = ''; }
  let i = nghi ? -1 : luongDay();
  if (guide === 0 && !(S.story === 0 && traiCham !== S && !(S.stats?.harvests > 0))) {
    if (i < 0) { yen = 0; hienDay = false; } else if (!hienDay) { if ((yen += dt) <= 6) i = -1; else { hienDay = true; guideT = 0; } }
  }
  const hk = !nghi && i < 0 && !act.kind ? hatKhac() : null;
  if (hk) {
    const r = $(`#tray [data-seed="${hk}"]`)?.getBoundingClientRect();
    if (r?.width) { const k = calm ? 0 : Math.abs(Math.sin(clock * 3.4)); TAY.hidden = false; TAY.classList.add('tren'); TAY.style.opacity = 1; TAY.style.transform = `translate(${clamp(r.left + r.width / 2 - 24, 6, innerWidth - 58)}px,${r.top - 52 - k * 10}px) rotate(180deg)`; }
    if ((guideT -= dt) < 0) { cauDay = GUIDE[2](); hint(cauDay, 6); lanDay = dayCu === 2 ? lanDay + 1 : 1; dayCu = 2; guideT = lanDay > 1 ? 26 : 9; }
    return;
  }
  chiTay(i); if (i < 0 || act.kind) { if (i < 0 && cauDay) { if ($('#hint').textContent === cauDay) { $('#hint').classList.remove('on'); hintT = 0; } cauDay = ''; } return; } if ((guideT -= dt) < 0) { cauDay = GUIDE[guide](); hint(cauDay, 6); lanDay = dayCu === guide ? lanDay + 1 : 1; dayCu = guide; guideT = lanDay > 1 ? 26 : 9; } /* nhắc hai lần rồi thưa ra, bàn tay chỉ thì vẫn ở đó */
}

/* Mẹo nhỏ lúc rảnh tay: mỗi mẹo nhắc đúng một lần, chỉ khi thứ đó đã mở và người chơi chưa tự tìm ra. */
const MEO = [
  ['tuyet', () => !khach && R.conTuyet(S) > 0, () => 'Tuyết dồn thành đống trong sân. Kéo tay qua lại cho tan, sạch cả sân thì nặn được người tuyết.'],
  ['vun', () => !khach && S.plots.some((_, i) => R.canVun(S, i)), () => 'Thấy mầm xanh nổi lên thì quét một đường ngang ruộng. Tưới hay vun gốc đều xong trong một lần quét.'],
  ['xepme', () => !!S.that && R.meLo(S, 'oven') === 1 && !!S.oven.kind, () => 'Lò giữ được mấy mẻ liền. Xếp đầy trước lúc nghỉ, quay lại lấy một lượt.'],
  ['homnay', () => !!homNay(S) && soXong(S) < homNay(S).L.length, () => `Nút Việc ở bên phải ghi ba việc đáng làm nhất ${chuKyHom(S)}. Đủ cả ba thì được chọn một món quà.`],
  ['nhin', () => S.stage >= 1, () => theoTay('Vặn hai ngón tay để xoay góc nhìn quanh trại.', 'Giữ chuột phải kéo ngang, hoặc bấm Q và E, để xoay góc nhìn.')],
  ['ao', () => S.stage >= 3 && !S.ao, () => 'Muốn Hang Sóc khác nhà bạn bè? Vào Xây để thay kiểu mái, sơn màu mới, hay dời cả căn nhà.'],
  ['anh', () => A.anhDuoc(S) && S.co.mayanh, () => 'Bác Arthur để lại cái máy ảnh chân gỗ. Vào Xây rồi đặt nó ra sân nhé.'],
  ['lai', () => L5.coLai(S) && !S.lai?.co?.length && !Object.keys(S.lai?.phan ?? {}).length, () => 'Trồng hai giống khác nhau sát bên nhau, tưới đều, có khi ra giống lạ đấy.'],
  ['thu', () => !!thuLa && TL.soThu(S) > 0, () => 'Con vật lạ mỗi ngày ăn một bữa. Ăn đủ bữa thì nó quen trại, và có chuyện mới.'],
  ['meo', () => vatNho.meo.co, () => 'Crookshanks thích được vuốt. Chạm vào chú mèo thử xem.'],
];
let ranh = 0;
function meoNho(dt) { if (pho?.o || hintT > 0 || (guide < 3 && S.story <= 1) || khach || dang || view.film || sheet.open || xay.on || mayAnh.on || dua.on || act.kind || noiAi) { ranh = 0; return; } if (!nhacRoi('vun') && mam.d.some((o) => o.visible) && meoMoi('vun')) { ranh = 0; hint(MEO.find((m) => m[0] === 'vun')[2](), 6); return; } if ((ranh += dt) < 24) return; ranh = 0; const m = MEO.find(([id, dk]) => !nhacRoi(id) && dk()); if (m && meoMoi(m[0])) hint(m[2](), 6); }

/* ---------- vòng lặp ---------- */
let homT = 2, tuyetKy = '', demHien = false, ngayBan = -1, hong = 0, clock = 0, last = 0, saveT = 0, party = false, half = false; const sunV = new THREE.Vector3();
const tanh = () => !!dang && dang !== 'ngay' && S.weather === 'mua'; /* cả nhà tụ lại diễn cảnh thì mưa tạnh một lúc, khỏi vạch ngang mặt người */
function skyKind(night) { const s = R.vuCua(S); if (S.weather === 'mua' && !tanh()) return 'mua'; if (S.weather === 'tuyet') return 'tuyet'; if (night > 0.6) return s === 3 ? '' : 'dom'; return ['hoa', '', 'la', ''][s]; }
const poof = (x, y, z, n) => bits.burst(x, y + 0.2, z, 8 * n, ['#8a6238', '#b98a55', '#7aa04a'], { up: 2, out: 1.3, size: 0.045, life: 0.7 });
const trail = (x, y, z) => bits.add(x, y, z, (Math.random() - 0.5) * 0.5, 0.1, (Math.random() - 0.5) * 0.5, 0.05, 0.05, 0.05, Math.random() < 0.5 ? '#ffe27a' : '#bff3ee', 1.3, 0.5);
function step(dt) {
  clock += dt; U.uTime.value = clock; const fast = sleepTo ? 13 : 1, playing = !sheet.open && !nghiTro && !dang && !xay.on && !dua.on && !khach && !(view.film && !sleepTo); for (const h of [...hen]) if ((h.t -= dt) <= 0 || chay) /* bỏ qua: không lời hẹn nào phải đợi nữa */ { hen.splice(hen.indexOf(h), 1); h.ok(); } if (toiT) { S.t = Math.min(toiT, S.t + dt * 0.16); if (S.t >= toiT) toiT = 0; }
  for (const e of theoGio(dt * fast, playing, nghiTro)) {
    if (nghiTro) { viecTro.push(e); continue; } // máy quay còn đang bay tới chỗ chơi
    if (e.k === 'day') { hint(e.newSeason ? `Mùa ${R.seasonOf(S).vi} về. ${R.ghiChuMua(S)}` : `${S.that ? 'Sang' : 'Sáng'} ngày ${S.day}, trời ${R.WEATHER[S.weather].vi}. Mai ${R.WEATHER[S.next].vi}${S.next === 'mua' ? ', khỏi tưới' : S.next === 'suong' ? ', gặt đậu và bí trước đêm' : ''}.`, 4.5); save(); if (S.day >= sleepTo) { sleepTo = 0; $('#sleep').classList.remove('busy'); } }
    if (!oTrai()) continue; // tiếng, hạt sáng và lời báo của sân trại không theo sang làng
    if (e.k === 'canh') hint('Ron canh lửa cả đêm, sương giá không làm gì được.', 4.5); if (e.k === 'frost') hint('Sương giá làm đậu và bí héo bớt.', 4.5); if (e.k === 'ripe') { const p = field.plots[e.i]; bits.burst(p.x, 1, p.z, 14, ['#ffe27a', '#fff6cf'], { up: 2.4, size: 0.04, g: 2, life: 1.2 }); snd.coin(); } if (e.k === 'milk') snd.moo(); if (e.k === 'trung') snd.ga(); if (e.k === 'len') snd.be(); if (e.k === 'bread') snd.win();
  }
  if (vang && playing && san && oTrai()) { const v = vang; vang = null; baoVang(v); }
  if (san /* mở xong game đã, không thì cảnh truyện chưa có gì để diễn */ && !dang && !khach && !pho?.o && !xay.on && S.order.viec && R.ready(S)) { if (S.order.viec[0] !== 'mua' || mua.t > 0.6) give(); } if (noiAi) datLoi();
  if (nightAt(S.t) > 0.75 !== demHien) { demHien = !demHien; drawHud(); }
  toi += Math.sign(toiDich - toi) * Math.min(Math.abs(toiDich - toi), dt / 1.1); const tAnh = toi ? lerp(S.t, 0.87, toi * toi * (3 - 2 * toi)) : S.t, night = nightAt(tAnh), vu = R.vuCua(S); macDo(boAo(S, vu)); if (S.t > 0.6) void soanDo(boAo(S, R.vuMai(S))); light.update(dt * (sleepTo || toi ? 6 : 1), tAnh, vu, mua.mua ? 'mua' : tanh() ? 'nang' : S.weather); if (ngua) { const k = 1 - 0.42 * clamp(ngua); light.sun.intensity *= k; light.hemi.intensity *= k; } placeCam(dt, clock);
  const work = mode === 'act' && act.kind !== 'xem' ? act.kind : null; act.move = Math.max(0, act.move - dt * 3); U.uPush.value.set(act.x, lerp(U.uPush.value.y, work ? 1 : 0, Math.min(1, dt * 12)), act.z);
  if (act.cho >= 0 && (act.choT -= dt) <= 0) gatXong(act.cho); tools.show({ gat: 'liem', tuoi: 'binh', gieo: seed === 'phan' ? null : 'tui' }[work], act.x, act.z, dt, act.move);
  if (S.vac.kind && Math.random() < dt * 7) bits.add(SPOT.vac.x - 0.12 + (Math.random() - 0.5) * 0.5, 1.0, SPOT.vac.z + (Math.random() - 0.5) * 0.4, 0, 0.7 + Math.random() * 0.5, 0, 0.05, 0.05, 0.05, ['#d58bff', '#ffb3e6', '#ffe27a'][Math.floor(Math.random() * 3)], 1.1, -0.3);
  if (work === 'tuoi') for (let i = 0; i < 3; i++) bits.add(act.x - 0.1 + (Math.random() - 0.5) * 0.24, 1.2, act.z + (Math.random() - 0.5) * 0.24, -0.6 + (Math.random() - 0.5) * 0.7, -0.4, (Math.random() - 0.5) * 0.7, 0.022, 0.06, 0.022, '#7fd3f7', 0.6);
  if ((tetT -= dt) < 0) { tetT = 1; nhacKhay(); if (!hoiTet) void moTet(); khachXongDat(); if (!thuTai && san && !dang && (TL.soThu(S) || (!khach && TL.thuDen(S)))) void taiThuLa(); } hoiTet?.update(dt, clock, night); viecDat.update(dt, clock, night); field.update(S, clock, dt); cow.update(dt, clock, S, night); shareLight(light, W.warm); const sunDir = sunV.copy(light.sun.position).sub(light.sun.target.position); W.troi(sunDir, clamp(light.sun.intensity / 3.2) * 0.75, dt); if ((U.uSnow.value > 0.5) !== !!vuon.tro || vuon.laThu(S) !== !!vuon.thu) { vuon.tro = U.uSnow.value > 0.5; bay(xay.cam?.ref); } /* mùa đông cây lá rộng rụng lá, chỉ còn cành */ veBo.update(dt, clock, sunDir); sinh.update(dt, clock, night, !!dang || xay.on || dangBan || !!pho?.o); luaTrai.update(dt, clock, night, !!dang || xay.on || dangBan || !!pho?.o); folk.update(dt, clock, night, sunDir, lun, !!dang || !!pho?.o); vatNho.dienCanh = !!dang; datNho(dt); if (kem?.visible) { quang.material.opacity = 0.75 + Math.sin(clock * 9) * 0.05 + Math.sin(clock * 23) * 0.05; if (Math.random() < dt * 5) bits.add(kem.position.x + (Math.random() - 0.5) * 0.8, 2.1, kem.position.z, (Math.random() - 0.5) * 0.3, 0.7, 0, 0.025, 0.025, 0.025, '#ffe27a', 1.2, -0.2); } if (chum?.visible) { const q = folk.dau(chum.ai); chum.position.set(q[0] - 0.1, q[1] + 0.62, q[2] + 0.05); } mua.update(dt, clock, sunDir); phao.update(dt, gl.domElement.height, cam.fov); denTroi.update(dt); xay.update(dt, clock); nhaCua.update(dt, canXuyen()); cup3.update(dt, clock, night); cuaKinh.update(dt, clock, night); bongRong.update(dt); if ((tayT += dt) > 0.4) { tayT = 0; soiTay(); lun.nhanh = canTay('lun'); } if (playing && san) viecCup(dt); dua.update(dt); hens.update(dt, clock, night, sunDir); owl.update(dt, clock, sunDir); lun.update(playing ? dt : 0, clock, sunDir, poof); if (lunSang > 0) { lunSang = lun.running ? lunSang - dt : 0; if (playing && !calm && Math.random() < dt * 22) bits.add(lun.x + (Math.random() - 0.5) * 0.6, groundY(lun.x, lun.z) + 0.3 + Math.random() * 0.9, lun.z, 0, 0.8 + Math.random(), 0, 0.045, 0.045, 0.045, Math.random() < 0.5 ? '#ffe27a' : '#fff6cf', 0.8, 0.5); } car.update(dt, clock, S.mill, trail); bits.update(dt); fling.update(dt); smoke.update(dt); smoke.m.visible = ngua < 0.4; sky.set(skyKind(night)); sky.update(dt, clock, view.t.x + view.pan.x, view.t.z + view.pan.z); thirst.update(S, clock, dt, (!!work && work !== 'tuoi') || !!dang || xay.on, field.plots, khach && S.weather !== 'mua' ? 0.35 : 0); lap.update(S.plots.length, (i) => !khach && (!work || work === 'gieo') && !dang && !xay.on && !view.film && guide > 2 /* đang được chỉ việc thì chưa hiện */ && !!R.CROPS[seed] && !S.plots[i].crop && R.lapGiong(S.plots[i], seed), clock, dt, field.plots); ngheo.update(S.plots.length, (i) => !khach && (!work || work === 'gieo') && !dang && !xay.on && !view.film && guide > 2 && !!R.CROPS[seed] && !S.plots[i].crop && R.datYeu(S.plots[i], seed) && !R.lapGiong(S.plots[i], seed), clock, dt, field.plots); mam.update(S.plots.length, (i) => !khach && !work && !dang && !xay.on && !view.film && R.canVun(S, i), clock, dt, field.plots, dauTrong); { const T = khach ? null : R.tuyetNay(S), ky = T ? `${T.ngay},${T.quet},${T.cao},${T.khan}` : ''; if (ky !== tuyetKy) { tuyetKy = ky; tuyet.dat(khach ? null : S); } } tuyet.update(dt, clock);
  { const co = R.coMon(S, 'tao'), c = co ? S.do.find((o) => o.k === 'cay') : null, k = co ? `${R.conTao(S)},${c?.i},${c?.j}` : ''; if (k !== taoKy) { taoKy = k; vuon.quaTao(S); } vuon.im.tao.list[0].visible = co || vu === 1 || vu === 2; } W.nen.forEach((c, i) => { const k = smooth(0.12, 0.42, night - i * 0.05); c.visible = k > 0.01; c.position.y = Math.sin(clock * 0.9 + i * 2.1) * 0.12 + (k - 1) * 1.2; }); W.warm.intensity = S.stage ? night * (S.stage >= 4 ? 40 : 20) : 0; W.warm.getWorldPosition(sunV); U.uAm.value.set(sunV.x, sunV.z, 0, W.warm.intensity / 34);
  if (S.stage === 4 && night > 0.5 && Math.random() < dt * 6) bits.add(SPOT.tiec.x + (Math.random() - 0.5) * 6, 3.4, SPOT.tiec.z + (Math.random() - 0.5) * 3, 0.15, 0, 0, 0.035, 0.035, 0.035, ['#ffe27a', '#fff6cf', '#7fe0d6', '#ffc23c'][Math.floor(Math.random() * 4)], 3, 0.6);
  for (let i = rising.length - 1; i >= 0; i--) { const r = rising[i]; r.t += dt / (r.tang ? 1.5 : 0.75); const k = ease.back(clamp(r.t)); if (r.tang) { setCao(r.t >= 1 ? 1 : Math.max(0.02, k)); if (Math.random() < 0.7) poof(SPOT.nha.x - 0.2 + (Math.random() - 0.5) * 2.6, 5 + k, SPOT.nha.z + 1.2, 1); if (r.t >= 1) rising.splice(i, 1); continue; } const co = r.to ?? 1; r.g.scale.set(k * co, k * co * (1 + Math.sin(clamp(r.t) * Math.PI) * 0.12), k * co); if (r.t >= 1) { r.g.scale.setScalar(co); rising.splice(i, 1); } }
  if (ngayBan !== S.day && playing && san && oTrai()) { ngayBan = S.day; dungFloo(); if (!mang && S.ban) { const t = BB.banGiupLai(S, gioNay()); if (t) { const g = BB.nhanGiup(S, [t], gioNay()); khachTet = g.ra[0].ten; hint(`${g.ra[0].ten} vừa ghé, ${BB.loiGiup(g.ra[0])}.`, 5); save(); } } } vatNho.update(dt, clock, night, vu, half || calm, sunDir); vatNho.meo.update(dt, clock, night, sunDir, S.weather === 'mua' || S.weather === 'tuyet'); if (!pho?.o) thuLa?.update(dt, clock, night, sunDir, { canh: !!dang, an: dangBan }); mayAnh.update(dt); gion?.update(dt); datMoi.update(dt, clock, night, K.gioTrai(S, gioNay())); if (!khach && !pho?.o) viecTrai(dt); tranDau.update(dt, clock, sunDir, cam); if ((theT -= dt) < 0) { theT = 0.4; datKhung(); }
  drawHud(); veLaBan(); if (chonO >= 0) veChonO(); if (nhoO >= 0) veNho(dt); cho2.length = 0; viecO = []; doMat(); pin('Bác Hagrid mở hầm', !!R.hangHam(S), folk.by.hagrid?.on ? folk.dau('hagrid') : [SPOT.cu.x, SPOT.cu.y + 1.3, SPOT.cu.z], pic('hagrid'), () => moDongDon('ham')); pin('Bác Hagrid vừa cân', !!choXem.can, choXem.can?.at ?? [0, 0, 0], '<img src="assets/mat-hagrid.webp" alt="">', () => moXem1('can')); pin('Giống lạ mới', !!choXem.giong, choXem.giong?.at ?? [0, 0, 0], choXem.giong ? `<img src="${choXem.giong.hinh}" alt="">` : '', () => moXem1('giong')); pin('Lấy sữa', S.cow.milk > 0, [cow.pos.x, 1.6, cow.pos.z], pic('sua'), tapCow); pin('Lấy bánh', !!S.oven.ready, [SPOT.oven.x, 1.75, SPOT.oven.z], pic(S.oven.ready ?? 'banh'), () => tapOven()); pin('Lấy món trong vạc', !!S.vac.ready, [SPOT.vac.x, 1.7, SPOT.vac.z], pic(S.vac.ready ?? 'keo'), () => tapOven('vac')); pin('Lấy áo len', !!S.que?.ready, [SPOT.que.x, 1.9, SPOT.que.z], pic('aolen'), () => tapOven('que')); { const c = datMoi.tamCuu(); pin('Xén len', !!c && S.cuu?.len > 0, c ?? [0, 0, 0], pic('len'), tapCuu); } pinTrai(); pho?.buoc(dt, clock); hoiTet?.pins(); pin('Nhặt trứng', S.ga.trung > 0, [SPOT.ga.x, 1.9, SPOT.ga.z], pic('trung'), tapGa); { const o = R.conTao(S) && (S.bag.tao < 6 || R.conTao(S) === R.CAY_CHIN) ? cayGan() : null, [a, b] = o ? R.center(R.ITEMS.cay, o) : [0, 0]; pin('Hái táo', !!o, [a, 2.5, b], pic('tao'), () => o && tapCay(o)); } viecO = [...(R.coMon(S, 'trung') ? [[SPOT.ga.x, 0.8, SPOT.ga.z]] : []), [cow.pos.x, 0.8, cow.pos.z], [SPOT.oven.x, 0.9, SPOT.oven.z], ...(S.do.some((o) => o.k === 'vac') ? [[SPOT.vac.x, 0.7, SPOT.vac.z]] : []), ...field.plots.slice(0, S.plots.length).flatMap((q) => O_LUONG.map(([a, b]) => [q.x + a, 0.3, q.z + b]))].map((q) => toScreen(...q)).filter(([x, y]) => x > -40 && y > -40 && x < innerWidth + 40 && y < innerHeight + 80); { const id = !dang && conMoi(S) && !R.ready(S) ? loiMoi(S) : null; for (const k in TRO) pin(`Trò ${TRO[k].ten}`, id === k, choTro(k), `<img src="assets/mat-${TRO[k].ai}.webp" alt="">`, () => { snd.start(); tro.moi(k); }); } S.cho?.forEach((o, i) => pin(`Đơn chờ ${i + 1}`, R.duCho(S, i) && S.cho.findIndex((_, q) => R.duCho(S, q)) === i, [SPOT.cu.x, SPOT.cu.y + 1.3, SPOT.cu.z], pic(o.who ?? 'molly'), () => moDongDon(`cho-${i}`))); { const p = folk.by.luna; pin('Hội mùa', !!p?.on && R.duGio(S), p?.on ? folk.dau('luna') : [0, 0, 0], pic('luna'), openHoi); } { const c = !dangBan && playing && S.story > R.CHUONG1 ? chuyenNay(S) : null, p = c && folk.by[nguoiKe(c)[0]]; pin('Chuyện nhà hôm nay', !!p?.on, p?.on ? folk.dau(p.ten) : [0, 0, 0], '<span class="noi"><i></i><i></i><i></i></span>', () => { snd.start(); dien('ngay'); }); } pin('Sửa xe bay', S.stage >= 2 && !S.mill && S.xu >= R.MILL_COST && !R.ready(S), [SPOT.xe.x, 1.6, SPOT.xe.z], pic('xe'), openMill); xongPin();
  veMuiLun();
  demGio.ve(S, dt, playing && !khach && !pho?.o && !view.film && !dang && !dangBan && !mayAnh.on && !xay.on && !dua.on && !sheet.open, CD.gio, toScreen, cho2);
  if (hintT > 0 && (hintT -= dt) <= 0) $('#hint').classList.remove('on'); coach(dt); meoNho(dt); chayLo(dt); luot(dt); snd.ambient(night, tanh() ? 'nang' : S.weather, dangBan, dang ? nhacCanh : null); if (!mang && (saveT += dt) > 5) { saveT = 0; save(); }
}
/** Người chơi rời tay một lúc trên máy cầm tay, hoặc đang đọc bảng che gần hết cảnh, thì vẽ nửa nhịp cho mát máy. */
let cham = 0; for (const e of ['pointerdown', 'pointermove', 'keydown', 'wheel']) addEventListener(e, () => { cham = performance.now(); }, { passive: true, capture: true });
const thuaNhip = (ms) => !act.kind && !view.film && !dang && !dua.on && !dangBan && !mayAnh.on && ((sheet.open && ms - cham > 700) || (small && ms - cham > 40000));
function loop(ms) { if (nghiTro && !view.film) { const dt = Math.min(1, Math.max(0, (ms - last) / 1000)); last = ms; viecTro.push(...theoGio(dt, false, true)); /* trại vẫn chạy trong lúc chơi trò */ snd.ambient(0, '', false, null, troMo === 'block_blast' ? 'im' : 'tro'); return; } if (!nhip.den(ms, thuaNhip(ms))) return; const dt = Math.min(0.05, (ms - last) / 1000 || 0.016), that = ms - last; last = ms; try { for (let i = 0; i < (chay ? 9 : 1); i++) step(dt); hong = 0; } catch (e) { ghiLoi(e, 'vòng lặp'); console.error(e); if (++hong > 90) { gl.setAnimationLoop(null); save(); void chan('Trại gặp trục trặc', 'Trại đã được lưu. Tải lại trang là chơi tiếp được.', ['Tải lại']).then(() => (mang ? mang.taiLai() : location.reload())); return; } } if (nhip.bong) gl.shadowMap.needsUpdate = true; gl.render(scene, cam); demKhung(that); nhip.do(that); }

doiNhip(); bay(); fit(); datNet(); W.hoi.visible = W.tiec.visible = W.mo.visible = false; applyStage(false); light.update(0, S.t, R.vuCua(S), S.weather, true); $('#xuIcon').src = icon.xu; $('#hud').hidden = false; $('#dua i').innerHTML = DUA; car.khoi = (p) => { if (Math.random() < 0.5) bits.add(p.x, p.y + 0.5, p.z, (Math.random() - 0.5) * 0.8, 0.5, (Math.random() - 0.5) * 0.8, 0.13, 0.13, 0.13, Math.random() < 0.5 ? '#57504a' : '#8d857b', 1.4, 0.2); };
window.trai = { get hoiTet() { return hoiTet; }, TL, get thuLa() { return thuLa; }, get thuBang() { return thuBang; }, taiThuLa, xemThuLa, chamThu, BEP, get gion() { return gion; }, xemKim, moTet, bangNhom, dauKhach, bayDau, hogBang, H5, G, T5, moDon: () => openOrder(), chonPin: (L) => chonPin(L.map((n) => [n])).map((p) => p[0]), get pinCho() { return pinCho; }, NC, xemNoi, diTruyen, gioiThieu, num, moThan, keThan, tamO: (k, o) => R.center(R.ITEMS[k], o), LG, GI, vatLieu, lap, moLo: (o) => openOven(o), tuyet, viecDat, ngheo, lamViec: (k) => lamViec(k), cuaHang, nhaCua, aoNha, dich, ground, L5, luaTrai, moSoGiong: (m) => moSoGiong(SO5, m), moTin, TRO, taiHet: () => Promise.all(Object.keys(BO).map(taiBo)), taiBo, daCo, CD, soLoi, ghiLoi, caiDat, get chonO() { return chonO; }, thamBan, BB, dungFloo, get khach() { return khach; }, nhac: hint, snd, K, datMoi, sinh, vatNho, soTrai, chuan, moKhu, icon, SPOT, quay, bay, cup3, bangCup, layCup, xemCup, get cupNay() { return cupNay; }, /* bài thử cần đủ hình của phần chơi đầu, dù trại chưa có món */ get dayDu() { return dayDu.then(() => Promise.all(['kyniem', 'suasang', 'hoimua', 'chuongba', 'hoican'].map(taiBo))); }, get dangDu() { return this.dayDu.then(() => dangCua(() => true)); }, Sprite, tex, mang, tro, hens, veBo, light, scene, cam, gl, get S() { return S; }, R, view, step: (n = 1, dt = 1 / 30) => { for (let i = 0; i < n; i++) step(dt); gl.shadowMap.needsUpdate = true; gl.render(scene, cam); }, nhip, info: () => gl.info.render, applyStage, toScreen, lun, car, owl, folk, W, field, vuon, xay, dua, mua, dien, dienCuoi, mayAnh, A, vatChup, treoAnh, cow, B4, moCuoi, xongCuoi, give, goiMua, moPhep, thaMay, get dang() { return dang; }, get gio() { return clock; }, set chay(v) { chay = v; snd.im = v; }, film, cowAt: () => toScreen(cow.pos.x, 0.8, cow.pos.z) };
/* Biên dịch hiệu ứng ngay trong màn chờ, để khung hình đầu không khựng (Safari mất vài giây cho việc này). */
const taiMs = performance.now(), DUNG = /[?&]dung=/.test(location.search), hen6 = new Promise((ok) => setTimeout(ok, 8000));
await Promise.race([gl.compileAsync(scene, cam).catch(() => 0), hen6]); await Promise.race([document.fonts?.ready, hen6]); step(1 / 60); gl.render(scene, cam); if (!DUNG) gl.setAnimationLoop(loop);
if (mang?.metrics) batBaoCao({ gui: mang.metrics, S: cuaMinh, tt: () => ({ tai: taiMs }), cho: () => CD.bao });
if (!mang) addEventListener('storage', (e) => { if (e.newValue && (e.key === KEY || (e.key === KEY_PHIEN && e.newValue !== phien))) nhuongThe(); });
if (mang) mang.an = save;
if (mang) mang.nghe = (tt, truoc) => {
  if (tt === 'mat') hint('Mất mạng. Cháu cứ làm tiếp, có mạng trại sẽ tự lưu. Đừng đóng trang nhé.', 6); else if (tt === 'tot' && truoc === 'mat') hint('Có mạng rồi, trại đã lưu.', 3.5); else if (tt === 'to') hint('Trại lớn quá, chưa lưu được. Bạn báo HPVN giúp nhé.', 8);
  else if (tt === 'thay') { gl.setAnimationLoop(null); snd.im = true; chan('Trại đang mở ở máy khác', 'Mỗi trại chỉ chơi trên một máy một lúc. Những gì máy kia đã làm vẫn được giữ nguyên.', ['Chơi ở máy này']).then(() => mang.taiLai()); }
};
/* Tải tiếp khi trại đã mở, theo thứ tự cần: người trong nhà, đồ trại đang có, vân gồ ghề của nhà, rồi dáng của những ai đang ở đây. */
void taiMatDat().catch(() => 0); /* giấy, khung gỗ, ván cho các bảng: về đủ mới bật, nên không bảng nào hiện dở */ void Promise.all(['giay', 'khung', 'go'].map((k) => { const i = new Image(); i.src = `assets/giao/${k}.webp`; return i.decode(); })).then(() => document.body.classList.add('chat')).catch(() => 0); const hinhDu = loadArtSau().catch(() => 0).then(() => { if (!dang && S.stage) applyStage(false); });
const dayDu = hinhDu.then(() => { if (R.xongChuong(S) && !khach) R.dungCup(S); bay(xay.cam?.ref); return taiCan(); }).then(() => Promise.all(noiSau.map((f) => f().catch(() => 0))));
/* đồ giỡn trong sân: chạm vào thì làm trò (dogion.js); cũng quay mấy cánh chong chóng sơn lại */ void dayDu.then(() => import('./dogion.js')).then(({ DoGion }) => { gion = new DoGion({ get S() { return S; }, vuon, bits, snd, hint, toScreen }); }).catch((e) => console.warn('chưa tải được đồ giỡn', e));
/** Tải dáng đi, làm việc, ngồi của người thỏa điều kiện; ai mới về nhà thì applyStage gọi lại. */
const coMat = (ten) => (ten === 'fleur' ? B4.coFleur(S) : !folk.by[ten] || folk.by[ten].on), dangCua = (can = coMat) => dayDu.then(() => taiDang(can)).then((n) => { if (n && !dang) applyStage(false); });
void dangCua();
$('#boot').classList.add('gone'); san = true; if (mang?.layNhap) hint('Đã lấy lại phần trại chưa kịp lưu lúc mất mạng.', 5); const vaoTrai = () => { if (!S.gap && !/[?&](dung|canh)=/.test(location.search)) dien('mo'); }; if (baoLuu) void chan(...baoLuu, ['Chơi tiếp']).then(vaoTrai); else vaoTrai();
Object.assign(window.trai, { trungLun, deLuong, trungDau, act });
Object.assign(window.trai, { layNau, get choGiup() { return choGiup; } });
