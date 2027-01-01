// node khayxay.mjs luat | dt | ngang | hep | pc | nhanh : khay Xây dạng lưới, hoàn tác, dời cả cụm, bố cục, bộ đồ theo
// chủ đề.
// luat: luật thuần, không cần trình duyệt. dt, ngang, hep, pc: bấm thật ở bốn cỡ màn hình. nhanh: đo mở khay với trại
// 300 món, CPU chậm bốn lần.
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import * as X from '../src/khayxay.js';
import * as L from '../src/lichsu.js';
import * as CU from '../src/cumxay.js';
import * as BC from '../src/bocuc.js';
import * as BO from '../src/bodo.js';
import { BO_DO } from '../src/maubo.js';
import { coAo, macAo, demNhuom, MAU } from '../src/ao.js';
import { cuaCai, dungKhuon, kiem } from '../src/kiem.js';
import { cells, center, C } from '../src/dat.js';
const cach = process.argv[2] ?? 'luat';
let sai = 0;
const la = (dk, t) => {
  if (!dk) {
    sai++;
    console.log(`SAI ${t}`);
  } else if (process.env.KE) console.log(`ok  ${t}`);
};
const ngau = (g) => () => (g = (g * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
/** Trại thử: qua truyện tới chỗ story, đủ cấp, bày thêm mon món. */
export function trai({ story = R.STORY.length, cap = 14, mon = 0, xu = 47_000, khu = [], g = 5 } = {}) {
  const s = R.newGame(7),
    r = ngau(g);
  s.gap = true;
  s.mo = true;
  while (s.story < story) {
    for (const [k, q] of Object.entries(s.order.need ?? {})) s.bag[k] = Math.max(s.bag[k], q);
    if (s.order.viec) s.viec = s.order.viec[1];
    R.deliver(s);
  }
  s.khu = khu;
  s.dem ??= {};
  if (story >= R.CHUONG1) while (K.capTrai(s) < cap) s.dem.don = (s.dem.don ?? 0) + 5;
  if (story >= R.CHUONG1) s.capNhan = K.capTrai(s);
  s.xu = 1e7;
  const KK = ['da', 'rao', 'hoa', 'den', 'bon', 'dagach', 'raotrang', 'ghe', 'hoa', 'cay', 'goc', 'bi'].filter((k) =>
    K.muaDuoc(s, k),
  );
  for (let n = 0; n < 40_000 && s.do.length < mon; n++)
    R.buyItem(s, KK[Math.floor(r() * KK.length)], {
      i: Math.floor(r() * 42) - 21,
      j: Math.floor(r() * 34) - 20,
      r: Math.floor(r() * 4),
    });
  s.xu = xu;
  return s;
}
const deNhau = (s) => {
  const o = new Set();
  for (const ref of R.refs(s))
    for (const [i, j] of cells(R.ITEMS[R.kindOf(s, ref)], R.boxOf(s, ref))) {
      const k = `${i},${j}`;
      if (o.has(k) || !R.datOk(s, i, j)) return k;
      o.add(k);
    }
  return '';
};
const hinh = (s) =>
  JSON.stringify([
    s.xu,
    s.viec,
    Object.entries(s.co)
      .filter(([, n]) => n)
      .sort(),
    Object.entries(s.coMua ?? {}).sort(),
    s.plots,
    s.do,
  ]);
/** Của cải và số món từng loại: hai thứ không được đổi khi chỉ dời, cất, hoàn tác. */
const demMon = (s) => {
  const d = {};
  for (const ref of R.refs(s)) {
    const k = R.kindOf(s, ref);
    d[k] = (d[k] ?? 0) + 1;
  }
  for (const [k, n] of Object.entries(s.co)) if (n) d[k] = (d[k] ?? 0) + n;
  return JSON.stringify(Object.entries(d).sort());
};

if (cach === 'luat') {
  const t0 = Date.now();
  /* ngăn và tìm */
  la(!X.soatNgan().length, `mọi món có đúng một ngăn: ${X.soatNgan()}`);
  la(X.soatNgan([...Object.keys(R.ITEMS), 'monmoi']).length === 1, 'món mới quên xếp ngăn thì báo');
  const het = Object.keys(R.ITEMS),
    tim = (t) => X.timMon(het, t);
  for (const [chu, k] of [
    ['den bao', 'den'],
    ['ĐÈN BÃO', 'den'],
    ['hang rao', 'rao'],
    ['gieng', 'gieng'],
    ['duong da', 'da'],
    ['bu nhin', 'bunhin'],
    ['xich du', 'xichdu'],
    ['muggle', 'coden'],
    ['bon hoa', 'bon'],
  ])
    la(tim(chu).includes(k) && tim(chu)[0] === k, `tìm "${chu}" ra ${k}, được ${tim(chu).slice(0, 3)}`);
  la(!tim('zzz').length && !tim('  ').length, 'tìm chữ lạ thì không ra gì');
  for (const k of het) la(tim(R.ITEMS[k].vi).includes(k), `gõ đúng tên ${k}`);
  {
    const s = trai({ story: 3 }),
      co = X.CO_BAN;
    la(X.hangGon(s, co, ['den'], ['rao'])[0] === 'den', 'món đang cần đứng đầu hàng thu gọn');
  }
  /* hoàn tác: hàng nghìn thao tác ngẫu nhiên */
  let thao = 0,
    lui = 0,
    bo = 0;
  for (const [g, story] of [
    [11, R.STORY.length],
    [12, R.STORY.length],
    [13, 11],
    [14, R.STORY.length],
    [15, 14],
  ]) {
    const s = trai({ story, mon: 90, xu: 2600, khu: story >= R.STORY.length ? ['ao', 'doi'] : [], g }),
      r = ngau(g * 77),
      l = L.lichMoi(),
      so = (n) => Math.floor(r() * n),
      o = () => ({ i: so(42) - 21, j: so(34) - 20, r: so(4) });
    s.plots.forEach((p, n) => {
      if (n % 2) p.crop = 'lua';
    });
    s.co.den = 3;
    s.co.hoa = 2;
    s.plots.find((p) => !p.crop).cu = undefined;
    const KK = ['da', 'rao', 'hoa', 'den', 'bon', 'ghe', 'cay', 'gieng', 'luong', 'bunhin', 'goc', 'xebi'],
      cc = cuaCai(s);
    BC.luuCuc(s, 0, 1);
    let chong = [hinh(s)],
      vt = 0;
    for (let n = 0; n < 900; n++) {
      thao++;
      const a = so(100);
      let xong = null;
      if (a < 34) {
        L.moBuoc(l, s);
        const R0 = R.refs(s),
          ref = R0[so(R0.length)];
        if (a < 12) R.buyItem(s, KK[so(KK.length)], o());
        else if (a < 20) {
          const q = R.boxOf(s, ref);
          R.moveItem(s, ref, {
            i: q.i + so(7) - 3,
            j: q.j + so(7) - 3,
            r: R.ITEMS[R.kindOf(s, ref)].xoay ? so(4) : (q.r ?? 0),
          });
        } else if (a < 28) R.removeItem(s, ref);
        else for (let q = 0, d = o(); q < 6; q++) R.buyItem(s, 'da', { i: d.i + q, j: d.j, r: 0 });
        xong = L.dongBuoc(l, s);
      } else if (a < 52) {
        const x0 = so(36) - 21,
          z0 = so(28) - 20,
          D = CU.trongKhung(s, (ref) => {
            const q = R.boxOf(s, ref);
            return q.i >= x0 && q.i < x0 + 9 && q.j >= z0 && q.j < z0 + 8;
          });
        if (D.length) {
          const c = CU.nhacCum(D);
          c.di = so(9) - 4;
          c.dj = so(9) - 4;
          c.quay = CU.canXoay(c) ? 0 : so(4);
          const P = CU.choCum(c),
            truoc = hinh(s),
            duoc = !CU.vuongCum(s, P).length;
          L.moBuoc(l, s);
          const d = CU.doiCum(s, P);
          xong = L.dongBuoc(l, s);
          la(d === duoc, 'dời cụm đúng như đã báo');
          if (!d) la(hinh(s) === truoc, 'cụm vướng thì không món nào nhúc nhích');
        }
      } else if (a < 58) {
        const R0 = R.refs(s).filter((q) => CU.chonDuoc(s, q)),
          D = Array.from({ length: 4 }, () => R.boxOf(s, R0[so(R0.length)]));
        L.moBuoc(l, s);
        CU.catCum(s, [...new Set(D)]);
        xong = L.dongBuoc(l, s);
      } else if (a < 61) {
        L.moBuoc(l, s);
        const q = BC.apCuc(s, 0);
        xong = L.dongBuoc(l, s, 'bày lại');
        la(!q.loi, `áp bố cục: ${q.loi}`);
      } else if (a < 84) {
        const q = L.hoanTac(l, s);
        lui++;
        if (q.loi) la((q.loi === 'het' && vt === 0) || l.lui.length === 0, `hoàn tác hỏng: ${q.loi}`);
        else {
          vt--;
          la(hinh(s) === chong[vt], 'hoàn tác về đúng từng món, từng Sickle');
        }
      } else {
        const q = L.lamLai(l, s);
        if (!q.loi) {
          vt++;
          la(hinh(s) === chong[vt], 'làm lại đúng như lúc đầu');
        }
      }
      if (xong) {
        bo++;
        vt++;
        chong = chong.slice(0, vt);
        chong.push(hinh(s));
      }
      if (n % 9 === 0) {
        la(!deNhau(s), `không món nào đè nhau: ${deNhau(s)}`);
        la(cuaCai(s) === cc, `của cải giữ nguyên: ${cc} thành ${cuaCai(s)} sau ${n}`);
        const k = dungKhuon(s).filter((x) => x !== 'nha-xe');
        la(!k.length, `khuôn máy chủ: ${k}`);
      }
      if (sai > 12) break;
    }
    while (!L.hoanTac(l, s).loi) vt--;
    la(vt === 0 || l.lui.length === 0, 'lùi hết sổ');
    la(cuaCai(s) === cc, 'lùi hết thì của cải như lúc mở Xây');
  }
  {
    const s = trai({ mon: 40 }),
      l = L.lichMoi();
    let n = 0;
    for (let j = -20; j < 13 && n < 70; j++)
      for (let i = -13; i < 12 && n < 70; i++) {
        L.moBuoc(l, s);
        if (R.buyItem(s, 'da', { i, j, r: 0 })) n++;
        L.dongBuoc(l, s);
      }
    la(l.lui.length === L.BUOC_MAX && L.BUOC_MAX >= 30, `nhớ ${l.lui.length} bước`);
    const q = structuredClone(s);
    la(L.hoanTac(l, q).loi === 'het' && s.do.length > 60, 'đổi sang trại khác thì sổ cũ bỏ đi');
    const m = L.lichMoi();
    L.moBuoc(m, s);
    R.removeItem(s, { do: s.do.findIndex((o) => !o.cu && o.k === 'da') });
    L.dongBuoc(m, s);
    s.xu = 0;
    la(L.hoanTac(m, s).loi === 'xu' && m.lui.length === 1, 'bán rồi tiêu hết tiền thì chưa hoàn tác được, sổ vẫn còn');
    s.xu = 50;
    s.co.den = 9;
    la(
      L.hoanTac(m, s).xu === -8 && s.xu === 42 && s.co.den === 9,
      'tiền và quà tới giữa chừng không bị hoàn tác đụng vào',
    );
  }
  /* cụm */
  {
    const s = trai({ mon: 0 });
    s.co = {};
    s.do = s.do.filter((o) => R.ITEMS[o.k].nha);
    const dat = (k, i, j, r) => R.boxOf(s, R.buyItem(s, k, { i, j, r })),
      D = [dat('den', 5, 8, 0), dat('ghe', 6, 8, 1), dat('rao', 5, 11, 0)];
    const c = CU.nhacCum(D),
      goc = JSON.stringify(CU.choCum(c));
    c.quay = 4;
    la(JSON.stringify(CU.choCum(c)) === goc, 'xoay bốn lần về chỗ cũ');
    c.quay = 1;
    const P = CU.choCum(c);
    la(
      P.every((p, n) => p.r === (D[n].r + 1) % 4),
      'xoay cụm thì từng món xoay theo',
    );
    const tam = (o, k) => center(R.ITEMS[k], o).map((v) => v / C),
      a = D.map((o) => tam(o, o.k)),
      b = P.map((p) => tam(p, p.k)),
      kc = (T, x, y) => Math.hypot(T[x][0] - T[y][0], T[x][1] - T[y][1]);
    la(
      Math.abs(kc(a, 0, 1) - kc(b, 0, 1)) < 1e-6 && Math.abs(kc(a, 1, 2) - kc(b, 1, 2)) < 1e-6,
      'xoay cụm giữ nguyên khoảng cách',
    );
    la(CU.canXoay(CU.nhacCum([s.do.find((o) => o.k === 'ga')])) === 'ga', 'chuồng gà không xoay được');
    la(
      !CU.chonDuoc(s, { do: s.do.findIndex((o) => o.k === 'hangsoc') }) &&
        !CU.chonDuoc(s, { do: s.do.findIndex((o) => o.k === 'xebay') }),
      'Hang Sóc và xe bay đứng ngoài cụm',
    );
    s.plots[0].crop = 'lua';
    const q = CU.catCum(s, [s.plots[0], s.do.find((o) => o.k === 'ga'), ...D]);
    la(
      q.cat === 3 && q.lai.join() === 'luong,ga' && s.co.den === 1 && s.coMua.den === 1,
      `cất cụm, để lại luống có cây và chuồng: ${JSON.stringify(q)}`,
    );
    const xu = s.xu,
      x = R.buyItem(s, 'den', { i: 5, j: 8, r: 0 });
    la(
      s.xu === xu && !R.boxOf(s, x).cu && !s.coMua.den && R.removeItem(s, x) === 80,
      'bày lại đồ đã mua thì bán vẫn đủ giá',
    );
  }
  /* bố cục */
  {
    const s = trai({ mon: 0, khu: ['ao', 'doi', 'sau', 'rung'], xu: 9e6, cap: 40 }),
      r = ngau(3);
    s.xu = 9e6;
    for (let n = 0; n < 60_000 && s.do.length < 400; n++)
      R.buyItem(s, ['da', 'hoa', 'rao', 'den', 'bon', 'ghe', 'cay', 'bi', 'dagach', 'raotrang'][Math.floor(r() * 10)], {
        i: Math.floor(r() * 42) - 21,
        j: Math.floor(r() * 34) - 20,
        r: Math.floor(r() * 4),
      });
    const dai0 = JSON.stringify(s).length;
    for (let n = 0; n < 3; n++) BC.luuCuc(s, n, n);
    const them = JSON.stringify(s).length - dai0;
    la(s.do.length === 400 && them <= 12 * 1024, `ba bố cục của trại ${s.do.length} món thêm ${them} byte`);
    console.log(`ba bố cục của trại ${s.do.length} món: thêm ${(them / 1024).toFixed(1)} KB`);
    la(!dungKhuon(s).length, `khuôn: ${dungKhuon(s)}`);
    const goc = JSON.stringify(s.do.map((o) => [o.k, o.i, o.j, o.r]).sort()),
      cc = cuaCai(s),
      mon = demMon(s);
    CU.catCum(
      s,
      s.do.filter((o, n) => n % 3 === 0),
    );
    for (let n = 0; n < 200; n++) {
      const ref = { do: Math.floor(r() * s.do.length) };
      if (R.kindOf(s, ref) !== 'hangsoc')
        R.moveItem(s, ref, { i: Math.floor(r() * 42) - 21, j: Math.floor(r() * 34) - 20, r: Math.floor(r() * 4) });
    }
    const t1 = Date.now(),
      q = BC.apCuc(s, 1);
    la(
      !q.loi && JSON.stringify(s.do.map((o) => [o.k, o.i, o.j, o.r]).sort()) === goc,
      `áp bố cục thì về đúng như lúc chụp: ${JSON.stringify(q.thieu)} ${JSON.stringify(q.vuong)}`,
    );
    la(cuaCai(s) === cc && demMon(s) === mon && !deNhau(s), 'áp bố cục không thêm bớt của cải');
    console.log(`áp bố cục 400 món: ${Date.now() - t1} ms`);
    R.removeItem(s, { do: s.do.findIndex((o) => o.k === 'den' && !o.cu) });
    R.buyItem(s, 'gieng', R.choGan(s, 'gieng', [0, 0]));
    R.buyItem(s, 'goc', R.choGan(s, 'goc', [0, 0]));
    const g0 = s.do.filter((o) => o.k === 'gieng').length,
      v = BC.apCuc(s, 0);
    la(v.thieu.den === 1, `nói rõ thiếu gì: ${JSON.stringify(v.thieu)}`);
    la(
      v.thua.goc === 1 && s.co.goc === 1 && s.do.filter((o) => o.k === 'gieng').length === g0,
      `món thừa vào khay, giếng ở lại: ${JSON.stringify(v.thua)}`,
    );
    la(!deNhau(s), 'áp xong không đè nhau');
    s.plots[1].crop = 'dau';
    s.plots[1].g = 0.5;
    const cay = s.plots[1];
    BC.luuCuc(s, 2, 5);
    s.cuc[2].m.luong = s.cuc[2].m.luong.slice(0, 3);
    BC.apCuc(s, 2);
    la(s.plots.includes(cay) && cay.g === 0.5 && !deNhau(s), 'luống ngoài bố cục vẫn còn nguyên cây');
    for (const [ten, c] of [
      ['tên lạ', { t: 99, n: 1, m: {} }],
      ['món lạ', { t: 0, n: 1, m: { vang: '000' } }],
      ['ô ngoài bản đồ', { t: 0, n: 1, m: { da: 'zzz' } }],
      ['lẻ chữ', { t: 0, n: 1, m: { da: '00' } }],
      ['ô thừa', { t: 0, n: 1, m: {}, chu: 'x' }],
    ]) {
      const x = structuredClone(s);
      x.cuc = [c, null, null];
      la(dungKhuon(x).includes('bo-cuc') && !BC.docCuc(x)[0], `máy chủ chặn bố cục ${ten}`);
    }
    const x = structuredClone(s);
    x.coMua = { den: 99 };
    la(dungKhuon(x).includes('co-mua'), 'máy chủ chặn đồ trả tiền khống');
    BC.xoaCuc(s, 0);
    BC.xoaCuc(s, 1);
    BC.xoaCuc(s, 2);
    la(s.cuc === undefined, 'xoá hết ô thì bản lưu gọn lại');
  }
  /* bộ đồ */
  {
    const ten = Object.entries(BO_DO);
    la(ten.length >= 10, `${ten.length} bộ`);
    la(new Set(ten.map(([, v]) => v[2])).size === ten.length, 'mỗi bộ một màu');
    const mot = ['tet', 'hoi', 'can', 'nang', 'truyen', 'sao', 'rieng', 'cuoi', 'cu'];
    for (const [id, v] of ten)
      for (const n in v[3])
        la(
          (BO.NHOM_BO[n] ?? [n]).some((k) => !mot.includes(R.ITEMS[k].ky)),
          `${id} không đòi món chỉ có một lần: ${n}`,
        );
    const s = trai({ mon: 0 });
    s.do = s.do.filter((o) => R.ITEMS[o.k].nha);
    la(!BO.moBo(s).length, 'trại trống chưa đủ bộ nào');
    for (let n = 0; n < 4; n++) R.buyItem(s, 'den', { i: 5 + n * 2, j: 11, r: 0 });
    for (let n = 0; n < 7; n++) R.buyItem(s, n % 2 ? 'da' : 'dagach', { i: 5 + n, j: 12, r: 0 });
    let q = BO.xemBo(s, 'loiden');
    la(
      q.co === 11 && q.thieu.da === 1 && !coAo(s, 'm', 'b-loiden'),
      `còn thiếu đúng một ô đường: ${JSON.stringify(q.thieu)}`,
    );
    R.buyItem(s, 'da', { i: -12, j: 12, r: 0 });
    la(!BO.moBo(s).length, 'món ở xa không tính');
    R.buyItem(s, 'da', { i: 12, j: 12, r: 0 });
    q = BO.moBo(s);
    la(q.length === 1 && q[0].id === 'loiden' && q[0].mon.length === 12, 'đủ bộ');
    la(!BO.moBo(s).length, 'mỗi bộ mừng một lần');
    const d0 = demNhuom(s)[1];
    for (const l of ['m', 't', 'g']) la(macAo(s, 'nha', l, 'b-loiden'), `sơn được ${l}`);
    la(!macAo(s, 'nha', 'm', 'b-vuonchim'), 'chưa đủ bộ thì chưa sơn được');
    la(demNhuom(s)[1] === d0 && MAU.m['b-loiden'][0] === 'Xanh đêm rằm', 'không lẫn vào số màu tự nhuộm');
    CU.catCum(
      s,
      s.do.filter((o) => !R.ITEMS[o.k].nha),
    );
    la(coAo(s, 'm', 'b-loiden'), 'cất đồ đi màu vẫn còn');
    la(!dungKhuon(s).length, `khuôn: ${dungKhuon(s)}`);
    const mo = R.moTrai(structuredClone(s));
    la(mo.ao.nha.m === 'b-loiden', 'mở lại trại nhà vẫn mang màu bộ đồ');
    const cu = structuredClone(s);
    delete cu.bo;
    la(dungKhuon(cu).includes('ao'), 'mặc màu mà chưa có bộ thì máy chủ chặn');
  }
  /* máy chủ: một buổi xây thật đi qua kiem() */
  {
    const s = trai({ mon: 60, xu: 5000 });
    s.that = { ngay: R.ngayThat(1e12) };
    s.luc = 1e12;
    const truoc = structuredClone(s),
      l = L.lichMoi();
    const lam = (f, t) => {
      L.moBuoc(l, s);
      f();
      return L.dongBuoc(l, s, t);
    };
    BC.luuCuc(s, 0, 0);
    lam(() => R.buyItem(s, 'den', R.choGan(s, 'den', [0, 0])));
    lam(() =>
      CU.catCum(
        s,
        s.do.filter((o) => ['den', 'bon', 'ghe', 'hoa', 'da', 'dagach', 'bi', 'raotrang'].includes(o.k)),
      ),
    );
    let k = kiem(truoc, s, 1e12, 1e12 + 60_000);
    la(k.ok, `cất cả cụm đồ đã mua: ${k.loi}`);
    L.hoanTac(l, s);
    L.hoanTac(l, s);
    k = kiem(truoc, s, 1e12, 1e12 + 60_000);
    la(k.ok && k.thuNhap === 0, `hoàn tác: ${k.loi}, chênh ${k.thuNhap}`);
    BC.apCuc(s, 0);
    k = kiem(truoc, s, 1e12, 1e12 + 60_000);
    la(k.ok, `áp bố cục: ${k.loi}`);
    const gian = structuredClone(s);
    gian.co.den = (gian.co.den ?? 0) + 5;
    la(!kiem(truoc, gian, 1e12, 1e12 + 60_000).ok, 'thêm đèn khống vào khay vẫn bị bắt');
    const g2 = structuredClone(s);
    g2.co.den = (g2.co.den ?? 0) + 5;
    g2.coMua = { den: 5 };
    la(kiem(truoc, g2, 1e12, 1e12 + 60_000).loi.includes('tien'), 'khai là đồ đã trả tiền thì bị tính vào của cải');
    const g3 = structuredClone(s);
    g3.bo = ['vuonchim'];
    la(kiem(truoc, g3, 1e12, 1e12 + 60_000).loi.includes('bo-do'), 'bộ cần món xe hàng mà trại không có');
    const g4 = structuredClone(s);
    g4.bo = ['loiden'];
    la(kiem(g4, s, 1e12, 1e12 + 60_000).loi.includes('di-lui'), 'bộ đã mở không mất');
  }
  {
    const s = R.newGame(7);
    la(
      !L.hoanTac(L.lichMoi(), s).xu && BC.docCuc(s).every((c) => c === null) && !dungKhuon(s).length,
      'trại cũ chưa có trường mới vẫn chạy',
    );
  }
  console.log(
    `${sai ? `${sai} chỗ sai` : 'đạt'}: ${thao} thao tác ngẫu nhiên, ${bo} bước vào sổ, ${lui} lần hoàn tác, ${((Date.now() - t0) / 1000).toFixed(1)} giây`,
  );
  process.exit(sai ? 1 : 0);
}

/* ---- bấm thật trên trang ---- */
const { moTrinhDuyet, moGame, dungMay, RA } = await import('./trinhduyet.mjs'),
  CO = { dt: [390, 844], ngang: [844, 390], hep: [320, 568], pc: [1280, 800], nhanh: [390, 844] },
  [w, h] = CO[cach],
  b = await moTrinhDuyet();
const KHU = ['rung', 'ao', 'suon', 'doi'];
/** Nút thấy được: đủ 44px, không đè nhau, nằm trong màn hình, chữ không tràn. */
const soat = (p, ten) =>
  p
    .evaluate(() => {
      const V = (e) => {
          const r = e.getBoundingClientRect(),
            s = getComputedStyle(e);
          return r.width > 0 && s.visibility !== 'hidden' && s.opacity !== '0' && s.display !== 'none' ? r : null;
        },
        loi = [],
        K = document.querySelector('#khay').getBoundingClientRect(),
        T = document.querySelector('#theXay').getBoundingClientRect();
      const N = [...document.querySelectorAll('#xayDung button, #cuXay button, #xongXay, #caiDat, #tay button')].filter(
        (e, n, A) => A.indexOf(e) === n && V(e),
      );
      const R0 = [];
      for (const e of N) {
        const r = V(e),
          trong = e.closest('#khay') ? K : e.closest('#theXay') ? T : null,
          ten = e.getAttribute('aria-label') || e.textContent.trim().slice(0, 24);
        if (Math.min(r.width, r.height) < 43.5) loi.push(`${ten}: ${Math.round(r.width)}x${Math.round(r.height)}`);
        if (
          trong &&
          (r.bottom > trong.bottom + 1 || r.right > trong.right + 1 || r.left < trong.left - 1 || r.top < trong.top - 1)
        )
          continue;
        if (!trong && (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1))
          loi.push(`${ten}: lọt ra ngoài màn hình`);
        R0.push([ten, r]);
      }
      for (let a = 0; a < R0.length; a++)
        for (let c = a + 1; c < R0.length; c++) {
          const x = R0[a][1],
            y = R0[c][1];
          if (
            Math.min(x.right, y.right) - Math.max(x.left, y.left) > 2 &&
            Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top) > 2
          )
            loi.push(`${R0[a][0]} đè ${R0[c][0]}`);
        }
      for (const e of document.querySelectorAll(
        '#bangXay b, #bangXay small, #bangXay span, #bangXay button, #tay button, #tay p, #cuXay button',
      ))
        if (V(e) && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline')
          loi.push(`tràn chữ: ${e.textContent.trim().slice(0, 30)}`);
      const hi = document.querySelector('#hint'),
        hr = hi.classList.contains('on') && V(hi);
      if (hr)
        for (const [n, r] of R0)
          if (
            Math.min(hr.right, r.right) - Math.max(hr.left, r.left) > 2 &&
            Math.min(hr.bottom, r.bottom) - Math.max(hr.top, r.top) > 2
          )
            loi.push(`lời nhắc đè ${n}`);
      return loi;
    })
    .then((L) => la(!L.length, `${cach} ${ten}: ${L.slice(0, 6).join('; ')}`));
const ho = async (o, viec) => {
  const g = await moGame(b, { w, h, dpr: w < 500 ? 2 : 1, q: '?canh=0', nap: JSON.stringify(o) }),
    p = g.page;
  await p.evaluate(() => trai.dayDu);
  await p.waitForTimeout(400);
  await p.evaluate(() => {
    trai.view.film = null;
  });
  let n = 0;
  const chup = (t) => p.screenshot({ path: `${RA}khayxay-${cach}-${t}.png` });
  p.setDefaultTimeout(8000);
  try {
    await viec(p, chup, n);
  } catch (e) {
    la(false, `${cach} hỏng giữa chừng: ${String(e.message).split('\n').slice(0, 4).join(' | ')}`);
    await chup('hong');
  }
  la(!g.loi.length, `${cach} lỗi trang: ${g.loi.slice(0, 3).join(' | ')}`);
  await g.dong();
};
const moKhay = async (p) => {
  await p.click('#xay');
  await p.waitForFunction(() => document.body.classList.contains('xay') && trai.xay.lon, null, { timeout: 9000 });
  await p.waitForTimeout(350);
  await dungMay(p);
};
/** Chỗ trên màn hình của một món. */
const cho = (p, k, n = 0) =>
  p.evaluate(
    ([k, n]) => {
      const o = (k === 'luong' ? trai.S.plots : trai.S.do.filter((q) => q.k === k))[n],
        [x, z] = trai.R.center(trai.R.ITEMS[k], o);
      return trai.toScreen(x, 0.15, z);
    },
    [k, n],
  );
const oTrong = (p, k, tam) =>
  p.evaluate(
    ([k, tam]) => {
      const { S, R } = trai,
        it = R.ITEMS[k];
      let best = null,
        xa = 1e9;
      for (let i = -21; i < 21; i++)
        for (let j = -20; j < 14; j++) {
          const o = { i, j, r: 0 };
          if (!R.canPut(S, k, o)) continue;
          const [x, z] = R.center(it, o),
            q = trai.toScreen(x, 0.1, z),
            d = Math.hypot(q[0] - tam[0], q[1] - tam[1]);
          if (d < xa) {
            xa = d;
            best = { ...o, x: q[0], y: q[1] };
          }
        }
      return best;
    },
    [k, tam],
  );
const tien = (p) => p.evaluate(() => trai.S.xu),
  khac = (p) =>
    p.evaluate(() =>
      JSON.stringify([
        trai.S.xu,
        trai.S.plots.map((o) => [o.i, o.j]),
        trai.S.do.map((o) => [o.k, o.i, o.j, o.r]),
        Object.entries(trai.S.co)
          .filter(([, n]) => n)
          .sort(),
      ]),
    );

if (cach === 'nhanh') {
  await ho(trai({ mon: 300, khu: KHU, cap: 60 }), async (p, chup) => {
    const c = await p.context().newCDPSession(p);
    await c.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await p.waitForTimeout(800);
    const n = await p.evaluate(() => trai.S.do.length + trai.S.plots.length);
    la(n >= 300, `trại thử có ${n} món`);
    const do_ = (f) =>
      p.evaluate(async (f) => {
        const g = new Function(`return ${f}`)();
        const L = [];
        for (let n = 0; n < 7; n++) {
          await new Promise((ok) => setTimeout(ok, 180));
          const t = performance.now();
          g(n);
          document.querySelector('#khay').getBoundingClientRect();
          L.push(performance.now() - t);
          await new Promise((ok) => requestAnimationFrame(ok));
        }
        return [L[0], [...L].sort((a, b) => a - b)[3], Math.max(...L)].map((q) => Math.round(q * 10) / 10);
      }, f);
    await p.evaluate(() => trai.xay.open());
    await p.waitForFunction(() => trai.xay.lon);
    const kq = {
      'mở chế độ Xây': await do_('() => { trai.xay.close(); trai.xay.open(); }'),
      'mở khay lớn': await do_("() => { trai.xay.lon.dong(); trai.xay.lon.mo('mon'); }"),
      'đổi ngăn': await do_("(n) => trai.xay.lon.doiNgan(['hoa', 'duong', 'qua', 'trong', 'den', 'ban', 'vua'][n])"),
      'bộ đồ': await do_("(n) => trai.xay.lon.doiNgan(n % 2 ? 'vua' : 'bo')"),
      'bố cục': await do_("(n) => trai.xay.lon.doiNgan(n % 2 ? 'vua' : 'cuc')"),
      'chọn cả 300 món rồi nhấc': await do_(
        "() => { const L = trai.xay.lon; L.batNhieu(); trai.S.do.forEach((o) => { if (!['hangsoc', 'xebay'].includes(o.k)) L.chon.add(o); }); L.nhac(); L.dung(); L.doCho(); L.tatNhieu(true); trai.xay.ve(); }",
      ),
    };
    for (const [t, [dau, giua, max]] of Object.entries(kq))
      console.log(`  ${t}: lần đầu ${dau} ms, giữa ${giua} ms, lâu nhất ${max} ms (CPU chậm bốn lần, ${n} món)`);
    for (const t of ['mở chế độ Xây', 'mở khay lớn', 'đổi ngăn', 'bộ đồ', 'bố cục'])
      la(kq[t][2] <= 50, `${t} không khựng quá 50 ms: ${kq[t]}`);
    await c.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    await chup('300');
  });
} else {
  /* chương một: không thấy gì thêm */
  if (cach === 'dt' || cach === 'hep')
    await ho(trai({ story: 4, xu: 400 }), async (p, chup) => {
      await p.click('#xay');
      await p.waitForTimeout(700);
      const q = await p.evaluate(() => ({
        cu: getComputedStyle(document.querySelector('#cuXay')).display,
        the: [...document.querySelectorAll('#theXay button')].map((e) => e.textContent.trim()),
        rong: document.body.classList.contains('khayrong'),
      }));
      la(q.cu === 'none' && q.the.length === 1 && !q.rong, `chương một chỉ có khay thu gọn: ${JSON.stringify(q)}`);
      await soat(p, 'chương một');
      await chup('chuong1');
    });
  /* truyện đang cần món nào thì lưới mở sẵn đúng ngăn, món đó đứng đầu */
  if (cach !== 'pc')
    await ho(trai({ story: 11, xu: 3000 }), async (p, chup) => {
      await moKhay(p);
      await p.waitForFunction(() => document.body.classList.contains('khayrong'));
      const q = await p.evaluate(() => [
        trai.xay.cacMon().can,
        trai.xay.lon.ngan,
        [...document.querySelectorAll('#khay [data-mon]')].map((e) => e.dataset.mon),
        [...document.querySelectorAll('#theXay button')].map((e) => e.dataset.ngan),
        getComputedStyle(document.querySelector('[data-cu=nhieu]')).display,
      ]);
      la(
        q[0].length && q[0].every((k, n) => q[2][n] === k) && X.nganCua(q[0][0]) === q[1],
        `món truyện cần đứng đầu: ${JSON.stringify(q)}`,
      );
      la(
        !q[3].includes('bo') && !q[3].includes('cuc') && q[4] === 'none',
        'chương hai chưa có bộ đồ, bố cục, chọn nhiều',
      );
      await soat(p, 'truyện cần món');
      await chup('can');
    });
  await ho(trai({ mon: 46, cap: 20, khu: ['ao'] }), async (p, chup) => {
    await moKhay(p);
    const pan = await p.evaluate(() => [trai.view.pan.toArray(), trai.view.zoom]),
      veCho = async () => {
        await p.waitForTimeout(800);
        await p.evaluate(([v, z]) => {
          trai.view.film = null;
          trai.view.pan.set(...v);
          trai.view.zoom = z;
        }, pan);
        await p.waitForTimeout(700);
        await dungMay(p);
      };
    await soat(p, 'khay thu gọn');
    await chup('gon');
    const gon = await p.evaluate(() => ({
      n: document.querySelectorAll('#khay .mon').length,
      w: document.querySelector('#khay').scrollWidth,
    }));
    la(gon.n >= 8 && gon.n <= 26 && gon.w < 3200, `khay thu gọn ${gon.n} món, dài ${gon.w}px`);
    /* lưới: mỗi món đúng một ngăn, khay không quá nửa màn hình */
    await p.click('[data-mo=mon]');
    await p.waitForTimeout(350);
    const bang = await p.evaluate(() => {
      const r = document.querySelector('#bangXay').getBoundingClientRect();
      return [r.top / innerHeight, r.bottom / innerHeight];
    });
    la(bang[0] >= 0.495 && bang[1] <= 1.01, `khay lớn nằm ở nửa dưới: ${bang}`);
    await soat(p, 'vừa dùng');
    const thay = {};
    for (const k of await p.$$eval('#theXay [data-ngan]', (L) =>
      L.map((e) => e.dataset.ngan).filter((q) => !['vua', 'bo', 'cuc'].includes(q)),
    )) {
      await p.click(`[data-ngan=${k}]`);
      await p.waitForTimeout(120);
      for (const m of await p.$$eval('#khay [data-mon]', (L) => L.map((e) => e.dataset.mon)))
        thay[m] = (thay[m] ?? 0) + 1;
      await soat(p, `ngăn ${k}`);
    }
    const co = await p.evaluate(() => trai.xay.cacMon().co);
    la(
      co.every((k) => thay[k] === 1) && Object.keys(thay).length === co.length,
      `mỗi món ở đúng một ngăn: ${co.filter((k) => thay[k] !== 1)}`,
    );
    await p.click('[data-ngan=duong]');
    await p.waitForTimeout(150);
    await chup('luoi');
    await p.fill('.timMon input', 'den bao');
    await p.waitForTimeout(150);
    la((await p.$eval('#khay [data-mon]', (e) => e.dataset.mon)) === 'den', 'gõ không dấu ra đèn bão');
    await chup('tim');
    await p.keyboard.press('Escape');
    la(
      await p.evaluate(() => trai.xay.on && trai.xay.lon.on && !document.querySelector('.timMon input').value),
      'Esc trong ô tìm chỉ xoá chữ',
    );
    await p.click('.xepKhay');
    await p.click('[data-mo=mon]');
    await p.waitForTimeout(150);
    la(
      (await p.$eval('#theXay [aria-selected=true]', (e) => e.dataset.ngan)) === 'duong',
      'mở lại thì nhớ ngăn vừa xem',
    );
    /* mua rồi hoàn tác: trả đúng từng Sickle */
    await p.evaluate(() => {
      trai.S.co.den = 0;
      delete trai.S.coMua;
      trai.xay.ve();
    });
    const dau = await khac(p),
      x0 = await tien(p);
    await p.click('[data-ngan=den]');
    await p.click('#khay [data-mon=den]');
    await p.waitForTimeout(500);
    la(
      await p.evaluate(() => getComputedStyle(document.querySelector('#bangXay')).visibility === 'hidden'),
      'đang cầm món thì khay ẩn',
    );
    await soat(p, 'cầm đèn');
    await chup('cam');
    await p.click('#tay [data-v=dat]');
    await p.waitForTimeout(200);
    await p.evaluate(() => trai.xay.cam && trai.xay.huy());
    const x1 = await tien(p);
    la(x1 < x0, `mua đèn trả ${x0 - x1}`);
    await p.click('[data-cu=lui]');
    await p.waitForTimeout(300);
    la((await khac(p)) === dau, 'hoàn tác một lần mua: trại và Sickle về như cũ');
    await soat(p, 'sau hoàn tác');
    await chup('hoantac');
    await p.click('[data-cu=toi]');
    await p.waitForTimeout(150);
    la((await tien(p)) === x1, 'làm lại thì trả đúng giá cũ');
    await p.click('[data-cu=lui]');
    await p.waitForTimeout(150);
    /* kéo món từ lưới ra sân */
    await p.evaluate(() => {
      const L = trai.xay.lon;
      if (!L.on) L.mo('mon');
      L.doiNgan('hoa');
    });
    await veCho();
    const o = await p.locator('#khay [data-mon=hoa]').boundingBox(),
      c = [o.x + o.width / 2, o.y + o.height / 2],
      dich = await oTrong(p, 'hoa', [w * 0.5, h * 0.32]);
    if (w < 500) {
      const cdp = await p.context().newCDPSession(p),
        ch = (type, x, y) =>
          cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
      const s0 = await p.evaluate(() => trai.S.do.length);
      await p.click('[data-ngan=qua]').catch(() => {});
      await p.evaluate(() => trai.xay.lon.doiNgan('duong'));
      await p.waitForTimeout(150);
      const r = await p.locator('#khay [data-mon]').first().boundingBox();
      await ch('touchStart', r.x + 30, r.y + 40);
      for (let n = 1; n < 6; n++) await ch('touchMove', r.x + 30, r.y + 40 - n * 14);
      await ch('touchEnd');
      await p.waitForTimeout(200);
      la(await p.evaluate(() => !trai.xay.cam), 'vuốt dọc trên lưới là cuộn, không nhấc món');
      await p.evaluate(() => trai.xay.lon.doiNgan('hoa'));
      await p.waitForTimeout(150);
      await ch('touchStart', ...c);
      await p.waitForTimeout(330);
      la(await p.evaluate(() => !!document.querySelector('.mon.nhac')), 'giữ một chút thì món nhấc lên');
      await chup('nhac');
      for (let n = 1; n <= 8; n++) {
        await ch('touchMove', c[0] + ((dich.x - c[0]) * n) / 8, c[1] + ((dich.y + 46 - c[1]) * n) / 8);
        await p.waitForTimeout(25);
      }
      la(await p.evaluate(() => trai.xay.cam?.k === 'hoa' && trai.xay.cam.ok), 'kéo ra sân là đang cầm bụi hoa');
      await chup('keoluoi');
      await ch('touchEnd');
      await p.waitForTimeout(250);
      await p.evaluate(() => trai.xay.cam?.ok && trai.xay.dat());
      la((await p.evaluate(() => trai.S.do.length)) >= s0 + 1, 'thả tay rồi đặt: có thêm món');
    } else {
      await p.mouse.move(...c);
      await p.mouse.down();
      for (let n = 1; n <= 8; n++)
        await p.mouse.move(c[0] + ((dich.x - c[0]) * n) / 8, c[1] + ((dich.y - c[1]) * n) / 8);
      la(await p.evaluate(() => trai.xay.cam?.k === 'hoa'), 'chuột kéo món từ lưới ra sân');
      await p.mouse.up();
      await p.waitForTimeout(200);
      la(await p.evaluate(() => !!trai.xay.cam), 'thả chuột vẫn đang cầm');
    }
    await p.evaluate(() => {
      trai.xay.huy();
      trai.xay.lon.dong();
      trai.xay.ve();
    });
    /* hơn 30 bước, lùi hết về như cũ */
    const goc = await khac(p),
      so = await p.evaluate(() => {
        const { xay, R, S } = trai;
        let n = 0;
        for (let q = 0; q < 36; q++) {
          const at = R.choGan(S, 'da', [0, 4]);
          xay.lay('da', { ...at, r: 0 });
          if (xay.cam?.ok) {
            xay.dat();
            n++;
          }
          xay.huy(true);
        }
        xay.ve();
        return n;
      });
    la(so === 36, `đặt ${so} viên đá`);
    await p.evaluate(() => {
      for (let n = 0; n < 36; n++) trai.xay.lui(true);
    });
    la((await khac(p)) === goc, 'lùi 36 bước về đúng như cũ');
    /* chọn nhiều: chạm, kéo khung, kéo cụm, xoay, cất */
    await p.click('[data-cu=nhieu]');
    await veCho();
    await soat(p, 'chọn nhiều');
    const cum = await p.evaluate(
      ([w, h]) => {
        const { S, R, xay } = trai,
          L = S.do
            .filter((o) => ['hoa', 'bon', 'den', 'ghe', 'rao', 'da', 'goc', 'bi', 'cay', 'dagach'].includes(o.k))
            .map((o) => {
              const [x, z] = R.center(R.ITEMS[o.k], o),
                q = trai.toScreen(x, 0.15, z);
              return [o, q];
            })
            .filter(([, q]) => q[0] > w * 0.12 && q[0] < w * 0.88 && q[1] > 150 && q[1] < h * 0.72);
        let best = null;
        for (const [a, p] of L) {
          const N = L.filter(([, q]) => Math.abs(q[0] - p[0]) < 90 && Math.abs(q[1] - p[1]) < 70);
          if (!best || N.length > best.length) best = N;
        }
        return best.map(([, q]) => q);
      },
      [w, h],
    );
    la(cum.length >= 2, `tìm được cụm thử ${cum.length} món`);
    const X0 = Math.min(...cum.map((q) => q[0])) - 14,
      X1 = Math.max(...cum.map((q) => q[0])) + 14,
      Y0 = Math.min(...cum.map((q) => q[1])) - 14,
      Y1 = Math.max(...cum.map((q) => q[1])) + 14;
    await p.evaluate(
      ([x, y]) => {
        const L = trai.xay.lon;
        L.cham(x, y);
        if (L.keo.doi) L.keo.doi = false;
      },
      [X0, Y0],
    );
    await p.evaluate(([x, y]) => trai.xay.lon.toi(x, y), [X1, Y1]);
    await chup('khung');
    await p.evaluate(() => trai.xay.lon.tha());
    await p.waitForTimeout(200);
    const chon = await p.evaluate(() => trai.xay.lon.chon.size);
    la(chon >= cum.length, `khung bắt được ${chon} trên ${cum.length} món`);
    await chup('chon');
    await p.evaluate(() => {
      const c = trai.xay.lon.chon;
      let n = 0;
      for (const o of c)
        if (!o.k || n >= 7) c.delete(o);
        else n++;
      trai.xay.lon.veO();
      trai.xay.ve();
    }); /* màn nhỏ nhìn xa hơn, khung ôm nhiều món quá thì bớt lại */
    const g0 = await khac(p),
      tay = await p.evaluate(() => {
        const { xay, R } = trai,
          L = xay.lon,
          o = [...L.chon].find((q) => {
            const [x, z] = R.center(R.ITEMS[q.k ?? 'luong'], q),
              s = trai.toScreen(x, 0.15, z),
              r = xay.tim(...s);
            return r && R.boxOf(trai.S, r) === q;
          }),
          [x, z] = R.center(R.ITEMS[o.k ?? 'luong'], o);
        return trai.toScreen(x, 0.15, z);
      });
    await p.mouse.move(...tay);
    await p.mouse.down();
    for (let n = 1; n <= 6; n++) await p.mouse.move(tay[0] + n * 9, tay[1] + n * 6);
    await p.waitForTimeout(250);
    la(await p.evaluate(() => !!trai.xay.lon.cum?.P), 'kéo một món thì cả cụm nhấc lên');
    await chup('keocum');
    await p.mouse.up();
    await p.waitForTimeout(250);
    if (await p.evaluate(() => !trai.xay.lon.cum)) {
      la((await khac(p)) !== g0, 'thả chuột ở chỗ trống là cụm nằm xuống');
      await p.click('[data-cu=lui]');
      await p.waitForTimeout(150);
      la((await khac(p)) === g0, 'hoàn tác cú kéo cụm');
      await veCho();
    }
    /* dò một chỗ vướng và một chỗ trống cho cả cụm */
    const do1 = await p.evaluate(() => {
      const L = trai.xay.lon;
      L.traCum(true);
      L.nhac();
      L.dung();
      let xau = null,
        tot = null;
      for (let a = -12; a <= 12; a++)
        for (let c = -10; c <= 10; c++) {
          if (!a && !c) continue;
          L.cum.di = a;
          L.cum.dj = c;
          L.doCho();
          if (L.cum.loi) xau ??= [a, c];
          else if (!tot || Math.hypot(a, c) < Math.hypot(...tot)) tot = [a, c];
        }
      return { xau, tot };
    });
    la(do1.xau && do1.tot, `có chỗ vướng và chỗ trống: ${JSON.stringify(do1)}`);
    await p.evaluate(([a, c]) => {
      const L = trai.xay.lon;
      L.cum.di = a;
      L.cum.dj = c;
      L.doCho();
    }, do1.xau);
    await p.waitForTimeout(450);
    await soat(p, 'cụm vướng');
    await chup('vuong');
    la(
      await p.evaluate(() => document.querySelector('#tay [data-v=dat]').disabled),
      'chỗ vướng thì không bấm Đặt được',
    );
    await p.evaluate(() => trai.xay.dat());
    await p.click('#tay [data-v=tra]');
    await p.waitForTimeout(150);
    la((await khac(p)) === g0, 'Trả lại thì không món nào xê dịch');
    await p.evaluate(([a, c]) => {
      const L = trai.xay.lon;
      L.nhac();
      L.dung();
      L.cum.di = a;
      L.cum.dj = c;
      L.doCho();
    }, do1.tot);
    await p.waitForTimeout(350);
    await chup('cumduoc');
    await p.click('#tay [data-v=dat]');
    await p.waitForTimeout(200);
    la((await khac(p)) !== g0 && (await p.evaluate(() => trai.xay.lon.chon.size > 1)), 'đặt cả cụm xong vẫn đang chọn');
    await p.click('[data-cu=lui]');
    await p.waitForTimeout(200);
    la((await khac(p)) === g0, 'một lần hoàn tác đưa cả cụm về');
    await soat(p, 'chọn nhiều sau hoàn tác');
    if (w < 500) {
      const cdp = await p.context().newCDPSession(p),
        ch = (type, ...L) =>
          cdp.send('Input.dispatchTouchEvent', { type, touchPoints: L.map(([x, y], id) => ({ x, y, id })) });
      await veCho();
      const t = await p.evaluate(() => {
        const { xay, R } = trai,
          L = xay.lon;
        for (const q of L.chon) {
          const k = q.k ?? 'luong',
            [x, z] = R.center(R.ITEMS[k], q),
            s = trai.toScreen(x, 0.15, z),
            r = xay.tim(...s);
          if (r && R.boxOf(trai.S, r) === q && s[1] > 130 && s[1] < innerHeight * 0.75) return s;
        }
        return null;
      });
      if (t) {
        await ch('touchStart', t);
        for (let n = 1; n < 6; n++) await ch('touchMove', [t[0] + n * 7, t[1] - n * 9]);
        la(await p.evaluate(() => !!trai.xay.lon.cum), 'ngón tay kéo được cụm');
        await ch('touchStart', [t[0] + 35, t[1] - 45], [t[0] - 60, t[1] + 60]);
        await ch('touchMove', [t[0] + 50, t[1] - 70], [t[0] - 80, t[1] + 80]);
        la(await p.evaluate(() => !trai.xay.lon.keo), 'ngón thứ hai chạm xuống thì thôi kéo, chuyển sang phóng hình');
        await ch('touchEnd');
        await p.waitForTimeout(200);
        la((await khac(p)) === g0, 'ngắt giữa chừng không đặt bừa');
        await p.evaluate(() => trai.xay.lon.traCum());
        await p.waitForTimeout(150);
      } else la(false, 'không có món nào để thử hai ngón');
    }
    await p.click('#tay [data-v=cat]');
    await p.waitForTimeout(250);
    la((await khac(p)) !== g0, 'cất cả cụm vào khay');
    await chup('catcum');
    await p.click('[data-cu=lui]');
    await p.waitForTimeout(150);
    la((await khac(p)) === g0, 'hoàn tác lần cất');
    await p.keyboard.press('Escape');
    await p.waitForTimeout(150);
    la(await p.evaluate(() => trai.xay.on && !trai.xay.nhieu), 'Esc rời chọn nhiều, vẫn ở chế độ Xây');
    /* bố cục */
    await p.click('[data-mo=cuc]');
    await p.waitForTimeout(300);
    await soat(p, 'bố cục trống');
    await p.click('[data-cuc=luu][data-o="0"]');
    await p.waitForTimeout(120);
    await soat(p, 'chọn tên');
    await p.click('[data-cuc=ten][data-t="7"]');
    await p.waitForTimeout(200);
    await soat(p, 'bố cục đã lưu');
    await chup('bocuc');
    await p.evaluate(() => {
      const { S, xay } = trai;
      xay.lon.dong();
      const L = S.do.filter((o) => ['hoa', 'bon', 'da', 'rao', 'den'].includes(o.k)).slice(0, 12);
      xay.buoc(() => {
        for (const o of L) trai.R.removeItem(S, { do: S.do.indexOf(o) });
      });
      trai.R.addStock?.(S);
      xay.lon.mo('cuc');
    });
    await p.click('[data-cuc=ap][data-o="0"]');
    await p.waitForTimeout(300);
    await chup('baylai');
    const s2 = await p.evaluate(() => [document.querySelector('.ke')?.textContent, trai.xay.lich.lui.at(-1)?.ten]);
    la(/Đã bày lại theo Vườn hoa/.test(s2[0]) && /Vườn hoa/.test(s2[1]), `áp bố cục: ${s2}`);
    await p.click('[data-cuc=xoa][data-o="0"]');
    la((await p.textContent('[data-cuc=xoa][data-o="0"]')) === 'Xoá thật nhé?', 'xoá phải bấm hai lần');
    await p.click('[data-ngan=bo]');
    /* bộ đồ: đủ món thì sáng lên, có màu mới, bấm Sơn nhà là tới màu đó */
    await p.waitForTimeout(250);
    await soat(p, 'bộ đồ');
    await chup('bodo');
    await p.evaluate(() => {
      const { S, R, xay } = trai;
      S.xu = 90000;
      xay.lon.dong();
      window.diChuyen = null;
      const M = { trachieu: ['banan', 'ghe', 'bon', 'bon', 'den', 'den'] }.trachieu;
      S.co.banan = 1;
      let g = null;
      for (let i = -18; i < 14 && !g; i++)
        for (let j = -6; j < 8 && !g; j++) {
          let n = 0;
          for (let a = 0; a < 7; a++)
            for (let c = 0; c < 4; c++) n += R.canPut(S, 'da', { i: i + a, j: j + c, r: 0 }) ? 1 : 0;
          if (n === 28) g = [i, j];
        }
      window.gocThu = g;
      for (const k of M) {
        const at = R.choGan(S, k, g ?? [0, 4]);
        xay.lay(k, { ...at, r: 0 });
        xay.dat();
        xay.huy(true);
      }
      xay.ve();
    });
    await p.waitForTimeout(500);
    la(
      await p.evaluate(() => (trai.S.bo ?? []).includes('trachieu')),
      `đủ bộ trà chiều: ${await p.evaluate(() => JSON.stringify([trai.S.bo, window.gocThu]))}`,
    );
    await chup('dubo');
    await p.evaluate(() => trai.xay.lon.mo('bo'));
    await p.waitForTimeout(200);
    const coNut = await p.locator('[data-sonbo=trachieu]').count();
    la(coNut === 1, 'bộ đã đủ có nút Sơn nhà');
    await p.click('[data-sonbo=trachieu]');
    await p.waitForTimeout(600);
    la((await p.locator('#khay [data-ao="b-trachieu"]').count()) === 1, 'khung màu có màu của bộ');
    await chup('sonbo');
    await p.click('#khay [data-ao="b-trachieu"]');
    await p.waitForTimeout(300);
    await chup('sonbo2');
    await p.click('#xongXay');
    await p.waitForTimeout(300);
    await p.evaluate(() => {
      trai.xay.open();
      trai.xay.lon.mo('bo');
    });
    await p.waitForTimeout(250);
    const thieu = await p.evaluate(() => {
      const e = [...document.querySelectorAll('#khay [data-thieu]:not(.xong)')].find((q) =>
        ['rao', 'hoa', 'bon', 'cay', 'goc'].includes(q.dataset.thieu),
      );
      e?.click();
      return e?.dataset.thieu;
    });
    await p.waitForTimeout(300);
    la(
      thieu && (await p.evaluate(() => !!document.querySelector('#khay .sangMon'))),
      `bấm món thiếu ${thieu} thì tới đúng món trong khay`,
    );
    await p.evaluate(() => {
      trai.xay.lon.mo('bo');
      trai.xay.lon.toiMon('boncham');
    });
    await p.waitForTimeout(900);
    la(
      await p.evaluate(() => !!document.querySelector('#sheet .sangMon[data-mon="boncham"]')),
      'món chưa có thì tới đúng chỗ bán ở cửa hàng',
    );
    await chup('cuahang');
    await p.keyboard.press('Escape');
    await p.waitForTimeout(400);
    /* rời chế độ Xây thì sổ hoàn tác xoá */
    await p.evaluate(() => {
      trai.xay.open();
    });
    await p.waitForTimeout(200);
    la(await p.evaluate(() => trai.xay.lich.lui.length === 0), 'vào lại Xây thì sổ hoàn tác trống');
    await p.evaluate(() => trai.xay.xong());
    la(await p.evaluate(() => !document.body.classList.contains('khayrong') && !trai.xay.on), 'rời Xây sạch sẽ');
    await p.evaluate(() => trai.save?.());
    la(
      (await p.evaluate(() => JSON.parse(localStorage.getItem('hang-soc-ve-tay-v2')).cuc?.[0]?.t)) === 7 ||
        (await p.evaluate(() => trai.S.cuc[0].t)) === 7,
      'bố cục nằm trong bản lưu',
    );
  });
}
await b.close();
console.log(sai ? `${cach}: ${sai} chỗ sai` : `${cach}: đạt`);
process.exit(sai ? 1 : 0);
