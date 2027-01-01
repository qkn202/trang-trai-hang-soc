// node thu/bep.mjs [choi|xuong|tau|khung|cham] [dt,pc] : chạn bếp, xưởng, quán, tàu và Sổ năm trên màn hình, bấm thật.
// Cần máy chủ thử đang chạy (DIA).
// choi: đi từ chặng 7 tới 14 bằng tay: xoay cối, nấu thử sai rồi đúng, góp món, xong chặng. xuong: đóng ba món rồi hết
// lượt, chạm đồ giỡn ngoài sân, chạm nhà kho. tau: quán, thùng quà, bé rồng, Sổ năm.
// khung: mọi bảng ở bốn khổ màn hình, không tràn, có ảnh ở thu/out/bep. cham: máy giảm chuyển động và bàn phím. Bỏ
// trống: chạy hết.
// Mỗi bước đổi trại được chụp trước và sau rồi đưa cho luật máy chủ (src/kiem.js), và không bước nào được đổi Sickle.
import { mkdirSync } from 'node:fs';
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import * as H from '../src/hogluat.js';
import * as P from '../src/bepluat.js';
import { rongO } from '../src/thula.js';
import { CUOI } from '../src/chuongbon.js';
import { kiem } from '../src/kiem.js';
import { moTrinhDuyet, moGame, boQua, dungMay, RA, song } from './trinhduyet.mjs';

const PHAN = process.argv[2] ? [process.argv[2]] : ['choi', 'xuong', 'tau', 'khung', 'cham'],
  KHUNG = (process.argv[3] ?? 'dt').split(','),
  CO = { dt: [390, 844], nho: [320, 568], ngang: [844, 390], pc: [1366, 768] },
  ANH = `${RA}bep/`,
  KHOA = 'hang-soc-ve-tay-v2';
mkdirSync(ANH, { recursive: true });
let sai = 0,
  soCap = 0,
  capDat = 0;
const t0 = Date.now(),
  ok = (ten, dk, them = '') => {
    if (!dk) {
      sai++;
      console.log('SAI', ten, typeof them === 'string' ? them : JSON.stringify(them));
    }
    return !!dk;
  };

/* ---- trại mẫu, đi tới chặng b bằng đúng luật ---- */
/** Lệch với lịch thật đúng một số tuần, để tuần của quán và của tàu không đổi khi dời ngày sang dạng máy chủ. */
const NGAY0 = 40 + ((R.ngayThat(Date.now()) - 40) % 7),
  LECH = R.ngayThat(Date.now()) - NGAY0;
const day = (s) => {
  for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = 200;
};
function mau() {
  const s = R.newGame(9);
  s.gap = true;
  s.kim.molly = 0;
  while (s.story < R.STORY.length) {
    const o = s.order;
    for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] += n;
    if (o.viec) s.viec = o.viec[1];
    R.deliver(s);
  }
  for (const k in s.kim) s.kim[k] = 0;
  Object.assign(s, { stage: 5, day: NGAY0, t: 0.3, weather: 'nang', next: 'nang', mo: true, cu: { cap: 40 } });
  s.cuoi = { b: 5, tu: NGAY0, gop: {}, ...(CUOI[5]?.viec ? { dau: R.soTay(s, CUOI[5].viec[0]) } : {}) };
  day(s);
  for (let q = 0; q < 200 && K.nhanCap(s); q++);
  return s;
}
function lamDu(s, k, n) {
  if (P.laNl(k)) {
    while (P.coBep(s, k) < n) {
      day(s);
      P.lamNl(s, k);
    }
    return;
  }
  while (P.coBep(s, k) < n) {
    for (const q of P.MON[k].nau) if (P.laNl(q)) lamDu(s, q, 1);
    day(s);
    if (P.biet(s, k)) P.nauMon(s, k);
    else if (!P.nauThu(s, P.MON[k].nau)?.xong) throw new Error(`nấu thử ${k} hỏng`);
  }
}
function toiChang(b) {
  const s = mau();
  H.moHog(s);
  for (let v; H.buoc5(s) < b; ) {
    for (const [g, n] of Object.entries(H.thieu5(s))) {
      if (P.laNl(g) || P.laMon(g)) lamDu(s, g, n);
      day(s);
      H.gop5(s, g);
    }
    if ((v = H.viec5(s))) {
      if (v.k === 'xep') while (H.xepThu(s));
      else
        for (let i = v.co; i < v.n; i++) {
          if (v.k === 'nau') {
            const m = P.dsBiet(s)[0];
            lamDu(s, m, P.coBep(s, m) + 1);
          } else if (v.k === 'dong') {
            if (!P.xuongCon(s)) s.day++;
            day(s);
            P.dongDo(s, P.DS_XUONG[i % 12]);
          } else if (v.k === 'nhuom') {
            day(s);
            P.lamNl(s, 'lennhuom');
          } else R.dem(s, v.k);
        }
    }
    while (H.thuCan5(s) && !H.thuCan5(s).du) {
      let gui = 0;
      for (const id of H.thuCho(s)) {
        for (const [g, n] of Object.entries(THUXIN(id))) if (P.laMon(g)) lamDu(s, g, n);
        day(s);
        if (H.guiThu(s, id)) gui++;
      }
      if (!gui) s.day++;
    }
    s.day += H.conNgay5(s);
    if (!H.xongChang5(s)) throw new Error(`kẹt ở chặng ${H.buoc5(s)}`);
  }
  day(s);
  for (let q = 0; q < 200 && K.nhanCap(s); q++);
  return s;
}
const THUXIN = (id) => H.THU.find((t) => t.id === id).xin;

/* ---- luật máy chủ ---- */
const luc = (ngay, gio) => ngay * 864e5 - 7 * 3.6e6 + gio * 3.6e6;
const chuyen = (json, gio) => {
  const s = JSON.parse(json),
    ngay = s.day + LECH;
  s.that = { ngay, lech: 0 };
  s.luc = luc(ngay, gio);
  for (const q of [s.cuoi, s.hog, s.hogthu]) if (q) q.tu += LECH;
  for (const k in s.hogthu?.gui) s.hogthu.gui[k] += LECH;
  if (s.hogthu?.m) s.hogthu.m = s.hogthu.m.map((v) => v + LECH);
  if (s.xuong) s.xuong.ngay += LECH;
  if (s.sv) {
    s.sv.ngay += LECH;
    for (const q of Object.values(s.sv.con)) if (q[1]) q[1] += LECH;
  }
  for (const q of [s.quan, s.tau]) if (q && q.tuan >= 0) q.tuan += LECH / 7;
  return s;
};
function soiCap(ten, a, b) {
  soCap++;
  /* theo giờ thật, kẻo chiều thứ Sáu lệch tuần Cúp */
  const g = Math.max(12, ((Date.now() + 7 * 3.6e6) % 864e5) / 3.6e6),
    t = chuyen(a, g - 2),
    s = chuyen(b, g),
    k = kiem(t, s, t.luc, s.luc);
  if (k.ok) capDat++;
  else ok(`máy chủ nhận bước "${ten}"`, false, k.loi.join(' '));
}

/* ---- trang ---- */
let br;
async function mo(vp, s, q = '?canh=0', them = {}) {
  const [w, h] = CO[vp],
    g = await moGame(br, { w, h, cham: vp !== 'pc', q, nap: JSON.stringify(s), ...them }),
    p = g.page;
  p.setDefaultTimeout(9000);
  p.on('response', (r) => {
    if (r.status() >= 400) g.loi.push(`${r.status()} ${r.url()}`);
  });
  const E = (f, x) => p.evaluate(f, x),
    cho = (f, x, ms = 9000) => p.waitForFunction(f, x, { timeout: ms }),
    la = (t, d, x) => ok(`${vp}: ${t}`, d, x),
    S = () => E(() => JSON.stringify(trai.S)),
    o = { p, loi: g.loi, vp, w, h, E, cho, la, S, dong: g.dong };
  o.bam = async (sel) => {
    const l = p.locator(sel).first();
    await (vp === 'pc' ? l.click() : l.tap());
    await p.waitForTimeout(120);
  };
  o.chup = (n) => p.screenshot({ path: `${ANH}${vp}-${n}.jpg`, type: 'jpeg', quality: 84 });
  o.buoc = async (ten, lam) => {
    await E(() => {
      trai.S.t = 0.3;
    });
    const a = await S();
    await lam();
    const b = await S();
    soiCap(ten, a, b);
    la(`"${ten}" không đổi Sickle`, JSON.parse(a).xu === JSON.parse(b).xu);
    const l = await E((k) => JSON.parse(localStorage.getItem(k)), KHOA),
      gon = (s) => JSON.stringify([s.bep, s.xuong, s.quan, s.tau, s.hog, s.bag]);
    la(`"${ten}" đã lưu`, gon(l) === gon(JSON.parse(b)), [gon(l).slice(0, 160), gon(JSON.parse(b)).slice(0, 160)]);
  };
  o.dongBang = () =>
    E(() => {
      const d = document.querySelector('#sheet');
      if (d.open) d.close();
    });
  o.mo = async (f, ...x) => {
    await E(([f, x]) => trai.hogBang[f](...x), [f, x]);
    await cho(() => document.querySelector('#sheet').open);
    await p.waitForTimeout(220);
  };
  o.gon = async (t) => {
    const r = await E(() => {
      const B = document.querySelector('#sheet'),
        k = B.getBoundingClientRect(),
        L = [...B.querySelectorAll('button,p,b,small,span,li,h2,svg,img')].filter((e) => {
          const q = e.getBoundingClientRect();
          return q.width && (q.right > k.right + 1 || q.left < k.left - 1);
        }),
        be = [...B.querySelectorAll('button:not(.x)')].filter((e) => {
          const q = e.getBoundingClientRect();
          return q.width && q.height < 27;
        }),
        hong = [...B.querySelectorAll('img')].filter((i) => i.complete && !i.naturalWidth && i.loading !== 'lazy');
      return [
        B.open,
        B.scrollWidth - B.clientWidth,
        L.slice(0, 3).map((e) => e.textContent.slice(0, 40)),
        be.map((e) => e.textContent.slice(0, 20)),
        hong.map((i) => i.src),
        /undefined|NaN|null|\[object/.test(B.innerText),
        /[—–]/.test(B.innerText),
      ];
    });
    la(
      `${t} vừa khung, đủ hình, chữ sạch`,
      r[0] && r[1] <= 1 && !r[2].length && !r[3].length && !r[4].length && !r[5] && !r[6],
      r,
    );
  };
  p.on('console', (m) => {
    if (m.type() === 'warning' && /chưa (mở|tải) được/.test(m.text())) g.loi.push(m.text().slice(0, 300));
  }); /* bảng hỏng chỉ hiện lời nhắc, không ném lỗi ra trang */
  o.ketThuc = async () => {
    la('không báo lỗi', !g.loi.length, g.loi.slice(0, 4));
    await g.dong();
  };
  return o;
}
/** Làm một mẻ nguyên liệu bằng tay thật: đè xuống rồi xoay hay kéo tới khi xong. Trả về số giây. */
async function tayThat(o, k, giuYen = false) {
  const { p, E, cho } = o;
  await cho((k) => document.querySelector(`[data-bepviec=${k}]`), k);
  await p.waitForTimeout(250);
  const b = await p.locator('.bepViec svg').boundingBox(),
    cx = b.x + b.width / 2,
    cy = b.y + b.height / 2,
    r = b.width * 0.24,
    tron = k === 'botmi' || k === 'mut',
    t = Date.now();
  let i = 0;
  await p.mouse.move(tron ? cx + r : cx, tron ? cy : cy - r);
  await p.mouse.down();
  while (Date.now() - t < 9000 && !(await E(() => !!document.querySelector('.bepDuoc')))) {
    if (!giuYen) {
      i++;
      if (tron) await p.mouse.move(cx + r * Math.cos(i * 0.35), cy + r * Math.sin(i * 0.35));
      else await p.mouse.move(cx, cy - r * Math.cos(i * 0.3));
    }
    if (i === 25) await o.chup(`tay-${k}`);
    await p.waitForTimeout(16);
  }
  const giay = (Date.now() - t) / 1000;
  await p.mouse.up();
  await cho(() => document.querySelector('.bepDuoc'));
  return giay;
}
/** Vào chạn làm cho đủ n phần món m. Nguyên liệu nào làm lần đầu thì làm bằng tay thật, sau đó dùng luật cho nhanh. */
async function nauUI(o, m, n, da) {
  const { E, la, bam, cho, p } = o;
  await o.mo('moBep', 'mon');
  for (let v = 0; v < 40; v++) {
    const s = JSON.parse(await o.S());
    if (P.coBep(s, m) >= n) return;
    const nl = P.MON[m].nau.filter((k) => P.laNl(k) && P.coBep(s, k) < 1)[0];
    if (nl && !da.has(nl)) {
      da.add(nl);
      await bam('[data-bepthe=nl]');
      await o.buoc(`làm ${nl}`, async () => {
        await bam(`[data-lam=${nl}]`);
        const g = await tayThat(o, nl);
        la(`${nl}: xoay hay kéo tay mất 4 tới 6 giây`, g > 3.8 && g < 6.5, g);
      });
      la(`${nl}: được hai phần`, P.coBep(JSON.parse(await o.S()), nl) === 2);
      await p.waitForTimeout(300);
      await o.chup(`duoc-${nl}`);
      await bam('[data-ve]');
      continue;
    }
    if (nl) {
      await E((k) => {
        for (const q in trai.S.bag) if (trai.R.coMon(trai.S, q)) trai.S.bag[q] = 200;
        trai.BEP.lamNl(trai.S, k);
        trai.BEP.lamNl(trai.S, k);
      }, nl);
      await o.mo('moBep', 'mon');
      continue;
    }
    if (P.biet(s, m)) {
      await o.buoc(`nấu ${m}`, () => bam(`[data-nau=${m}]`));
      continue;
    }
    /* trang nhòe: thử sai một lần rồi mới đúng */
    const dung = P.MON[m].nau,
      lac = P.BAN_THU.find((k) => !dung.includes(k) && !P.laNl(k) && R.coMon(s, k));
    la(
      `${m}: trang nhòe có hai câu gợi ý`,
      (await E(() => document.querySelectorAll('.trangNhoe .goiY').length)) === 2,
    );
    la(`${m}: chưa chọn thì chưa nấu được`, await E(() => document.querySelector('[data-thunau]').disabled));
    const truoc = await o.S();
    await bam(`[data-bo=${dung[0]}]`);
    await bam(`[data-bo=${lac}]`);
    await bam('[data-thunau]');
    la(
      `${m}: thử sai thì báo đúng 1 trên ${dung.length}`,
      (await E(() => document.querySelector('.hogBao').textContent)).includes(`Đúng 1 trên ${dung.length}`),
      await E(() => document.querySelector('.hogBao').textContent),
    );
    la(
      `${m}: thử sai không mất gì`,
      JSON.stringify(JSON.parse(truoc).bag) === JSON.stringify(JSON.parse(await o.S()).bag) &&
        P.coBep(JSON.parse(await o.S()), dung[0]) === P.coBep(s, dung[0]),
    );
    await o.chup(`thusai-${m}`);
    await bam(`[data-bo=${lac}]`);
    for (const k of dung.slice(1)) await bam(`[data-bo=${k}]`);
    await o.buoc(`nấu thử ${m}`, async () => {
      await bam('[data-thunau]');
      await cho(() => document.querySelector('.bepDuoc'));
    });
    await p.waitForTimeout(350);
    if (m === 'banhmut') await o.chup('timra');
    la(`${m}: vào sổ, có một phần`, P.biet(JSON.parse(await o.S()), m) && P.coBep(JSON.parse(await o.S()), m) >= 1);
    await bam('[data-ve]');
  }
  la(`nấu đủ ${n} ${m}`, false);
}

/** Từ chặng 7 tới 14. */
async function choi(vp) {
  const o = await mo(vp, toiChang(7)),
    { E, la, bam, p, cho } = o,
    da = new Set();
  try {
    for (let b = 7; b < 14; b++) {
      const c = H.CHANG5[b],
        ten = `chặng ${b + 1} (${c.id})`;
      await E(() => {
        for (const k in trai.S.bag) if (trai.R.coMon(trai.S, k)) trai.S.bag[k] = 200;
      });
      await o.mo('moQuan');
      la(
        `${ten}: đầu bảng ghi chặng ${b - 6} trên 7`,
        (await E(() => document.querySelector('#sheet .hogQuan small')?.textContent ?? '')).includes(
          `chặng ${b - 6} trên 7`,
        ),
      );
      await o.gon(ten);
      await o.chup(`chang-${b + 1}`);
      const mon = Object.entries(c.need).filter(([k]) => P.laMon(k));
      if (mon.length && b === 8) {
        const nut = p.locator(`[data-chi="${mon[0][0]}"],[data-bep="${mon[0][0]}"]`).first();
        la(`${ten}: thiếu món thì có lối vào bếp`, await nut.count());
        if (await nut.count()) {
          await nut.tap();
          await cho(() => document.querySelector('.bepDau'));
        }
      }
      for (const [m, n] of mon) await nauUI(o, m, n, da);
      const v = c.viec;
      if (v?.[0] === 'nau')
        for (let i = H.viec5(JSON.parse(await o.S())).co; i < v[1]; i++) {
          const s = JSON.parse(await o.S());
          await nauUI(o, 'banhmut', P.coBep(s, 'banhmut') + 1, da);
        }
      if (c.thu)
        await E((n) => {
          const { H5, BEP, R, S } = trai,
            day = () => {
              for (const k in S.bag) if (R.coMon(S, k)) S.bag[k] = 200;
            };
          for (let v = 0; v < 200 && H5.soThuGui(S) < n; v++) {
            let g = 0;
            for (const id of H5.thuCho(S)) {
              for (const [m, q] of Object.entries(H5.THU.find((t) => t.id === id).xin))
                while (BEP.laMon(m) && BEP.coBep(S, m) < q) {
                  for (const k of BEP.MON[m].nau)
                    if (BEP.laNl(k))
                      while (BEP.coBep(S, k) < 1) {
                        day();
                        BEP.lamNl(S, k);
                      }
                  day();
                  BEP.nauMon(S, m);
                }
              day();
              if (H5.guiThu(S, id)) g++;
            }
            if (!g) S.day++;
          }
        }, c.thu);
      await E(() => {
        for (const k in trai.S.bag) if (trai.R.coMon(trai.S, k)) trai.S.bag[k] = 200;
        trai.S.day += trai.H5.conNgay5(trai.S);
        trai.S.t = 0.3;
      });
      await o.mo('moQuan');
      for (const g of Object.keys(c.need)) await o.buoc(`góp ${g}`, () => bam(`[data-gop=${g}]`));
      await o.buoc(`xong ${ten}`, async () => {
        await bam('[data-xong]');
        await cho((b) => trai.H5.buoc5(trai.S) > b, b);
      });
      await p.waitForTimeout(900);
      await boQua(p);
      await cho(() => !trai.dang, null, 25000);
      await p.waitForTimeout(500);
      await E(() => {
        if (trai.G.pho?.o) return trai.G.pho.ve();
      });
      await cho(() => !trai.G.pho?.o, null, 25000);
      await o.dongBang();
    }
    const truoc = JSON.parse(await o.S());
    await p.reload();
    await cho('window.trai?.S', null, 25000);
    const sau = JSON.parse(await o.S());
    la(
      'tải lại trang: truyện, chạn và sổ công thức còn nguyên',
      JSON.stringify([truoc.hog, truoc.bep]) === JSON.stringify([sau.hog, sau.bep]),
      [truoc.hog, sau.hog],
    );
    await p.waitForTimeout(800);
    await o.mo('moBep', 'mon');
    la(
      'tải lại trang: bảy công thức hiện đủ',
      (await E(() => document.querySelectorAll('.bepMon').length)) === P.dsBiet(sau).length,
    );
    await o.chup('sau-tai-lai');
  } catch (e) {
    la('chơi từ chặng 7 tới 14 trọn vẹn', false, String(e.stack).slice(0, 700));
    await o.chup('zz-hong-choi').catch(() => 0);
  }
  await o.ketThuc();
}

/** Xưởng nhà kho và đồ giỡn ngoài sân. */
async function xuong(vp) {
  const s0 = toiChang(15);
  s0.day++;
  const o = await mo(vp, s0),
    { E, la, bam, p, cho } = o;
  try {
    await o.mo('moXuong');
    la('mười hai món', (await E(() => document.querySelectorAll('.xuongKe .theHang').length)) === 12);
    await o.gon('xưởng');
    const L = ['gx_ghe', 'gx_chong', 'gx_den'];
    for (const k of L) {
      const co = R.stock(JSON.parse(await o.S()), k);
      await o.buoc(`đóng ${k}`, () => bam(`[data-dong=${k}]`));
      la(`${k} vào khay`, R.stock(JSON.parse(await o.S()), k) === co + 1);
    }
    await o.chup('xuong-het');
    la(
      'đủ ba món thì hết lượt',
      await E(
        () =>
          [...document.querySelectorAll('[data-dong]')].every((b) => b.disabled) &&
          /Mai xưởng mở lại/.test(document.querySelector('.xuongCon').textContent),
      ),
    );
    await E(() => {
      trai.S.order.need = { lua: 190 };
      trai.S.day++;
    });
    await o.mo('moXuong');
    la(
      'hàng giữ cho đơn thì không lấy đi đóng',
      await E(
        () =>
          document.querySelector('[data-dong=gx_bunhin]').disabled &&
          /Đang giữ/.test(document.querySelector('[data-mon=gx_bunhin]').textContent),
      ),
    );
    await bam('[data-xay]');
    await p.waitForTimeout(500);
    la(
      'nút Mở khay Xây mở đúng khay',
      await E(() => !document.querySelector('#sheet').open && /Đèn đổi màu|gx_den/.test(document.body.innerHTML)),
    );
    await o.chup('khay');
    await E(() => trai.xay?.close?.());
    /* bày ra sân rồi chạm thật */
    await cho(() => !!trai.gion, null, 30000);
    for (const k of L) {
      await E((k) => {
        const S = trai.S;
        S.co[k] -= 1;
        const o = trai.R.datGan(S, k, [3, 14]);
        trai.bay();
        trai.view.film = null;
        window.O = o;
        const [x, z] = trai.R.center(trai.R.ITEMS[k], o);
        trai.view.zoom = 2.2;
        trai.view.pan.set(x - trai.view.t.x, 0, z - trai.view.t.z);
      }, k);
      await p.waitForTimeout(400);
      await dungMay(p);
      await o.dongBang();
      const [x, y] = await E((k) => {
        const [x, z] = trai.R.center(trai.R.ITEMS[k], window.O);
        return trai.toScreen(x, 0.4, z);
      }, k);
      await E(() => {
        window.CHAM = [];
        const g = trai.gion,
          f = Object.getPrototypeOf(g).cham;
        g.cham = function (o) {
          const r = f.call(this, o);
          window.CHAM.push([o?.k, r, this.ds.length]);
          return r;
        };
      });
      await (vp === 'pc' ? p.mouse.click(x, y) : p.touchscreen.tap(x, y));
      await p.waitForTimeout(260);
      const r = await E(() => window.CHAM);
      la(`chạm thật vào ${k} ngoài sân thì nó làm trò`, r.length === 1 && r[0][0] === k && r[0][1] === true, [r, x, y]);
      await o.chup(`cham-${k}`);
      la(`chạm ${k} không mở bảng nào`, !(await E(() => document.querySelector('#sheet').open)));
      await p.waitForTimeout(1800);
      la(`trò của ${k} tự hết`, (await E(() => trai.gion.ds.length)) === 0);
    }
    /* chạm nhà kho */
    await E(() => {
      trai.view.zoom = 1.3;
      trai.view.pan.set(0, 0, 0);
    });
    await p.waitForTimeout(400);
    await dungMay(p);
    const c = await E(() => {
      const { x, z } = trai.SPOT?.kho ?? {};
      return x === undefined ? null : trai.toScreen(x, 1.3, z + 0.8);
    });
    if (c) {
      await (vp === 'pc' ? p.mouse.click(...c) : p.touchscreen.tap(...c));
      await p.waitForTimeout(900);
      la('chạm nhà kho mở xưởng', await E(() => !!document.querySelector('#sheet[open] .xuongDau')), c);
    } else la('có SPOT.kho để thử', false);
  } catch (e) {
    la('xưởng chạy trọn', false, String(e.stack).slice(0, 700));
    await o.chup('zz-hong-xuong').catch(() => 0);
  }
  await o.ketThuc();
}

/** Quán, tàu, bé rồng, Sổ năm. */
async function tau(vp) {
  {
    const s = toiChang(16);
    lamDu(s, P.monQuan(s), 3);
    day(s);
    const o = await mo(vp, s),
      { E, la, bam, p, cho } = o;
    try {
      await E(() => document.querySelector('#trai').click());
      await cho(() => document.querySelector('#sheet [data-di^="bep:"]'), null, 9000).catch(() => 0);
      la(
        'Sổ trại có dòng chạn bếp và xưởng',
        await E(
          () =>
            !!document.querySelector('#sheet [data-di="bep:quan"].du') &&
            !!document.querySelector('#sheet [data-di="xuong:"]') &&
            !document.querySelector('#sheet [data-di="tau:"]'),
        ),
        await E(() => document.querySelector('#sheet').innerText.slice(0, 500)),
      );
      await o.chup('so-nay');
      await bam('[data-di="bep:quan"]');
      await cho(() => document.querySelector('[data-gui]'));
      await o.gon('quán đủ món');
      await o.chup('quan-du');
      await o.buoc('gửi quán', () => bam('[data-gui]'));
      await cho(() => document.querySelector('.bepDuoc'));
      await p.waitForTimeout(300);
      await o.gon('quà của quán');
      await o.chup('quan-qua');
      la('tuần đầu được hai bụi hoa', /2 bụi hoa/.test(await E(() => document.querySelector('#sheet').innerText)));
      await bam('[data-ve]');
      la(
        'gửi rồi thì tuần này nghỉ',
        await E(
          () =>
            !document.querySelector('[data-gui]') &&
            /mới nhờ món khác/.test(document.querySelector('#sheet').innerText),
        ),
      );
    } catch (e) {
      la('quán chạy trọn', false, String(e.stack).slice(0, 600));
      await o.chup('zz-hong-quan').catch(() => 0);
    }
    await o.ketThuc();
  }
  {
    const o = await mo(vp, toiChang(38)),
      { E, la, bam, p, cho } = o;
    try {
      await o.mo('moQuan');
      la('có nút thùng quà với chấm đỏ', await E(() => !!document.querySelector('.hogNoiDi [data-tau] .chamDo')));
      await bam('.hogNoiDi [data-tau]');
      await p.waitForTimeout(300);
      await o.gon('nhà ga');
      await o.buoc('mở thùng', () => bam('#sheet .go.wide'));
      await p.waitForTimeout(400);
      await o.gon('quà của tàu');
      await o.chup('tau-qua');
      await o.mo('moTau');
      la(
        'mở rồi thì đợi tuần sau',
        await E(() => !trai.BEP.thungCho(trai.S) && !document.querySelector('#sheet .go.wide:not(:disabled)')),
      );
      await o.chup('tau-cho');
      const n = await E(() => JSON.stringify(trai.S.tau));
      await p.reload();
      await cho('window.trai?.S', null, 25000);
      la(
        'tải lại: thùng không mở được lần nữa',
        (await E(() => JSON.stringify(trai.S.tau))) === n && !(await E(() => trai.BEP.thungCho(trai.S))),
      );
    } catch (e) {
      la('tàu chạy trọn', false, String(e.stack).slice(0, 600));
      await o.chup('zz-hong-tau').catch(() => 0);
    }
    await o.ketThuc();
  }
  /* bé rồng: ở trại, ở Lều Hét, ở Romania */
  for (const [b, noi] of [
    [22, 'trai'],
    [24, 'leu'],
    [28, 'xa'],
    [28, 'ghe'],
  ]) {
    const s = toiChang(b);
    s.sv = { ngay: s.day - 1, con: { rong: [1, s.day - 9, 1] } };
    if (noi === 'ghe') for (let i = 0; i < 9 && rongO(s) !== 'trai'; i++) s.day++;
    else if (noi === 'xa') for (let i = 0; i < 9 && rongO(s) !== 'xa'; i++) s.day++;
    const o = await mo(vp, s),
      { E, la, p, cho, bam } = o;
    try {
      await cho(() => !!trai.thuLa, null, 25000).catch(() => 0);
      await p.waitForTimeout(1800);
      la(`rồng (${noi}): đang ở đúng nơi`, rongO(s) === (noi === 'ghe' ? 'trai' : noi), rongO(s));
      la(
        `rồng (${noi}): ${noi === 'trai' || noi === 'ghe' ? 'có' : 'không'} trong sân`,
        (await E(() => !!trai.thuLa?.con.rong?.s.visible)) === (noi === 'trai' || noi === 'ghe'),
        await E(() => [!!trai.thuLa, Object.keys(trai.thuLa?.con ?? {})]),
      );
      await o.mo('moRong');
      await o.gon(`thẻ rồng ${noi}`);
      await o.chup(`rong-${noi}`);
      const nut = await E(() => !!document.querySelector('#sheet .go'));
      la(`rồng (${noi}): ${noi === 'xa' ? 'không' : 'có'} nút cho ăn`, nut === (noi !== 'xa'));
      if (nut) {
        const c = await E(() => trai.S.dem?.rong ?? 0);
        await o.buoc(`cho rồng ăn (${noi})`, () => bam('#sheet .go'));
        la(`rồng (${noi}): đếm một lần cho ăn`, (await E(() => trai.S.dem?.rong ?? 0)) === c + 1);
      }
    } catch (e) {
      la(`rồng ${noi} chạy trọn`, false, String(e.stack).slice(0, 500));
    }
    await o.ketThuc();
  }
}

/** Mọi bảng ở bốn khổ. */
async function khung() {
  const s42 = toiChang(42),
    s12 = toiChang(13);
  await song(['nho', 'dt', 'ngang', 'pc'], 2, async (vp) => {
    {
      const o = await mo(vp, s42),
        { E, la, p } = o;
      try {
        for (const [ten, f, ...x] of [
          ['quan42', 'moQuan'],
          ['nl', 'moBep', 'nl'],
          ['mon', 'moBep', 'mon'],
          ['quan', 'moBep', 'quan'],
          ['xuong', 'moXuong'],
          ['tau', 'moTau'],
          ['nam', 'moNam'],
          ['tem', 'moBuuCuc', 'tem'],
          ['camon', 'moBuuCuc', 'camon'],
          ['toi', 'moBuuCuc', 'toi'],
        ]) {
          await o.mo(f, ...x);
          await o.gon(ten);
          await o.chup(`k-${ten}`);
          await E(() => {
            document.querySelector('#sheet').scrollTop = 9999;
          });
          await p.waitForTimeout(120);
          await o.chup(`k-${ten}-cuoi`);
        }
        await o.mo('moBep', 'nl');
        for (const k of P.DS_NL) {
          await E((k) => {
            trai.S.bag.lua = trai.S.bag.tao = trai.S.bag.man = trai.S.bag.sua = trai.S.bag.ken = 200;
            void trai.hogBang.moBep(k);
          }, k);
          await p.waitForTimeout(250);
          await o.bam(`[data-lam=${k}]`);
          await p.waitForTimeout(200);
          await o.gon(`việc ${k}`);
          la(
            `việc ${k}: thấy trọn hình không phải cuộn`,
            await E(() => {
              const q = document.querySelector('.bepViec svg').getBoundingClientRect();
              return q.top >= 0 && q.bottom <= innerHeight;
            }),
          );
          await o.chup(`k-viec-${k}`);
        }
        await E(() => {
          document.querySelector('#sheet').close();
          trai.xemKim();
        });
        await p.waitForTimeout(500);
        la(
          'đồng hồ có chữ Ở làng',
          await E(() => getComputedStyle(document.querySelector('.oLang[x], text.oLang')).display !== 'none'),
        );
        await o.chup('k-dongho');
      } catch (e) {
        la('các bảng', false, String(e.stack).slice(0, 500));
      }
      await o.ketThuc();
    }
    {
      const o = await mo(vp, s12),
        { la } = o;
      try {
        await o.mo('moBep', 'mon');
        await o.gon('sổ công thức có trang nhòe');
        await o.chup('k-nhoe');
      } catch (e) {
        la('trang nhòe', false, String(e.stack).slice(0, 500));
      }
      await o.ketThuc();
    }
  });
}

/** Bàn phím, giữ yên tay, máy giảm chuyển động; trại chưa mở truyện thì chưa có gì; tệp bếp và xưởng tải lười. */
async function cham() {
  {
    const o = await mo('dt', toiChang(9)),
      { E, la, p, cho, bam } = o;
    try {
      const tai = () =>
        E(() =>
          performance
            .getEntriesByType('resource')
            .map((r) => r.name)
            .filter((n) => /bepbang|xuongbang|assets\/bep\//.test(n)),
        );
      await p.waitForTimeout(1500);
      la('chưa mở bếp thì chưa tải bảng bếp', !(await tai()).length, await tai());
      await o.mo('moXuong');
      la(
        'xưởng chưa tới thì nói chưa',
        /thêm một đoạn nữa/.test(await E(() => document.querySelector('#sheet').innerText)),
      );
      await o.chup('xuong-chua');
      await o.mo('moBep', 'botmi');
      await o.buoc('giữ yên', async () => {
        await bam('[data-lam=botmi]');
        const g = await tayThat(o, 'botmi', true);
        la('giữ yên tay cũng xong trong 4 tới 7 giây', g > 4 && g < 7, g);
      });
      await o.mo('moBep', 'mut');
      await o.buoc('bàn phím', async () => {
        await bam('[data-lam=mut]');
        await cho(() => document.querySelector('.bepViec'));
        await p.waitForTimeout(150);
        la('ô việc tay nhận bàn phím ngay', await E(() => document.activeElement?.classList.contains('bepViec')));
        for (let i = 0; i < 14 && !(await E(() => !!document.querySelector('.bepDuoc'))); i++) {
          await p.keyboard.press(i % 2 ? 'ArrowRight' : 'Space');
          await p.waitForTimeout(290);
        }
        await cho(() => document.querySelector('.bepDuoc'));
      });
      await o.mo('moBep', 'botmi');
      const a = await o.S();
      await bam('[data-lam=botmi]');
      await p.waitForTimeout(200);
      const b = await p.locator('.bepViec svg').boundingBox();
      await p.mouse.move(b.x + b.width / 2, b.y + 30);
      await p.mouse.down();
      await p.waitForTimeout(700);
      await o.dongBang();
      await p.mouse.up();
      await p.waitForTimeout(6000);
      la(
        'đóng bảng giữa chừng thì không mất và không được gì',
        JSON.stringify(JSON.parse(a).bep) === JSON.stringify(JSON.parse(await o.S()).bep),
      );
    } catch (e) {
      la('bàn phím chạy trọn', false, String(e.stack).slice(0, 600));
      await o.chup('zz-hong-phim').catch(() => 0);
    }
    await o.ketThuc();
  }
  {
    const o = await mo('dt', toiChang(9)),
      { E, la, p, bam, cho } = o;
    try {
      await p.emulateMedia({ reducedMotion: 'reduce' });
      await p.reload();
      await cho('window.trai?.S', null, 25000);
      await p.waitForTimeout(1500);
      await o.mo('moBep', 'botmi');
      await bam('[data-lam=botmi]');
      await p.waitForTimeout(250);
      la(
        'giảm chuyển động: chỉ dẫn là chạm ba lần',
        /ba lần/.test(await E(() => document.querySelector('.bepViec [role=status]').textContent)),
        await E(() => document.querySelector('.bepViec [role=status]').textContent),
      );
      for (let i = 0; i < 3; i++) await bam('.bepViec svg');
      await cho(() => document.querySelector('.bepDuoc'));
      la('giảm chuyển động: ba lần chạm là xong', true);
    } catch (e) {
      la('giảm chuyển động chạy trọn', false, String(e.stack).slice(0, 600));
    }
    await o.ketThuc();
  }
}

br = await moTrinhDuyet();
for (const vp of KHUNG) {
  if (PHAN.includes('choi')) await choi(vp);
  if (PHAN.includes('xuong')) await xuong(vp);
  if (PHAN.includes('tau')) await tau(vp);
}
if (PHAN.includes('khung')) await khung();
if (PHAN.includes('cham')) await cham();
await br.close();
console.log(
  `${sai ? `HỎNG ${sai} chỗ` : 'đạt hết'}; máy chủ nhận ${capDat}/${soCap} bước; ${((Date.now() - t0) / 1000).toFixed(0)} giây`,
);
process.exit(sai ? 1 : 0);
