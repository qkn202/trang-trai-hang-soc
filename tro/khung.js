/*
 * hs-kit.js: khung chung của các minigame nhúng trong Đại Sảnh Khảo Thí.
 *
 * Mỗi trò chỉ giữ luật chơi và hình vẽ của mình. Phần giống nhau nằm ở đây:
 *   - cầu nối với trang trại (kiểm nguồn tin nhắn, mã phiên, khởi tạo, kết quả, vật phẩm Bà Molly);
 *   - 150 màn, đường cong độ khó, bàn mới mỗi ngày khi chơi lại;
 *   - đồng hồ ván: đo thời gian chơi thật, dừng khi tạm dừng hoặc ẩn trang;
 *   - bảng kết quả, bảng hướng dẫn, thông báo ngắn.
 *
 * Khi nhúng, thanh trên cùng (chuyển màn, chơi lại, hướng dẫn, âm thanh) do trang trại vẽ một lần cho mọi trò.
 * Mở thẳng tệp để thử thì khung tự vẽ một thanh nhỏ thay thế.
 *
 * Bản này đã tách khỏi game cũ: đường độ khó dốc hơn từ đầu, và số riêng của từng màn nằm ở muc.js (thu/soanman.mjs soạn bằng máy chơi thử).
 */
(function (root) {
  'use strict';

  /*
   * Bù tín hiệu chuột bị mất, dùng chung cho mọi trò.
   * Safari trên máy Mac: bấm nhanh lúc máy bận thì có lúc pointerup hoặc pointerdown bị đổi thành pointermove,
   * làm món đang kéo kẹt lại hoặc cú bấm không ăn. mousedown và mouseup vẫn tới đủ, nên thấy chúng tới mà thiếu bạn đi cùng thì phát bù.
   * Chỉ bù cho chuột: màn cảm ứng cũng phát mousedown, mouseup sau khi đã nhấc ngón tay, không được tính là mất.
   */
  function buChuot() {
    let giu = false,
      loai = '',
      so = 1,
      bat = null;
    const nghe = (ten, viec) =>
      root.addEventListener(
        ten,
        (ev) => {
          if (ev.isTrusted) viec(ev);
        },
        true,
      );
    const phat = (ten, ev) => {
      const noi = (bat?.isConnected && bat) || root.document.elementFromPoint(ev.clientX, ev.clientY) || ev.target;
      noi.dispatchEvent(
        new PointerEvent(ten, {
          bubbles: true,
          cancelable: true,
          composed: true,
          view: root,
          pointerId: so,
          pointerType: 'mouse',
          isPrimary: true,
          button: 0,
          buttons: ten === 'pointerdown' ? 1 : 0,
          clientX: ev.clientX,
          clientY: ev.clientY,
          screenX: ev.screenX,
          screenY: ev.screenY,
          shiftKey: ev.shiftKey,
          ctrlKey: ev.ctrlKey,
          altKey: ev.altKey,
          metaKey: ev.metaKey,
        }),
      );
    };
    const nho = (ev) => {
      loai = ev.pointerType;
      so = ev.pointerId;
    };
    nghe('pointermove', nho);
    nghe('pointerdown', (ev) => {
      nho(ev);
      giu = true;
    });
    nghe('pointerup', (ev) => {
      nho(ev);
      giu = false;
    });
    nghe('pointercancel', () => {
      giu = false;
    });
    nghe('gotpointercapture', (ev) => {
      bat = ev.target;
    });
    nghe('lostpointercapture', () => {
      bat = null;
    });
    nghe('mousedown', (ev) => {
      if (ev.button || loai !== 'mouse' || giu) return;
      giu = true;
      phat('pointerdown', ev);
    });
    nghe('mouseup', (ev) => {
      if (ev.button || loai !== 'mouse' || !giu) return;
      giu = false;
      phat('pointerup', ev);
      try {
        bat?.releasePointerCapture(so);
      } catch {
        /* trò đã tự nhả */
      }
      bat = null;
    });
  }
  if (typeof PointerEvent === 'function' && root.document) buChuot();

  const CHANNEL = 'hs-bonus-arcade';
  const MAX_STAGE = 150;
  const MAX_CT = 99999;
  const TOP_LEVEL = 777;
  const CAO_THU = [
    'screw_jam',
    'hogwarts_conquest',
    'block_blast',
    'pvz',
    'sudoku',
    'blocks',
    'goods_sort',
    'minesweeper',
    'fish_shooter',
  ];
  // Trong mỗi chặng 10 màn: vào nhẹ, màn 5 căng, nghỉ một nhịp rồi lên màn trùm.
  const WAVE = [0.82, 0.86, 0.9, 0.94, 1, 0.88, 0.92, 0.96, 1, 1.08];
  const DAU = [1, 2, 3, 4, 6, 8, 10, 12, 15, 18]; // mười màn đầu: mỗi màn thêm một chút, luật mới vào lần lượt
  // Màn gốc của chặng Cao Thủ (101..150): tách màn trùm (chia hết cho 10) và hai nửa chẵn/lẻ để 10 màn liền nhau luôn
  // đủ khác nhau.
  const CT_TRUM = [110, 120, 130, 140, 150];
  const CT_THUONG = [];
  for (let m = 101; m <= MAX_STAGE; m++) if (m % 10 !== 0) CT_THUONG.push(m);
  const CT_CHAN = CT_THUONG.filter((_, i) => i % 2 === 0);
  const CT_LE = CT_THUONG.filter((_, i) => i % 2 === 1);

  /** Độ siết thuần của màn Cao Thủ n: tăng dần theo n và không bao giờ đứng hẳn. */
  function doSiet(rawN) {
    const n = Math.max(0, Math.floor(Number(rawN) || 0));
    return n / (n + 120);
  }

  /**
   * Cặp [màn gốc, số hiệu] của Gỡ Ấn ở màn Cao Thủ n theo bảng tro/go-an-ct.js. Sau 300, mỗi chặng 100 màn đi hết 100
   * bàn khó nhất (T[200..299]) theo thứ tự xáo tất định, không trùng hai màn liền kể cả chỗ nối hai chặng.
   */
  let ctGaVong = -1,
    ctGaDs = null;
  function goAnCT(rawN) {
    const T = root.GO_AN_CT || (typeof globalThis !== 'undefined' && globalThis.GO_AN_CT);
    if (!Array.isArray(T) || !T.length) return null;
    const n = Math.max(1, Math.floor(Number(rawN) || 1));
    if (n <= T.length) return T[n - 1];
    const nua = Math.min(100, T.length);
    const goc = T.length - nua;
    const vong = Math.floor((n - T.length - 1) / nua);
    const vi = (n - T.length - 1) % nua;
    if (vong !== ctGaVong || !ctGaDs || ctGaDs.length !== nua) {
      const r = mulberry32(hashText('go-an-vong:' + vong));
      const xao = (a) => {
        for (let i = a.length - 1; i > 0; i--) {
          const j = Math.floor(r() * (i + 1));
          const t = a[i];
          a[i] = a[j];
          a[j] = t;
        }
        return a;
      };
      const bien = goc + Math.floor((9 * nua) / 10);
      const nhom = Array.from({ length: 10 }, (_, b) => {
        const lo = Math.floor((b * nua) / 10),
          hi = Math.floor(((b + 1) * nua) / 10);
        return xao(Array.from({ length: hi - lo }, (_, k) => goc + lo + k));
      });
      const ds = [];
      for (let k = 0; k < 10; k++) {
        const khoi = [];
        for (let b = 0; b < 10; b++) if (nhom[b][k] !== undefined) khoi.push(nhom[b][k]);
        xao(khoi);
        if (k === 0 && khoi[0] >= bien) {
          const j = khoi.findIndex((x) => x < bien);
          if (j > 0) {
            const t = khoi[0];
            khoi[0] = khoi[j];
            khoi[j] = t;
          }
        }
        if (k === 9) {
          const j = khoi.findIndex((x) => x >= bien);
          if (j >= 0 && j < khoi.length - 1) {
            const t = khoi[khoi.length - 1];
            khoi[khoi.length - 1] = khoi[j];
            khoi[j] = t;
          }
        }
        ds.push(...khoi);
      }
      ctGaVong = vong;
      ctGaDs = ds;
    }
    return T[ctGaDs[vi]];
  }

  /**
   * Màn gốc (101..150) của màn Cao Thủ n: tất định, hai màn liền không trùng, mười màn liền ít nhất tám gốc khác nhau,
   * n lớn nghiêng về 150, trùm rơi vào n chia hết cho 10. Riêng Gỡ Ấn lấy theo bảng đã đo sẵn.
   */
  function gocCaoThu(id, rawN) {
    const n = Math.max(1, Math.floor(Number(rawN) || 1));
    const key = String(id || '');
    if (key === 'screw_jam') {
      const cap = goAnCT(n);
      if (cap) return cap[0];
    }
    if (n % 10 === 0) {
      const t = n / 10;
      const bias = -1.2 + 7.2 * doSiet(n);
      const r = mulberry32(hashText('ct-trum:' + key + ':' + t));
      const w = CT_TRUM.map((_, i) => Math.exp(bias * (i / (CT_TRUM.length - 1))));
      let z = r() * w.reduce((a, b) => a + b, 0);
      for (let i = 0; i < CT_TRUM.length; i++) if ((z -= w[i]) <= 0) return CT_TRUM[i];
      return CT_TRUM[CT_TRUM.length - 1];
    }
    const b = Math.floor((n - 1) / 10);
    const pos = (n - 1) % 10;
    const pool = b % 2 === 0 ? CT_CHAN : CT_LE;
    const kSiet = doSiet(b * 10 + 5);
    const bias = -1.2 + 7.2 * kSiet;
    const r = mulberry32(hashText('ct-khoi:' + key + ':' + b));
    const chon = pool
      .map((m, i) => {
        const lePen = key === 'goods_sort' && (m % 5 === 2 || m % 5 === 4) ? -3.5 * kSiet : 0;
        return [Math.log(Math.max(1e-9, r())) / Math.exp(bias * (i / (pool.length - 1)) + lePen), m];
      })
      .sort((a, b2) => b2[0] - a[0])
      .slice(0, 9)
      .map((q) => q[1]);
    for (let i = chon.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const tmp = chon[i];
      chon[i] = chon[j];
      chon[j] = tmp;
    }
    return chon[pos];
  }

  /**
   * Bàn biến thể cố định của màn Cao Thủ n (> 9973, không đổi theo ngày). Riêng Gỡ Ấn lấy số hiệu từ bảng
   * tro/go-an-ct.js.
   */
  function banCaoThu(id, rawN) {
    const n = Math.max(1, Math.floor(Number(rawN) || 1));
    if (String(id || '') === 'screw_jam') {
      const cap = goAnCT(n);
      if (cap) return cap[1];
    }
    return 9974 + (hashText('ct-ban:' + String(id || '') + ':' + n) % 900000);
  }

  // Bảng siết duy nhất cho chặng Cao Thủ: mỗi trò đổi độ siết k = n / (n + 120) thành con số của riêng mình.
  const SIET = {
    'chiem-thanh': (v, k) => +(v * (1 + 0.14 * Math.pow(k, 0.35) + 0.08 * k)).toFixed(3),
    'vuon-thu': (v, k) => +(v * (1.05 + 0.32 * Math.pow(k, 0.72))).toFixed(3),
    'kham-ngoc': (v, k) => (v > 0 ? Math.max(12, Math.round(v * (1.1 - 0.33 * k))) : 0),
    'sinh-vat': (v, k) => Math.max(20, Math.round(v * (0.85 - 0.25 * Math.pow(k, 0.65)))),
    'sinh-vat-huyt': (v, k) => Math.max(1, Math.round(v * (1 - 0.75 * Math.pow(k, 0.5)))),
    'xep-ke': (v, k, n) =>
      Math.max(
        2,
        Math.min(
          v,
          Math.floor(
            2 +
              Math.max(0, v - 2) * Math.min(1, 1.08 * Math.pow(Math.max(0, 1 - k / 0.72), 1.65)) +
              (((n * 7) % 10) + 0.5) / 10,
          ),
        ),
      ),
    'ban-ca': (v, k) => Math.max(25, Math.round(v * (0.95 - 0.36 * k))),
    'do-min': (v, k, n, s) => Math.min(Math.floor((s % 10 === 5 ? 136 : 140) * 0.29), Math.round(v * (1.02 + 0.1 * k))),
    'do-min-goi': (v, k, n) => (n >= 15 ? 0 : v),
    'do-min-lem': (v, k) => Math.min(20, Math.round(v + 7 * k)),
    'go-an-giup': () => 0,
    'go-an-lui': (v, k) => Math.max(0, Math.round(v * (1 - 1.15 * k))),
    'so-hoc': (v, k) => Math.max(0, Math.round(v * (1 - 1.2 * k))),
    'so-hoc-soat': (v, k) => Math.max(1, Math.round(v * (1 - 0.7 * k))),
  };
  let dangCaoThu = 0; // n của màn Cao Thủ đang chơi (0 là màn thường), để muc() tự áp SIET
  function datCaoThu(rawN) {
    if (rawN === undefined) return dangCaoThu;
    dangCaoThu = Math.max(0, Math.min(MAX_CT, Math.floor(Number(rawN) || 0)));
    return dangCaoThu;
  }

  function clampStage(raw) {
    const n = Math.floor(Number(raw));
    return Number.isFinite(n) ? Math.max(1, Math.min(MAX_STAGE, n)) : 1;
  }

  /** Bậc độ khó 1..777 của một màn 1..150 (thang mà công thức sinh màn của các trò đang dùng). */
  function difficultyLevel(rawStage) {
    const s = clampStage(rawStage);
    if (s <= 10) return DAU[s - 1];
    if (s === MAX_STAGE) return TOP_LEVEL;
    const base = 1 + 776 * Math.pow((s - 1) / (MAX_STAGE - 1), 1.2);
    return Math.max(18, Math.min(TOP_LEVEL, Math.round(base * WAVE[(s - 1) % 10])));
  }

  /**
   * Số riêng của một màn trong muc.js (giây, số lượt, sức địch...). Khi đang ở Cao Thủ (hoặc truyền caoThu > 0) thì tự
   * áp bảng SIET.
   */
  function muc(id, stage, macDinh, caoThu) {
    const s = clampStage(stage);
    const raw = root.MUC && root.MUC[id] ? root.MUC[id][s - 1] : undefined;
    const v = raw === undefined ? macDinh : raw;
    const n = caoThu === undefined ? dangCaoThu : Math.max(0, Math.floor(Number(caoThu) || 0));
    if (n > 0 && SIET[id]) return SIET[id](v, doSiet(n), n, s);
    return v;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashText(text) {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
    return h >>> 0;
  }

  /** Tranh của một màn: mỗi vòng dùng hết cả bộ rồi mới lặp, vòng sau lệch đi để hai lần gặp lại cách xa nhau. */
  function pictureIndex(rawStage, count, shift) {
    const s = clampStage(rawStage);
    const round = Math.floor((s - 1) / count);
    return (s - 1 + round * 7 + (shift || 0)) % count;
  }

  function formatReward(sickle, stars) {
    const parts = [];
    if (stars > 0) parts.push('+' + stars + ' Sao');
    if (sickle > 0) parts.push('+' + sickle.toLocaleString('vi-VN') + ' Sickle');
    return parts.join(' · ');
  }

  const api = {
    CHANNEL,
    MAX_STAGE,
    MAX_CT,
    CAO_THU,
    SIET,
    clampStage,
    difficultyLevel,
    doSiet,
    goAnCT,
    gocCaoThu,
    banCaoThu,
    datCaoThu,
    muc,
    mulberry32,
    hashText,
    pictureIndex,
    formatReward,
    create,
  };
  root.HSKit = api;

  function create(game) {
    const params = new URLSearchParams(root.location.search);
    const embedded = params.get('embed') === '1';
    const token = params.get('token') || '';
    const doc = root.document;
    const storeKey = 'hangsoc_' + game.id + '_';
    if (embedded) doc.body.classList.add('is-embed');

    // ---- Lưu tạm: khi nhúng thì tiến độ do trang trại giữ, trò không ghi gì vào máy -------------------------------
    function readNumber(name, fallback) {
      if (embedded) return fallback;
      try {
        const n = Math.floor(Number(root.localStorage.getItem(storeKey + name)));
        return Number.isFinite(n) && n > 0 ? n : fallback;
      } catch {
        return fallback;
      }
    }
    function writeNumber(name, value) {
      if (embedded) return;
      try {
        root.localStorage.setItem(storeKey + name, String(value));
      } catch {
        // Trình duyệt chặn lưu: chơi thử vẫn chạy, chỉ không nhớ màn.
      }
    }

    // ---- Cầu nối ---------------------------------------------------------------------------------------------------
    function targetOrigin() {
      return root.location.origin && root.location.origin !== 'null' ? root.location.origin : '*';
    }
    let heldPosts = null;
    function post(type, extra) {
      if (!embedded || !root.parent || root.parent === root) return;
      if (heldPosts) {
        heldPosts.push([type, extra]);
        return;
      }
      try {
        root.parent.postMessage(
          Object.assign({}, extra, { channel: CHANNEL, gameId: game.id, token, type }),
          targetOrigin(),
        );
      } catch {
        // Khung cha đã đóng.
      }
    }
    function isFromFarm(ev) {
      if (!ev || !ev.source || ev.source !== root.parent) return false;
      if (ev.origin === 'null' && root.location.origin === 'null') return true; // khung cách ly của trang riêng tư: đã kiểm nơi gửi, còn mã phiên kiểm ở dưới
      if (typeof ev.origin !== 'string' || !ev.origin || ev.origin === 'null') return false;
      try {
        const here = new URL(root.location.href).origin;
        return here !== 'null' && new URL(ev.origin).origin === here;
      } catch {
        return false;
      }
    }

    const coCaoThu = CAO_THU.includes(game.id);
    function chuanMan(raw) {
      const n = Math.floor(Number(raw));
      if (!Number.isFinite(n) || n < 1) return 1;
      return coCaoThu ? Math.min(MAX_STAGE + MAX_CT, n) : Math.min(MAX_STAGE, n);
    }

    const kit = {
      embedded,
      stage: 1,
      caoThu: 0,
      unlocked: clampStage(readNumber('unlocked', 1)),
      best: readNumber('best', 0),
      bestCombo: 1,
      reducedMotion: Boolean(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches),
      runId: '',
      level: () => difficultyLevel(kit.stage),
      post,
      begin,
      win,
      lose,
      go,
      restart,
      elapsedMs,
      setPaused,
      variant,
      toast,
      announce,
      showHelp,
      closeCard,
      showCard,
      isCardOpen: () => Boolean(card && card.open) || Boolean(help && help.open),
      giu,
      dangDo,
      giup,
      start,
    };

    // ---- Đồng hồ ván: chỉ cộng lúc người chơi thật sự đang chơi
    // ------------------------------------------------------
    let playedMs = 0;
    let runningSince = 0;
    let farmPaused = false;
    function tickClock(run) {
      const now = root.performance.now();
      if (runningSince) playedMs += now - runningSince;
      runningSince = run ? now : 0;
    }
    function elapsedMs() {
      return Math.max(0, Math.round(playedMs + (runningSince ? root.performance.now() - runningSince : 0)));
    }
    function setPaused(paused) {
      farmPaused = Boolean(paused);
      applyPause();
    }
    function applyPause() {
      const paused = farmPaused || doc.hidden || Boolean(help);
      if (runState === 'playing') tickClock(!paused);
      if (game.setPaused) game.setPaused(paused);
    }

    // ---- Màn chơi --------------------------------------------------------------------------------------------------
    let dayKey = '';
    let finished = false; // đã qua cả màn 150
    let caoThuXong = coCaoThu ? readNumber('ct', 0) : 0; // số màn Cao Thủ đã qua
    let runState = 'idle'; // idle | playing | won | lost
    let runCount = 0;
    let defeatSent = false;
    let started = false;
    const manThuc = () => (kit.caoThu > 0 ? MAX_STAGE + kit.caoThu : kit.stage);

    /**
     * Bàn của màn: màn chưa qua thì cố định, màn đã qua thì mỗi ngày một bàn mới, Cao Thủ thì bàn riêng cố định theo n
     * (> 9973).
     */
    function variant(stage) {
      if (kit.caoThu > 0) return banCaoThu(game.id, kit.caoThu);
      const s = clampStage(stage === undefined ? kit.stage : stage);
      const cleared = s < kit.unlocked || (s === MAX_STAGE && finished);
      return cleared && dayKey ? 1 + (hashText(dayKey + ':' + game.id + ':' + s) % 9973) : 0;
    }

    // ---- Thua ba ván liền ở một màn thì ván sau nhẹ đi một nấc, tối đa ba nấc. Qua màn là về lại như thường.
    // ----------
    let truot = [0, 0]; // màn, số ván thua liền
    /** Nấc giúp của ván này: 0 là không giúp. Mỗi trò tự đổi ra thêm giờ, thêm lượt hay địch yếu hơn. */
    function giup() {
      return truot[0] === manThuc() ? Math.max(0, Math.min(3, truot[1] - 2)) : 0;
    }

    /** Trò gọi đầu mỗi ván, sau khi đã chọn màn. */
    function begin(stage) {
      const raw = Math.floor(Number(stage));
      if (coCaoThu && Number.isFinite(raw) && raw > MAX_STAGE) {
        kit.caoThu = Math.min(MAX_CT, raw - MAX_STAGE);
        dangCaoThu = kit.caoThu;
        kit.stage = gocCaoThu(game.id, kit.caoThu);
      } else if (kit.caoThu > 0 && clampStage(stage) === kit.stage) {
        dangCaoThu = kit.caoThu;
      } else {
        kit.caoThu = 0;
        dangCaoThu = 0;
        kit.stage = clampStage(stage);
      }
      const cur = manThuc();
      runCount += 1;
      kit.runId = game.id + '_' + cur + '_' + Date.now() + '_' + runCount;
      runState = 'playing';
      defeatSent = false;
      playedMs = 0;
      runningSince = 0;
      tickClock(!(farmPaused || doc.hidden));
      closeCard();
      rewardText = '';
      lastWin = null;
      daGiu = '';
      post('stage', { stage: cur, runId: kit.runId });
      syncBar();
      return kit.runId;
    }

    // ---- Ván dở: trò dài gửi bàn đang chơi về trang trại, lần sau mở lại thì chơi tiếp ------------------------------
    let vanDo = null;
    const DO_DAI = 2400; // dài hơn thì bỏ qua lần giữ đó, bản trước vẫn còn
    let daGiu = '';
    /** Gửi bàn đang chơi (chuỗi ngắn, chữ số và . , : -). Chuỗi rỗng là bỏ ván dở. */
    function giu(d) {
      const s = String(d || '');
      if (runState === 'playing' && s.length <= DO_DAI) post('do', { stage: manThuc(), d: s, ms: elapsedMs() });
    }
    /**
     * Trò có hàm goi() (gói ván đang chơi thành chuỗi, null là chưa có gì để giữ) thì khung tự giữ: ba giây một lần, và
     * ngay lúc bấm về trại.
     */
    function tuGiu() {
      if (!game.goi || !embedded || runState !== 'playing') return;
      const d = game.goi();
      if (!d || d === daGiu) return;
      daGiu = d;
      giu(d);
    }
    /**
     * Gọi ngay sau begin(): trả lại bàn dở của đúng màn này và cho đồng hồ chạy tiếp từ chỗ cũ. Chỉ dùng được một lần.
     */
    function dangDo() {
      const v = vanDo;
      vanDo = null;
      if (!v || chuanMan(v.man) !== manThuc() || typeof v.d !== 'string' || !v.d) return null;
      playedMs = Math.max(0, Math.min(36e6, Number(v.ms) || 0));
      return v.d;
    }

    function mo(stage) {
      const s = chuanMan(stage);
      if (coCaoThu && s > MAX_STAGE) {
        kit.caoThu = s - MAX_STAGE;
        dangCaoThu = kit.caoThu;
        kit.stage = gocCaoThu(game.id, kit.caoThu);
      } else {
        kit.caoThu = 0;
        dangCaoThu = 0;
        kit.stage = clampStage(s);
      }
      game.loadStage(kit.stage);
    }

    function go(stage) {
      const next = chuanMan(stage);
      if (embedded) {
        if (next <= MAX_STAGE && next > kit.unlocked) return false;
        if (next > MAX_STAGE && (!coCaoThu || !finished || next !== MAX_STAGE + caoThuXong + 1)) return false;
      }
      sendDefeatOnce();
      mo(next);
      return true;
    }
    function restart() {
      sendDefeatOnce();
      if (game.restart) game.restart();
      else mo(manThuc());
    }

    let lastLoss = null;
    let lastWin = null;
    function sendDefeatOnce() {
      if (runState !== 'lost' || defeatSent) return;
      defeatSent = true;
      const cur = manThuc();
      truot = [cur, (truot[0] === cur ? truot[1] : 0) + 1];
      post('defeat', { stage: cur, score: lastLoss ? lastLoss.score || 0 : 0, runId: kit.runId });
    }

    function win(result) {
      if (runState !== 'playing') return; // chỉ nhận thắng của ván đang chơi: có trò tính thắng khi sân còn trống lúc vừa mở
      runState = 'won';
      truot = [0, 0];
      tickClock(false);
      const cur = manThuc();
      const ct = kit.caoThu;
      const score = Math.max(0, Math.round(result.score || 0));
      const combo = Math.max(1, Math.round(result.combo || 1));
      if (!ct && kit.stage === MAX_STAGE) finished = true;
      if (ct > 0 && ct > caoThuXong) {
        caoThuXong = ct;
        writeNumber('ct', caoThuXong);
      }
      const dat = (result.sao || []).map(Boolean);
      sao = ct ? 0 : 1 + dat.filter(Boolean).length;
      if (soThi()) deThi[soThi() - 1].sao = Math.max(deThi[soThi() - 1].sao, sao);
      saoCu = !ct && kit.saoMan ? Number(kit.saoMan[kit.stage - 1]) || 0 : 0;
      mucSao = ct ? [] : [[true, 'Qua màn'], ...nhanSao().map((ten, i) => [Boolean(dat[i]), ten])];
      const newStage = !ct && kit.stage >= kit.unlocked && kit.stage < MAX_STAGE;
      if (newStage) {
        kit.unlocked = kit.stage + 1;
        writeNumber('unlocked', kit.unlocked);
      }
      kit.bestCombo = Math.max(kit.bestCombo, combo);
      if (score > kit.best) {
        kit.best = score;
        writeNumber('best', kit.best);
      }
      // Kết quả phải tới trước tin điểm: trang trại tính thưởng theo màn đã mở trước ván này.
      post('victory', {
        stage: cur,
        score,
        combo,
        isBoss: Boolean(result.isBoss || (ct > 0 && ct % 10 === 0)),
        sao,
        runId: kit.runId,
        elapsedMs: elapsedMs(),
      });
      post('score', { bestScore: kit.best, bestCombo: kit.bestCombo });
      syncBar();
      lastWin = result;
      if (!result.holdCard) openCard(true, result);
    }

    function lose(result) {
      if (runState !== 'playing') return;
      runState = 'lost';
      tickClock(false);
      post('do', { stage: manThuc(), d: '', ms: 0 }); // thua rồi thì không còn ván dở
      lastLoss = result;
      const score = Math.max(0, Math.round(result.score || 0));
      if (score > kit.best) {
        kit.best = score;
        writeNumber('best', kit.best);
      }
      // Còn quyền hồi sinh thì chưa tính là thua; kit gửi tin thua khi người chơi bỏ qua lượt đó.
      if (!result.revive) sendDefeatOnce();
      post('score', { bestScore: kit.best, bestCombo: kit.bestCombo });
      openCard(false, result);
    }

    // ---- Theo dõi bàn phím / trỏ chuột để viền focus chỉ hiện khi dùng bàn phím -----------------------------------
    let dungPhim = false;
    doc.addEventListener(
      'keydown',
      (ev) => {
        if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
        if (ev.key === 'Tab' || ev.key === 'Enter' || ev.key === ' ' || (ev.key && ev.key.indexOf('Arrow') === 0)) {
          dungPhim = true;
          doc.body.classList.add('dung-phim');
        }
      },
      true,
    );
    const tatPhim = () => {
      dungPhim = false;
      doc.body.classList.remove('dung-phim');
    };
    doc.addEventListener('pointerdown', tatPhim, true);
    doc.addEventListener('mousedown', tatPhim, true);
    doc.addEventListener('touchstart', tatPhim, { capture: true, passive: true });

    // ---- Bảng kết quả ----------------------------------------------------------------------------------------------
    let card = null;
    let rewardEl = null;
    let rewardText = '';
    let henSao = [];

    function el(tag, className, text) {
      const node = doc.createElement(tag);
      if (className) node.className = className;
      if (text !== undefined) node.textContent = text;
      return node;
    }
    function button(label, onClick, gold) {
      const b = el('button', 'hsk-btn' + (gold ? ' is-gold' : ''), label);
      b.type = 'button';
      b.addEventListener('click', onClick);
      return b;
    }
    function veTrai() {
      try {
        const nut = root.parent && root.parent !== root && root.parent.document.querySelector('#tro [data-k="ve"]');
        if (nut) {
          nut.click();
          return;
        }
      } catch {}
      post('close');
      if (!embedded) root.location.href = '../index.html';
    }

    // ---- Ba sao: qua màn được một, mỗi mục tiêu riêng của trò (game.sao) thêm một
    // ---------------------------------------
    const nhanSao = () => (typeof game.sao === 'function' ? game.sao(kit.stage) : game.sao) || [];
    let sao = 0;
    let saoCu = 0;
    let mucSao = [];
    const HINH_SAO =
      'M24 3.600l6.100 12.700 14 1.900-10.200 9.700 2.500 13.900L24 35l-12.400 6.800 2.500-13.900L3.900 18.200l14-1.900z';
    function hangSao() {
      const hang = el('ul', 'hsk-sao');
      let nhip = 0;
      mucSao.forEach(([dat, ten]) => {
        const o = el('li', dat ? 'dat' : '');
        o.innerHTML =
          '<svg viewBox="0 0 48 46" aria-hidden="true"><path class="lo" d="' +
          HINH_SAO +
          '"/><path class="sang" d="' +
          HINH_SAO +
          '"/><path class="bong" d="M24 8.500l4.600 9.700-9.700 1.200z"/></svg>';
        if (dat && !kit.reducedMotion) {
          const vun = el('span', 'hsk-vun');
          vun.setAttribute('aria-hidden', 'true');
          for (let k = 0; k < 8; k++) {
            const h = el('i'),
              goc = (k / 8) * Math.PI * 2 + 0.2,
              xa = k % 2 ? 25 : 33;
            h.style.setProperty('--dx', Math.round(Math.cos(goc) * xa) + 'px');
            h.style.setProperty('--dy', Math.round(Math.sin(goc) * xa) + 'px');
            vun.append(h);
          }
          o.append(vun);
        }
        o.append(el('span', '', ten));
        o.setAttribute('aria-label', ten + (dat ? ': được sao' : ': chưa được'));
        if (dat) {
          const bac = nhip;
          const tre = kit.reducedMotion ? 0 : 180 + bac * 280;
          o.style.setProperty('--tre', tre + 'ms');
          const cua = card;
          henSao.push(
            root.setTimeout(
              () => {
                if (card === cua && root.HSFoley && root.HSFoley.play) {
                  if (root.HSFoley.unlock) root.HSFoley.unlock();
                  root.HSFoley.play('coin_chime', { gain: 0.52, rate: 1 + bac * 0.2, jitter: 0, highPriority: true });
                }
              },
              kit.reducedMotion ? 0 : tre + 210,
            ),
          );
          nhip += 1;
        }
        hang.append(o);
      });
      return hang;
    }
    /** Giấy màu nhẹ rơi 1,6 giây phía sau người chúc: ngôi thứ ba đạt thì nhiều gấp đôi. */
    function tungGiay(n, dich) {
      if (kit.reducedMotion || !dich || !dich.animate) return;
      const mau = ['#d1502f', '#f0b52e', '#4a8f3c', '#3a8fc8', '#c58be6', '#ffe49c'];
      const lop = el('div', 'hsk-giay');
      lop.setAttribute('aria-hidden', 'true');
      dich.prepend(lop);
      for (let i = 0; i < n; i++) {
        const g = el('i');
        const trai = 4 + ((i * 37 + (i % 3) * 11) % 92);
        const lech = ((i % 5) - 2) * 13 + (Math.random() - 0.5) * 18;
        const roi = 165 + (i % 4) * 14;
        const xoay = (i % 2 ? 1 : -1) * (150 + (i % 5) * 55);
        const tre = Math.round((i / n) * 320);
        const dai = 1600 - tre;
        g.style.cssText =
          'background:' +
          mau[i % mau.length] +
          ';left:' +
          trai +
          '%;width:' +
          (7.5 + (i % 3) * 2.5) +
          'px;height:' +
          (i % 3 ? 13 : 8.5) +
          'px;border-radius:' +
          (i % 3 ? 2.5 : 9) +
          'px';
        lop.append(g);
        g.animate(
          [
            { transform: 'translate(0,-16px) rotate(0deg)', opacity: 0 },
            {
              transform:
                'translate(' +
                (lech * 0.35).toFixed(1) +
                'px,' +
                Math.round(roi * 0.28) +
                'px) rotate(' +
                Math.round(xoay * 0.3) +
                'deg)',
              opacity: 0.92,
              offset: 0.22,
            },
            {
              transform:
                'translate(' +
                (lech * 0.8).toFixed(1) +
                'px,' +
                Math.round(roi * 0.76) +
                'px) rotate(' +
                Math.round(xoay * 0.75) +
                'deg)',
              opacity: 0.86,
              offset: 0.78,
            },
            { transform: 'translate(' + lech.toFixed(1) + 'px,' + roi + 'px) rotate(' + xoay + 'deg)', opacity: 0 },
          ],
          { duration: dai, delay: tre, easing: 'ease-out', fill: 'both' },
        );
      }
    }

    // ---- Đề thi tuần: trang trại gửi mười màn thi kèm số sao đã có; thắng xong thì đi tiếp màn thi còn thiếu
    // ------------------------
    let deThi = null; // [{ man, sao }]
    const soThi = () => (!kit.caoThu && deThi ? deThi.findIndex((q) => q.man === kit.stage) + 1 : 0);
    /** Màn thi nên chơi kế tiếp: màn chưa thắng trước, rồi tới màn chưa đủ ba sao. */
    function thiKe() {
      if (!deThi || kit.caoThu) return null;
      const i = soThi() - 1;
      const vong = deThi.map((q, k) => deThi[(i + 1 + k) % deThi.length]).filter((q) => q.man !== kit.stage);
      return vong.find((q) => !q.sao) || vong.find((q) => q.sao < 3) || null;
    }

    let nguoi = null; // người giữ trò: { ten, mat, thua: [câu an ủi] }, do trại gửi
    let nguoiEl = null;
    /**
     * Bảng hiện ngay lúc ngón tay còn đang đặt ở nước cuối, nên cú nhấc tay sẽ rơi trúng nút trên bảng rồi mất luôn phần thưởng.
     * Vì vậy trong nửa giây đầu bảng chưa nhận bấm, và cú bấm nào không bắt đầu trên bảng thì không tính.
     */
    const CHO_BAM = 450;
    function khoaBam(bang) {
      const luc = root.performance.now();
      let cham = false;
      const som = () => root.performance.now() - luc < CHO_BAM;
      const bo = (ev) => {
        ev.preventDefault();
        ev.stopImmediatePropagation();
      };
      bang.addEventListener('pointerdown', () => (cham = !som()), true);
      bang.addEventListener('click', (ev) => ev.isTrusted && (som() || (ev.detail > 0 && !cham)) && bo(ev), true);
      bang.addEventListener(
        'keydown',
        (ev) => ev.isTrusted && (som() || ev.repeat) && ev.key !== 'Tab' && bo(ev),
        true,
      );
      bang.addEventListener('cancel', (ev) => ev.isTrusted && som() && bo(ev), true);
    }
    function openCard(won, result) {
      closeCard();
      card = el('dialog', 'hsk-card' + (won ? ' is-win' : ' is-loss') + (kit.reducedMotion ? ' is-tinh' : ''));
      card.tabIndex = -1;
      card.setAttribute('aria-labelledby', 'hskCardTitle');
      const ct = kit.caoThu;
      const cur = manThuc();
      if (won) {
        const soDat = !ct && mucSao.length > 1 ? Math.max(1, sao) : 0;
        const cuoiMs = kit.reducedMotion ? 0 : soDat ? 180 + (soDat - 1) * 280 + 300 : 260;
        const quaMs = kit.reducedMotion ? 0 : cuoiMs + 320;
        card.style.setProperty('--cuoi', cuoiMs + 'ms');
        card.style.setProperty('--qua', quaMs + 'ms');
      }
      const cauThi = soThi();
      const last = won && !ct && kit.stage >= MAX_STAGE;
      const title = el(
        'h2',
        'hsk-title',
        ct
          ? won
            ? 'Xong màn Cao Thủ ' + ct
            : 'Chưa qua màn Cao Thủ ' + ct
          : cauThi
            ? won
              ? 'Xong màn thi ' + cauThi
              : result.title || 'Chưa qua màn thi ' + cauThi
            : last
              ? 'Trọn ' + MAX_STAGE + ' màn!'
              : won
                ? 'Xong màn ' + kit.stage
                : result.title || 'Chưa qua màn ' + kit.stage,
      );
      title.id = 'hskCardTitle';
      nguoiEl = null;
      if (won && nguoi && nguoi.anh) {
        // Thắng: người giữ trò đứng giữa bàn của mình, vẫy tay sau ba ngôi sao
        nguoiEl = el('div', 'hsk-canh');
        nguoiEl.style.setProperty('--nen', 'url(' + nguoi.nen + ')');
        const anh = el('img');
        anh.src = nguoi.anh;
        anh.alt = nguoi.ten;
        const loi = (!ct && sao === 3 && nguoi.sao3 && kit.stage % 2 ? nguoi.sao3 : nguoi.thang) || ['Hay lắm!'];
        nguoiEl.append(anh, el('p', '', loi[((ct || kit.stage) + runCount) % loi.length]));
        card.append(nguoiEl, title);
      } else card.append(title);
      if (won && !ct && mucSao.length > 1) card.append(hangSao());
      if (nguoi && !nguoiEl) {
        nguoiEl = el('div', 'hsk-nguoi');
        const mat = el('img');
        mat.src = nguoi.mat;
        mat.alt = nguoi.ten;
        nguoiEl.append(
          mat,
          el(
            'p',
            '',
            won
              ? (nguoi.thang || ['Hay lắm!'])[(ct || kit.stage) % (nguoi.thang || [1]).length]
              : (nguoi.thua || [''])[runCount % (nguoi.thua || [1]).length],
          ),
        );
        card.append(nguoiEl);
      }
      if (result.art) {
        const img = el('img', 'hsk-art');
        img.src = result.art;
        img.alt = result.artTitle || '';
        card.append(img);
      }
      if (won) {
        rewardEl = el('p', 'hsk-reward', rewardText || (embedded ? 'Đang gói quà…' : 'Chơi thử, không có quà'));
        rewardEl.setAttribute('aria-live', 'polite');
        card.append(rewardEl);
      }
      if (result.note) card.append(el('p', 'hsk-note', result.note));
      // còn quyền hồi sinh thì ván này chưa ghi là thua, nên tính thêm nó vào
      if (!won && (truot[0] === cur ? truot[1] : 0) + (defeatSent ? 0 : 1) > 2)
        card.append(
          el(
            'p',
            'hsk-note hsk-giup',
            result.revive
              ? 'Màn này khó thật. Chơi lại thì ván sau nhẹ hơn một chút.'
              : 'Màn này khó thật. Ván sau nhẹ hơn một chút.',
          ),
        );
      const stats = el('dl', 'hsk-stats');
      for (const [label, value] of result.stats || []) {
        const cell = el('div');
        cell.append(el('dt', '', label), el('dd', '', String(value)));
        stats.append(cell);
      }
      if (stats.childElementCount) card.append(stats);

      const actions = el('div', 'hsk-actions');
      const ke = thiKe();
      if (won && ct) {
        actions.append(button('Màn Cao Thủ ' + (ct + 1), () => go(MAX_STAGE + ct + 1), true));
      } else if (won && cauThi) {
        const thieu = sao < 3 && mucSao.length > 1;
        if (ke)
          actions.append(
            button((ke.sao ? 'Thi lại màn thi ' : 'Màn thi ') + (deThi.indexOf(ke) + 1), () => go(ke.man), true),
          );
        if (thieu || !ke) actions.append(button(thieu ? 'Chơi lại lấy đủ sao' : 'Chơi lại', restart, !ke && thieu));
      } else if (won && kit.stage < MAX_STAGE) {
        actions.append(button('Màn ' + (kit.stage + 1), () => go(kit.stage + 1), true));
        actions.append(button(sao < 3 && mucSao.length > 1 ? 'Chơi lại lấy đủ sao' : 'Chơi lại', restart));
      } else if (won && coCaoThu) {
        actions.append(button('Vào chặng Cao Thủ', () => go(MAX_STAGE + caoThuXong + 1), true));
        actions.append(button('Chơi lại', restart));
      } else if (won) {
        actions.append(button('Chơi lại', restart, true));
      } else {
        if (result.revive) {
          actions.append(
            button(
              result.revive.label,
              () => {
                closeCard();
                runState = 'playing';
                tickClock(true);
                result.revive.run();
              },
              true,
            ),
          );
        }
        actions.append(button('Chơi lại', restart, !result.revive));
      }
      for (const extra of result.actions || []) {
        actions.append(
          button(extra.label, () => {
            hideCard();
            extra.run();
          }),
        );
      }
      const nutVe = button('Về trại', veTrai);
      nutVe.classList.add('hsk-ve');
      actions.append(nutVe);
      card.append(actions);
      // Phím Esc: thắng thì sang màn kế, thua thì chơi lại, để bàn không bị bỏ trống.
      card.addEventListener('cancel', (ev) => {
        ev.preventDefault();
        if (won && ct) go(MAX_STAGE + ct + 1);
        else if (won && cauThi) {
          if (ke) go(ke.man);
          else veTrai();
        } else if (won && kit.stage < MAX_STAGE) go(kit.stage + 1);
        else if (won && coCaoThu) go(MAX_STAGE + caoThuXong + 1);
        else restart();
      });
      card.addEventListener('keydown', (ev) => {
        if ((ev.key === 'Enter' || ev.key === ' ') && ev.target === card) {
          const dau = actions.querySelector('.hsk-btn');
          if (dau) {
            ev.preventDefault();
            dau.click();
          }
        }
      });
      doc.body.append(card);
      khoaBam(card);
      card.showModal();
      if (!dungPhim) card.focus({ preventScroll: true });
      if (won) {
        const sao3Dat = !ct && (Boolean(mucSao[2] && mucSao[2][0]) || sao >= 3);
        tungGiay(sao3Dat ? 44 : 22, nguoiEl && nguoiEl.classList.contains('hsk-canh') ? nguoiEl : card);
      }
      announce(
        title.textContent +
          (won && !ct && mucSao.length > 1 ? '. ' + sao + ' sao' : '') +
          (result.note ? '. ' + result.note : ''),
      );
    }

    function closeCard() {
      while (henSao.length) root.clearTimeout(henSao.pop());
      if (help) {
        help.remove();
        help = null;
        applyPause();
      }
      if (!card) return;
      const old = card;
      card = null;
      rewardEl = null;
      old.remove();
    }
    /** Cất tạm bảng kết quả (xem tua nhanh, soi lại bàn) rồi mở lại bằng showCard. */
    function hideCard() {
      if (card && card.open) card.close();
    }
    function showCard() {
      if (card && !card.open) card.showModal();
      else if (!card && runState === 'won' && lastWin) openCard(true, lastWin);
    }

    // ---- Hướng dẫn -------------------------------------------------------------------------------------------------
    let help = null;
    function showHelp() {
      if (!game.help || kit.isCardOpen()) return;
      if (game.onHelp) game.onHelp();
      help = el('dialog', 'hsk-card hsk-help');
      help.tabIndex = -1;
      help.setAttribute('aria-labelledby', 'hskHelpTitle');
      help.setAttribute('closedby', 'any'); // chạm ra ngoài là đóng
      const title = el('h2', 'hsk-title', 'Cách chơi');
      title.id = 'hskHelpTitle';
      const list = el('ul', 'hsk-help-list');
      for (const [head, body] of game.help) {
        const li = el('li');
        li.append(el('strong', '', head), doc.createTextNode(' ' + body));
        list.append(li);
      }
      if (game.sao) {
        const li = el('li');
        li.append(
          el('strong', '', 'Ba sao.'),
          doc.createTextNode(
            ' Qua màn được một sao. Thêm một sao nếu ' +
              nhanSao()
                .map((t) => t.charAt(0).toLowerCase() + t.slice(1))
                .join(', thêm một nếu ') +
              '.',
          ),
        );
        list.append(li);
      }
      const actions = el('div', 'hsk-actions');
      const node = help;
      actions.append(button('Chơi tiếp', () => node.close(), true));
      help.append(title, list, actions);
      applyPause();
      help.addEventListener('close', () => {
        node.remove();
        if (help === node) help = null;
        applyPause();
      });
      doc.body.append(help);
      help.showModal();
      if (!dungPhim) help.focus({ preventScroll: true });
    }

    // ---- Thông báo -------------------------------------------------------------------------------------------------
    let toastEl = null;
    let toastTimer = 0;
    let liveEl = null;
    function toast(text, ms) {
      if (!toastEl) {
        toastEl = el('div', 'hsk-toast');
        doc.body.append(toastEl);
      }
      toastEl.textContent = text;
      toastEl.classList.add('is-on');
      root.clearTimeout(toastTimer);
      toastTimer = root.setTimeout(() => toastEl.classList.remove('is-on'), ms || 2200);
      announce(text);
    }
    function announce(text) {
      if (!liveEl) {
        liveEl = el('div', 'hsk-live');
        liveEl.setAttribute('role', 'status');
        liveEl.setAttribute('aria-live', 'polite');
        doc.body.append(liveEl);
      }
      liveEl.textContent = text;
    }

    // ---- Tin từ trang trại -----------------------------------------------------------------------------------------
    function applyRecord(record) {
      if (!record || typeof record !== 'object') return;
      kit.unlocked = Math.max(kit.unlocked, clampStage(record.unlockedStage));
      finished = finished || Number(record.clearedStages) >= MAX_STAGE;
      if (coCaoThu && Number.isFinite(Number(record.ct)))
        caoThuXong = Math.max(caoThuXong, Math.max(0, Math.min(MAX_CT, Math.floor(Number(record.ct)))));
      if (typeof record.sao === 'string') kit.saoMan = record.sao.slice(0, MAX_STAGE);
      kit.best = Math.max(kit.best, Math.floor(Number(record.bestScore) || 0));
      kit.bestCombo = Math.max(kit.bestCombo, Math.floor(Number(record.bestCombo) || 0));
    }

    function handleMessage(ev) {
      if (!isFromFarm(ev)) return;
      const data = ev.data;
      if (!data || typeof data !== 'object' || data.channel !== CHANNEL || data.gameId !== game.id) return;
      if (!token || data.token !== token) return;
      switch (data.type) {
        case 'init':
          applyRecord(data.record || data.state);
          if (data.nguoi) nguoi = data.nguoi;
          if (Array.isArray(data.deThi) && data.deThi.length)
            deThi = data.deThi.map((q) => ({
              man: clampStage(q.man),
              sao: Math.max(0, Math.min(3, Math.floor(Number(q.sao)) || 0)),
            }));
          if (data.vanDo && typeof data.vanDo === 'object') vanDo = data.vanDo;
          if (Array.isArray(data.truot))
            truot = [chuanMan(data.truot[0]), Math.max(0, Math.min(99, Math.floor(Number(data.truot[1])) || 0))];
          if (typeof data.dayKey === 'string') dayKey = data.dayKey.slice(0, 16);
          if (typeof data.reducedMotion === 'boolean') kit.reducedMotion = kit.reducedMotion || data.reducedMotion;
          if (game.setReducedMotion) game.setReducedMotion(kit.reducedMotion);
          if (typeof data.soundEnabled === 'boolean') setSound(data.soundEnabled);
          firstLoad(data.startStage);
          break;
        case 'goto-stage':
          go(data.stage);
          break;
        case 'restart':
          restart();
          break;
        case 'help':
          showHelp();
          break;
        case 'audio-sync':
          setSound(typeof data.soundEnabled === 'boolean' ? data.soundEnabled : !data.muted);
          break;
        case 'luu': // trang trại sắp đóng khung
          tuGiu();
          break;
        case 'visibility-pause':
          setPaused(data.paused);
          break;
        case 'molly-boost': {
          // Vật phẩm có thể kết thúc ván ngay: báo "đã dùng" trước, rồi mới tới tin thắng của cùng lượt đó.
          const held = [];
          let res = { ok: false, msgVi: 'Chỉ dùng được khi ván đang diễn ra!' };
          if (runState === 'playing' && game.applyBoost) {
            heldPosts = held;
            try {
              res = game.applyBoost();
            } finally {
              heldPosts = null;
            }
          }
          post('boost-applied', { ok: Boolean(res.ok), msgVi: res.msgVi });
          for (const [type, extra] of held) post(type, extra);
          break;
        }
        case 'victory-result': {
          if (runState !== 'won' || Number(data.stage) !== manThuc()) break;
          const text =
            data.quaVi ||
            formatReward(Math.floor(Number(data.sickleEarned) || 0), Math.floor(Number(data.starsEarned) || 0));
          rewardText = text;
          if (data.loiVi && nguoiEl) nguoiEl.querySelector('p').textContent = data.loiVi;
          if (rewardEl) rewardEl.classList.toggle('co-qua', Boolean(data.coQua));
          if (rewardEl && rewardText) rewardEl.textContent = rewardText;
          if (rewardEl && data.extraVi) rewardEl.append(el('small', '', String(data.extraVi)));
          break;
        }
        default:
          break;
      }
    }

    let soundOn = readNumber('muted', 0) !== 1;
    function setSound(on) {
      soundOn = Boolean(on);
      writeNumber('muted', soundOn ? 0 : 1);
      if (root.HSFoley && root.HSFoley.setMuted) root.HSFoley.setMuted(!soundOn);
      if (soundOn && root.HSFoley && root.HSFoley.unlock) root.HSFoley.unlock();
      if (game.setSound) game.setSound(soundOn);
      syncBar();
    }
    kit.isSoundOn = () => soundOn;
    kit.setSound = setSound;

    // ---- Khởi động -------------------------------------------------------------------------------------------------
    function firstLoad(stage) {
      if (started) return;
      started = true;
      const wanted = chuanMan(stage || kit.unlocked);
      if (embedded) {
        const ok =
          wanted <= MAX_STAGE
            ? Math.min(wanted, kit.unlocked)
            : coCaoThu && finished && wanted === MAX_STAGE + caoThuXong + 1
              ? wanted
              : kit.unlocked;
        mo(ok);
      } else {
        mo(wanted);
      }
      if (game.onStarted) game.onStarted();
    }
    function start() {
      root.addEventListener('message', handleMessage);
      doc.addEventListener('visibilitychange', () => {
        tuGiu();
        applyPause();
      });
      if (game.goi && embedded) root.setInterval(tuGiu, 3000);
      root.addEventListener('pagehide', () => {
        if (runState === 'playing') tickClock(false);
        if (game.setPaused) game.setPaused(true);
      });
      root.addEventListener('pageshow', (ev) => {
        if (ev.persisted) applyPause();
      });
      if (embedded) {
        post('ready', { hasHelp: Boolean(game.help) });
        // Trang trại không trả lời thì vẫn cho chơi từ màn 1 thay vì để màn hình trống.
        root.setTimeout(() => firstLoad(1), 2500);
        return;
      }
      // Mở thẳng tệp để thử: tự vẽ thanh màn chơi và nhận ?stage=
      buildBar();
      const wanted = Number(params.get('stage'));
      if (wanted >= 1 && wanted <= MAX_STAGE) kit.unlocked = Math.max(kit.unlocked, clampStage(wanted));
      setSound(soundOn);
      firstLoad(wanted >= 1 ? wanted : kit.unlocked);
    }

    let bar = null;
    function buildBar() {
      bar = el('div', 'hsk-bar');
      const icon = (label, name, onClick) => {
        const b = button(label, onClick);
        b.dataset.hsk = name;
        return b;
      };
      const prev = icon('‹', 'prev', () => go(manThuc() - 1));
      prev.setAttribute('aria-label', 'Màn trước');
      const next = icon('›', 'next', () => go(manThuc() + 1));
      next.setAttribute('aria-label', 'Màn sau');
      const label = el('span', 'hsk-bar-stage');
      label.dataset.hsk = 'stage';
      bar.append(prev, label, next, icon('Chơi lại', 'restart', restart));
      if (game.help) bar.append(icon('Cách chơi', 'help', showHelp));
      bar.append(icon('', 'sound', () => setSound(!soundOn)));
      doc.body.classList.add('hsk-standalone');
      doc.body.prepend(bar);
    }
    function syncBar() {
      if (!bar) return;
      const get = (name) => bar.querySelector('[data-hsk="' + name + '"]');
      const cur = manThuc();
      get('stage').textContent = kit.caoThu > 0 ? 'Cao Thủ ' + kit.caoThu : 'Màn ' + kit.stage + '/' + MAX_STAGE;
      get('prev').disabled = cur <= 1;
      get('next').disabled = !coCaoThu ? cur >= MAX_STAGE : cur >= MAX_STAGE + MAX_CT;
      get('sound').textContent = soundOn ? 'Tắt tiếng' : 'Bật tiếng';
    }

    return kit;
  }
})(typeof window !== 'undefined' ? window : globalThis);
