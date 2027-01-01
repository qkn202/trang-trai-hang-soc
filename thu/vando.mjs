// node vando.mjs : chơi dở cả mười một trò, đóng trang, mở lại chơi tiếp; ván dở mất đi khi thắng. Kèm kiểm mẹo của
// Percy trên cả 150 bàn.
import { DIA, RA, moTrinhDuyet, moGame, song } from './trinhduyet.mjs';
import { TRO } from '../src/luattro.js';
const b = await moTrinhDuyet(),
  loi = [];
const DI = {
  sudoku: [
    async (f) => {
      for (let n = 0; n < 6; n++)
        await f.evaluate(() => {
          const s = soHoc.s,
            i = s.o.findIndex((d) => !d);
          s.chon = i;
          soHoc.viet(s.G[i]);
        });
    },
    'soHoc.s.o.join("") + soHoc.s.diem',
    async (f) =>
      f.evaluate(() => {
        for (let i = 0; i < 81; i++)
          if (!soHoc.s.o[i]) {
            soHoc.s.chon = i;
            soHoc.viet(soHoc.s.G[i]);
          }
      }),
  ],
  magic_coloring: [
    async (f) => {
      await f.waitForFunction('kinhMau.s');
      for (let n = 0; n < 7; n++)
        await f.evaluate(() => {
          const s = kinhMau.s,
            i = kinhMau.moDuoc(s.chon)[0];
          kinhMau.gan(i, s.tim[i][0], s.tim[i][1]);
        });
    },
    'kinhMau.s && kinhMau.s.to.join("") + kinhMau.s.diem',
    async (f) =>
      f.evaluate(() => {
        while (kinhMau.s.con) {
          const s = kinhMau.s,
            i = kinhMau.moDuoc(s.chon)[0];
          kinhMau.gan(i, s.tim[i][0], s.tim[i][1]);
        }
      }),
  ],
  blocks: [
    async (f) => {
      for (let n = 0; n < 3; n++) {
        await f.evaluate(() => {
          const d = sinhVat.doi();
          sinhVat.bam(d[0]);
          sinhVat.bam(d[1]);
        });
        await f.waitForTimeout(500);
      }
      await f.waitForTimeout(500);
    },
    'sinhVat.s.b.map((v) => (v ? v.k : "-")).join(",") + sinhVat.s.diem',
    async (f) => {
      for (let n = 0; n < 99 && (await f.evaluate('sinhVat.s.con')); n++) {
        await f.evaluate(() => {
          const d = sinhVat.doi();
          if (d) {
            sinhVat.bam(d[0]);
            sinhVat.bam(d[1]);
          }
        });
        await f.waitForTimeout(260);
      }
    },
  ],
  spot_diff: [
    async (f) => {
      await f.waitForFunction('soiTranh.s');
      await f.evaluate(() => {
        const g = soiTranh;
        g.cham(0, 3, 3);
        for (let n = 0; n < 3; n++) {
          const o = g.con()[0].o[0];
          g.cham(0, (o[0] + o[2]) / 2, (o[1] + o[3]) / 2);
        }
      });
    },
    'soiTranh.s && soiTranh.s.k + soiTranh.s.ch.map((c) => +c.thay).join("") + soiTranh.s.diem + "/" + soiTranh.s.sai',
    async (f) =>
      f.evaluate(() => {
        const g = soiTranh;
        while (g.con().length && !g.s.xong) {
          const o = g.con()[0].o[0];
          g.cham(0, (o[0] + o[2]) / 2, (o[1] + o[3]) / 2);
        }
      }),
  ],
  block_blast: [
    async (f) => {
      for (let n = 0; n < 4; n++) {
        await f.evaluate(() => {
          const { state: s, dat, duoc } = khamNgoc,
            cho = (p) => {
              const ra = [];
              for (let r = 0; r < 8; r++)
                for (let c = 0; c < 8; c++) if (duoc(p, r, c)) ra.push(p.cells.map(([a, z]) => (r + a) * 8 + c + z));
              return ra;
            },
            K = s.tray.map((p) => (p ? cho(p) : null));
          /* chọn chỗ chừa nhiều đường nhất cho hai khối còn lại, đặt bừa thì một phần tư số lần thua trước khi kịp
             đóng trang */
          let hay = null;
          for (let i = 0; i < 3; i++)
            if (K[i])
              for (let r = 0; r < 8; r++)
                for (let c = 0; c < 8; c++)
                  if (duoc(s.tray[i], r, c)) {
                    const o = new Set(s.tray[i].cells.map(([a, z]) => (r + a) * 8 + c + z)),
                      con = Math.min(
                        99,
                        ...K.map((k, j) => (k && j !== i ? k.filter((q) => !q.some((x) => o.has(x))).length : 99)),
                      );
                    if (!hay || con > hay[0]) hay = [con, i, r, c];
                  }
          if (hay) dat(hay[1], hay[2], hay[3]);
        });
        await f.waitForTimeout(120);
      }
    },
    'khamNgoc.state.grid.flat().map((c) => (c ? c.colorIdx + (c.gemId ?? "") + (c.special ?? "") + (c.vine ? "v" : "") + (c.hp > 1 ? 2 : "") : "-")).join("") + khamNgoc.state.tray.map((p) => (p ? p.id + p.colorIdx + p.gemId + p.specialCellIdx : "_")).join() + khamNgoc.state.score + "/" + khamNgoc.state.luotLeft + khamNgoc.state.gemGoals.map((g) => g.cleared).join()',
    async (f) =>
      f.evaluate(() => {
        const { state: s, dat, duoc } = khamNgoc;
        s.gemGoals.forEach((g) => {
          g.cleared = g.target;
        });
        s.score = 9e4;
        s.stageGoalScore = 1;
        for (let i = 0; i < 3; i++)
          for (let r = 0; r < 8; r++)
            for (let c = 0; c < 8; c++) if (s.tray[i] && duoc(s.tray[i], r, c)) return dat(i, r, c);
      }),
  ],
  screw_jam: [
    async (f) => {
      for (let n = 0; n < 5; n++) {
        await f.evaluate(() => {
          const { state: s, go, duoc } = goAn,
            mau = s.activeBoxes.filter(Boolean).map((b) => b.colorIdx),
            ds = s.screws.filter((q) => duoc(q));
          go(ds.find((q) => mau.includes(q.colorIdx)) ?? ds[0]);
        });
        await f.waitForTimeout(900);
      }
      await f.waitForTimeout(1500);
    },
    'goAn.state.screws.map((s) => (s.inBuffer ? "b" : s.removed ? "r" : s.colorIdx) + (s.iceCount > 0 ? "*" + s.iceCount : "")).join("") + goAn.state.activeBoxes.map((b) => (b ? b.colorIdx + ":" + b.count : "-")).join() + goAn.state.score + "/" + goAn.state.buffer.length + goAn.state.plates.map((p) => (p.fallen || p.falling ? "x" : p.pivotScrewId ? "t" : "0")).join("")',
    async (f) => {
      await f.evaluate(() => {
        const s = goAn.state;
        s.boxesCompleted = s.cfg.numBoxes;
        const { go, duoc } = goAn,
          mau = s.activeBoxes.filter(Boolean).map((b) => b.colorIdx),
          ds = s.screws.filter((q) => duoc(q));
        go(ds.find((q) => mau.includes(q.colorIdx)) ?? ds[0]);
      });
    },
  ],
  hogwarts_conquest: [
    async (f) => {
      await f.waitForTimeout(600);
      await f.evaluate(() => {
        const g = __HC_DEBUG__,
          s = g.getState(),
          nha = s.towers.find((t) => t.owner === s.playerFaction),
          gan = s.towers
            .filter((t) => t !== nha)
            .sort((a, b) => Math.hypot(a.x - nha.x, a.y - nha.y) - Math.hypot(b.x - nha.x, b.y - nha.y))[0];
        g.addLane(nha.id, gan.id);
      });
      await f.waitForTimeout(3500);
      await f.evaluate(() => {
        __HC_DEBUG__.getState().paused = true;
      });
    },
    '((s) => s.towers.map((t) => t.owner[0] + Math.round(t.troops)).join() + "|" + s.lanes.map((l) => l.fromId + ">" + l.toId).join() + "|" + s.troops.length + "|" + Math.round(s.elapsed * 10) + s.paused)(__HC_DEBUG__.getState())',
    async (f) =>
      f.evaluate(() => {
        const g = __HC_DEBUG__,
          s = g.getState();
        s.paused = false;
        s.towers.forEach((t) => {
          t.owner = s.playerFaction;
        });
        s.troops.length = 0;
        s.lanes.length = 0;
      }),
  ],
  pvz: [
    async (f) => {
      await f.click('#vao');
      await f.evaluate(() => {
        const { T, cfg } = vuonThu;
        T.nang = 2000;
        T.trong('buom', cfg.lan[0], 7);
        T.trong('xuctu', cfg.lan[1], 6);
        T.trong('bay', cfg.lan[2], 4);
      });
      await f.waitForTimeout(3300);
      await f.evaluate(() => vuonThu.kit.isSoundOn());
    },
    '((T) => T.o.flat().map((p) => (p ? p.k[0] + (p.sao ?? "") : "-")).join("") + T.the.join() + T.dot + T.bu.join("") + T.lun.length)(vuonThu.T)',
    async (f) => {
      await f.click('#vao');
      await f.evaluate(() => {
        const T = vuonThu.T;
        T.dot = vuonThu.cfg.dot.length - 1;
        T.hang = [];
        T.lun = [];
      });
    },
  ],
  goods_sort: [
    async (f) => {
      for (let n = 0; n < 5; n++) {
        await f.evaluate(() => {
          const q = xepKe;
          q.di(...q.X.nghi(q.s));
        });
        await f.waitForTimeout(320);
      }
    },
    'xepKe.goiVan()',
    async (f) => {
      const di = await f.evaluate(() => {
        const { X, s } = xepKe;
        s.luot += 60;
        for (let n = 0; n < 200; n++) {
          const b = X.sao(s),
            L = [];
          while (b.con && L.length < 90) {
            const d = X.nghi(b, Math.random, n ? 1.2 : 0);
            if (!d || !X.dat(b, ...d)) break;
            L.push(d);
          }
          if (!b.con) return L;
        }
        return [];
      });
      for (const d of di) {
        await f.evaluate((d) => xepKe.di(...d), d);
        await f.waitForTimeout(60);
      }
    },
  ],
  minesweeper: [
    async (f) => {
      await f.waitForFunction('doMin.s');
      await f.evaluate(() => {
        const { D, cham, cam } = doMin;
        cham(doMin.s.tuong.findIndex((v, i) => !v && doMin.s.ke[i].length > 6));
        for (let n = 0; n < 4; n++) {
          const s = doMin.s,
            q = D.suy(
              s,
              s.go.map((v, i) => (v || (s.co[i] && s.bom[i]) ? 1 : 0)),
            );
          if (q?.bom.length) cam(q.bom[0]);
          if (q?.an.length && D.con(s) > 6) cham(q.an[0]);
        }
      });
    },
    'doMin.s?.bom && doMin.goiVan()',
    async (f) =>
      f.evaluate(() => {
        const { cham, cam } = doMin;
        for (let i = 0; i < doMin.s.bom.length; i++) {
          const s = doMin.s;
          if (s.bom[i] || s.mo[i] || s.tuong[i]) continue;
          if (s.co[i]) cam(i);
          cham(i);
        }
      }),
  ],
  fish_shooter: [
    async (f) => {
      await f.waitForFunction('banCa.s');
      for (
        let n = 0;
        n < 160 && (n < 12 || !(await f.evaluate(() => Object.values(banCa.s.bat).reduce((x, v) => x + v, 0) > 1)));
        n++
      ) {
        await f.evaluate(() => {
          const { s } = banCa,
            c = s.ca.filter((q) => q.x > 20 && q.x < s.w - 20).sort((a, b) => a.mau - b.mau)[0];
          if (n0() && c) {
            banCa.batDau();
            const cu = banCa.khoa;
            if (!s.ca.includes(cu))
              banCa.ngam(c.x, c.y, true, c); /* chạm vào con nào thì lưới bám con đó, như ngón tay thật */
          } else banCa.ngam(s.w / 2, 100, false);
          function n0() {
            return Object.values(s.bat).reduce((a, v) => a + v, 0) < 2;
          }
        });
        await f.waitForTimeout(60);
      }
      await f.evaluate(() => banCa.ngam(banCa.s.w / 2, 100, false));
      await f.waitForTimeout(3200);
    },
    'banCa.s && Object.keys(banCa.s.bat).length ? JSON.stringify([banCa.s.bat, banCa.s.diem, banCa.s.ban, banCa.s.goi]) : ""',
    async (f) =>
      f.evaluate(() => {
        const { s } = banCa;
        for (const [k, n] of s.p.can) s.bat[k] = n;
        s.dai = 99;
        s.vo = 99;
        banCa.batDau();
      }),
  ],
};
const CHI = process.argv.slice(2).filter((k) => DI[k]); /* node vando.mjs block_blast pvz : chỉ mấy trò đó */
await song(CHI.length ? CHI : Object.keys(DI), 4, async (id) => {
  const T = TRO[id],
    g = await moGame(b, { q: '?canh=0' }),
    p = g.page,
    [choi, xem, het] = DI[id];
  p.setDefaultTimeout(12000);
  const vao = async (chu) => {
    await p.evaluate((id) => trai.tro.moi(id), id);
    const n = (await p.textContent('#sheet .go')).trim();
    if (n !== chu) loi.push(`${T.ten}: nút ghi "${n}", cần "${chu}"`);
    await p.waitForTimeout(200);
    await p.click('#sheet .go');
    await p.waitForSelector('#tro.xong');
    await p.waitForTimeout(1300);
    return p.frames().find((x) => x.url().includes(`tro/${T.tep}`));
  };
  try {
    await p.evaluate((id) => {
      const s = trai.S;
      s.gap = true;
      s.mo = true;
      for (const k in s.kim) s.kim[k] = 0;
      s.story = 16;
      s.cuoi ??= { b: 1, tu: 1, gop: {} };
      s.tro = { rec: { [id]: { xong: 13, diem: 0, chuoi: 1 } }, ngay: 0, qua: 0, moi: false, ky: [] };
      trai.applyStage?.(false);
    }, id);
    let f = await vao('Vào chơi');
    await choi(f);
    await p.waitForTimeout(700);
    const truoc = await f.evaluate(xem);
    await p.screenshot({ path: `${RA}vando-${T.tep}-1.png` });
    await p.click('#tro [data-k=ve]');
    await p.waitForTimeout(600);
    await p.evaluate(() => trai.save?.());
    await p.reload();
    await p.waitForFunction("window.trai?.S && document.querySelector('#boot').classList.contains('gone')");
    await p.waitForTimeout(300);
    const luu = await p.evaluate((id) => trai.S.tro?.rec?.[id]?.do, id);
    if (!luu) throw Error('tải lại trang thì mất ván dở');
    f = await vao('Chơi tiếp ván dở màn 14');
    await f.waitForFunction(xem);
    const sau = await f.evaluate(xem);
    if (truoc !== sau) loi.push(`${T.ten}: bàn mở lại khác bàn cũ\n${truoc}\n${sau}`);
    await p.screenshot({ path: `${RA}vando-${T.tep}-2.png` });
    await het(f);
    await p.waitForFunction((id) => trai.S.tro.rec[id].xong === 14 && !trai.S.tro.rec[id].do, id, { timeout: 30000 });
    console.log(T.ten, 'giữ và chơi tiếp được,', JSON.stringify(luu).length, 'ký tự', g.loi.length ? g.loi : '');
    loi.push(...g.loi);
  } catch (e) {
    loi.push(`${T.ten}: ${String(e).split('\n')[0]}`);
  }
  await g.dong();
});
if (!CHI.length) {
  // mẹo: hỏi tới khi đầy bàn, mọi điều Percy suy ra phải đúng lời giải
  const p = await b.newPage();
  await p.goto(`${DIA.replace('index.html', '')}tro/so-hoc.html?stage=150`);
  await p.waitForFunction('window.soHoc?.s');
  const r = await p.evaluate(() => {
    const d = { meo: 0, thu: 0, sai: [], chu: new Set() };
    for (let m = 1; m <= 150; m++) {
      soHoc.kit.go(m);
      const s = soHoc.s;
      for (let n = 0; n < 81 && s.o.includes(0); n++) {
        const q = soHoc.meo();
        if (q) {
          if (s.G[q[0]] !== q[3]) d.sai.push([m, ...q]);
        }
        s.hoi = 9;
        soHoc.hoi();
        const c = document.querySelector('#cau').textContent;
        if (/nên chỗ khác/.test(c)) {
          d.meo += 1;
          if (d.chu.size < 4) d.chu.add(c);
        }
        if (/thử nhiều bước/.test(c)) d.thu += 1;
        s.o[s.chi] = s.G[s.chi];
      }
    }
    return { ...d, chu: [...d.chu] };
  });
  console.log('Percy giảng mẹo khó', r.meo, 'lần, phải nói thẳng số', r.thu, 'lần, suy sai', r.sai.length, r.chu);
  if (r.sai.length) loi.push(JSON.stringify(r.sai.slice(0, 2)));
}
await b.close();
console.log(loi.length ? loi.join('\n') : 'sạch');
process.exit(loi.length ? 1 : 0);
