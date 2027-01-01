// Chạn bếp của bác Molly: làm nguyên liệu bằng tay, sổ công thức với trang nhòe để nấu thử, và món quán Ba Cây Chổi nhờ
// mỗi tuần. Luật ở bepluat.js, chữ ở hogtruyen6.js và hogthu2.js.
// Chỉ tải khi mở bảng lần đầu (HogBang.moBep). Hàng chỉ trừ lúc xong việc tay, nên đóng bảng giữa chừng không mất gì.
import { GOODS, coMon } from './rules.js';
import { ngayTrai } from './cap.js';
import {
  BAN_THU,
  DS_MON,
  DS_NL,
  MON,
  NL,
  QUA_QUAN,
  SUAT,
  bepMo,
  biet,
  coBep,
  guiQuan,
  laMon,
  laNl,
  lamNl,
  meDuoc,
  monMo,
  monQuan,
  nauMon,
  nauThu,
  nlMo,
  quanXong,
  soQuan,
  tenBep,
  thieuMon,
} from './bepluat.js';
import { thieu5 } from './hogluat.js';

const THE = { nl: 'Nguyên liệu', mon: 'Công thức', quan: 'Món của quán' },
  Hoa = (t) => t.replace(/^./, (c) => c.toUpperCase()),
  ten = (k) => GOODS[k] ?? tenBep(k),
  TRON = Math.PI * 2;
const LOI_THE = {
  nl: 'Rửa tay rồi hẵng đụng vào bột nhé. Mỗi mẻ được hai phần.',
  mon: 'Trang nào nhòe thì nấu thử. Sai cũng không mất gì, bác cất đồ lại vào chạn.',
};
/** Bốn việc tay. kieu: tron là xoay vòng, doc là kéo lên kéo xuống. vong: xoay hay kéo mấy lượt. */
const TAY = {
  botmi: {
    nut: 'Xay bột',
    ten: 'Xay hai túi bột',
    kieu: 'tron',
    vong: 4,
    chi: 'Giữ tay vào cối rồi xoay tròn.',
    tieng: 'seed',
  },
  mut: {
    nut: 'Khuấy mứt',
    ten: 'Khuấy nồi mứt táo mận',
    kieu: 'tron',
    vong: 4,
    chi: 'Giữ thìa rồi khuấy vòng tròn cho mứt sánh lại.',
    tieng: 'soi',
  },
  bo: {
    nut: 'Đánh bơ',
    ten: 'Đánh thùng bơ',
    kieu: 'doc',
    vong: 7,
    chi: 'Giữ cần rồi kéo lên kéo xuống.',
    tieng: 'go',
  },
  lennhuom: {
    nut: 'Nhúng len',
    ten: 'Nhúng len ba lần',
    kieu: 'doc',
    vong: 3,
    chi: 'Giữ cuộn len, nhấn xuống vạc màu rồi nhấc lên, đủ ba lần.',
    tieng: 'splash',
  },
};
const vongQuay =
  '<circle cx="110" cy="110" r="103" fill="none" stroke="rgba(58,34,20,.16)" stroke-width="8"/><circle class="vong" cx="110" cy="110" r="103" fill="none" stroke="#ffb52e" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 110 110)"/>';
const HINH = {
  botmi: `<circle cx="110" cy="110" r="92" fill="#c98a4b" stroke="#7a4a22" stroke-width="5"/><circle cx="110" cy="110" r="82" fill="#e9d3a4"/><circle class="bot" cx="110" cy="110" r="74" fill="none" stroke="#fffaf0" stroke-width="16" opacity="0"/>
    <circle cx="110" cy="112" r="62" fill="#6f675c"/><g class="tayQuay"><circle cx="110" cy="110" r="60" fill="#b5ac9e" stroke="#6f675c" stroke-width="4"/><path d="M110 88V58M110 132v30M88 110H58M132 110h30M94 94 73 73M126 126l21 21M126 94l21-21M94 126l-21 21" stroke="#918879" stroke-width="5" stroke-linecap="round"/><circle cx="110" cy="110" r="17" fill="#4a3a2a"/><path d="M103 106l6 3M112 104l5 5M106 115l7-2" stroke="#f2c14e" stroke-width="5" stroke-linecap="round"/><circle cx="153" cy="110" r="14" fill="#c98a4b" stroke="#7a4a22" stroke-width="4"/><circle cx="150" cy="106" r="4" fill="#e9b77e"/></g>`,
  mut: `<circle cx="110" cy="110" r="92" fill="#8f4f22"/><circle cx="110" cy="110" r="90" fill="#cf7c36" stroke="#8f4f22" stroke-width="4"/><circle class="long" cx="110" cy="110" r="76" fill="#a83a52"/><g class="mat" fill="none" stroke="#e58aa0" stroke-width="7" stroke-linecap="round" opacity=".75"><path d="M110 58a52 52 0 0 1 52 52"/><path d="M110 162a52 52 0 0 1-52-52"/><path d="M84 110a26 26 0 0 1 26-26"/><path d="M136 110a26 26 0 0 1-26 26"/></g>
    <g class="qua"><circle cx="78" cy="86" r="11" fill="#6d2a5c"/><circle cx="142" cy="140" r="10" fill="#6d2a5c"/><path d="M134 76a11 11 0 0 1 13 13Z" fill="#fff1d6" stroke="#c9372c" stroke-width="3"/><path d="M82 138a11 11 0 0 1 13 13Z" fill="#fff1d6" stroke="#c9372c" stroke-width="3"/></g><g class="tayQuay"><path d="M150 110H212" stroke="#7a4a22" stroke-width="14" stroke-linecap="round"/><path d="M150 110H212" stroke="#c98a4b" stroke-width="7" stroke-linecap="round"/><ellipse cx="147" cy="110" rx="19" ry="13" fill="#c98a4b" stroke="#7a4a22" stroke-width="4"/></g>`,
  bo: `<circle cx="110" cy="110" r="92" fill="#f3ddb0"/><path d="M36 176h148" stroke="#d3b67f" stroke-width="6" stroke-linecap="round"/><path d="M72 92h76l12 88H60Z" fill="#c98a4b" stroke="#7a4a22" stroke-width="5" stroke-linejoin="round"/><path d="M92 96 86 176M110 96v80M128 96l6 80" stroke="#a96d35" stroke-width="3"/><path d="M69 116h82M63 158h94" stroke="#7a4a22" stroke-width="7"/><ellipse cx="110" cy="92" rx="40" ry="12" fill="#5a3518" stroke="#7a4a22" stroke-width="5"/><ellipse class="long" cx="110" cy="94" rx="31" ry="7.500" fill="#fffaf0"/>
    <g class="cuc" fill="#f7cf5a" stroke="#c9962c" stroke-width="2.500"><ellipse cx="94" cy="92" rx="9" ry="5"/><ellipse cx="124" cy="94" rx="11" ry="5.500"/><ellipse cx="109" cy="97" rx="8" ry="4"/></g><g class="tayKeo"><path d="M110 92V34" stroke="#7a4a22" stroke-width="11" stroke-linecap="round"/><path d="M110 90V36" stroke="#e0a566" stroke-width="5" stroke-linecap="round"/><path d="M88 34h44" stroke="#7a4a22" stroke-width="13" stroke-linecap="round"/><path d="M90 33h40" stroke="#e0a566" stroke-width="6" stroke-linecap="round"/></g>`,
  lennhuom: `<circle cx="110" cy="110" r="92" fill="#f3ddb0"/><path d="M36 184h148" stroke="#d3b67f" stroke-width="6" stroke-linecap="round"/><ellipse cx="110" cy="124" rx="66" ry="17" fill="#2c3036" stroke="#1f2226" stroke-width="5"/><ellipse cx="110" cy="127" rx="57" ry="12.500" fill="#b3283c"/>
    <g class="tayKeo"><path d="M110 58V16" stroke="#7a4a22" stroke-width="5"/><path d="M98 16h24" stroke="#7a4a22" stroke-width="9" stroke-linecap="round"/><g class="cuon"><circle cx="110" cy="76" r="25" fill="#f5e9cf" stroke="#6b3f1c" stroke-width="3"/><path d="M89 66c14-9 30-9 42 1M86 78c15-9 34-9 48 0M91 91c12-7 27-7 38 0M97 55c-8 13-8 29 1 42M121 54c9 13 9 30 0 43" fill="none" stroke="rgba(90,20,30,.35)" stroke-width="3" stroke-linecap="round"/></g></g>
    <path d="M44 124c0 9 29.500 17 66 17s66-8 66-17c4 30-8 60-28 66H72c-20-6-32-36-28-66Z" fill="#4a4f57" stroke="#1f2226" stroke-width="5" stroke-linejoin="round"/><path d="M58 146c2 16 8 28 17 35" stroke="#7d858f" stroke-width="5" stroke-linecap="round" fill="none"/>`,
};
const pha2 = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;

/** Nối tay vào hình e. Giữ tay yên cũng chạy (hơn năm giây), xoay hay kéo thì nhanh hơn, chạm nhiều lần hay bấm phím cũng xong. calm: máy giảm chuyển động, ba lần chạm là đủ.
    nac(n): qua một nấc trong tám nấc. xong(): đủ rồi. */
function noiTay(e, k, { calm = false, nac, xong }) {
  const { kieu, vong, chi } = TAY[k],
    s = e.querySelector('svg'),
    q = (t) => s.querySelector(t),
    V = q('.vong'),
    T = q('.tayQuay'),
    D = q('.tayKeo'),
    chu = e.querySelector('[role=status]');
  let p = 0,
    pha = 0,
    dich = 0,
    giu = null,
    cu = null,
    diChuyen = -1e9,
    phim = -1e9,
    nacCu = 0,
    het = false,
    chay = false,
    luc = 0;
  /* pha: đã đi được mấy lượt. Hình vẽ theo pha, tiến độ theo p; hai thứ chỉ lệch nhau lúc ngón tay đang cầm chỗ vẽ. */
  const ve = () => {
    V.setAttribute('stroke-dasharray', `${(p * 100).toFixed(1)} 100`);
    const y = 0.5 - 0.5 * Math.cos(pha * TRON);
    if (T) T.setAttribute('transform', `rotate(${((pha * 360) % 360).toFixed(1)} 110 110)`);
    if (D) D.setAttribute('transform', `translate(0 ${(y * (k === 'bo' ? 40 : 54)).toFixed(1)})`);
    if (k === 'botmi') q('.bot').setAttribute('opacity', p.toFixed(2));
    if (k === 'mut') {
      q('.mat').setAttribute('transform', `rotate(${(pha * 250).toFixed(1)} 110 110)`);
      q('.qua').setAttribute('opacity', (1 - p * 0.9).toFixed(2));
      q('.long').setAttribute('fill', pha2([196, 78, 92], [122, 26, 62], p));
    }
    if (k === 'bo') {
      q('.long').setAttribute('fill', pha2([255, 250, 240], [250, 222, 130], p));
      q('.cuc').setAttribute('opacity', Math.max(0, p * 1.6 - 0.6).toFixed(2));
    }
    if (k === 'lennhuom') q('.cuon circle').setAttribute('fill', pha2([245, 233, 207], [178, 38, 58], p));
  };
  const them = (d) => {
    if (het) return;
    p = Math.min(1, p + d);
    const n = Math.floor(p * 8 + 1e-6);
    if (n > nacCu) {
      nacCu = n;
      nac?.(n);
      if (p < 1)
        chu.textContent =
          n < 3 ? 'Đúng rồi, cứ thế nhé.' : n < 6 ? 'Được hơn nửa rồi.' : 'Sắp xong, thêm chút nữa thôi.';
    }
    if (p >= 1) {
      het = true;
      giu = null;
      e.classList.add('xong');
      ve();
      setTimeout(
        () => {
          if (e.isConnected) xong();
        },
        calm ? 0 : 260,
      );
    }
  };
  const buoc = (ms) => {
    if (!e.isConnected || het) {
      chay = false;
      return;
    }
    const dt = Math.min(0.05, (ms - luc) / 1000 || 0.016);
    luc = ms;
    if (giu !== null) {
      const yen = ms - diChuyen > 260;
      if (yen) dich += (dt / 5.4) * vong;
      them(dt / (yen ? 5.4 : 30));
    }
    pha += (dich - pha) * Math.min(1, dt * 18);
    ve();
    if (giu !== null || Math.abs(dich - pha) > 0.004) requestAnimationFrame(buoc);
    else chay = false;
  };
  const chayTiep = () => {
    if (chay || calm) return;
    chay = true;
    luc = performance.now();
    requestAnimationFrame(buoc);
  };
  const nhich = (d) => {
    if (het) return;
    e.classList.add('dang');
    if (calm) {
      them(1 / 3 + 1e-6);
      pha = dich = p * vong;
      ve();
      return;
    }
    dich += d * vong;
    them(d);
    chayTiep();
  };
  const goc = (v) => {
    const r = s.getBoundingClientRect(),
      x = v.clientX - r.left - r.width / 2,
      y = v.clientY - r.top - r.height / 2;
    return Math.hypot(x, y) < r.width * 0.06 ? null : Math.atan2(y, x) / TRON;
  };
  s.addEventListener('pointerdown', (v) => {
    if (het || v.button) return;
    v.preventDefault();
    try {
      s.setPointerCapture(v.pointerId);
    } catch {
      /* bỏ qua */
    }
    giu = v.pointerId;
    cu = kieu === 'tron' ? goc(v) : v.clientY;
    nhich(1 / 18);
  });
  s.addEventListener('pointermove', (v) => {
    if (giu !== v.pointerId || het || calm) return;
    const nay = kieu === 'tron' ? goc(v) : v.clientY;
    if (nay === null || cu === null) {
      cu = nay;
      return;
    }
    let d = nay - cu;
    cu = nay;
    if (kieu === 'tron') {
      d -= Math.round(d);
      if (Math.abs(d) > 0.3) return;
      dich += d;
    } else {
      d = Math.abs(d) / (s.getBoundingClientRect().height * 0.5);
      dich += d * 0.5;
    }
    if (!d) return;
    const t = performance.now(),
      ms = Math.min(60, t - diChuyen);
    diChuyen = t;
    them(
      Math.min((Math.abs(d) * (kieu === 'tron' ? 1 : 0.5)) / vong, ms / 4900),
    ); /* nhanh mấy cũng chừng bốn giây, cho kịp nhìn mẻ đổi màu */
  });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'])
    s.addEventListener(t, (v) => {
      if (giu === v.pointerId) {
        giu = null;
        cu = null;
      }
    });
  s.addEventListener('contextmenu', (v) => v.preventDefault());
  e.addEventListener('keydown', (v) => {
    if (!['Enter', ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(v.key)) return;
    v.preventDefault();
    const t = performance.now();
    if (t - phim < 260) return;
    phim = t;
    nhich(1 / 12);
  });
  chu.textContent = calm ? 'Chạm ba lần là xong.' : chi;
  ve();
}

export class BepBang {
  /** bang: HogBang (hogbang.js), cho mượn g, lời đã ghép và cách vẽ lại bảng. */
  constructor(bang) {
    this.bang = bang;
    this.the = null;
    this.bao = '';
    this.chon = new Set();
    this.thu = [];
    this.luot = Math.floor(Math.random() * 4);
  }
  get g() {
    return this.bang.g;
  }
  get S() {
    return this.bang.g.S;
  }
  get giu() {
    return this.S.order?.need ?? {};
  }
  hinh(k) {
    return this.g.hinh(k);
  }
  /** Trong kho hay trong chạn còn mấy phần k sau khi chừa hàng đang giữ cho đơn. */
  con(k) {
    return laNl(k) || laMon(k) ? coBep(this.S, k) : Math.max(0, (this.S.bag[k] ?? 0) - (this.giu[k] ?? 0));
  }
  /** k: tên thẻ, hoặc một món đang tìm thì mở đúng thẻ có món đó. */
  mo(k) {
    const { g, S: s } = this;
    if (!bepMo(s))
      return g.open(
        `<div class="hogQuan speaker">${g.hinh('molly')}<div><h2>Chạn bếp</h2><p>Bác đang dọn lại ngăn tủ. Truyện của làng đi thêm một đoạn nữa thì chạn mở cửa.</p></div></div><button class="plain" data-ra>Đóng</button>`,
        (b) => this.bang.nghe(b, { ra: () => g.sheet.close() }),
      );
    this.bao = '';
    const m = monQuan(s);
    this.the = THE[k]
      ? k
      : laNl(k)
        ? 'nl'
        : laMon(k)
          ? 'mon'
          : m && !quanXong(s) && coBep(s, m) >= SUAT
            ? 'quan'
            : [...DS_NL, ...DS_MON].some((q) => coBep(s, q) > 0)
              ? 'mon'
              : 'nl';
    this.ve();
    if (laNl(k) || laMon(k)) this.nhin(k);
  }
  nhin(k) {
    const e = this.bang.than.querySelector(`[data-dong="${k}"]`) ?? this.bang.than.querySelector('[data-dong="thu"]');
    if (!e) return;
    e.classList.add('vuaGiao');
    e.scrollIntoView({ block: 'center' });
  }
  /** Kệ gỗ trên đầu bảng: chỉ bày thứ đang có, để máy nhỏ còn chỗ cho phần bên dưới. */
  ke() {
    const s = this.S,
      L = [...DS_NL, ...DS_MON].filter((k) => coBep(s, k) > 0);
    return `<ul class="bepKe" aria-label="Trong chạn">${L.map((k) => `<li data-ke="${k}" aria-label="${coBep(s, k)} ${tenBep(k)}" title="${Hoa(tenBep(k))}">${this.hinh(k)}<b>${coBep(s, k)}</b></li>`).join('') || '<li class="trong">Chạn còn trống, làm một mẻ nguyên liệu trước nhé.</li>'}</ul>`;
  }
  /** Chặng truyện đang đợi món gì trong chạn. */
  lang() {
    const L = Object.entries(thieu5(this.S)).filter(([k]) => laNl(k) || laMon(k));
    return L.length
      ? `<button class="bepLang" data-lang>Làng đang đợi ${L.map(([k, n]) => `${n} ${tenBep(k)}`).join(', ')}<em>Xem</em></button>`
      : '';
  }
  ve() {
    const { g, S: s } = this,
      m = monQuan(s),
      cham = { quan: !!m && !quanXong(s) && coBep(s, m) >= SUAT },
      quan = this.the === 'quan';
    g.open(
      `<div class="hogQuan speaker nho2 bepDau">${g.hinh(quan ? 'hog-bacaychoi' : 'molly')}<div><h2>Chạn bếp</h2><p>${quan ? this.loiQuan(m) : `“${LOI_THE[this.the]}”`}</p></div></div>${this.ke()}<div class="theSo bepThe" role="tablist" aria-label="Chạn bếp">${Object.entries(
        THE,
      )
        .map(
          ([k, t]) =>
            `<button role="tab" data-bepthe="${k}" aria-selected="${k === this.the}">${t}${cham[k] ? '<i class="chamDo" aria-hidden="true"></i>' : ''}</button>`,
        )
        .join(
          '',
        )}</div><p class="hogBao" role="status">${this.bao}</p>${quan ? '' : this.lang()}${quan ? this.theQuan(m) : this.the === 'nl' ? this.theNl() : this.theMon()}`,
      (b) => this.noi(b),
    );
  }
  noi(b) {
    const { g } = this;
    this.bang.nghe(b, {
      bepthe: (k) => {
        if (k === this.the) return;
        g.snd.tick();
        this.doi(k);
        this.bang.than.querySelector('.bepThe [aria-selected=true]')?.focus({ preventScroll: true });
      },
      lam: (k) => {
        g.snd.pop();
        this.viecTay(k);
      },
      den: (k) => {
        g.snd.pop();
        if (meDuoc(this.S, k, this.giu)) this.viecTay(k);
        else {
          this.doi('nl');
          this.nhin(k);
        }
      },
      bepmon: (m) => {
        g.snd.pop();
        this.doi('mon');
        this.nhin(m);
      },
      nau: (m) => this.nau(m),
      bo: (k) => this.bo(k),
      thunau: () => this.nauThu(),
      lang: () => {
        g.snd.pop();
        void this.bang.moQuan();
      },
      gui: () => this.gui(),
    });
  }
  doi(k) {
    this.the = k;
    this.bao = '';
    this.ve();
  }
  lai(bao = '') {
    this.bao = bao;
    this.bang.lai(() => this.ve());
  }
  /** Món vừa vào chạn nảy lên một cái trên kệ. */
  nay(k) {
    if (!this.g.calm())
      this.bang.than
        .querySelector(`[data-ke="${k}"]`)
        ?.animate([{ transform: 'translateY(-16px) scale(1.25)' }, { transform: 'none' }], {
          duration: 420,
          easing: 'cubic-bezier(.3,1.7,.5,1)',
        });
  }

  /* ---- nguyên liệu ---- */
  theNl() {
    const s = this.S,
      o = (k) => {
        const me = meDuoc(s, k, this.giu),
          giu = !me && meDuoc(s, k) > 0;
        return `<div class="row gop bepNl" data-dong="${k}">${this.hinh(k)}<span><b>${Hoa(tenBep(k))}</b><span class="bepCan">${this.bang.canCo(NL[k].tu)}</span><small>${me ? `Kho đủ làm ${me} mẻ` : giu ? `Đang giữ hàng cho việc của ${this.g.ten(s.order.who)}` : 'Kho chưa đủ một mẻ'}</small></span><button class="go" data-lam="${k}" ${me ? '' : 'disabled'}>${TAY[k].nut}</button></div>`;
      };
    const cho = DS_NL.filter((k) => !nlMo(s, k));
    return `${DS_NL.filter((k) => nlMo(s, k))
      .map(o)
      .join(
        '',
      )}${cho.length ? `<p class="phu">Còn ngăn ${cho.map(tenBep).join(' và ')}, truyện của làng đi tiếp thì mở.</p>` : ''}`;
  }
  viecTay(k) {
    const { g } = this,
      v = TAY[k];
    if (!meDuoc(this.S, k, this.giu)) return g.snd.no();
    g.open(
      `<div class="bepTay"><h2>${v.ten}</h2><div class="bepViec ${v.kieu}" data-bepviec="${k}" tabindex="0" role="button" aria-label="${v.ten}. ${v.chi} Hoặc bấm phím cách nhiều lần."><svg viewBox="0 0 220 220" aria-hidden="true">${vongQuay}${HINH[k]}</svg><p role="status"></p></div><button class="plain" data-thoi>Để lát nữa</button></div>`,
      (b) => {
        const e = b.querySelector('.bepViec');
        noiTay(e, k, {
          calm: g.calm(),
          nac: () => {
            g.snd[v.tieng]?.();
            g.rung?.(6);
          },
          xong: () => this.xongTay(k),
        });
        this.bang.nghe(b, {
          thoi: () => {
            g.snd.pop();
            this.doi('nl');
          },
        });
        e.autofocus = true;
        e.focus({ preventScroll: true });
      },
    );
  }
  xongTay(k) {
    const { g, S: s } = this,
      n = lamNl(s, k);
    if (!n) {
      g.snd.no();
      return this.doi('nl');
    }
    g.luu();
    g.snd.win();
    g.rung?.(14);
    const me = meDuoc(s, k, this.giu);
    g.open(
      `<div class="hogMoi bepDuoc"><h2>Thêm ${n} ${tenBep(k)}</h2><span class="bepTo">${this.hinh(k)}<i>+${n}</i></span><p>Trong chạn có ${coBep(s, k)} ${tenBep(k)}.</p></div><button class="go wide" data-lam="${k}" ${me ? '' : 'disabled'}>${me ? 'Làm mẻ nữa' : 'Kho hết đồ cho mẻ nữa'}</button><button class="plain hogSang" data-ve>Vào chạn bếp</button>`,
      (b) => {
        this.bang.nghe(b, {
          lam: () => {
            g.snd.pop();
            this.viecTay(k);
          },
          ve: () => {
            g.snd.pop();
            this.doi('mon');
            this.nay(k);
          },
        });
        b.querySelector(me ? '[data-lam]' : '[data-ve]').focus({ preventScroll: true });
      },
    );
  }

  /* ---- sổ công thức ---- */
  theMon() {
    const s = this.S,
      m = monMo(s),
      L = DS_MON.filter((q) => biet(s, q)),
      can = thieu5(s),
      con = DS_MON.length - L.length - (m ? 1 : 0);
    L.sort((a, b) => (can[b] ? 1 : 0) - (can[a] ? 1 : 0));
    return `${m ? this.trang(m) : ''}${L.map((q) => this.hangMon(q)).join('')}${con ? `<p class="phu">Còn ${con} trang dính vào nhau, truyện của làng đi tiếp thì gỡ ra được.</p>` : ''}`;
  }
  hangMon(m) {
    const s = this.S,
      thieu = thieuMon(s, m),
      giu = MON[m].nau.filter((k) => !thieu.includes(k) && this.con(k) < 1),
      du = !thieu.length && !giu.length;
    return `<div class="row gop bepMon" data-dong="${m}">${this.hinh(m)}<span><b>${Hoa(tenBep(m))}</b><span class="bepCan">${MON[m].nau.map((k) => (!thieu.includes(k) ? `<span class="need ok">${this.hinh(k)}${ten(k)}</span>` : laNl(k) ? `<button class="need" data-den="${k}" aria-label="Hết ${ten(k)}, đi làm một mẻ">${this.hinh(k)}${ten(k)}</button>` : this.bang.canCo({ [k]: 1 }))).join('')}</span><small>${giu.length ? `Đang giữ ${ten(giu[0])} cho việc của ${this.g.ten(s.order.who)}` : `Trong chạn có ${coBep(s, m)}`}</small></span><button class="go" data-nau="${m}" ${du ? '' : 'disabled'}>Nấu</button></div>`;
  }
  nau(m) {
    const { g } = this;
    if (MON[m].nau.some((k) => this.con(k) < 1) || !nauMon(this.S, m)) return g.snd.no();
    g.luu();
    g.snd.soi();
    g.snd.pop();
    g.rung?.(8);
    this.lai(`Thêm một phần ${tenBep(m)} vào chạn.`);
    this.nay(m);
  }
  /** Trang nhòe: hai câu gợi ý và cái bàn bày đồ để chọn. */
  trang(m) {
    const s = this.S,
      [ron, her] = this.bang.loi.GOI_Y?.[m] ?? [],
      L = BAN_THU.filter((k) => (laNl(k) ? nlMo(s, k) : coMon(s, k)));
    if (this.mon !== m) {
      this.mon = m;
      this.chon.clear();
      this.thu = [];
    }
    for (const k of [...this.chon]) if (this.con(k) < 1) this.chon.delete(k);
    const n = this.chon.size;
    return `<section class="trangNhoe" data-dong="thu"><header>${this.hinh(m)}<span><small>Trang ${DS_MON.indexOf(m) + 1} trên ${DS_MON.length}</small><b>${Hoa(tenBep(m))}</b><i class="nhoe" aria-hidden="true"></i></span></header><p>${this.bang.loi.NEM?.moi ?? 'Trang này nhòe hết chữ. Chọn đồ bỏ vào nồi rồi nấu thử nhé.'}</p>
      ${ron ? `<div class="goiY">${this.hinh('ron')}<p><b>Ron:</b> ${ron}</p></div><div class="goiY">${this.hinh('hermione')}<p><b>Hermione:</b> ${her}</p></div>` : ''}
      <div class="banThu" role="group" aria-label="Chọn hai hoặc ba thứ">${L.map((k) => {
        const co = this.con(k);
        return `<button data-bo="${k}" aria-pressed="${this.chon.has(k)}" class="${co ? '' : 'het'}" aria-label="${ten(k)}, đang có ${co}">${this.hinh(k)}<b>${ten(k)}</b></button>`;
      }).join('')}</div>
      ${
        this.thu.length
          ? `<ul class="daThu" aria-label="Đã nấu thử">${this.thu
              .slice(-3)
              .map(([c, d, n2]) => `<li>${c.map((k) => this.hinh(k)).join('')}<small>đúng ${d} trên ${n2}</small></li>`)
              .join('')}</ul>`
          : ''
      }
      <button class="go wide" data-thunau ${n >= 2 && n <= 3 ? '' : 'disabled'}>${n < 2 ? 'Chọn hai hoặc ba thứ' : 'Nấu thử'}</button></section>`;
  }
  bo(k) {
    const { g } = this;
    if (this.chon.has(k)) {
      this.chon.delete(k);
      g.snd.tick();
      return this.lai();
    }
    if (this.con(k) < 1) {
      g.snd.no();
      return this.lai(
        laNl(k)
          ? `Trong chạn chưa có ${ten(k)}. Sang thẻ Nguyên liệu làm một mẻ nhé.`
          : (this.S.bag[k] ?? 0) > 0
            ? `Số ${ten(k)} còn lại đang giữ cho việc của ${g.ten(this.S.order.who)}.`
            : `Kho hết ${ten(k)} rồi.`,
      );
    }
    if (this.chon.size >= 3) {
      g.snd.no();
      return this.lai('Nồi chỉ vừa ba thứ. Bỏ bớt một thứ ra đã nhé.');
    }
    this.chon.add(k);
    g.snd.pop();
    this.lai();
  }
  nauThu() {
    const { g, S: s } = this,
      chon = [...this.chon],
      r = nauThu(s, chon),
      N = this.bang.loi.NEM;
    if (!r) return g.snd.no();
    g.snd.soi();
    this.luot++;
    if (!r.xong) {
      this.thu.push([chon, r.dung, r.can]);
      g.rung?.(20);
      setTimeout(() => g.snd.no(), 200);
      this.lai(
        `Đúng ${r.dung} trên ${r.can} thứ${r.du ? `, thừa ${r.du}` : ''}. ${N?.sai ? `Ron: “${N.sai[this.luot % N.sai.length]}”` : ''}`,
      );
      if (!g.calm())
        this.bang.than.querySelector('.trangNhoe').animate(
          [0, -7, 6, -4, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })),
          340,
        );
      return;
    }
    g.luu();
    this.chon.clear();
    this.thu = [];
    g.rung?.(14);
    setTimeout(() => g.snd.big(), 200);
    g.open(
      `<div class="hogMoi bepDuoc"><h2>Tìm lại được một trang</h2><span class="bepTo">${this.hinh(r.m)}</span><b>${Hoa(tenBep(r.m))}</b><div class="bepCan">${MON[r.m].nau.map((k) => `<span class="need ok">${this.hinh(k)}${ten(k)}</span>`).join('')}</div></div>${N?.dung ? `<div class="goiY">${this.hinh('ron')}<p><b>Ron:</b> ${N.dung[this.luot % N.dung.length]}</p></div>` : ''}<button class="go wide" data-ve>Chép vào sổ</button>`,
      (b) => {
        this.bang.nghe(b, {
          ve: () => {
            g.snd.giay();
            this.doi('mon');
            this.nay(r.m);
          },
        });
        b.querySelector('[data-ve]').focus({ preventScroll: true });
      },
    );
  }

  /* ---- món của quán ---- */
  loiQuan(m) {
    const Q = this.bang.loi.QUAN_LOI;
    return !m
      ? 'Quán đợi trang công thức đầu tiên. Có rồi thì bác Rosmerta nhờ mỗi tuần một món.'
      : `“${quanXong(this.S) ? (Q?.cho ?? 'Tuần này đủ rồi cháu ạ.') : (Q?.nho?.[m] ?? `Cháu làm giúp bác ba phần ${tenBep(m)} nhé.`)}”`;
  }
  theQuan(m) {
    const s = this.S,
      xong = quanXong(s),
      n = soQuan(s),
      co = m ? Math.min(SUAT, coBep(s, m)) : 0,
      moc = Object.entries(QUA_QUAN).map(([i, o]) => [+i, o]),
      ke = moc.findIndex(([i]) => i > n),
      L = ke < 0 ? [] : moc.slice(Math.max(0, ke - 1), ke + 3),
      con = 7 - (ngayTrai(s) % 7);
    return `${!m ? '<button class="go wide" data-bepthe="mon">Xem sổ công thức</button>' : xong ? `<p class="hogNgay">Còn ${con} ngày nữa bác Rosmerta mới nhờ món khác.</p>` : `<div class="row gop ${co >= SUAT ? 'du' : ''}">${this.hinh(m)}<span><b>${co}/${SUAT} ${tenBep(m)}</b><i class="vach" style="--k:${((co / SUAT) * 100).toFixed(0)}%"></i><small>Còn ${con} ngày trong tuần này</small></span>${co >= SUAT ? '<button class="go" data-gui>Gửi quán</button>' : `<button class="go nhat" data-bepmon="${m}">Đi nấu</button>`}</div>`}
      <h3 class="tieu">Quà của quán</h3><p class="phu">${n ? `Đã gửi ${n} tuần.` : 'Gửi tuần nào cũng được, bỏ tuần không sao.'}${ke < 0 ? ' Mốc nào cũng đã nhận quà.' : ''}</p>${L.map(([i, o]) => `<div class="row ${i <= n ? 'du' : ''}">${this.hinh(`x-${Object.keys(o)[0]}`)}<span><b>${this.bang.keQua(o)}</b><small>${i <= n ? 'Đã nhận' : `Gửi đủ ${i} tuần, còn ${i - n} tuần nữa`}</small></span></div>`).join('')}`;
  }
  gui() {
    const { g, S: s } = this,
      r = guiQuan(s);
    if (!r) return g.snd.no();
    g.luu();
    g.snd.canh();
    g.snd.win();
    const L = this.bang.loi.QUAN_LOI?.xong ?? ['Cảm ơn cháu, vừa dọn ra là hết.'];
    if (!r.qua) return this.lai(`Quán nhận đủ ba suất. “${L[(r.n - 1) % L.length]}”`);
    g.open(
      `<div class="hogMoi bepDuoc"><h2>Tuần thứ ${r.n} của quán</h2><span class="bepTo">${this.hinh(r.m)}</span><p>“${L[(r.n - 1) % L.length]}”</p></div>${this.bang.hangQua(r.qua)}<button class="go wide" data-ve>Về chạn bếp</button><button class="plain hogSang" data-xay>Mở khay Xây</button>`,
      (b) =>
        this.bang.nghe(b, {
          ve: () => {
            g.snd.pop();
            this.doi('quan');
          },
          xay: () => g.xay(),
        }),
    );
  }
}
