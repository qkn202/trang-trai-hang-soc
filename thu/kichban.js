// Kịch bản chơi các trò bằng chuột thật, dùng chung cho thu/matchuot.mjs (Chrome) và thu/webkit/chuot.swift (Safari).
// Kịch bản: mo() chuẩn bị, viec(i) trả các điểm phải bấm hoặc kéo qua, dem() là thứ phải đổi sau mỗi lượt.
(() => {
  const giua = (e) => {
    const r = e.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  const K = {
    'chiem-thanh': {
      mo: () => {
        const s = __HC_DEBUG__.getState();
        s.speed = 1;
        return s.status;
      },
      viec: (i) => {
        const g = __HC_DEBUG__,
          s = g.getState();
        s.paused = false;
        for (let q = s.lanes.length - 1; q >= 0; q--)
          if (s.towers[s.lanes[q].fromId]?.owner === s.playerFaction) s.lanes.splice(q, 1);
        s.towers.forEach((t) => {
          if (t.owner === s.playerFaction) t.troops = Math.max(t.troops, 30);
        });
        const nha = s.towers.findIndex((t) => t.owner === s.playerFaction),
          n = s.towers
            .map((t, k) => k)
            .filter((k) => k !== nha)
            .sort(
              (a, b) =>
                Math.hypot(s.towers[a].x - s.towers[nha].x, s.towers[a].y - s.towers[nha].y) -
                Math.hypot(s.towers[b].x - s.towers[nha].x, s.towers[b].y - s.towers[nha].y),
            );
        return [g.cho(nha), g.cho(n[0])];
      },
      dem: () => {
        const s = __HC_DEBUG__.getState();
        return s.lanes.filter((l) => s.towers[l.fromId]?.owner === s.playerFaction).length;
      },
    },
    'go-an': {
      cho: 0.9,
      mo: () => goAn.state.status,
      viec: () => {
        const { state: s, duoc, cho } = goAn,
          mau = s.activeBoxes.filter(Boolean).map((b) => b.colorIdx),
          ds = s.screws.filter((q) => !q.removed && !q.inBuffer && duoc(q));
        const q = ds.find((x) => mau.includes(x.colorIdx)) ?? ds[0];
        return q ? [cho(q)] : null;
      },
      dem: () => goAn.state.screws.filter((q) => q.removed || q.inBuffer).length,
    },
    'kham-ngoc': {
      mo: () => khamNgoc.state.status,
      viec: (i) => {
        const { state: s, duoc } = khamNgoc,
          b = document.querySelector('#boardCanvas') ?? document.querySelector('#boardWrap canvas'),
          r = b.getBoundingClientRect(),
          c = r.width / 8;
        for (let k = 0; k < 3; k++)
          if (s.tray[k])
            for (let y = 0; y < 8; y++)
              for (let x = 0; x < 8; x++)
                if (duoc(s.tray[k], y, x)) {
                  const p = s.tray[k],
                    q = [r.left + (x + p.cols / 2) * c, r.top + (y + p.rows / 2) * c],
                    o = giua(document.querySelector(`.hs-bb-slot[data-slot="${k}"]`));
                  return [o, q];
                }
        return null;
      },
      dem: () => khamNgoc.state.score + '/' + khamNgoc.state.tray.map((p) => (p ? 1 : 0)).join(''),
    },
    'kinh-mau': {
      mo: () => !!kinhMau.s,
      viec: () => {
        const s = kinhMau.s,
          i = kinhMau.moDuoc(s.chon)[0];
        return i === undefined ? null : [kinhMau.cho(s.tim[i][0], s.tim[i][1])];
      },
      dem: () => kinhMau.s.con,
    },
    'sinh-vat': {
      mo: () => !!sinhVat.s,
      viec: (i) => {
        const d = sinhVat.doi();
        if (!d) return null;
        if (sinhVat.s.chon >= 0) {
          const v = sinhVat.s.b[sinhVat.s.chon],
            j = d.includes(sinhVat.s.chon) ? d.find((q) => q !== sinhVat.s.chon) : -1;
          if (j >= 0) return [giua(sinhVat.s.b[j].e)];
        }
        return [giua(sinhVat.s.b[d[0]].e)];
      },
      dem: () => sinhVat.s.chon + '/' + sinhVat.s.con,
    },
    'so-hoc': {
      mo: () => !!soHoc.s,
      viec: (i) => {
        const s = soHoc.s;
        if (i % 2) return [giua(document.querySelector(`#so9 [data-d="${s.G[s.chon]}"]`))];
        const k = s.o.findIndex((d, q) => !d && q !== s.chon);
        return [giua(document.querySelectorAll('button.o')[k])];
      },
      dem: () => soHoc.s.chon + '/' + soHoc.s.o.filter(Boolean).length,
    },
    'soi-tranh': {
      mo: () => !!soiTranh.s,
      viec: () => {
        const c = soiTranh.con()[0];
        if (!c) return null;
        const o = c.o[0];
        return [soiTranh.cho(0, (o[0] + o[2]) / 2, (o[1] + o[3]) / 2)];
      },
      dem: () => soiTranh.con().length,
    },
    'vuon-thu': {
      mo: () => {
        document.querySelector('#vao')?.click();
        return vuonThu.chay;
      },
      viec: (i) => {
        const { T, cfg } = vuonThu;
        T.nang = 5000;
        for (const k in T.hoi ?? {}) T.hoi[k] = 0;
        const b = [...document.querySelectorAll('#day .the[data-k]')];
        for (const e of b)
          for (const c of [1, 2, 3, 4, 0])
            for (const h of cfg.lan)
              if (T.duoc(e.dataset.k) && T.kieu(e.dataset.k, c, h) === 'moi') return [giua(e), vuonThu.cho(c, h)];
        return null;
      },
      dem: () => vuonThu.T.o.flat().filter(Boolean).length,
    },
  };
  K['xep-ke'] = {
    mo: () => !!window.xepKe?.s,
    viec: () => {
      const g = (i, j) => {
        const r = document.querySelector(`.o[data-o="${i}.${j}"]`).getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height * 0.6];
      };
      const d = xepKe.X.nghi(xepKe.s);
      return d && [g(d[0], d[1]), g(d[2], d[3])];
    },
    dem: () => xepKe.s.luot,
  };
  K['do-min'] = {
    mo: () => !!window.doMin?.s,
    viec: () => {
      const { s, D } = doMin,
        o = (i) => giua(document.querySelector(`.o[data-i="${i}"]`));
      if (s.xong) return null;
      if (!s.bom) return [o(s.tuong.findIndex((v, i) => !v && s.ke[i].length > 7))];
      const biet = s.go.map((v) => (v ? 1 : 0));
      for (let n = 0; n < 40; n++) {
        const q = D.suy(s, biet);
        if (q?.an.length) return [o(q.an[0])];
        if (!q?.bom.length) return null;
        for (const j of q.bom) biet[j] = 1;
      }
      return null;
    },
    dem: () => doMin.D.con(doMin.s),
  };
  /* mỗi lượt chạm đúng một phát: bắn quá hai phát nghĩa là súng bị kẹt vì mất tín hiệu nhả tay */
  let banTruoc = -1;
  K['ban-ca'] = {
    mo: () => !!window.banCa?.s,
    viec: () => {
      const { s, cho_ } = banCa;
      if (banTruoc >= 0 && s.ban > banTruoc + 2) return null;
      banTruoc = s.ban;
      return [cho_(s.w / 2, s.h * 0.4)];
    },
    dem: () => banCa.s.ban,
  };
  window.__thu = K[location.pathname.split('/').pop().replace('.html', '')];
})();
