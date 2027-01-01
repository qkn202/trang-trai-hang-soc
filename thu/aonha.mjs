// node aonha.mjs [luat|dt|pc|nho|ngang] : kiểu mái và màu của Hang Sóc với nhà kho. luat: mua, mặc, bản lưu, thăm bạn,
// luật máy chủ (không cần trình duyệt). Còn lại: bấm thật trong trang ở từng cỡ màn hình.
import * as R from '../src/rules.js';
import * as A from '../src/ao.js';
import * as BB from '../src/banbe.js';
import { kiem, cuaCai } from '../src/kiem.js';
import { existsSync, mkdirSync } from 'node:fs';
const viec = process.argv[2] ?? 'luat,dt,pc,nho,ngang';
let sai = 0;
const xem = (ten, dung, them = '') => {
    if (!dung) sai++;
    console.log(`${dung ? 'được' : 'HỎNG'}  ${ten}${them ? ` (${them})` : ''}`);
  },
  sao = (o) => JSON.parse(JSON.stringify(o));
if (viec.includes('luat')) {
  const T0 = Date.UTC(2026, 11, 25, 2),
    s = R.newGame();
  s.xu = 30_000;
  s.luc = T0;
  xem('trại mới để nguyên kiểu gốc, bản lưu không phình', s.ao === undefined && A.aoHop(s));
  xem(
    'màu của bốn Nhà mặc được ngay, không mất tiền',
    ['do', 'lam', 'luc', 'vang'].every((id) => A.macAo(s, 'nha', 'm', id)) && s.xu === 30_000 && s.ao.nha.m === 'vang',
  );
  xem(
    'chưa mua thì không mặc được',
    !A.macAo(s, 'nha', 'm', 'tim') && !A.macAo(s, 'nha', 'k', 'rom') && s.ao.nha.m === 'vang',
  );
  xem('mua thì trừ đúng giá và mặc luôn', A.muaAo(s, 'nha', 'k', 'rom') && s.xu === 22_000 && s.ao.nha.k === 'rom');
  xem('đổi kiểu mái thì mái về màu tự nhiên', s.ao.nha.m === undefined);
  xem(
    'không mua trùng, không mua khi thiếu tiền',
    !A.muaAo(s, 'nha', 'k', 'rom') && !A.muaAo(s, 'nha', 'k', 'co') && s.xu === 22_000,
  );
  xem(
    'mua một lần, nhà kho mặc cũng được',
    A.muaAo(s, 'nha', 'm', 'tim') && A.macAo(s, 'kho', 'm', 'tim') && s.xu === 20_000,
  );
  xem('nhà kho không có kiểu mái', !A.macAo(s, 'kho', 'k', 'rom') && !A.muaAo(s, 'kho', 'k', 'vay'));
  xem(
    'về kiểu gốc thì vẫn giữ món đã mua',
    A.macAo(s, 'nha', 'k', '') && s.ao.nha === undefined && A.coAo(s, 'k', 'rom'),
  );
  A.macAo(s, 'nha', 'k', 'rom');
  xem(
    'tên lạ bị từ chối',
    ['constructor', '__proto__', 'toString', 'abc'].every(
      (id) => !A.macAo(s, 'nha', 'm', id) && !A.muaAo(s, 'nha', 'm', id),
    ) &&
      !A.macAo(s, 'la', 'm', 'do') &&
      !A.muaAo(s, 'nha', 'x', 'do'),
  );
  const gon = (a) => JSON.stringify([a.nha, a.kho, a.co]);
  xem('lưu rồi mở lại còn nguyên', gon(R.moTrai(sao(s)).ao) === gon(s.ao), gon(s.ao));
  const ban = R.moTrai({
    ...sao(s),
    ao: {
      nha: { k: 'vay', m: 'do', t: 'la', z: 1 },
      kho: { k: 'rom' },
      co: ['m.tim', 'm.tim', 'm.do', 'x.y', 'k.rom.1', 5],
      hack: 1,
    },
  });
  xem(
    'bản lưu hỏng: bỏ mục lạ, cởi thứ chưa mua',
    JSON.stringify(ban.ao) === '{"nha":{"m":"do"},"co":["m.tim"]}' && A.aoHop(ban),
    JSON.stringify(ban.ao),
  );
  xem(
    'áo rác hoàn toàn thì bỏ hẳn',
    [{ nha: { k: 'vay' } }, 5, 'a', [], { co: 'k.rom' }].every((ao) => R.moTrai({ ...sao(s), ao }).ao === undefined),
  );
  const x = BB.traiXem(s),
    m = BB.moXem(sao(x));
  xem(
    'khách thấy đúng mái và màu, không thấy tủ đồ',
    JSON.stringify(x.ao) === '{"nha":{"k":"rom"},"kho":{"m":"tim"}}' && JSON.stringify(m.ao) === JSON.stringify(x.ao),
    JSON.stringify(x.ao),
  );
  xem('trại bạn gửi áo hỏng vẫn mở được', BB.moXem({ ...sao(x), ao: { nha: { k: 'zzz', m: 7 } } }).ao === undefined);
  const g = sao(s),
    nha = s.do.findIndex((o) => o.k === 'hangsoc');
  g.do = g.do.filter((o) => ['hangsoc', 'xebay'].includes(o.k));
  xem(
    'khách thấy nhà ở chỗ mới',
    (() => {
      const t = sao(s);
      t.do[nha].i = -3;
      return BB.moXem(sao(BB.traiXem(t))).do.find((o) => o.k === 'hangsoc').i === -3;
    })(),
  );
  /* máy chủ */
  const t0 = R.newGame();
  t0.xu = 30_000;
  t0.luc = T0;
  const K = (sau, truoc = t0) => {
    sau.luc = T0 + 60_000;
    return kiem(truoc, sau, T0, T0 + 60_000).loi;
  };
  const mua = sao(t0);
  A.muaAo(mua, 'nha', 'k', 'rom');
  A.muaAo(mua, 'kho', 'g', 'lam');
  xem('máy chủ: mua thật thì qua', !K(mua).length && cuaCai(mua) === cuaCai(t0), K(mua).join());
  const gia = sao(t0);
  gia.ao = { nha: { k: 'co' }, co: ['k.co'] };
  xem('máy chủ: tự thêm mái mà không trả tiền thì bị bắt', K(gia).includes('tien'), K(gia).join());
  const mac = sao(t0);
  mac.ao = { nha: { k: 'co' } };
  xem('máy chủ: mặc thứ chưa mua thì bị bắt', K(mac).includes('ao'));
  const mat = sao(mua);
  mat.ao.co = ['k.rom'];
  delete mat.ao.kho;
  xem('máy chủ: trả lại món đã mua thì bị bắt', K(mat, mua).includes('di-lui'));
  const la = sao(t0);
  la.ao = { nha: { m: 'do' }, la: 1 };
  xem('máy chủ: mục lạ bị bắt', K(la).includes('ao'));
  const hai = sao(t0);
  hai.do.push({ ...hai.do.find((o) => o.k === 'hangsoc'), i: 9 });
  xem('máy chủ: hai căn nhà bị bắt', K(hai).includes('nha-xe'));
  const khong = sao(t0);
  khong.do = khong.do.filter((o) => o.k !== 'xebay');
  xem('máy chủ: mất chỗ đậu xe bị bắt', K(khong).includes('nha-xe'));
  const doi = sao(t0),
    ref = { do: nha };
  let o = null;
  for (let i = -21; i <= 20 && !o; i++)
    for (let j = -20; j <= 13 && !o; j++)
      if ((i !== -4 || j !== -20) && R.canPut(doi, 'hangsoc', { i, j, r: 0 }, ref)) o = { i, j, r: 0 };
  R.moveItem(doi, ref, o);
  xem('máy chủ: dời nhà thì qua', !K(doi).length, `${o.i},${o.j} ${K(doi).join()}`);
  xem(
    'có đủ hình bốn kiểu mái',
    ['ngoi', ...Object.keys(A.KIEU)].every((k) => existsSync(new URL(`../assets/mon/k-${k}.webp`, import.meta.url))),
  );
  xem(
    'giá không quá tầm: mua hết bằng chừng chín ngày thu của người chơi đều',
    (() => {
      const t =
        Object.keys(A.KIEU).reduce((n, k) => n + A.giaAo('k', k), 0) +
        Object.entries(A.MAU).reduce((n, [l, M]) => n + Object.keys(M).reduce((q, id) => q + A.giaAo(l, id), 0), 0);
      return t > 60_000 && t < 110_000;
    })(),
  );
}
const CO = { dt: [390, 844], pc: [1280, 720], nho: [360, 640], ngang: [844, 390] },
  man = Object.keys(CO).filter((k) => viec.includes(k));
if (man.length) {
  const { moTrinhDuyet, moGame, song, RA } = await import('./trinhduyet.mjs');
  mkdirSync(`${RA}aonha`, { recursive: true });
  const b = await moTrinhDuyet();
  await song(man, 2, async (ten) => {
    const [w, h] = CO[ten],
      { page: p, loi, dong } = await moGame(b, { w, h, cham: w < 900, q: '?canh=0' }),
      st = (e, a) => p.evaluate(e, a),
      log = [],
      X = (t, d, m = '') => {
        if (!d) sai++;
        log.push(`${d ? 'được' : 'HỎNG'}  ${ten}: ${t}${m ? ` (${m})` : ''}`);
      },
      nghi = (ms = 300) => p.waitForTimeout(ms),
      cho = (dk) => p.waitForFunction(dk, null, { timeout: 9000 });
    let n = 0;
    const chup = (t) => p.screenshot({ path: `${RA}aonha/${ten}-${n++}-${t}.jpg`, type: 'jpeg', quality: 84 });
    p.setDefaultTimeout(9000);
    try {
      await st(async () => {
        const q = window.trai,
          S = q.S;
        await q.dangDu;
        S.gap = true;
        S.story = q.R.STORY.length;
        S.stage = 5;
        S.mill = S.mo = true;
        S.order = q.R.EXTRA[7];
        S.t = 0.3;
        S.weather = 'nang';
        S.day = 20;
        S.xu = 12_000;
        for (const k in S.kim) S.kim[k] = 0;
        q.applyStage(false);
        q.bay();
        q.view.film = null;
      });
      await nghi();
      const thay = () =>
          st(() => {
            const g = window.trai,
              m = g.moi ?? g.W.moi;
            return {
              ao: g.S.ao ?? null,
              xu: g.S.xu,
              kieu: g.aoNha.kieu,
              con: m.than.children.filter((c) => c.isMesh && !c.laVien && !c.laLot).length,
              son: !!m.than.material.defines?.VUNG,
              kho: !!m.kho.material.defines?.VUNG,
            };
          }),
        bam = async (s) => {
          await p.click(s);
          await nghi(220);
        },
        trong = (s) =>
          st((s) => {
            const r = document.querySelector(s).getBoundingClientRect();
            return r.left >= -1 && r.right <= innerWidth + 1 && r.top >= 0 && r.bottom <= innerHeight + 1;
          }, s);
      let t = await thay();
      X('chưa đổi gì thì vẽ bằng vật liệu cũ, không tốn thêm', !t.son && !t.kho && !t.con);
      await bam('#xay');
      await bam('[data-son]');
      await nghi(1500);
      await chup('mo');
      X('đang chọn mái thì hàng nhóm món của khay xây ẩn đi', await p.locator('#theXay').isHidden());
      X(
        'khung chọn mở, thẻ và ô nằm trọn trong màn hình',
        (await st('trai.xay.ao.on')) &&
          (await trong('#tay')) &&
          (await trong('#xongXay')) &&
          (await st(() =>
            [...document.querySelectorAll('.theAo button')].every(
              (e) => e.getBoundingClientRect().height >= 40 && e.scrollWidth <= e.clientWidth + 1,
            ),
          )),
      );
      const nhaCao = await st(() => {
        const g = window.trai,
          P = g.SPOT.nha,
          a = g.toScreen(P.x, 6.6, P.z),
          b = g.toScreen(P.x, 0.4, P.z + 1.2),
          t = document.querySelector('#tay').getBoundingClientRect();
        return [a[1], b[1], t.top];
      });
      X(
        'thấy được cả căn nhà phía trên khung',
        nhaCao[0] > 0 && nhaCao[1] < nhaCao[2] + 24,
        nhaCao.map(Math.round).join(' '),
      );
      await bam('[data-ao="rom"]');
      await cho("trai.aoNha.kieu === 'rom'");
      t = await thay();
      X('chạm mái rơm: xem trước, chưa mất tiền, chưa lưu', t.con === 1 && t.xu === 12_000 && !t.ao);
      await nghi(300);
      await chup('rom');
      await bam('[data-loai="t"]');
      t = await thay();
      await cho("trai.aoNha.kieu === ''");
      X('sang thẻ khác mà chưa mua thì mái trở lại', !(await thay()).con);
      await bam('[data-loai="k"]');
      await bam('[data-ao="rom"]');
      await cho("trai.aoNha.kieu === 'rom'");
      await bam('[data-mua]');
      X(
        'món từ 5.000 trở lên phải bấm lần nữa',
        (await thay()).xu === 12_000 && /lần nữa/.test(await st("document.querySelector('[data-mua]').textContent")),
      );
      await bam('[data-mua]');
      t = await thay();
      X('mua mái rơm: trừ 8.000 và lưu', t.xu === 4_000 && t.ao?.nha?.k === 'rom');
      await bam('[data-ao="co"]');
      X(
        'thiếu tiền: nút mua khóa và nói thiếu bao nhiêu',
        await st(() => {
          const e = document.querySelector('[data-mua]');
          return e.disabled && /31\.000/.test(e.textContent);
        }),
      );
      await cho("trai.aoNha.kieu === 'co'");
      await nghi(300);
      await chup('co');
      await bam('[data-loai="m"]');
      await cho("trai.aoNha.kieu === 'rom'");
      await bam('[data-ao="lam"]');
      t = await thay();
      X('màu có sẵn: mặc ngay, không mất tiền', t.ao?.nha?.m === 'lam' && t.xu === 4_000 && t.son);
      await bam('[data-loai="t"]');
      await bam('[data-ao="sua"]');
      await bam('[data-loai="g"]');
      await bam('[data-ao="trang"]');
      await nghi(300);
      await chup('mau');
      /* nhà kho */
      await st("trai.xay.ao.mo('kho')");
      await nghi(1500);
      X('khung của nhà kho có ba thẻ', (await st("document.querySelectorAll('.theAo button').length")) === 3);
      await bam('[data-ao="vang"]');
      t = await thay();
      X('sơn nhà kho không động tới nhà', t.ao.kho.m === 'vang' && t.ao.nha.m === 'lam' && t.kho);
      await nghi(300);
      await chup('kho');
      await bam('#xongXay');
      X(
        'Xong lần đầu về khay xây',
        await st("trai.xay.on && !trai.xay.ao.on && !!document.querySelector('[data-mon]')"),
      );
      await nghi(1200);
      /* từ nút trên món đang cầm: chạm nhà rồi bấm Đổi màu */
      const nha = await st(() => window.trai.toScreen(window.trai.SPOT.nha.x, 1.6, window.trai.SPOT.nha.z + 0.6));
      if (nha[1] > 120 && nha[1] < h - 150) {
        await p.mouse.click(...nha);
        await nghi(400);
        const c = await st('trai.xay.cam?.k');
        X('chạm nhà có nút Đổi màu', c === 'hangsoc' && (await p.$('[data-v="son"]')) !== null, c);
        if (await p.$('[data-v="son"]')) {
          await bam('[data-v="son"]');
          X('bấm Đổi màu thì nhà về chỗ và khung mở', await st('trai.xay.ao.on && !trai.xay.cam'));
        }
      }
      await p.keyboard.press('Escape');
      await nghi(150);
      await p.keyboard.press('Escape');
      await nghi(1300);
      X('Esc lùi dần ra ngoài', (await st('!trai.xay.ao.on')) && (await st('!trai.xay.on || !trai.xay.cam')));
      await st('trai.xay.close()');
      await nghi(1100);
      await chup('trai');
      /* mở lại trang: mái mới có ngay từ khung hình đầu */
      await p.waitForTimeout(300);
      const gon = (a) => JSON.stringify([a.nha, a.kho, a.co]),
        luu = gon(await st('trai.S.ao'));
      await p.reload();
      await p.waitForFunction("window.trai?.S && document.querySelector('#boot').classList.contains('gone')", null, {
        timeout: 25000,
      });
      t = await thay();
      X(
        'mở lại trang: mái và màu còn nguyên ngay lúc hiện ra',
        gon(t.ao) === luu && t.kieu === 'rom' && t.con === 1 && t.son,
        [t.kieu, t.con, t.son].join(),
      );
      /* thăm bạn rồi về */
      await st(async () => {
        const g = window.trai;
        await g.dangDu;
        g.thaMay();
      });
      const doiTrai = await st(async () => {
        const g = window.trai,
          ra = [],
          x = g.BB.moXem({ ...g.BB.traiXem(g.S), ao: { nha: { k: 'vay', t: 'bo' }, kho: { m: 'luc' } } });
        await g.thamBan.g.sang({ ten: 'Thử', uid: 'thu', nha: 'Ravenclaw' }, g.BB.traiXem(x));
        for (let i = 0; i < 90 && g.aoNha.kieu !== 'vay'; i++) await new Promise((ok) => setTimeout(ok, 50));
        ra.push(g.aoNha.kieu);
        await g.thamBan.g.ve();
        for (let i = 0; i < 90 && g.aoNha.kieu !== 'rom'; i++) await new Promise((ok) => setTimeout(ok, 50));
        ra.push(g.aoNha.kieu, g.S.ao.nha.m);
        return ra;
      });
      X('sang trại bạn thấy mái của bạn, về nhà thấy mái mình', doiTrai.join() === 'vay,rom,lam', doiTrai.join());
    } catch (e) {
      X(
        'chạy trọn bài',
        false,
        String(e.stack)
          .split('\n')
          .filter((l) => /Error|exceeded|aonha/.test(l))
          .join(' ')
          .slice(0, 300),
      );
      await chup('hong');
    }
    X('không lỗi', !loi.length, loi.slice(0, 2).join(' | '));
    console.log(log.join('\n'));
    await dong();
  });
  await b.close();
}
console.log(sai ? `${sai} chỗ sai` : 'đạt hết');
process.exit(sai ? 1 : 0);
