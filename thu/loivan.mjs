// Soát chữ của truyện một năm: đủ chặng, đủ thư, đúng số lượng trong lời nhờ, câu không quá dài, không gạch ngang dài,
// không nhắc tiền. node thu/loivan.mjs
import { existsSync } from 'node:fs';
import { CHANG_SAU, THU_SAU } from '../src/hogchuong.js';
import { DS_XUONG, MON, NL } from '../src/bepluat.js';
const NGUOI = 'molly arthur bill fleur charlie percy fred george ron ginny harry hermione luna neville hagrid'.split(
    ' ',
  ),
  VONG = ['rosmerta', 'flume', 'aberforth'],
  NOI = ['pho', 'bacaychoi', 'buucuc', 'keo', 'sach', 'gion', 'gievui', 'leu', 'san', 'ga', 'dauheo'];
const HIEU =
  'mocua sachbay sangsach sangkeo sanggion sanggie phaohoa rong hathoi hu rongbay bay snitch tau denga bayban thapden kimve'.split(
    ' ',
  );
let sai = 0;
const loi = (t, m) => {
    sai += 1;
    console.log(`HỎNG ${t}: ${m}`);
  },
  lay = async (f) =>
    existsSync(new URL(`../src/${f}`, import.meta.url)) ? import(`../src/${f}`) : (console.log(`(chưa có ${f})`), null);
const chu = (t, l, dai = 84) => {
  if (typeof l !== 'string' || !l.trim()) return loi(t, 'câu trống');
  if (l.length > dai) loi(t, `dài ${l.length}: ${l}`);
  if (/[—–]/.test(l)) loi(t, `gạch ngang dài: ${l}`);
  if (/Sickle|Galleon|Knut|mini ?game|tiền thưởng/i.test(l)) loi(t, `nhắc tiền hoặc trò: ${l}`);
  if (/\.\.\.|…/.test(l) && l.split(/\.\.\.|…/).length > 2) loi(t, `nhiều dấu ba chấm: ${l}`);
};
const so = (t, l, o) => {
  for (const [k, n] of Object.entries(o ?? {}))
    if (
      !new RegExp(`(^|[^0-9])${n}([^0-9]|$)`).test(l) &&
      !new RegExp(
        `(^|[^\\p{L}])${['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'][n] ?? '@'}([^\\p{L}]|$)`,
        'iu',
      ).test(l)
    )
      loi(t, `thiếu số ${n} của ${k}`);
};
const A = await lay('hogtruyen6.js'),
  B = await lay('hogtruyen8.js'),
  C = await lay('hogthu2.js');
for (const c of CHANG_SAU) {
  const m = c.ch <= 7 ? A : B;
  if (!m) continue;
  const l = (c.ch <= 7 ? m.LOI6 : m.LOI8)[c.id],
    t = `${c.ch}.${c.id}`;
  if (!l) {
    loi(t, 'thiếu chặng');
    continue;
  }
  chu(`${t} ten`, l.ten, 34);
  chu(`${t} say`, l.say, 340);
  chu(`${t} tin`, l.tin, 110);
  so(`${t} say`, l.say, { ...c.need, ...(c.viec && c.viec[1] > 1 ? { [c.viec[0]]: c.viec[1] } : {}) });
  for (const [o, noi, ai, canh] of [[l.o, l.noi, l.ai, l.canh], ...(l.canh2 ? [[l.o2, l.noi2, l.ai2, l.canh2]] : [])]) {
    if (!['trai', 'pho'].includes(o)) loi(t, `o lạ: ${o}`);
    if (o === 'pho' && !NOI.includes(noi)) loi(t, `noi lạ: ${noi}`);
    if (!(ai?.length >= 2 && ai.length <= 4) || ai.some((a) => !NGUOI.includes(a))) loi(t, `ai lạ: ${ai}`);
    if (!(canh?.length >= (l.canh2 ? 5 : 8) && canh.length <= 14)) loi(t, `số câu: ${canh?.length}`);
    for (const [a, q, h] of canh ?? []) {
      chu(`${t} ${a}`, q);
      if (!ai.includes(a) && !(VONG.includes(a) && o === 'pho')) loi(t, `${a} nói mà không đứng trong cảnh`);
      if (h && !HIEU.includes(h)) loi(t, `hiệu ứng lạ: ${h}`);
    }
    for (const a of ai ?? []) if (!(canh ?? []).some((q) => q[0] === a)) loi(t, `${a} đứng mà không nói`);
  }
}
if (A) {
  for (const m in MON) {
    if (A.GOI_Y?.[m]?.length !== 2) loi('GOI_Y', m);
    else A.GOI_Y[m].forEach((q) => chu(`goi y ${m}`, q, 110));
  }
  for (const k of DS_XUONG) chu(`gion ${k}`, A.DO_GION?.[k], 90);
  for (const q of [
    ...(A.NEM?.sai ?? ['']),
    ...(A.NEM?.dung ?? ['']),
    A.NEM?.moi,
    ...(A.XUONG_LOI?.xong ?? ['']),
    A.XUONG_LOI?.het,
  ])
    chu('lời lẻ 6', q, 110);
  chu('xưởng', A.XUONG_LOI?.mo, 170);
}
if (B) {
  for (const q of B.KET_NAM?.loi ?? ['']) chu('kết năm', q, 260);
  for (const k of ['leu', 'xa', 'ghe']) {
    if (B.RONG_LOI?.[k]?.length !== 3) loi('RONG_LOI', k);
    else B.RONG_LOI[k].forEach((q) => chu('rồng', q, 110));
  }
}
if (C) {
  for (const t of THU_SAU) {
    const l = C.LOI_THU2?.[t.id];
    if (!l) {
      loi(t.id, 'thiếu thư');
      continue;
    }
    chu(`${t.id} ten`, l.ten, 40);
    chu(`${t.id} tem`, l.tem, 30);
    if (l.loi?.length !== 2 || l.camon?.length !== 2) loi(t.id, 'phải đủ hai đoạn');
    for (const q of [...(l.loi ?? []), ...(l.camon ?? [])]) chu(t.id, q, 330);
    so(t.id, (l.loi ?? []).join(' '), t.xin);
  }
  for (const k of ['lovegood', 'sprout', 'romania', 'mai']) {
    chu(k, C.NGUOI_HOG2?.[k]?.ten, 30);
    chu(k, C.NGUOI_HOG2?.[k]?.gioi, 130);
  }
  for (const m in MON) chu(`quán ${m}`, C.QUAN_LOI?.nho?.[m], 110);
  for (const q of [...(C.QUAN_LOI?.xong ?? ['']), C.QUAN_LOI?.cho]) chu('quán', q, 110);
  if (C.TAU_LOI?.length !== 8) loi('TAU_LOI', 'phải 8');
  else C.TAU_LOI.forEach((q) => chu('tàu', q, 130));
  for (const k of ['keo', 'gion', 'sach', 'gievui', 'leu', 'ga', 'dauheo'])
    if (!(C.TIEM2?.[k]?.loi?.length >= 3)) loi('TIEM2', k);
    else C.TIEM2[k].loi.forEach((q) => chu(k, q, 110));
}
void NL;
console.log(sai ? `HỎNG ${sai}` : 'sạch');
process.exitCode = sai ? 1 : 0;
