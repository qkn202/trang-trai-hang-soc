// node soatthu.mjs : thử chính bài soatnoi.mjs. Dựng một máy chủ HTTP giả ngay trong bài (cổng tự chọn, tắt khi xong),
// cho chạy đúng rồi cố ý làm hỏng từng chỗ: chỗ nào hỏng thì bài soát phải chỉ ra chỗ đó.
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { taoTrangTrai, khoNho } from '../may-chu/trangtrai.js';
import * as R from '../src/rules.js';
let sai = 0;
const ok = (ten, dk, them = '') => {
  console.log(`${dk ? 'được ' : 'SAI  '} ${ten}${dk ? '' : ` ${String(them).slice(0, 400)}`}`);
  if (!dk) sai++;
};
const KHOA = { 'khoa-thu-a': 'a', 'khoa-thu-b': 'b' },
  HO = { a: { ten: 'Một', nha: 'Gryffindor' }, b: { ten: 'Hai', nha: 'Gryffindor' } };
/** Máy chủ giả. phang: thân phẳng thay vì { data }. pha(d, r, ctx): sửa câu trả lời để giả một chỗ nối sai. */
async function chay({ phang = false, pha = null, truoc = null, co = [], lan = 1, khoa = true } = {}) {
  const kho = khoNho(),
    ve = {},
    TT = taoTrangTrai({ kho, nguoi: async (u) => HO[u] ?? null }),
    nhan = [];
  truoc?.(kho);
  const may = createServer((q, s) => {
    let b = '';
    q.on('data', (x) => {
      b += x;
    });
    q.on('end', async () => {
      const uid = KHOA[(q.headers.authorization ?? '').replace('Bearer ', '')],
        j = JSON.parse(b),
        d = phang ? j : j.data;
      let r;
      nhan.push(d?.op);
      if (!uid) r = { error: { status: 'UNAUTHENTICATED', message: 'Chưa đăng nhập' } };
      else if (!d) r = { error: { status: 'INVALID_ARGUMENT', message: 'Thiếu data' } };
      else if (d.op === 'run-start') r = { result: { ticket: (ve[`${uid}${d.gameId}`] = `v${Math.random()}`) } };
      else if (d.op === 'run-finish') r = { result: { ok: false, reason: 'too-fast', ticket: 'v' } };
      else {
        r = await TT.xuLy(pha === 'tin-uid' && d.uid ? 'b' : uid, d.nonce, d);
        if (r.error) r = { error: { status: 'FAILED_PRECONDITION', message: r.error, details: { code: r.code } } };
        else if (d.op === 'load') r.result.features.push('runs');
      }
      if (typeof pha === 'function') r = pha(d, r, kho) ?? r;
      s.setHeader('content-type', 'application/json');
      s.end(JSON.stringify(r));
    });
  });
  await new Promise((x) => may.listen(0, '127.0.0.1', x));
  let ra = '',
    ma = 0;
  for (let i = 0; i < lan; i++)
    [ra, ma] = await new Promise((x) => {
      let t = '';
      const p = spawn(
        process.execPath,
        [
          fileURLToPath(new URL('soatnoi.mjs', import.meta.url)),
          `http://127.0.0.1:${may.address().port}/farm`,
          `--than=${phang ? 'phang' : 'goi'}`,
          ...co,
        ],
        { env: { ...process.env, SOAT_KHOA_A: khoa ? 'khoa-thu-a' : '', SOAT_KHOA_B: khoa ? 'khoa-thu-b' : '' } },
      );
      p.stdout.on('data', (c) => {
        t += c;
      });
      p.stderr.on('data', (c) => {
        t += c;
      });
      p.on('close', (c) => x([t, c]));
    });
  may.close();
  return { ra, ma, hong: ra.split('\n').filter((l) => l.startsWith('HỎNG')), kho, nhan };
}
{
  const r = await chay({ co: ['--gop'] });
  ok('máy chủ đúng, thân { data }: đạt hết', r.ma === 0 && !r.hong.length && /đạt, 0 hỏng/.test(r.ra), r.ra);
  ok('đủ mười một trò có vé', (r.ra.match(/^đạt\s+vé ván chơi/gm) ?? []).length === 11);
  ok('không in khoá đăng nhập ra', !/khoa-thu/.test(r.ra));
}
{
  const r = await chay({ phang: true, lan: 2 });
  ok('thân phẳng, chạy lần hai trong ngày vẫn đạt', r.ma === 0 && !r.hong.length, r.hong.join('\n') || r.ra);
}
{
  const that = JSON.stringify({ game: 'hang-soc-2', v: 1, trai: R.newGame(3) }),
    r = await chay({ truoc: (k) => k.D.set('a', { save: that }) });
  ok(
    'tài khoản có trại của người thật thì dừng, không ghi gì',
    r.ma === 2 && !r.nhan.includes('save') && r.kho.D.get('a').save === that,
    r.ra,
  );
}
{
  const r = await chay({ khoa: false });
  ok(
    'thiếu khoá đăng nhập thì nói rõ, không gọi máy chủ',
    r.ma === 2 && !r.nhan.length && /SOAT_KHOA_A/.test(r.ra),
    r.ra,
  );
}
const HONG = [
  ['tin uid trong thân yêu cầu', 'tin-uid', /uid lấy từ phiên/],
  [
    'gửi nguyên bản lưu của bạn',
    (d, r, k) =>
      d.op === 'visit' && r.result ? { result: { ...r.result, trai: JSON.parse(k.D.get('b').save).trai } } : null,
    /không lộ Sickle/,
  ],
  [
    'máy cũ vẫn ghi được',
    (d, r) =>
      d.op === 'save' && r.error?.details?.code === 'REPLACED'
        ? { result: { inbox: [], serverNow: Date.now() } }
        : null,
    /mất quyền ghi/,
  ],
  [
    'quên khai báo archive',
    (d, r) => {
      if (d.op === 'load') r.result.features = r.result.features.filter((x) => x !== 'archive');
      return r;
    },
    /archive/,
  ],
  [
    'thiếu ba trò mới trong bảng vé',
    (d) =>
      d.op === 'run-finish' && ['goods_sort', 'minesweeper', 'fish_shooter'].includes(d.gameId)
        ? { result: { ok: false, reason: 'unknown-game' } }
        : null,
    /vé ván chơi goods_sort/,
  ],
  [
    'bỏ hạn mức mỗi ngày',
    (d, r) =>
      ['help', 'treat'].includes(d.op) && r.error?.details?.code === 'LIMIT' ? { result: { ok: true } } : null,
    /lần hai trong ngày/,
  ],
  ['nghe lời game về con dấu', (d, r) => (d.op === 'stamp' ? { result: { ok: true } } : null), /con dấu lạ/],
  [
    'giờ máy chủ tính bằng giây',
    (d, r) => {
      if (d.op === 'load') r.result.serverNow = Math.floor(r.result.serverNow / 1000);
      return r;
    },
    /serverNow/,
  ],
];
const K = await Promise.all(HONG.map(([, pha]) => chay({ pha })));
HONG.forEach(([ten, , re], i) =>
  ok(
    `bắt được: ${ten}`,
    K[i].ma === 1 && K[i].hong.some((l) => re.test(l)),
    K[i].hong.join('\n') || K[i].ra.slice(-300),
  ),
);
console.log(sai ? `${sai} SAI` : 'đạt hết');
process.exit(sai ? 1 : 0);
