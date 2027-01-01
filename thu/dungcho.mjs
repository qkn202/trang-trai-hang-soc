// node dungcho.mjs [nang|mua] : mở trại đã xong truyện, chạy nhanh 6 phút giờ trong trại kiểm chỗ đứng và số người đang
// bước; thêm phần mua: 60 giây trời mưa ở chương hai với ba đơn chờ, kiểm người có đơn không bị ẩn rồi cho tạnh và đếm
// người ra lại.
import { moTrinhDuyet, moGame } from './trinhduyet.mjs';

const viec = process.argv[2] ?? 'nang,mua';
const b = await moTrinhDuyet(),
  { page: p, loi, dong } = await moGame(b, { w: 1366, h: 768 }),
  hong = [];
await p.evaluate(async () => {
  const q = window.trai;
  await q.dangDu;
});

if (viec.includes('nang')) {
  await p.evaluate(() => {
    const q = window.trai,
      S = q.S,
      R = q.R;
    S.gap = true;
    S.story = R.STORY.length;
    S.stage = 5;
    S.mill = S.mo = true;
    S.phep.hoc = true;
    S.cap = 12;
    for (const k in S.kim) S.kim[k] = 0;
    S.weather = 'nang';
    S.t = 0.3;
    S.order = R.EXTRA[7];
    q.applyStage(false);
    q.bay();
  });

  const kq = await p.evaluate(() => {
    const q = window.trai,
      S = q.S,
      R = q.R,
      F = q.folk,
      nav = q.vuon.nav,
      SPOT = q.SPOT;
    const streamZ = (x) => -6.5 + Math.sin(x * 0.32) * 0.75 + x * 0.1;
    const viPham = Object.fromEntries(F.all.filter((x) => !x.khach).map((x) => [x.ten, 0])),
      chiTiet = [];
    let luot = 0,
      luotLoi = 0,
      tongLoi = 0,
      tongKiem = 0,
      buocTong = 0,
      buocNang = 0,
      luotNang = 0;

    const kiemVat = (x, z) => {
      const R0 = 0.55,
        tron = [
          ...(nav.da ?? []),
          [SPOT.nha.x - 3.4, SPOT.nha.z + 1.2, 0.42],
          [SPOT.nha.x + 5.2, SPOT.nha.z + 0.9, 0.45],
          [SPOT.nha.x + 4.5, SPOT.nha.z - 0.1, 0.55],
          [SPOT.cu.x, SPOT.cu.z, 0.13],
        ],
        hop = [],
        tan = [];
      if (S.stage >= 4)
        tron.push(
          [SPOT.nha.x - 1.89, SPOT.nha.z + 1.71, 0.34],
          [SPOT.nha.x + 1.575, SPOT.nha.z + 2.115, 0.34],
          [SPOT.nha.x + 6.03, SPOT.nha.z + 1.53, 0.06],
        );
      if (S.stage >= 1) hop.push([SPOT.nha.x + 4.1175, SPOT.nha.z + 1.575, 1.1025, 0.1, 1, 0]);
      if (S.stage >= 2) hop.push([SPOT.xe.x, SPOT.xe.z, 1.08, 0.48, Math.cos(0.75), Math.sin(0.75)]);
      const cz0 = streamZ(-1),
        c0 = Math.cos(0.06),
        s0 = Math.sin(0.06);
      for (const sx of [-0.7, 0.7])
        for (const sz of [-1.5, 1.5]) tron.push([-1 + sx * c0 + sz * s0, cz0 - sx * s0 + sz * c0, 0.2]);
      for (const [tx, tz, sz, , khu] of q.vuon.cayXa) {
        if ((khu && S.khu?.includes(khu)) || Math.abs(tx) > 16 || tz < -16) continue;
        tron.push([tx, tz, 0.28 * sz]);
        tan.push([tx, tz]);
      }
      for (const o of S.do) {
        const k = o.k,
          it = R.ITEMS[k];
        if (!it) continue;
        const [cx, cz] = R.center(it, o),
          a = -(o.r * Math.PI) / 2;
        if (k === 'hoa') tron.push([cx, cz, 0.4]);
        else if (k === 'bon') tron.push([cx, cz, 0.33]);
        else if (k === 'boncham') tron.push([cx, cz, 0.26]);
        else if (k === 'goc') tron.push([cx, cz, 0.53]);
        else if (k === 'cotco') tron.push([cx, cz, 0.48]);
        else if (k === 'cay') {
          tron.push([cx, cz, 0.32]);
          tan.push([cx, cz]);
        } else if (k === 'nhacay') {
          tron.push([cx, cz - 0.5, 0.45]);
          tan.push([cx, cz - 0.5]);
        } else if (k === 'conghoa') {
          const ca = Math.cos(a),
            sa = Math.sin(a);
          tron.push([cx - 0.78 * ca, cz + 0.78 * sa, 0.22], [cx + 0.78 * ca, cz - 0.78 * sa, 0.22]);
        } else if (k === 'lo') hop.push([cx - 0.17, cz + 0.1, 1.15, 0.7, Math.cos(-0.3), Math.sin(-0.3)]);
        else if (k === 'lofloo') hop.push([cx, cz, 0.88, 0.44, Math.cos(a), Math.sin(a)]);
        else if (k === 'xebi') {
          const b2 = 0.75 + a,
            cb = Math.cos(b2),
            sb = Math.sin(b2);
          hop.push([cx - 0.3 - 0.295 * cb, cz + 0.12 + 0.295 * sb, 1.01, 0.52, cb, sb]);
        }
      }
      for (const [i, j] of nav.rieng?.xe ?? [])
        hop.push([(i + 0.5) * 0.73, 0.29 + (j + 0.5) * 0.73, 0.365, 0.365, 1, 0]);
      for (const [ax, az, r] of tron)
        if (Math.hypot(x - ax, z - az) < R0 + r - 1e-3) return `vật(${ax.toFixed(1)},${az.toFixed(1)})`;
      for (const [cx, cz, hw, hd, ca, sa] of hop) {
        const dx = x - cx,
          dz = z - cz,
          u = Math.max(0, Math.abs(dx * ca - dz * sa) - hw),
          v = Math.max(0, Math.abs(dx * sa + dz * ca) - hd);
        if (Math.hypot(u, v) < R0 - 1e-3) return `khối(${cx.toFixed(1)},${cz.toFixed(1)})`;
      }
      const e = q.cam.matrixWorld.elements,
        fl = Math.hypot(e[8], e[10]) || 1,
        fx = -e[8] / fl,
        fz = -e[10] / fl;
      for (const [tx, tz] of tan) {
        const dx = x - tx,
          dz = z - tz;
        if (Math.hypot(dx, dz) < 0.9 - 1e-3 && dx * fx + dz * fz > 0) return `tán(${tx.toFixed(1)},${tz.toFixed(1)})`;
      }
      return null;
    };

    /* 6 phút = 360 giây giờ trong trại, mỗi 2 giây kiểm một lượt (180 lượt) */
    for (let n = 0; n < 180; n++) {
      q.step(60, 1 / 30);
      luot++;
      const hien = F.all.filter((u) => u.on && u.s.visible),
        dangBuoc = hien.filter((u) => !!u.way).length;
      buocTong += dangBuoc;
      if (q.sinh.dem <= 0.32 && S.weather === 'nang') {
        buocNang += dangBuoc;
        luotNang++;
      }
      if (F.canh?.()) continue;
      const dung = hien.filter((u) => !u.way);
      let coLoi = false;
      for (const u of dung) {
        tongKiem++;
        let lyDo = kiemVat(u.x, u.z);
        if (!lyDo) {
          const gan = dung.find(
            (w) => w !== u && !q.sinh.dangCap?.(u.ten, w.ten) && Math.hypot(u.x - w.x, u.z - w.z) < 1.0 - 1e-3,
          );
          if (gan) lyDo = `gần-${gan.ten}(${Math.hypot(u.x - gan.x, u.z - gan.z).toFixed(2)})`;
        }
        if (lyDo) {
          viPham[u.ten] = (viPham[u.ten] ?? 0) + 1;
          tongLoi++;
          coLoi = true;
          if (chiTiet.length < 12) chiTiet.push(`#${n + 1} ${u.ten}@${u.x.toFixed(2)},${u.z.toFixed(2)}:${lyDo}`);
        }
      }
      if (coLoi) luotLoi++;
    }
    return {
      viPham,
      chiTiet,
      luot,
      luotLoi,
      tongLoi,
      tongKiem,
      tbChung: buocTong / luot,
      tbNang: luotNang ? buocNang / luotNang : 0,
      luotNang,
    };
  });

  for (const [ten, n] of Object.entries(kq.viPham)) console.log(ten.padEnd(10), `vi phạm: ${n}`);
  console.log(
    `tổng lượt lỗi: ${kq.luotLoi}/${kq.luot} (${((kq.luotLoi / kq.luot) * 100).toFixed(2)}%), lượt người: ${kq.tongLoi}/${kq.tongKiem}`,
  );
  console.log(
    `trung bình đang bước: chung ${kq.tbChung.toFixed(2)}, ban ngày trời nắng ${kq.tbNang.toFixed(2)} (${kq.luotNang} lượt)`,
  );
  if (kq.chiTiet.length) console.log('chi tiết:', kq.chiTiet.join(' | '));
  if (kq.luotLoi > kq.luot * 0.01 || kq.tongLoi > kq.tongKiem * 0.01)
    hong.push(`vi phạm chỗ đứng quá 1%: ${kq.luotLoi}/${kq.luot} lượt (${kq.tongLoi}/${kq.tongKiem})`);
  if (!kq.luotNang || kq.tbNang < 1.8)
    hong.push(`số người đang bước ban ngày trời nắng dưới 1,8: ${kq.tbNang.toFixed(2)}`);
}

if (viec.includes('mua')) {
  const m = await p.evaluate(() => {
    const q = window.trai,
      S = q.S,
      R = q.R,
      F = q.folk;
    /* chương hai với ba đơn đang chờ, mở trại ngay lúc đang mưa rồi chạy 60 giây */
    S.gap = true;
    S.story = 12;
    S.stage = 5;
    S.mill = S.mo = true;
    S.phep.hoc = true;
    S.cap = 8;
    for (const k in S.kim) S.kim[k] = 0;
    S.nang = { ...S.nang, cu: 1 };
    S.order = R.STORY[12];
    S.cho = [{ ...R.EXTRA[7] }, { ...R.EXTRA[11] }, { ...R.EXTRA[13] }];
    S.bag.bi = 2;
    S.bag.dau = 2;
    S.weather = 'mua';
    S.t = 0.32;
    for (const u of F.all) u.sh = { k: 'nha', t: 5 };
    q.applyStage(false);
    q.bay();
    q.step(1, 1 / 30);

    const biAn = (u) => !u.s.visible || !!(u.sh?.k === 'mua' && u.sh.an);
    const chuDon = () => [...new Set([S.order, ...(S.cho ?? [])].filter(Boolean).map((o) => o.who ?? 'molly'))];
    const loiDon = [];
    for (const t of chuDon()) if (F.by[t]?.on && biAn(F.by[t])) loiDon.push(`mở-mưa:${t}`);

    /* chuyển từ nắng sang mưa rồi chạy trọn 60 giây trò chơi lúc mưa */
    S.weather = 'nang';
    q.applyStage(false);
    q.step(30, 1 / 30);
    S.weather = 'mua';
    let doiDonMoi = null,
      raTrong2s = true;
    for (let s = 1; s <= 60; s++) {
      S.t = 0.32;
      S.weather = 'mua';
      q.step(30, 1 / 30);
      for (const t of chuDon()) {
        if (t === doiDonMoi && s < 42) continue;
        if (F.by[t]?.on && biAn(F.by[t]) && loiDon.length < 12) loiDon.push(`${s}s:${t}`);
      }
      if (s === 40) {
        const an1 = F.all.find((u) => u.on && biAn(u) && !chuDon().includes(u.ten));
        if (an1) {
          doiDonMoi = an1.ten;
          S.cho[2] = { who: an1.ten, need: { lua: 4 }, xu: 120, say: 'Cho tớ xin ít lúa mì.' };
        }
      }
      if (s === 42 && doiDonMoi && biAn(F.by[doiDonMoi])) raTrong2s = false;
    }
    const dangAn = F.all.filter((u) => u.on && biAn(u)).map((u) => u.ten);
    /* tạnh mưa: đếm người ra lại trong 15 giây */
    S.weather = 'nang';
    for (let s = 1; s <= 15; s++) {
      S.t = 0.32;
      q.step(30, 1 / 30);
    }
    const daRa = dangAn.filter((t) => !biAn(F.by[t])),
      conAn = F.all.filter((u) => u.on && biAn(u)).map((u) => u.ten);
    return { don: chuDon(), loiDon, doiDonMoi, raTrong2s, truocTanh: dangAn.length, raLai: daRa.length, conAn };
  });
  console.log(
    `mưa chương hai 60s: chủ đơn [${m.don.join(', ')}], lỗi ẩn chủ đơn: ${m.loiDon.length}${m.doiDonMoi ? `, đơn mới (${m.doiDonMoi}) ra trong 2s: ${m.raTrong2s}` : ''}`,
  );
  console.log(`tạnh mưa 15s: đang ẩn ${m.truocTanh} -> ra lại ${m.raLai}/${m.truocTanh}, còn ẩn: ${m.conAn.length}`);
  if (m.loiDon.length) hong.push(`người có đơn bị ẩn lúc mưa: ${m.loiDon.join(', ')}`);
  if (!m.raTrong2s) hong.push(`người đang ẩn có đơn mới (${m.doiDonMoi}) không ra cửa trong 2 giây`);
  if (!m.truocTanh) hong.push('trời mưa không có ai vào nhà ẩn');
  if (m.raLai !== m.truocTanh || m.conAn.length)
    hong.push(`tạnh mưa 15s chưa ra đủ: ${m.raLai}/${m.truocTanh} (còn ẩn: ${m.conAn.join(', ')})`);
}

await dong();
await b.close();
hong.push(...loi);
console.log(hong.length ? 'HỎNG\n' + hong.join('\n') : 'sạch');
process.exit(hong.length ? 1 : 0);
