// node loidon.mjs : lời của đơn cú: đủ lời cho mọi đơn, xưng hô đúng người, không ghi số lượng, và chơi 30 ngày thì lâu
// mới nghe lại một câu.
import { readFileSync } from 'node:fs';
import * as R from '../src/rules.js';
import { loiDon, soLoi } from '../src/loidon.js';
import { lam } from './may.mjs';
const hong = [],
  dung = (dk, ten) => {
    if (!dk) hong.push(ten);
  },
  XUNG = {
    molly: 'bác',
    arthur: 'bác',
    hagrid: 'bác',
    percy: 'tôi',
    charlie: 'anh',
    bill: 'anh',
    ron: 'tớ',
    ginny: 'tớ',
    harry: 'tớ',
    hermione: 'tớ',
    luna: 'tớ',
    fred: 'tớ',
    george: 'tớ',
    fleur: 'chị',
  },
  moi = new Set();
for (const e of R.EXTRA) {
  const ai = e.who ?? 'molly';
  dung(soLoi(e.say) === 4, `thiếu lời: ${e.say}`);
  for (let l = 1; l < 4; l++) {
    const t = loiDon({ ...e, l });
    dung(t !== e.say && !moi.has(t), `trùng lời: ${t}`);
    moi.add(t);
    dung(!/\d|—|–|;/.test(t) && t.length < 125 && /[.!?]$/.test(t), `sai kiểu chữ: ${t}`);
    for (const x of ['tôi', 'anh', 'tớ', 'bác'])
      if (x !== XUNG[ai] && new RegExp(`^${x} (đang|định|cần|muốn|vừa|nấu|làm|mang|để)`, 'iu').test(t))
        hong.push(`${ai} xưng ${x}: ${t}`);
  }
}
for (const [D, n] of [
  [R.NHO, 4],
  [R.QUA_DON, 3],
])
  for (const e of D) {
    const ai = e.who ?? 'molly';
    dung(soLoi(e.say) === n, `thiếu lời: ${e.say}`);
    for (let l = 0; l < n; l++) {
      const t = loiDon({ ...e, l });
      dung((l === 0 || t !== e.say) && !moi.has(t), `trùng lời: ${t}`);
      moi.add(t);
      dung(!/\d|—|–|;/.test(t) && t.length < 125 && /[.!?]$/.test(t), `sai kiểu chữ: ${t}`);
      for (const x of ['tôi', 'anh', 'tớ', 'bác'])
        if (x !== XUNG[ai] && new RegExp(`^${x} (đang|định|cần|muốn|vừa|nấu|làm|mang|để)`, 'iu').test(t))
          hong.push(`${ai} xưng ${x}: ${t}`);
    }
  }
for (const e of R.LON_DON)
  dung(!/\d|—|–|;/.test(e.say) && e.say.length < 125 && R.ITEMS[e.tang[0]]?.gia > 0, `đơn lớn sai: ${e.say}`);
dung(
  loiDon({ id: 'mo', say: 'x', l: 2 }) === 'x' &&
    loiDon({ say: 'lời cũ trong bản lưu', l: 2 }) === 'lời cũ trong bản lưu',
  'đơn truyện và đơn lạ giữ lời gốc',
);
const s = R.newGame(5),
  T0 = Date.UTC(2026, 11, 25, 1),
  L = [];
s.story = R.STORY.length;
R.dungVac(s);
s.stage = 5;
s.mo = true;
s.phep.hoc = true;
for (const k in s.kim) s.kim[k] = 0;
s.order = { need: { lua: 4 }, xu: 0, say: 'x' };
R.vaoNhipThat(s, T0);
R.doCho(s);
for (let d = 0; d < 30; d++)
  for (const h of [0, 3, 6, 9, 12, 15])
    for (let t = 0; t < 720; t += 20) {
      R.denGio(s, T0 + d * 864e5 + h * 36e5 + t * 1000);
      lam(s, {});
      for (let n = 0; n < 4 && R.ready(s); n++) {
        L.push(loiDon(s.order));
        R.deliver(s);
      }
      for (let i = 0; i < (s.cho?.length ?? 0); i++)
        if (R.duCho(s, i)) {
          const t1 = loiDon(s.cho[i]);
          if (R.giaoCho(s, i)) L.push(t1);
        }
    }
const xa = [],
  cuoi = new Map();
L.forEach((t, i) => {
  if (cuoi.has(t)) xa.push(i - cuoi.get(t));
  cuoi.set(t, i);
});
xa.sort((a, b) => a - b);
const giua = xa[xa.length >> 1];
dung(giua >= 45 || xa.length < 30, `câu lặp quá dày, giữa hai lần chỉ cách ${giua} đơn`);
dung(
  /loiDon\(o\)/.test(readFileSync(new URL('../src/trai/bangdon.js', import.meta.url), 'utf8')),
  'game chưa dùng lời mới',
);
console.log(`${L.length} đơn, nghe ${cuoi.size} câu khác nhau, một câu nghe lại sau chừng ${giua} đơn (trước đây 20)`);
console.log(hong.length ? `HỎNG\n${hong.join('\n')}` : 'đạt cả');
process.exit(hong.length ? 1 : 0);
