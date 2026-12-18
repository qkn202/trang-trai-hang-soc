(function () {
  "use strict";

  const START_COINS = 20000;
  const INCOME_GAIN = 10000;
  const AID_GAIN = 20000;
  const TAX_GAIN = 30000;
  const STEAL_AMOUNT = 20000;
  const ASSASSINATE_COST = 30000;
  const COUP_COST = 70000;
  const MANDATORY_COUP_AT = 100000;
  const WIN_WALLET_REWARD = 150000;
  const LOSE_CURSE_MINUTES = 5;
  const MAX_LOG_ITEMS = 28;
  const VISIBLE_LOG_ITEMS = 2;
  const EXPANDED_LOG_ITEMS = 8;
  const MAX_BLUFF_CHARS = 110;

  const DEFAULT_ART = {
    goblin: "./assets/coup-art/card_goblin.webp",
    auror: "./assets/coup-art/card_auror.webp",
    assassin: "./assets/coup-art/card_assassin.webp",
    protector: "./assets/coup-art/card_protector.webp",
    diviner: "./assets/coup-art/card_diviner.webp",
    back: "./assets/coup-art/card_back.webp",
    table: "./assets/coup-art/table_bg.webp",
  };

  let customArtOverrides = null;

  function setAssets(map) {
    if (!map || typeof map !== "object") {
      customArtOverrides = null;
      return;
    }
    customArtOverrides = Object.assign({}, DEFAULT_ART, map);
  }

  function resolveArt(key, ctx) {
    if (ctx && ctx.artMap && ctx.artMap[key]) return ctx.artMap[key];
    if (customArtOverrides && customArtOverrides[key]) return customArtOverrides[key];
    if (typeof window !== "undefined" && window.FLOO_COUP_ART && window.FLOO_COUP_ART[key]) {
      return window.FLOO_COUP_ART[key];
    }
    return DEFAULT_ART[key] || DEFAULT_ART.back;
  }

  const ROLES = {
    goblin: {
      id: "goblin",
      icon: "🏦",
      name: "Yêu Tinh Gringotts",
      short: "Yêu Tinh",
      brief: "+30k · Cản Cú",
      power: "Mở Hầm Vàng +30k G · Hóa giải Cú Gửi Vàng",
      artKey: "goblin",
    },
    auror: {
      id: "auror",
      icon: "⚡",
      name: "Thần Sáng",
      short: "Thần Sáng",
      brief: "Tịch thu 20k",
      power: "Bùa Tịch Thu 20k G · Hóa giải Bùa Tịch Thu",
      artKey: "auror",
    },
    assassin: {
      id: "assassin",
      icon: "🐍",
      name: "Tử Thần Thực Tử",
      short: "Thực Tử",
      brief: "Hắc Ám -30k",
      power: "Lời Nguyền Hắc Ám (-30k G, buộc mục tiêu hạ 1 lá)",
      artKey: "assassin",
    },
    protector: {
      id: "protector",
      icon: "🦌",
      name: "Thần Hộ Mệnh",
      short: "Hộ Mệnh",
      brief: "Cản Hắc Ám",
      power: "Expecto Patronum! Hóa giải Lời Nguyền Hắc Ám",
      artKey: "protector",
    },
    diviner: {
      id: "diviner",
      icon: "🔮",
      name: "Nhà Tiên Tri",
      short: "Tiên Tri",
      brief: "Xoay TG · Cản",
      power: "Xoay Thời Gian (đổi 2 lá) · Hóa giải Bùa Tịch Thu",
      artKey: "diviner",
    },
  };

  const ROLE_LIST = ["goblin", "auror", "assassin", "protector", "diviner"];

  const ACTIONS = {
    income: {
      id: "income",
      icon: "🪙",
      label: "Nhặt Sickle",
      shortBtn: "🪙 +10k",
      sub: "+10k G · An toàn, không bị hóa giải",
      cost: 0,
      needsTarget: false,
      claimRole: null,
      blockRoles: [],
    },
    aid: {
      id: "aid",
      icon: "🦅",
      label: "Cú Gửi Vàng",
      shortBtn: "🦅 Cú +20k",
      sub: "+20k G · Yêu Tinh Gringotts có thể hóa giải",
      cost: 0,
      needsTarget: false,
      claimRole: null,
      blockRoles: ["goblin"],
    },
    tax: {
      id: "tax",
      icon: "🏦",
      label: "Mở Hầm Vàng",
      shortBtn: "🏦 Hầm +30k",
      sub: "+30k G · Khai Yêu Tinh Gringotts",
      cost: 0,
      needsTarget: false,
      claimRole: "goblin",
      blockRoles: [],
    },
    steal: {
      id: "steal",
      icon: "⚡",
      label: "Bùa Tịch Thu",
      shortBtn: "⚡ Tịch thu",
      sub: "Tịch thu 20k G · Khai Thần Sáng",
      cost: 0,
      needsTarget: true,
      claimRole: "auror",
      blockRoles: ["auror", "diviner"],
    },
    assassinate: {
      id: "assassinate",
      icon: "🐍",
      label: "Lời Nguyền Hắc Ám",
      shortBtn: "🐍 Hắc Ám -30k",
      sub: "-30k G · Khai Tử Thần Thực Tử",
      cost: ASSASSINATE_COST,
      needsTarget: true,
      claimRole: "assassin",
      blockRoles: ["protector"],
    },
    exchange: {
      id: "exchange",
      icon: "⏳",
      label: "Xoay Thời Gian",
      shortBtn: "⏳ Xoay TG",
      sub: "Bốc 2 lá đổi bài · Khai Nhà Tiên Tri",
      cost: 0,
      needsTarget: false,
      claimRole: "diviner",
      blockRoles: [],
    },
    coup: {
      id: "coup",
      icon: "💀",
      label: "Avada Kedavra",
      shortBtn: "💀 Avada -70k",
      sub: "-70k G · Lời Nguyền Chết Chóc (không thể hóa giải)",
      cost: COUP_COST,
      needsTarget: true,
      claimRole: null,
      blockRoles: [],
    },
  };

  const FALLBACK_USERS = [
    { id: "aries", name: "Aries", icon: "🐍", house: "slytherin", color: "#10b981" },
    { id: "kimchi", name: "Kimchi", icon: "🦡", house: "hufflepuff", color: "#f59e0b" },
    { id: "pangting", name: "pangting", icon: "🦅", house: "ravenclaw", color: "#3b82f6" },
    { id: "minhanh", name: "Minh Anh", icon: "🦁", house: "gryffindor", color: "#ef4444" },
    { id: "haidang", name: "Hải Đăng", icon: "🦀", house: "gryffindor", color: "#fb7185" },
    { id: "thaovy", name: "Thảo Vy", icon: "🦉", house: "ravenclaw", color: "#60a5fa" },
  ];

  const BANTER = {
    income: [
      "«Nhặt ít Sickle rơi bên Hẻm Xéo cho chắc cốp!»",
      "«Tích tiểu thành đại, cứ nhặt +10k G nhẹ nhàng.»",
    ],
    aid: [
      "«Gọi cú đưa thư mang 20k G tới — Yêu Tinh nào dám cản?»",
      "«Cú từ Gringotts bay ngang bàn, nhận lẹ +20k G!»",
    ],
    tax: [
      "«Chìa khóa hầm 713 chính chủ nha, mở lấy +30k G!»",
      "«Yêu Tinh Gringotts mở kho — ai nghi cứ rót Chân Dược!»",
    ],
    steal: [
      "«Accio túi Galleons nào! Thần Sáng thu giữ 20k G!»",
      "«Lệnh tuần tra Bộ Pháp Thuật — nộp 20k G ngay!»",
    ],
    assassinate: [
      "«Dấu Hiệu Hắc Ám hiện trên bầu trời — ai dám thề có Hộ Mệnh?»",
      "«Chi 30k G triệu hồi Lời Nguyền Hắc Ám! Không cản là hạ lá!»",
    ],
    exchange: [
      "«Vặn Xoay Thời Gian nhìn trước tương lai, đổi 2 lá mới!»",
      "«Quả cầu pha lê hé lộ định mệnh — Nhà Tiên Tri xoay bài!»",
    ],
    bluffCaught: [
      "3 giọt Chân Dược của thầy Snape linh nghiệm tức thì — Bế Quan vỡ vụn!",
      "Mộc sáp BẠI LỘ đóng thẳng lên bàn — khai giả bị tóm gọn!",
    ],
    truthProven: [
      "Lá bài lật ra chính chủ 100% — kẻ rót thuốc uống nhầm mất 1 lá!",
      "Chứng minh chính chủ xong tráo lá mới ngay — lần sau cẩn thận nhé!",
    ],
    block: [
      "Expecto Patronum! Ánh sáng bạc đẩy lùi đòn ám sát!",
      "Protego! Bùa Hóa Giải bật khiên ngay giữa bàn!",
    ],
    coup: [
      "Tia chớp lục cắt ngang bàn nhung — Avada Kedavra không gì cản nổi!",
      "70k G đổi lấy Lời Nguyền Chết Chóc — hạ bài ngay lập tức!",
    ],
    ghost: [
      "Hùuu~ Bóng Ma Hogwarts nhìn thấu hết bài tụi bay rồi nha 👻",
      "Đừng tin lời nó, nãy nó Bế Quan lừa mình đó 😂👻",
    ],
  };

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function defaultEscapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function defaultNowTime() {
    const d = new Date();
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  function fmtK(amount) {
    const n = Number(amount || 0);
    if (n >= 1000) {
      const k = n / 1000;
      return (Number.isInteger(k) ? String(k) : k.toFixed(1)) + "k";
    }
    return String(n);
  }

  function clampPlayerCount(n) {
    const v = Number(n);
    if (!Number.isFinite(v)) return 4;
    return Math.max(3, Math.min(6, Math.round(v)));
  }

  function sanitizeDraft(text) {
    return String(text || "").replace(/\s+/g, " ").trim().slice(0, MAX_BLUFF_CHARS);
  }

  /* ==========================================================================
     PROCEDURAL WEBAUDIO SFX & ONE-SHOT VFX STATE HELPERS (0 external MP3)
     ========================================================================== */
  let sharedAudioCtx = null;
  const SFX_PRIORITY = {
    click: 1,
    card_flip: 2,
    coin: 3,
    ghost: 3,
    block: 4,
    patronus: 5,
    truth: 5,
    impact: 6,
    bluff: 7,
    avada: 8,
    win: 9,
  };

  function makeEmptyFx() {
    return {
      deltas: {},
      bustedId: null,
      badgeBySeat: {},
      flipped: null,
      stageVfx: "",
      stampText: "",
      stampTone: "",
      sfx: "",
    };
  }

  function ensureFx(game) {
    if (!game.fx || typeof game.fx !== "object") {
      game.fx = makeEmptyFx();
    }
    if (!game.fx.deltas) game.fx.deltas = {};
    if (!game.fx.badgeBySeat) game.fx.badgeBySeat = {};
    return game.fx;
  }

  function recordSfx(game, kind) {
    const fx = ensureFx(game);
    if ((SFX_PRIORITY[kind] || 0) >= (SFX_PRIORITY[fx.sfx] || 0)) {
      fx.sfx = kind;
    }
  }

  function recordCoinDelta(game, playerId, amount, toneOverride) {
    if (!playerId || !amount) return;
    const fx = ensureFx(game);
    const prev = fx.deltas[playerId] ? Number(fx.deltas[playerId].raw || 0) : 0;
    const next = prev + amount;
    if (next === 0) {
      delete fx.deltas[playerId];
      return;
    }
    const sign = next > 0 ? "+" : "-";
    fx.deltas[playerId] = {
      raw: next,
      text: sign + fmtK(Math.abs(next)),
      tone: toneOverride || (next > 0 ? "gain" : "loss"),
    };
    recordSfx(game, "coin");
  }

  function recordSeatBadge(game, playerId, text, tone) {
    if (!playerId || !text) return;
    const fx = ensureFx(game);
    fx.badgeBySeat[playerId] = { text, tone: tone || "gold" };
  }

  function recordStageVfx(game, vfxType, stampText, stampTone) {
    const fx = ensureFx(game);
    if (vfxType) fx.stageVfx = vfxType;
    if (stampText) {
      fx.stampText = stampText;
      fx.stampTone = stampTone || "gold";
    }
  }

  function playCoupSfx(game, kind) {
    if (!kind || game.sfxEnabled === false) return;
    try {
      const AC = typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext);
      if (!AC) return;
      if (!sharedAudioCtx) sharedAudioCtx = new AC();
      if (sharedAudioCtx.state === "suspended") {
        sharedAudioCtx.resume().catch(() => {});
      }
      const ctx = sharedAudioCtx;
      const now = ctx.currentTime;
      const tone = (freq, startOff, dur, type, vol, endFreq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type || "sine";
        osc.frequency.setValueAtTime(freq, now + startOff);
        if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + startOff + dur);
        gain.gain.setValueAtTime(0.0001, now + startOff);
        gain.gain.linearRampToValueAtTime(vol, now + startOff + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + startOff + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + startOff);
        osc.stop(now + startOff + dur + 0.02);
      };

      if (kind === "click") {
        tone(560, 0, 0.055, "triangle", 0.032, 760);
      } else if (kind === "card_flip") {
        tone(340, 0, 0.065, "triangle", 0.035, 620);
        tone(720, 0.04, 0.07, "sine", 0.024, 520);
      } else if (kind === "coin") {
        tone(920, 0, 0.11, "sine", 0.042);
        tone(1380, 0.055, 0.15, "sine", 0.038);
      } else if (kind === "ghost") {
        tone(420, 0, 0.22, "sine", 0.03, 560);
        tone(560, 0.16, 0.2, "sine", 0.024, 360);
      } else if (kind === "block") {
        tone(440, 0, 0.14, "triangle", 0.042, 659);
        tone(659, 0.06, 0.18, "sine", 0.038, 880);
      } else if (kind === "patronus") {
        tone(587.3, 0, 0.18, "sine", 0.04, 880);
        tone(880, 0.07, 0.24, "triangle", 0.04, 1174.6);
        tone(1174.6, 0.14, 0.26, "sine", 0.035);
      } else if (kind === "truth") {
        tone(523.25, 0, 0.11, "triangle", 0.042);
        tone(659.25, 0.06, 0.12, "triangle", 0.042);
        tone(783.99, 0.12, 0.2, "sine", 0.048);
      } else if (kind === "bluff") {
        tone(392, 0, 0.12, "sawtooth", 0.03, 311);
        tone(277, 0.09, 0.22, "triangle", 0.045, 196);
      } else if (kind === "impact") {
        tone(155, 0, 0.18, "sine", 0.07, 48);
        tone(310, 0.01, 0.08, "triangle", 0.038, 120);
      } else if (kind === "avada") {
        tone(740, 0, 0.09, "sawtooth", 0.038, 180);
        tone(160, 0.04, 0.24, "sine", 0.075, 44);
        tone(520, 0.02, 0.14, "triangle", 0.032, 95);
      } else if (kind === "win") {
        tone(523.25, 0, 0.12, "triangle", 0.042);
        tone(659.25, 0.08, 0.12, "triangle", 0.042);
        tone(783.99, 0.16, 0.14, "triangle", 0.048);
        tone(1046.5, 0.24, 0.34, "sine", 0.052);
      }
    } catch (_) {
      // Safely ignore restricted audio contexts
    }
  }

  function buildFreshDeck() {
    const deck = [];
    for (const r of ROLE_LIST) {
      deck.push(r, r, r);
    }
    return shuffle(deck);
  }

  function buildSeats(ctx, count) {
    const targetCount = clampPlayerCount(count || (ctx && ctx.playerCount) || 4);
    const rawUsers = Array.isArray(ctx && ctx.users) && ctx.users.length ? ctx.users : FALLBACK_USERS;
    const active = (ctx && ctx.activeUser) || rawUsers[0] || FALLBACK_USERS[0];
    const others = shuffle(rawUsers.filter((u) => u && u.id !== active.id));
    const chosen = [active];
    for (const u of others) {
      if (chosen.length >= targetCount) break;
      chosen.push(u);
    }
    for (const fb of FALLBACK_USERS) {
      if (chosen.length >= targetCount) break;
      if (!chosen.some((x) => x.id === fb.id)) chosen.push(fb);
    }
    return chosen;
  }

  function setSpotlight(game, patch) {
    game.spotlight = Object.assign(
      {
        roleKey: "back",
        title: "Mật Hội",
        actorName: "",
        targetName: "",
        badgeText: "🎭 Bàn Mật Hội khai cuộc",
        badgeTone: "gold",
        speech: "",
        stampText: "",
        stampTone: "",
        cardFlipped: false,
      },
      patch || {}
    );
  }

  function createFreshGameState(ctx, opts) {
    const desiredCount = clampPlayerCount((opts && opts.playerCount) || (ctx && ctx.playerCount) || 4);
    const deck = buildFreshDeck();
    const seats = buildSeats(ctx, desiredCount);
    const players = seats.map((u, idx) => ({
      id: u.id,
      name: u.name,
      icon: u.icon || "✨",
      house: u.house || "",
      color: u.color || "#f59e0b",
      isAi: idx !== 0,
      coins: START_COINS,
      cards: [
        { role: deck.pop(), revealed: false },
        { role: deck.pop(), revealed: false },
      ],
    }));

    const bluffCounts = {};
    for (const p of players) bluffCounts[p.id] = 0;

    const game = {
      version: 2,
      playerCount: players.length,
      round: 1,
      turnIndex: 0,
      phase: "action",
      autoAi: opts && typeof opts.autoAi === "boolean" ? opts.autoAi : true,
      sfxEnabled: opts && typeof opts.sfxEnabled === "boolean" ? opts.sfxEnabled : true,
      expanded: Boolean(opts && opts.expanded),
      reviewBoard: false,
      showRules: false,
      showFullLog: false,
      bluffDraft: "",
      handPreviewFlipped: {},
      uiTargetAction: null,
      lastFx: "",
      fxSeq: 0,
      fx: makeEmptyFx(),
      rewardsSettled: false,
      winnerId: null,
      bluffKingId: null,
      bluffCounts,
      deck,
      players,
      pending: null,
      spotlight: null,
      log: [],
      logSeq: 0,
    };

    setSpotlight(game, {
      roleKey: "back",
      title: "Ẩn Danh",
      actorName: players[0].name,
      targetName: "",
      badgeText: `🃏 ${players.length} phù thủy nhập bàn`,
      badgeTone: "gold",
      speech: `Mỗi phù thủy giữ 2 lá Tarot Ẩn Danh và 20k G. Tới lượt ${players[0].name} ra đòn mở màn!`,
      stampText: "",
      stampTone: "",
      cardFlipped: false,
    });

    pushLog(
      game,
      "info",
      `🎭 Mật Hội khai cuộc (${players.length} phù thủy · 20k G/người) · Tới lượt ${players[0].name}.`
    );

    return game;
  }

  function pushLog(game, type, text) {
    game.logSeq = (game.logSeq || 0) + 1;
    game.log = game.log || [];
    game.log.push({ id: game.logSeq, type: type || "info", text });
    if (game.log.length > MAX_LOG_ITEMS) {
      game.log = game.log.slice(-MAX_LOG_ITEMS);
    }
  }

  function getPlayer(game, id) {
    return (game.players || []).find((p) => p.id === id) || null;
  }

  function aliveCardsOf(player) {
    if (!player || !Array.isArray(player.cards)) return [];
    return player.cards.filter((c) => !c.revealed);
  }

  function isAlive(player) {
    return aliveCardsOf(player).length > 0;
  }

  function alivePlayers(game) {
    return (game.players || []).filter(isAlive);
  }

  function playerHasRole(player, roleId) {
    if (!player || !roleId) return false;
    return player.cards.some((c) => !c.revealed && c.role === roleId);
  }

  function swapCardWithDeck(game, player, roleId) {
    const idx = player.cards.findIndex((c) => !c.revealed && c.role === roleId);
    if (idx < 0) return;
    game.deck.push(player.cards[idx].role);
    game.deck = shuffle(game.deck);
    player.cards[idx] = { role: game.deck.pop(), revealed: false };
    recordSfx(game, "card_flip");
  }

  function recordSuccessfulBluff(game, playerId) {
    if (!playerId) return;
    if (!game.bluffCounts || typeof game.bluffCounts !== "object") game.bluffCounts = {};
    game.bluffCounts[playerId] = Number(game.bluffCounts[playerId] || 0) + 1;
  }

  function computeBluffKingId(game) {
    const counts = game.bluffCounts || {};
    let bestId = null;
    let bestCount = 0;
    for (const p of game.players || []) {
      const c = Number(counts[p.id] || 0);
      if (c > bestCount) {
        bestCount = c;
        bestId = p.id;
      }
    }
    return bestCount >= 1 ? bestId : null;
  }

  function checkAndFinish(game, ctx) {
    const alive = alivePlayers(game);
    if (alive.length > 1) return false;

    const winner = alive[0] || game.players[0];
    game.phase = "finished";
    game.pending = null;
    game.uiTargetAction = null;
    game.winnerId = winner ? winner.id : null;
    game.bluffKingId = computeBluffKingId(game);
    game.reviewBoard = false;
    game.lastFx = "win";
    recordSfx(game, "win");

    if (winner && !game.rewardsSettled) {
      game.rewardsSettled = true;
      recordCoinDelta(game, winner.id, WIN_WALLET_REWARD, "win");
      recordSeatBadge(game, winner.id, "🏆 CHIẾN THẮNG!", "gold");
      recordStageVfx(game, "gold", "🏆 QUÁN QUÂN!", "truth");

      if (ctx && typeof ctx.adjustWallet === "function") {
        ctx.adjustWallet(winner.id, WIN_WALLET_REWARD);
      }
      const losers = game.players.filter((p) => p.id !== winner.id);
      if (ctx && typeof ctx.applyRandomCurse === "function") {
        for (const loser of losers) {
          ctx.applyRandomCurse(loser.id, LOSE_CURSE_MINUTES);
        }
      }

      const survCard = aliveCardsOf(winner)[0] || winner.cards[0];
      const king = game.bluffKingId ? getPlayer(game, game.bluffKingId) : null;
      const kingNote = king
        ? ` · 🎭 Bậc Thầy Bế Quan: ${king.name} (${game.bluffCounts[king.id]} pha)`
        : "";

      setSpotlight(game, {
        roleKey: survCard ? survCard.role : "back",
        title: survCard && ROLES[survCard.role] ? ROLES[survCard.role].short : "Quán Quân",
        actorName: winner.name,
        targetName: "",
        badgeText: "🏆 Quán Quân Mật Hội (+150.000G)",
        badgeTone: "gold",
        speech: `${winner.icon} ${winner.name} làm chủ Mật Hội Phù Thủy và ẵm trọn +150.000 Gals!${kingNote}`,
        stampText: "🏆 QUÁN QUÂN!",
        stampTone: "truth",
        cardFlipped: false,
      });

      pushLog(
        game,
        "win",
        `🏆 ${winner.icon} ${winner.name} đăng quang Quán Quân Mật Hội (+150.000 Gals)${kingNote} · Phe thua dính bùa troll ${LOSE_CURSE_MINUTES} phút!`
      );
      if (ctx && typeof ctx.pushSystemNote === "function") {
        ctx.pushSystemNote(
          `🎭 [Mật Hội] ${winner.icon} ${winner.name} đăng quang Quán Quân Mật Hội (+150.000 Gals)${kingNote}! Phe bại trận dính bùa troll ${LOSE_CURSE_MINUTES} phút 😂`
        );
      }
    }
    return true;
  }

  function advanceTurn(game, ctx) {
    if (checkAndFinish(game, ctx)) return;
    const total = game.players.length;
    let nextIdx = game.turnIndex;
    for (let step = 1; step <= total; step++) {
      const candidate = (game.turnIndex + step) % total;
      if (isAlive(game.players[candidate])) {
        if (candidate <= game.turnIndex) {
          game.round = (game.round || 1) + 1;
        }
        nextIdx = candidate;
        break;
      }
    }
    game.turnIndex = nextIdx;
    game.phase = "action";
    game.pending = null;
    game.uiTargetAction = null;
  }

  function isControlledByActiveUser(game, playerId, ctx) {
    if (!ctx || !ctx.activeUser) return false;
    return ctx.activeUser.id === playerId;
  }

  function shouldAiDecideNow(game, playerId, ctx) {
    if (!game.autoAi) return false;
    if (isControlledByActiveUser(game, playerId, ctx)) return false;
    const p = getPlayer(game, playerId);
    if (!p) return false;
    const activeSeated = ctx && ctx.activeUser && game.players.some((pl) => pl.id === ctx.activeUser.id);
    return activeSeated ? true : p.isAi;
  }

  function aiPickCardIndexToLose(player) {
    const valueMap = {
      goblin: 5,
      auror: 4.5,
      assassin: player.coins >= ASSASSINATE_COST ? 4.8 : 3.8,
      protector: 3.4,
      diviner: 2.8,
    };
    let worstIdx = -1;
    let worstScore = Infinity;
    player.cards.forEach((c, idx) => {
      if (c.revealed) return;
      const sc = (valueMap[c.role] || 3) + Math.random() * 0.4;
      if (sc < worstScore) {
        worstScore = sc;
        worstIdx = idx;
      }
    });
    return worstIdx >= 0 ? worstIdx : player.cards.findIndex((c) => !c.revealed);
  }

  function aiPickExchangeIndices(player, pool, keepCount) {
    const valueMap = {
      goblin: 5.2,
      auror: 4.6,
      assassin: player.coins >= ASSASSINATE_COST ? 5.0 : 4.0,
      protector: 3.6,
      diviner: 2.9,
    };
    const scored = pool.map((role, idx) => ({
      idx,
      role,
      score: (valueMap[role] || 3) + Math.random() * 0.35,
    }));
    scored.sort((a, b) => b.score - a.score);
    if (keepCount === 2 && scored.length >= 3 && scored[0].role === scored[1].role) {
      const diff = scored.slice(2).find((x) => x.role !== scored[0].role);
      if (diff && scored[1].score - diff.score < 0.9) {
        return [scored[0].idx, diff.idx].sort((a, b) => a - b);
      }
    }
    return scored
      .slice(0, keepCount)
      .map((x) => x.idx)
      .sort((a, b) => a - b);
  }

  function countVisibleCopies(game, observerPlayer, roleId) {
    let count = 0;
    for (const p of game.players) {
      for (const c of p.cards) {
        if (c.revealed && c.role === roleId) count++;
        else if (!c.revealed && observerPlayer && p.id === observerPlayer.id && c.role === roleId) count++;
      }
    }
    return count;
  }

  function revealCardAndContinue(game, victimId, cardIndex, afterLose, ctx) {
    const victim = getPlayer(game, victimId);
    if (!victim) {
      advanceTurn(game, ctx);
      return;
    }
    let idx = cardIndex;
    if (idx < 0 || idx >= victim.cards.length || victim.cards[idx].revealed) {
      idx = victim.cards.findIndex((c) => !c.revealed);
    }
    if (idx >= 0) {
      victim.cards[idx].revealed = true;
      const fx = ensureFx(game);
      fx.flipped = { playerId: victim.id, cardIndex: idx };
      if (!fx.bustedId) fx.bustedId = victim.id;
      if (!fx.badgeBySeat[victim.id]) {
        recordSeatBadge(game, victim.id, "💀 HẠ LÁ!", "danger");
      }
      recordSfx(game, "impact");
      const roleInfo = ROLES[victim.cards[idx].role];
      pushLog(
        game,
        "bluff",
        `💔 ${victim.name} lật hạ ${roleInfo.icon} ${roleInfo.short}` +
          (isAlive(victim) ? ` (còn 1 lá Ẩn Danh).` : ` · 👻 hóa Bóng Ma Hogwarts!`)
      );
    }

    if (checkAndFinish(game, ctx)) return;

    if (!afterLose || afterLose.type === "next_turn") {
      advanceTurn(game, ctx);
      return;
    }

    if (afterLose.type === "resolve_action") {
      resolveAction(game, afterLose.actionCtx, ctx);
      return;
    }

    if (afterLose.type === "enter_block_window") {
      const act = afterLose.actionCtx;
      const target = getPlayer(game, act.targetId);
      if (!target || !isAlive(target)) {
        advanceTurn(game, ctx);
        return;
      }
      game.phase = "react_action";
      game.pending = {
        actorId: act.actorId,
        actionId: act.actionId,
        claimRole: act.claimRole,
        targetId: act.targetId,
        costPaid: act.costPaid,
        actionWasBluff: Boolean(act.actionWasBluff),
        passedIds: [],
        awaitingIds: [target.id],
        canChallenge: false,
        canBlock: true,
        blockRoles: act.blockRoles.slice(),
        blockerPoolIds: [target.id],
        actionChallenged: true,
      };
      return;
    }

    advanceTurn(game, ctx);
  }

  function triggerLoseInfluence(game, victimId, reasonText, afterLose, ctx) {
    const victim = getPlayer(game, victimId);
    if (!victim || !isAlive(victim)) {
      if (afterLose && afterLose.type === "resolve_action") {
        resolveAction(game, afterLose.actionCtx, ctx);
      } else {
        advanceTurn(game, ctx);
      }
      return;
    }

    const aliveList = aliveCardsOf(victim);
    if (aliveList.length === 1) {
      const lastIdx = victim.cards.findIndex((c) => !c.revealed);
      revealCardAndContinue(game, victimId, lastIdx, afterLose, ctx);
      return;
    }

    if (shouldAiDecideNow(game, victimId, ctx)) {
      const pickIdx = aiPickCardIndexToLose(victim);
      revealCardAndContinue(game, victimId, pickIdx, afterLose, ctx);
      return;
    }

    game.phase = "choose_lose";
    game.pending = {
      victimId,
      reasonText,
      afterLose,
    };
  }

  function completeExchange(game, actor, pool, selectedIndices, ctx) {
    const keepCount = aliveCardsOf(actor).length;
    const valid = Array.from(new Set(selectedIndices)).filter((i) => i >= 0 && i < pool.length);
    if (valid.length !== keepCount) return false;

    const keptRoles = valid.map((i) => pool[i]);
    const returnedRoles = pool.filter((_, idx) => !valid.includes(idx));

    let k = 0;
    for (let i = 0; i < actor.cards.length; i++) {
      if (!actor.cards[i].revealed) {
        actor.cards[i] = { role: keptRoles[k++], revealed: false };
      }
    }

    for (const r of returnedRoles) {
      game.deck.push(r);
    }
    game.deck = shuffle(game.deck);
    recordSfx(game, "card_flip");
    setSpotlight(game, {
      roleKey: "diviner",
      title: "Nhà Tiên Tri",
      actorName: actor.name,
      targetName: "",
      badgeText: "⏳ Xoay Thời Gian hoàn tất",
      badgeTone: "block",
      speech: `${actor.icon} ${actor.name} chọn giữ ${keepCount} lá định mệnh và trả ${returnedRoles.length} lá về bộ bài.`,
      stampText: "",
      stampTone: "",
      cardFlipped: false,
    });
    pushLog(
      game,
      "info",
      `⏳ ${actor.name} vặn Xoay Thời Gian giữ ${keepCount} lá và trả ${returnedRoles.length} lá về bộ bài.`
    );
    advanceTurn(game, ctx);
    return true;
  }

  function resolveAction(game, act, ctx) {
    const actor = getPlayer(game, act.actorId);
    const target = act.targetId ? getPlayer(game, act.targetId) : null;

    if (!actor || !isAlive(actor)) {
      advanceTurn(game, ctx);
      return;
    }

    if (act.actionWasBluff && act.claimRole) {
      recordSuccessfulBluff(game, actor.id);
    }

    if (act.actionId === "aid") {
      actor.coins += AID_GAIN;
      recordCoinDelta(game, actor.id, AID_GAIN, "gain");
      setSpotlight(game, {
        roleKey: "back",
        title: "Cú Gửi Vàng",
        actorName: actor.name,
        targetName: "",
        badgeText: "🦅 Cú Gửi Vàng (+20k G)",
        badgeTone: "gold",
        speech: `${actor.icon} ${actor.name} nhận trọn +20k G từ Cú Gringotts (nay có ${fmtK(actor.coins)} G).`,
        stampText: "",
        stampTone: "",
      });
      pushLog(game, "info", `🦅 ${actor.name} nhận Cú Gửi Vàng +20k G (nay có ${fmtK(actor.coins)} G).`);
      advanceTurn(game, ctx);
      return;
    }

    if (act.actionId === "tax") {
      actor.coins += TAX_GAIN;
      recordCoinDelta(game, actor.id, TAX_GAIN, "gain");
      setSpotlight(game, {
        roleKey: "goblin",
        title: "Yêu Tinh",
        actorName: actor.name,
        targetName: "",
        badgeText: "🏦 Mở Hầm Vàng (+30k G)",
        badgeTone: "gold",
        speech: `${actor.icon} ${actor.name} mở khóa Hầm 713 nhận +30k G (nay có ${fmtK(actor.coins)} G).`,
        stampText: "",
        stampTone: "",
      });
      pushLog(game, "info", `🏦 ${actor.name} Mở Hầm Vàng +30k G (nay có ${fmtK(actor.coins)} G).`);
      advanceTurn(game, ctx);
      return;
    }

    if (act.actionId === "steal") {
      if (target && isAlive(target)) {
        const stolen = Math.min(STEAL_AMOUNT, target.coins);
        target.coins -= stolen;
        actor.coins += stolen;
        if (stolen > 0) {
          recordCoinDelta(game, actor.id, stolen, "gain");
          recordCoinDelta(game, target.id, -stolen, "loss");
        }
        setSpotlight(game, {
          roleKey: "auror",
          title: "Thần Sáng",
          actorName: actor.name,
          targetName: target.name,
          badgeText: `⚡ Tịch Thu +${fmtK(stolen)} G`,
          badgeTone: "gold",
          speech: `${actor.icon} ${actor.name} thi triển Bùa Tịch Thu lấy ${fmtK(stolen)} G từ ${target.name}!`,
          stampText: "",
          stampTone: "",
        });
        pushLog(
          game,
          "info",
          `⚡ ${actor.name} dùng Bùa Tịch Thu lấy ${fmtK(stolen)} G của ${target.name}! (${actor.name}: ${fmtK(actor.coins)} G)`
        );
      }
      advanceTurn(game, ctx);
      return;
    }

    if (act.actionId === "assassinate") {
      if (target && isAlive(target)) {
        pushLog(game, "coup", `🐍 Lời Nguyền Hắc Ám của ${actor.name} giáng trúng ${target.name}!`);
        game.lastFx = "coup";
        recordStageVfx(game, "avada", "🐍 TRÚNG NGUYỀN!", "danger");
        recordSfx(game, "impact");
        setSpotlight(game, {
          roleKey: "assassin",
          title: "Thực Tử",
          actorName: actor.name,
          targetName: target.name,
          badgeText: "🐍 Lời Nguyền Hắc Ám giáng xuống!",
          badgeTone: "danger",
          speech: `Lời Nguyền Hắc Ám của ${actor.name} trúng thẳng ${target.name} — buộc phải hạ 1 lá Tarot!`,
          stampText: "🐍 TRÚNG NGUYỀN!",
          stampTone: "bluff",
        });
        triggerLoseInfluence(game, target.id, `trúng Lời Nguyền Hắc Ám của ${actor.name}`, { type: "next_turn" }, ctx);
        return;
      }
      advanceTurn(game, ctx);
      return;
    }

    if (act.actionId === "exchange") {
      const keepCount = aliveCardsOf(actor).length;
      const take = Math.min(2, game.deck.length);
      const drawn = [];
      for (let i = 0; i < take; i++) {
        drawn.push(game.deck.pop());
      }
      const handRoles = aliveCardsOf(actor).map((c) => c.role);
      const pool = handRoles.concat(drawn);

      if (shouldAiDecideNow(game, actor.id, ctx)) {
        const best = aiPickExchangeIndices(actor, pool, keepCount);
        completeExchange(game, actor, pool, best, ctx);
        return;
      }

      game.phase = "exchange";
      game.pending = {
        actorId: actor.id,
        keepCount,
        pool,
        selected: keepCount === 2 ? [0, 1] : [0],
      };
      setSpotlight(game, {
        roleKey: "diviner",
        title: "Nhà Tiên Tri",
        actorName: actor.name,
        targetName: "",
        badgeText: `⏳ Chọn giữ ${keepCount} lá Tarot`,
        badgeTone: "block",
        speech: `Quả cầu pha lê trải ra ${pool.length} lá Tarot — hãy chọn giữ ${keepCount} lá tốt nhất!`,
        stampText: "",
        stampTone: "",
      });
      return;
    }

    advanceTurn(game, ctx);
  }

  function declareAction(game, actorId, actionId, targetId, ctx, customSpeech) {
    if (game.phase !== "action") return false;
    const actor = game.players[game.turnIndex];
    if (!actor || actor.id !== actorId || !isAlive(actor)) return false;
    const action = ACTIONS[actionId];
    if (!action) return false;

    if (actor.coins >= MANDATORY_COUP_AT && actionId !== "coup") return false;
    if (actor.coins < action.cost) return false;

    let target = null;
    if (action.needsTarget) {
      target = getPlayer(game, targetId);
      if (!target || target.id === actor.id || !isAlive(target)) return false;
    }

    game.uiTargetAction = null;
    const cleanSpeech = sanitizeDraft(customSpeech);

    if (actionId === "income") {
      actor.coins += INCOME_GAIN;
      recordCoinDelta(game, actor.id, INCOME_GAIN, "gain");
      setSpotlight(game, {
        roleKey: "back",
        title: "Nhặt Sickle",
        actorName: actor.name,
        targetName: "",
        badgeText: "🪙 Nhặt Sickle (+10k G)",
        badgeTone: "gold",
        speech: cleanSpeech || pick(BANTER.income),
        stampText: "",
        stampTone: "",
      });
      pushLog(game, "info", `🪙 ${actor.name} Nhặt Sickle +10k G (nay có ${fmtK(actor.coins)} G).`);
      advanceTurn(game, ctx);
      return true;
    }

    if (actionId === "coup") {
      actor.coins -= COUP_COST;
      recordCoinDelta(game, actor.id, -COUP_COST, "loss");
      recordSeatBadge(game, target.id, "💀 AVADA KEDAVRA!", "danger");
      ensureFx(game).bustedId = target.id;
      recordStageVfx(game, "avada", "💀 AVADA KEDAVRA!", "avada");
      recordSfx(game, "avada");
      game.lastFx = "coup";
      const line = cleanSpeech || pick(BANTER.coup);
      setSpotlight(game, {
        roleKey: "assassin",
        title: "Avada Kedavra",
        actorName: actor.name,
        targetName: target.name,
        badgeText: "💀 Avada Kedavra (-70k G)",
        badgeTone: "danger",
        speech: line,
        stampText: "💀 AVADA KEDAVRA!",
        stampTone: "avada",
        cardFlipped: true,
      });
      pushLog(game, "coup", `💀 ${actor.name} chi 70k G niệm Avada Kedavra vào ${target.name}! ${line}`);
      triggerLoseInfluence(game, target.id, `trúng Avada Kedavra của ${actor.name}`, { type: "next_turn" }, ctx);
      return true;
    }

    let costPaid = 0;
    if (action.cost > 0) {
      actor.coins -= action.cost;
      costPaid = action.cost;
      recordCoinDelta(game, actor.id, -action.cost, "loss");
    }

    const otherAliveIds = alivePlayers(game)
      .filter((p) => p.id !== actor.id)
      .map((p) => p.id);

    const blockerPoolIds =
      actionId === "aid"
        ? otherAliveIds.slice()
        : target
        ? [target.id]
        : [];

    const actionWasBluff = Boolean(action.claimRole && !playerHasRole(actor, action.claimRole));
    const speechLine = cleanSpeech || pick(BANTER[actionId] || BANTER.tax);
    const roleObj = action.claimRole ? ROLES[action.claimRole] : null;

    setSpotlight(game, {
      roleKey: roleObj ? roleObj.artKey : "back",
      title: roleObj ? roleObj.short : action.label,
      actorName: actor.name,
      targetName: target ? target.name : "",
      badgeText: `${action.icon} ${action.label}${action.cost ? ` (-${fmtK(action.cost)} G)` : ""}`,
      badgeTone: actionId === "assassinate" ? "danger" : "gold",
      speech: speechLine,
      stampText: "",
      stampTone: "",
      cardFlipped: false,
    });

    if (actionId === "aid") {
      pushLog(game, "info", `🦅 ${actor.name} gọi Cú Gửi Vàng +20k G · ${speechLine}`);
    } else if (actionId === "tax") {
      pushLog(game, "info", `🏦 ${actor.name} khai Yêu Tinh → Mở Hầm Vàng +30k G · ${speechLine}`);
    } else if (actionId === "steal") {
      pushLog(game, "info", `⚡ ${actor.name} khai Thần Sáng → Bùa Tịch Thu ${target.name} · ${speechLine}`);
    } else if (actionId === "assassinate") {
      pushLog(
        game,
        "coup",
        `🐍 ${actor.name} chi 30k G khai Thực Tử → Lời Nguyền Hắc Ám lên ${target.name} · ${speechLine}`
      );
    } else if (actionId === "exchange") {
      pushLog(game, "info", `⏳ ${actor.name} khai Nhà Tiên Tri → Xoay Thời Gian · ${speechLine}`);
    }

    recordSfx(game, "card_flip");

    game.phase = "react_action";
    game.pending = {
      actorId: actor.id,
      actionId,
      claimRole: action.claimRole,
      targetId: target ? target.id : null,
      costPaid,
      actionWasBluff,
      speech: speechLine,
      passedIds: [],
      awaitingIds: otherAliveIds,
      canChallenge: Boolean(action.claimRole),
      canBlock: action.blockRoles.length > 0,
      blockRoles: action.blockRoles.slice(),
      blockerPoolIds,
      actionChallenged: false,
    };

    return true;
  }

  function handleChallengeAction(game, challengerId, ctx) {
    if (game.phase !== "react_action" || !game.pending || !game.pending.canChallenge) return false;
    const pnd = game.pending;
    if (!pnd.awaitingIds.includes(challengerId)) return false;

    const actor = getPlayer(game, pnd.actorId);
    const challenger = getPlayer(game, challengerId);
    const roleInfo = ROLES[pnd.claimRole];
    if (!actor || !challenger || !roleInfo) return false;

    const actionCtx = {
      actorId: pnd.actorId,
      actionId: pnd.actionId,
      claimRole: pnd.claimRole,
      targetId: pnd.targetId,
      costPaid: pnd.costPaid,
      actionWasBluff: false,
      blockRoles: pnd.blockRoles.slice(),
    };

    if (playerHasRole(actor, pnd.claimRole)) {
      game.lastFx = "truth";
      recordSeatBadge(game, actor.id, "✨ CHÍNH CHỦ!", "truth");
      recordSeatBadge(game, challenger.id, "🤡 UỐNG NHẦM THUỐC!", "danger");
      ensureFx(game).bustedId = challenger.id;
      recordStageVfx(game, "gold", "✨ CHÍNH CHỦ!", "truth");
      recordSfx(game, "truth");
      swapCardWithDeck(game, actor, pnd.claimRole);
      const line = `${actor.name} lật đúng lá ${roleInfo.icon} ${roleInfo.short} rồi tráo bài mới! ${challenger.name} 🤡 UỐNG NHẦM THUỐC, mất 1 lá.`;
      setSpotlight(game, {
        roleKey: roleInfo.artKey,
        title: `${roleInfo.short} ✓`,
        actorName: actor.name,
        targetName: challenger.name,
        badgeText: `✨ Chính chủ ${roleInfo.short}!`,
        badgeTone: "gold",
        speech: line,
        stampText: "✨ CHÍNH CHỦ!",
        stampTone: "truth",
        cardFlipped: false,
      });
      pushLog(game, "truth", `✨ ${line}`);
      const afterLose =
        actionCtx.blockRoles.length > 0 && actionCtx.targetId
          ? { type: "enter_block_window", actionCtx }
          : { type: "resolve_action", actionCtx };
      triggerLoseInfluence(game, challenger.id, `uống nhầm Chân Dược cho ${actor.name}`, afterLose, ctx);
      return true;
    }

    // Actor failed Veritaserum!
    game.lastFx = "bluff";
    ensureFx(game).bustedId = actor.id;
    recordSeatBadge(game, actor.id, "🧪 BẠI LỘ!", "danger");
    recordStageVfx(game, "shake", "🧪 BẠI LỘ!", "bluff");
    recordSfx(game, "bluff");
    if (pnd.costPaid > 0) {
      actor.coins += pnd.costPaid;
      recordCoinDelta(game, actor.id, pnd.costPaid, "gain");
    }
    const line = `${challenger.name} rót Chân Dược — ${actor.name} bại lộ không có ${roleInfo.icon} ${roleInfo.short}!${
      pnd.costPaid > 0 ? ` (Hoàn lại ${fmtK(pnd.costPaid)} G)` : ""
    }`;
    setSpotlight(game, {
      roleKey: roleInfo.artKey,
      title: "Bại Lộ!",
      actorName: challenger.name,
      targetName: actor.name,
      badgeText: "🧪 Rót Chân Dược thành công!",
      badgeTone: "danger",
      speech: line,
      stampText: "🧪 BẠI LỘ!",
      stampTone: "bluff",
      cardFlipped: true,
    });
    pushLog(game, "bluff", `🧪 ${line} ${pick(BANTER.bluffCaught)}`);
    triggerLoseInfluence(game, actor.id, `bị ${challenger.name} rót Chân Dược phá Bế Quan`, { type: "next_turn" }, ctx);
    return true;
  }

  function handleBlockAction(game, blockerId, blockRole, ctx) {
    if (game.phase !== "react_action" || !game.pending || !game.pending.canBlock) return false;
    const pnd = game.pending;
    if (!pnd.awaitingIds.includes(blockerId)) return false;
    if (!pnd.blockerPoolIds.includes(blockerId)) return false;
    if (!pnd.blockRoles.includes(blockRole)) return false;

    const blocker = getPlayer(game, blockerId);
    const actor = getPlayer(game, pnd.actorId);
    const roleInfo = ROLES[blockRole];
    const actInfo = ACTIONS[pnd.actionId];
    if (!blocker || !actor || !roleInfo || !actInfo) return false;

    const blockWasBluff = !playerHasRole(blocker, blockRole);
    const isPatronus = blockRole === "protector";
    game.lastFx = "block";
    recordSeatBadge(game, blocker.id, isPatronus ? "🦌 PATRONUS!" : "🛡️ HÓA GIẢI!", "block");
    recordStageVfx(game, "teal", "🛡️ HÓA GIẢI!", "block");
    recordSfx(game, isPatronus ? "patronus" : "block");
    const line = isPatronus
      ? "Expecto Patronum! Chú hươu bạc lao ra chắn trọn Lời Nguyền Hắc Ám!"
      : pick(BANTER.block);

    setSpotlight(game, {
      roleKey: roleInfo.artKey,
      title: roleInfo.short,
      actorName: blocker.name,
      targetName: actor.name,
      badgeText: `🛡️ Hóa giải bằng ${roleInfo.icon} ${roleInfo.short}`,
      badgeTone: "block",
      speech: line,
      stampText: "🛡️ ĐANG HÓA GIẢI",
      stampTone: "block",
      cardFlipped: false,
    });

    pushLog(
      game,
      "block",
      `🛡️ ${blocker.name} khai ${roleInfo.icon} ${roleInfo.short} hóa giải ${actInfo.label} của ${actor.name} · ${line}`
    );

    const awaitingIds = alivePlayers(game)
      .filter((p) => p.id !== blocker.id)
      .map((p) => p.id);

    game.phase = "react_block";
    game.pending = {
      actorId: pnd.actorId,
      actionId: pnd.actionId,
      claimRole: pnd.claimRole,
      targetId: pnd.targetId,
      costPaid: pnd.costPaid,
      actionWasBluff: Boolean(pnd.actionWasBluff),
      blockerId: blocker.id,
      blockRole,
      blockWasBluff,
      passedIds: [],
      awaitingIds,
    };
    return true;
  }

  function handlePassAction(game, responderId, ctx) {
    if (game.phase !== "react_action" || !game.pending) return false;
    const pnd = game.pending;
    if (!pnd.awaitingIds.includes(responderId)) return false;

    pnd.awaitingIds = pnd.awaitingIds.filter((id) => id !== responderId);
    if (!pnd.passedIds.includes(responderId)) pnd.passedIds.push(responderId);

    if (pnd.awaitingIds.length === 0) {
      resolveAction(game, pnd, ctx);
    }
    return true;
  }

  function handleChallengeBlock(game, challengerId, ctx) {
    if (game.phase !== "react_block" || !game.pending) return false;
    const pnd = game.pending;
    if (!pnd.awaitingIds.includes(challengerId)) return false;

    const blocker = getPlayer(game, pnd.blockerId);
    const challenger = getPlayer(game, challengerId);
    const roleInfo = ROLES[pnd.blockRole];
    if (!blocker || !challenger || !roleInfo) return false;

    if (playerHasRole(blocker, pnd.blockRole)) {
      game.lastFx = "truth";
      recordSeatBadge(game, blocker.id, "✨ CHÍNH CHỦ!", "truth");
      recordSeatBadge(game, challenger.id, "🤡 UỐNG NHẦM THUỐC!", "danger");
      ensureFx(game).bustedId = challenger.id;
      recordStageVfx(game, "gold", "✨ CHÍNH CHỦ!", "truth");
      recordSfx(game, "truth");
      swapCardWithDeck(game, blocker, pnd.blockRole);
      const line = `${blocker.name} chính chủ ${roleInfo.icon} ${roleInfo.short}! Bùa Hóa Giải giữ nguyên, ${challenger.name} uống nhầm Chân Dược mất 1 lá.`;
      setSpotlight(game, {
        roleKey: roleInfo.artKey,
        title: `${roleInfo.short} ✓`,
        actorName: blocker.name,
        targetName: challenger.name,
        badgeText: `✨ Hóa giải chính chủ!`,
        badgeTone: "block",
        speech: line,
        stampText: "✨ CHÍNH CHỦ!",
        stampTone: "truth",
        cardFlipped: false,
      });
      pushLog(game, "truth", `✨ ${line}`);
      triggerLoseInfluence(game, challenger.id, `uống nhầm Chân Dược cho ${blocker.name}`, { type: "next_turn" }, ctx);
      return true;
    }

    // Blocker failed Veritaserum!
    game.lastFx = "bluff";
    ensureFx(game).bustedId = blocker.id;
    recordSeatBadge(game, blocker.id, "🧪 BẠI LỘ!", "danger");
    recordStageVfx(game, "shake", "🧪 BẠI LỘ!", "bluff");
    recordSfx(game, "bluff");
    const line = `${challenger.name} rót Chân Dược — ${blocker.name} giả danh ${roleInfo.icon} ${roleInfo.short} bị bại lộ!`;
    setSpotlight(game, {
      roleKey: roleInfo.artKey,
      title: "Bại Lộ!",
      actorName: challenger.name,
      targetName: blocker.name,
      badgeText: "🧪 Phá Bế Quan hóa giải!",
      badgeTone: "danger",
      speech: line,
      stampText: "🧪 BẠI LỘ!",
      stampTone: "bluff",
      cardFlipped: true,
    });
    pushLog(game, "bluff", `🧪 ${line} ${pick(BANTER.bluffCaught)}`);
    const actionCtx = {
      actorId: pnd.actorId,
      actionId: pnd.actionId,
      claimRole: pnd.claimRole,
      targetId: pnd.targetId,
      costPaid: pnd.costPaid,
      actionWasBluff: Boolean(pnd.actionWasBluff),
      blockRoles: [],
    };
    triggerLoseInfluence(
      game,
      blocker.id,
      `bị ${challenger.name} phá Bế Quan khi hóa giải`,
      { type: "resolve_action", actionCtx },
      ctx
    );
    return true;
  }

  function handlePassBlock(game, responderId, ctx) {
    if (game.phase !== "react_block" || !game.pending) return false;
    const pnd = game.pending;
    if (!pnd.awaitingIds.includes(responderId)) return false;

    pnd.awaitingIds = pnd.awaitingIds.filter((id) => id !== responderId);
    if (!pnd.passedIds.includes(responderId)) pnd.passedIds.push(responderId);

    if (pnd.awaitingIds.length === 0) {
      const blocker = getPlayer(game, pnd.blockerId);
      const actInfo = ACTIONS[pnd.actionId];
      const roleInfo = ROLES[pnd.blockRole];
      if (pnd.blockWasBluff && blocker) {
        recordSuccessfulBluff(game, blocker.id);
      }
      recordStageVfx(game, "teal", "🛡️ ĐÃ HÓA GIẢI", "block");
      setSpotlight(game, {
        roleKey: roleInfo ? roleInfo.artKey : "protector",
        title: roleInfo ? roleInfo.short : "Hóa Giải",
        actorName: blocker ? blocker.name : "Đối thủ",
        targetName: "",
        badgeText: "🛡️ Hóa giải thành công",
        badgeTone: "block",
        speech: `${blocker ? blocker.name : "Đối thủ"} hóa giải trọn vẹn ${actInfo ? actInfo.label : "bùa phép"}!${
          pnd.costPaid > 0 ? ` (${fmtK(pnd.costPaid)} G không được hoàn)` : ""
        }`,
        stampText: "🛡️ ĐÃ HÓA GIẢI",
        stampTone: "block",
        cardFlipped: false,
      });
      pushLog(
        game,
        "block",
        `🛡️ ${blocker ? blocker.name : "Đối thủ"} hóa giải thành công — ${actInfo ? actInfo.label : "bùa phép"} tan biến!`
      );
      advanceTurn(game, ctx);
    }
    return true;
  }

  /* ==========================================================================
     SMART AI DECISION ENGINE
     ========================================================================== */
  function aiPickTarget(game, ai, mode) {
    const rivals = alivePlayers(game).filter((p) => p.id !== ai.id);
    if (!rivals.length) return null;
    const scored = rivals.map((r) => {
      const lives = aliveCardsOf(r).length;
      let score = lives * 30 + r.coins / 2000 + Math.random() * 12;
      if (mode === "steal") {
        score = r.coins >= STEAL_AMOUNT ? 60 + r.coins / 1500 : r.coins > 0 ? 25 : -40;
        score += Math.random() * 10;
      }
      return { r, score };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored[0].r;
  }

  function aiChooseAction(game, ai) {
    const rivals = alivePlayers(game).filter((p) => p.id !== ai.id);
    if (!rivals.length) return { actionId: "income", targetId: null };

    if (ai.coins >= MANDATORY_COUP_AT) {
      return { actionId: "coup", targetId: aiPickTarget(game, ai, "kill").id };
    }
    if (ai.coins >= COUP_COST && Math.random() < 0.85) {
      return { actionId: "coup", targetId: aiPickTarget(game, ai, "kill").id };
    }

    const hasGoblin = playerHasRole(ai, "goblin");
    const hasAuror = playerHasRole(ai, "auror");
    const hasAssassin = playerHasRole(ai, "assassin");
    const hasDiviner = playerHasRole(ai, "diviner");
    const richRival = rivals.some((r) => r.coins >= STEAL_AMOUNT);

    if (hasAssassin && ai.coins >= ASSASSINATE_COST && Math.random() < 0.62) {
      return { actionId: "assassinate", targetId: aiPickTarget(game, ai, "kill").id };
    }
    if (hasGoblin && Math.random() < 0.68) {
      return { actionId: "tax", targetId: null };
    }
    if (hasAuror && richRival && Math.random() < 0.56) {
      return { actionId: "steal", targetId: aiPickTarget(game, ai, "steal").id };
    }
    if (hasDiviner && !hasGoblin && !hasAuror && Math.random() < 0.45) {
      return { actionId: "exchange", targetId: null };
    }

    const roll = Math.random();
    if (roll < 0.28) {
      const bluffOptions = [];
      if (countVisibleCopies(game, ai, "goblin") < 3) bluffOptions.push({ actionId: "tax", targetId: null });
      if (richRival && countVisibleCopies(game, ai, "auror") < 3) {
        bluffOptions.push({ actionId: "steal", targetId: aiPickTarget(game, ai, "steal").id });
      }
      if (ai.coins >= ASSASSINATE_COST && countVisibleCopies(game, ai, "assassin") < 3) {
        bluffOptions.push({ actionId: "assassinate", targetId: aiPickTarget(game, ai, "kill").id });
      }
      if (countVisibleCopies(game, ai, "diviner") < 3) {
        bluffOptions.push({ actionId: "exchange", targetId: null });
      }
      if (bluffOptions.length) return pick(bluffOptions);
    }

    if (Math.random() < 0.55) {
      return { actionId: "aid", targetId: null };
    }
    return { actionId: "income", targetId: null };
  }

  function aiEvaluateReactAction(game, ai, pnd) {
    if (pnd.canChallenge && pnd.claimRole) {
      const visible = countVisibleCopies(game, ai, pnd.claimRole);
      let challengeChance = 0.14;
      if (visible >= 3) challengeChance = 1.0;
      else if (visible === 2) challengeChance = 0.62;
      else if (pnd.targetId === ai.id && pnd.actionId === "assassinate" && !playerHasRole(ai, "protector")) {
        challengeChance = aliveCardsOf(ai).length === 1 ? 0.38 : 0.24;
      } else if (pnd.actionId === "tax") {
        challengeChance = 0.18;
      }
      if (Math.random() < challengeChance) {
        return { type: "challenge" };
      }
    }

    if (pnd.canBlock && pnd.blockerPoolIds.includes(ai.id)) {
      const trueBlockRole = pnd.blockRoles.find((r) => playerHasRole(ai, r));
      if (trueBlockRole) {
        if (pnd.actionId === "assassinate" || pnd.actionId === "steal") {
          return { type: "block", role: trueBlockRole };
        }
        if (pnd.actionId === "aid" && Math.random() < 0.72) {
          return { type: "block", role: trueBlockRole };
        }
      } else {
        if (pnd.actionId === "assassinate") {
          const bluffChance = aliveCardsOf(ai).length === 1 ? 0.68 : 0.22;
          if (Math.random() < bluffChance) return { type: "block", role: "protector" };
        } else if (pnd.actionId === "steal" && Math.random() < 0.18) {
          return { type: "block", role: pick(pnd.blockRoles) };
        } else if (pnd.actionId === "aid" && countVisibleCopies(game, ai, "goblin") < 3 && Math.random() < 0.14) {
          return { type: "block", role: "goblin" };
        }
      }
    }

    return { type: "pass" };
  }

  function aiEvaluateReactBlock(game, ai, pnd) {
    const visible = countVisibleCopies(game, ai, pnd.blockRole);
    let challengeChance = pnd.actorId === ai.id ? 0.24 : 0.1;
    if (visible >= 3) challengeChance = 1.0;
    else if (visible === 2) challengeChance = 0.6;
    if (Math.random() < challengeChance) {
      return { type: "challenge" };
    }
    return { type: "pass" };
  }

  function executeOneAiStep(game, forcedPlayerId, ctx) {
    if (game.phase === "finished") return false;

    if (game.phase === "action") {
      const actor = game.players[game.turnIndex];
      if (!actor || !isAlive(actor)) {
        advanceTurn(game, ctx);
        return true;
      }
      if (forcedPlayerId && actor.id !== forcedPlayerId) return false;
      const move = aiChooseAction(game, actor);
      return declareAction(game, actor.id, move.actionId, move.targetId, ctx, "");
    }

    if (game.phase === "react_action" && game.pending) {
      const pnd = game.pending;
      const pid = forcedPlayerId || pnd.awaitingIds[0];
      const ai = getPlayer(game, pid);
      if (!ai) return false;
      const dec = aiEvaluateReactAction(game, ai, pnd);
      if (dec.type === "challenge") return handleChallengeAction(game, ai.id, ctx);
      if (dec.type === "block") return handleBlockAction(game, ai.id, dec.role, ctx);
      return handlePassAction(game, ai.id, ctx);
    }

    if (game.phase === "react_block" && game.pending) {
      const pnd = game.pending;
      const pid = forcedPlayerId || pnd.awaitingIds[0];
      const ai = getPlayer(game, pid);
      if (!ai) return false;
      const dec = aiEvaluateReactBlock(game, ai, pnd);
      if (dec.type === "challenge") return handleChallengeBlock(game, ai.id, ctx);
      return handlePassBlock(game, ai.id, ctx);
    }

    if (game.phase === "choose_lose" && game.pending) {
      const victim = getPlayer(game, game.pending.victimId);
      if (!victim) return false;
      const idx = aiPickCardIndexToLose(victim);
      revealCardAndContinue(game, victim.id, idx, game.pending.afterLose, ctx);
      return true;
    }

    if (game.phase === "exchange" && game.pending) {
      const actor = getPlayer(game, game.pending.actorId);
      if (!actor) return false;
      const kept = aiPickExchangeIndices(actor, game.pending.pool, game.pending.keepCount);
      return completeExchange(game, actor, game.pending.pool, kept, ctx);
    }

    return false;
  }

  function autoAdvanceAi(game, ctx) {
    if (!game.autoAi) return;
    const activeId = ctx && ctx.activeUser ? ctx.activeUser.id : null;
    const activePlayer = activeId ? getPlayer(game, activeId) : null;
    if (!activePlayer || !isAlive(activePlayer)) return;

    let guard = 0;
    while (guard++ < 30 && game.phase !== "finished") {
      if (!isAlive(activePlayer)) break;

      if (game.phase === "action") {
        const actor = game.players[game.turnIndex];
        if (!actor || actor.id === activeId) break;
        if (!executeOneAiStep(game, actor.id, ctx)) break;
        continue;
      }

      if (game.phase === "react_action" && game.pending) {
        if (game.pending.awaitingIds.includes(activeId)) break;
        const nextAiId = game.pending.awaitingIds[0];
        if (!nextAiId) break;
        if (!executeOneAiStep(game, nextAiId, ctx)) break;
        continue;
      }

      if (game.phase === "react_block" && game.pending) {
        if (game.pending.awaitingIds.includes(activeId)) break;
        const nextAiId = game.pending.awaitingIds[0];
        if (!nextAiId) break;
        if (!executeOneAiStep(game, nextAiId, ctx)) break;
        continue;
      }

      if (game.phase === "choose_lose" && game.pending) {
        if (game.pending.victimId === activeId) break;
        if (!executeOneAiStep(game, game.pending.victimId, ctx)) break;
        continue;
      }

      if (game.phase === "exchange" && game.pending) {
        if (game.pending.actorId === activeId) break;
        if (!executeOneAiStep(game, game.pending.actorId, ctx)) break;
        continue;
      }

      break;
    }
  }

  /* ==========================================================================
     FULL-GRAPHICS STYLE A TAROT TABLETOP RENDERER
     ========================================================================== */
  function renderRulesDrawer(ctx, esc) {
    const items = ROLE_LIST.map((rId) => {
      const r = ROLES[rId];
      const art = esc(resolveArt(r.artKey, ctx));
      return `
        <div class="coup-rule-item">
          <img class="coup-rule-thumb" src="${art}" alt="${esc(r.name)}" loading="lazy" decoding="async" />
          <div class="coup-rule-text">
            <strong>${r.icon} ${esc(r.name)}</strong>
            <span>${esc(r.power)}</span>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="coup-rules-box">
        <div class="coup-rules-grid">${items}</div>
        <div class="coup-rules-foot">
          <strong>Cơ bản:</strong> 🪙 Nhặt Sickle +10k G · 🦅 Cú Gửi Vàng +20k G (Yêu Tinh hóa giải) · 💀 Avada Kedavra -70k G (bắt buộc khi ≥100k G). Được Bế Quan khai giả mọi vai; khi bị <strong>🧪 Rót Chân Dược!</strong> nếu chính chủ → kẻ rót mất 1 lá, nếu bại lộ → bạn mất 1 lá. Thắng: <strong>+150k Gals</strong>, thua dính bùa 5p.
        </div>
      </div>
    `;
  }

  function renderArchivedSummaryHtml(msg, game, ctx, esc) {
    const mid = esc(msg.id);
    const winner = getPlayer(game, game.winnerId) || game.players[0];
    const king = game.bluffKingId ? getPlayer(game, game.bluffKingId) : null;
    const survCard = winner ? aliveCardsOf(winner)[0] || winner.cards[0] : null;
    const roleInfo = survCard && ROLES[survCard.role] ? ROLES[survCard.role] : ROLES.goblin;
    const cardArt = esc(resolveArt(roleInfo.artKey, ctx));
    const tableArt = esc(resolveArt("table", ctx));
    const kingBadge = king
      ? `<span class="coup-archive-pill is-bluff">🎭 Bậc Thầy Bế Quan: ${esc(king.name)} (${Number(
          (game.bluffCounts && game.bluffCounts[king.id]) || 1
        )} pha)</span>`
      : "";

    return `
      <div class="shout-message-row is-other is-coup-row" data-mid="${mid}">
        <div class="shout-house-seal" aria-hidden="true">🏆</div>
        <div class="shout-message-content coup-msg-content">
          <div class="coup-card is-finished is-archived" style="background-image:url('${tableArt}')">
            <div class="coup-scrim" aria-hidden="true"></div>
            <div class="coup-archive-body">
              <div class="coup-archive-thumb">
                <img src="${cardArt}" alt="${esc(roleInfo.name)}" loading="lazy" decoding="async" />
              </div>
              <div class="coup-archive-info">
                <div class="coup-archive-title">🏆 ${esc(winner ? `${winner.icon} ${winner.name}` : "Quán Quân")} — Quán Quân Mật Hội Phù Thủy</div>
                <div class="coup-archive-meta">
                  <span class="coup-archive-pill is-gold">🪙 +150.000 Gals</span>
                  <span class="coup-archive-pill">🃏 ${game.players.length} phù thủy · ${Number(game.round || 1)} vòng</span>
                  ${kingBadge}
                </div>
              </div>
              <div class="coup-archive-actions">
                <button type="button" class="coup-pill is-safe" data-coup-action="toggle_review" data-mid="${mid}">👁️ Xem lại bàn</button>
                <button type="button" class="coup-pill is-gold" data-coup-action="new_game" data-mid="${mid}">🔄 Ván mới</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderOpponentsHtml(game, viewerId, ctx, esc) {
    const turnPlayer = game.players[game.turnIndex];
    const fx = game.fx && typeof game.fx === "object" ? game.fx : null;
    const deltas = (fx && fx.deltas) || {};
    const badges = (fx && fx.badgeBySeat) || {};
    const flipped = fx && fx.flipped ? fx.flipped : null;
    const backArt = esc(resolveArt("back", ctx));

    const viewerSeated = game.players.some((p) => p.id === viewerId);
    const list = viewerSeated ? game.players.filter((p) => p.id !== viewerId) : game.players;
    const colsCls = list.length >= 4 ? "is-many" : list.length === 2 ? "is-two" : "is-three";

    return `
      <div class="coup-opps ${colsCls}">
        ${list
          .map((p) => {
            const alive = isAlive(p);
            const isTurn = game.phase !== "finished" && turnPlayer && turnPlayer.id === p.id;
            const mustCoup = alive && p.coins >= MANDATORY_COUP_AT;
            const isWinner = game.phase === "finished" && game.winnerId === p.id;
            const isBusted = Boolean(fx && fx.bustedId === p.id);
            const isTargeted = Boolean(game.pending && game.pending.targetId === p.id);
            const delta = deltas[p.id] || null;
            const evBadge = badges[p.id] || null;

            const seatCls = [
              "coup-seat",
              isTurn ? "is-turn" : "",
              isWinner ? "is-winner-seat" : "",
              isBusted ? "is-busted-seat" : "",
              isTargeted ? "is-targeted-seat" : "",
              !alive ? "is-eliminated" : "",
            ]
              .filter(Boolean)
              .join(" ");

            const leadMark = !alive
              ? `<span class="coup-seat-mark" aria-hidden="true">👻</span>`
              : isWinner
              ? `<span class="coup-seat-mark" aria-hidden="true">🏆</span>`
              : isTurn
              ? `<span class="coup-turn-dot" aria-hidden="true"></span>`
              : "";

            const cardsHtml = p.cards
              .map((c, cIdx) => {
                const r = ROLES[c.role] || ROLES.goblin;
                const roleArt = esc(resolveArt(r.artKey, ctx));
                const showFace = c.revealed || game.phase === "finished";
                const justFlipped = Boolean(flipped && flipped.playerId === p.id && flipped.cardIndex === cIdx);
                const cls = [
                  "coup-mini-card",
                  c.revealed ? "is-dead" : "",
                  showFace && !c.revealed ? "is-open" : "",
                  justFlipped ? "is-just-flipped" : "",
                ]
                  .filter(Boolean)
                  .join(" ");
                const title = c.revealed
                  ? `${r.name} (đã hạ)`
                  : game.phase === "finished"
                  ? `${r.name} (còn sống)`
                  : "🪄 Lá bài Ẩn Danh";
                return `
                  <div class="${cls}" title="${esc(title)}">
                    <img src="${showFace ? roleArt : backArt}" alt="${esc(showFace ? r.short : "Ẩn Danh")}" loading="lazy" decoding="async" />
                    ${c.revealed ? `<span class="coup-mini-dead-x" aria-hidden="true">✕</span>` : ""}
                  </div>
                `;
              })
              .join("");

            const floatDeltaHtml = delta
              ? `<span class="coup-float-badge tone-${esc(delta.tone || "gain")}" aria-hidden="true">${esc(delta.text)}</span>`
              : "";
            const floatEventHtml = evBadge
              ? `<span class="coup-float-event tone-${esc(evBadge.tone || "gold")}" aria-hidden="true">${esc(evBadge.text)}</span>`
              : "";

            return `
              <div class="${seatCls}">
                ${floatEventHtml}
                ${floatDeltaHtml}
                <div class="coup-seat-info">
                  <div class="coup-seat-who">
                    ${leadMark}
                    <span class="coup-seat-icon" aria-hidden="true">${esc(p.icon)}</span>
                    <span class="coup-seat-name">${esc(p.name)}</span>
                  </div>
                  <div class="coup-seat-sub">
                    <span class="coup-coins ${mustCoup ? "is-must-coup" : ""}${delta ? " is-coin-pop" : ""}">🪙 ${fmtK(p.coins)}</span>
                    ${!alive ? `<span class="coup-ghost-tag">Bóng Ma</span>` : ""}
                  </div>
                </div>
                <div class="coup-mini-cards">${cardsHtml}</div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderCenterStageHtml(msg, game, activeUser, ctx, esc) {
    const mid = esc(msg.id);
    const activeId = activeUser ? activeUser.id : "";
    const fx = game.fx && typeof game.fx === "object" ? game.fx : null;
    const spot = game.spotlight || {
      roleKey: "back",
      title: "Mật Hội",
      actorName: "",
      targetName: "",
      badgeText: "🎭 Bàn Mật Hội",
      badgeTone: "gold",
      speech: "",
      stampText: "",
      stampTone: "",
      cardFlipped: false,
    };

    const frontArt = esc(resolveArt(spot.roleKey || "back", ctx));
    const backArt = esc(resolveArt("back", ctx));
    const stageVfx = fx && fx.stageVfx ? fx.stageVfx : "";
    const stampText = (fx && fx.stampText) || spot.stampText || "";
    const stampTone = (fx && fx.stampTone) || spot.stampTone || "bluff";

    // SPECIAL VISUAL PICKER: EXCHANGE (XOAY THỜI GIAN) — Show all 3-4 painted Tarot cards!
    if (game.phase === "exchange" && game.pending) {
      const pnd = game.pending;
      const actor = getPlayer(game, pnd.actorId);
      const isMe = actor && actor.id === activeId;
      if (isMe) {
        const selected = Array.isArray(pnd.selected) ? pnd.selected : [];
        const ready = selected.length === pnd.keepCount;
        const cardsHtml = pnd.pool
          .map((rId, idx) => {
            const r = ROLES[rId] || ROLES.goblin;
            const art = esc(resolveArt(r.artKey, ctx));
            const picked = selected.includes(idx);
            return `
              <button type="button" class="coup-pick-card ${picked ? "is-picked" : ""}" data-coup-action="toggle_keep" data-mid="${mid}" data-keep="${idx}" title="${esc(r.name)}: ${esc(r.power)}">
                <div class="coup-pick-art">
                  <img src="${art}" alt="${esc(r.name)}" loading="lazy" decoding="async" />
                  ${picked ? `<span class="coup-pick-check">✓ Giữ</span>` : ""}
                </div>
                <div class="coup-pick-name">${r.icon} ${esc(r.short)}</div>
              </button>
            `;
          })
          .join("");

        return `
          <div class="coup-stage is-picker is-block">
            <div class="coup-picker-head">
              <div class="coup-prompt">⏳ <strong>Xoay Thời Gian</strong> — Chọn giữ đúng <strong>${pnd.keepCount} lá Tarot</strong> (${selected.length}/${pnd.keepCount}):</div>
              <button type="button" class="coup-pill is-gold" data-coup-action="confirm_exchange" data-mid="${mid}"${ready ? "" : " disabled"}>✅ Xác nhận giữ bài</button>
            </div>
            <div class="coup-pick-grid">${cardsHtml}</div>
          </div>
        `;
      }
    }

    // SPECIAL VISUAL PICKER: CHOOSE INFLUENCE TO LOSE — Show painted Tarot cards to forfeit!
    if (game.phase === "choose_lose" && game.pending) {
      const victim = getPlayer(game, game.pending.victimId);
      const isMe = victim && victim.id === activeId;
      if (isMe) {
        const cardsHtml = victim.cards
          .map((c, idx) => {
            if (c.revealed) return "";
            const r = ROLES[c.role] || ROLES.goblin;
            const art = esc(resolveArt(r.artKey, ctx));
            return `
              <button type="button" class="coup-pick-card is-lose-choice" data-coup-action="lose_card" data-mid="${mid}" data-keep="${idx}" title="${esc(r.power)}">
                <div class="coup-pick-art">
                  <img src="${art}" alt="${esc(r.name)}" loading="lazy" decoding="async" />
                  <span class="coup-pick-drop">💔 Hạ lá này</span>
                </div>
                <div class="coup-pick-name">${r.icon} ${esc(r.short)}</div>
              </button>
            `;
          })
          .join("");

        return `
          <div class="coup-stage is-picker is-alert">
            <div class="coup-picker-head">
              <div class="coup-prompt">💔 Chọn 1 lá Tarot để lật bỏ (<strong>${esc(game.pending.reasonText)}</strong>):</div>
            </div>
            <div class="coup-pick-grid">${cardsHtml}</div>
          </div>
        `;
      }
    }

    // TARGET PICKER SUB-STATE
    const turnPlayer = game.players[game.turnIndex] || game.players[0];
    if (game.phase === "action" && turnPlayer && turnPlayer.id === activeId && game.uiTargetAction && ACTIONS[game.uiTargetAction]) {
      const act = ACTIONS[game.uiTargetAction];
      const actRole = act.claimRole ? ROLES[act.claimRole] : null;
      const actArt = esc(resolveArt(actRole ? actRole.artKey : "assassin", ctx));
      const rivals = alivePlayers(game).filter((p) => p.id !== turnPlayer.id);
      return `
        <div class="coup-stage is-alert">
          <div class="coup-spot-col">
            <div class="coup-tarot-3d coup-spot-card">
              <div class="coup-tarot-inner">
                <div class="coup-tarot-face">
                  <img src="${actArt}" alt="${esc(act.label)}" loading="lazy" decoding="async" />
                  <div class="coup-tarot-cap"><div class="coup-tarot-name">${esc(actRole ? actRole.short : act.label)}</div></div>
                </div>
              </div>
            </div>
          </div>
          <div class="coup-stage-body">
            <div class="coup-claim-line">🎯 Chọn mục tiêu cho <strong>${act.icon} ${esc(act.label)}</strong>:</div>
            <div class="coup-pills">
              ${rivals
                .map(
                  (r) =>
                    `<button type="button" class="coup-pill is-danger" data-coup-action="confirm_target" data-mid="${mid}" data-target="${esc(r.id)}">${esc(r.icon)} ${esc(r.name)} · 🪙 ${fmtK(r.coins)} (${aliveCardsOf(r).length} lá)</button>`
                )
                .join("")}
              <button type="button" class="coup-pill" data-coup-action="cancel_target" data-mid="${mid}">✕ Hủy</button>
            </div>
          </div>
        </div>
      `;
    }

    // STANDARD CENTER SPOTLIGHT WITH INTERACTIVE REACTION BUTTONS
    let stageToneCls = "";
    let actionButtonsHtml = "";
    let headerLineHtml = spot.actorName
      ? `<span>${esc(spot.actorName)}${spot.targetName ? ` → ${esc(spot.targetName)}` : ""}</span>`
      : `<span>Mật Hội Phù Thủy</span>`;

    if (game.phase === "finished") {
      stageToneCls = "is-win";
      actionButtonsHtml = `
        <button type="button" class="coup-pill is-gold" data-coup-action="new_game" data-mid="${mid}">🔄 Ván mới</button>
        <button type="button" class="coup-pill" data-coup-action="toggle_review" data-mid="${mid}">📦 Thu gọn thẻ vinh danh</button>
      `;
    } else if (game.phase === "react_action" && game.pending) {
      stageToneCls = "is-alert";
      const pnd = game.pending;
      const viewerCanReact = pnd.awaitingIds.includes(activeId);
      const viewerPlayer = getPlayer(game, activeId);

      if (viewerCanReact && viewerPlayer) {
        const challengeBtn = pnd.canChallenge
          ? `<button type="button" class="coup-pill is-danger" data-coup-action="challenge_action" data-mid="${mid}">🧪 Rót Chân Dược!</button>`
          : "";
        const blockBtns =
          pnd.canBlock && pnd.blockerPoolIds.includes(activeId)
            ? pnd.blockRoles
                .map((rId) => {
                  const r = ROLES[rId];
                  const owned = playerHasRole(viewerPlayer, rId);
                  const dot = owned ? `<span class="coup-owned-dot" aria-hidden="true"></span>` : "";
                  return `<button type="button" class="coup-pill is-block-btn ${owned ? "is-owned" : ""}" data-coup-action="block_action" data-mid="${mid}" data-role="${rId}" title="${owned ? "Bạn cầm lá chính chủ" : "Bế Quan hóa giải"}">${dot}🛡️ Hóa Giải (${r.icon} ${esc(r.short)})</button>`;
                })
                .join("")
            : "";
        actionButtonsHtml = `
          ${challengeBtn}
          ${blockBtns}
          <button type="button" class="coup-pill is-safe" data-coup-action="pass_action" data-mid="${mid}">✅ Tin lời</button>
        `;
      } else {
        const waitNames = pnd.awaitingIds.map((id) => (getPlayer(game, id) || { name: id }).name).join(", ");
        actionButtonsHtml = `
          <span class="coup-wait-note">⏳ Chờ ${esc(waitNames)}...</span>
          <button type="button" class="coup-pill is-gold" data-coup-action="ai_step" data-mid="${mid}">🤖 AI phản hồi</button>
        `;
      }
    } else if (game.phase === "react_block" && game.pending) {
      stageToneCls = "is-block";
      const pnd = game.pending;
      const viewerCanReact = pnd.awaitingIds.includes(activeId);
      if (viewerCanReact) {
        actionButtonsHtml = `
          <button type="button" class="coup-pill is-danger" data-coup-action="challenge_block" data-mid="${mid}">🧪 Rót Chân Dược!</button>
          <button type="button" class="coup-pill is-safe" data-coup-action="pass_block" data-mid="${mid}">✅ Tin lời</button>
        `;
      } else {
        actionButtonsHtml = `
          <span class="coup-wait-note">⏳ Chờ phản hồi Hóa Giải...</span>
          <button type="button" class="coup-pill is-gold" data-coup-action="ai_step" data-mid="${mid}">🤖 AI phản hồi</button>
        `;
      }
    } else if (game.phase === "choose_lose" && game.pending) {
      stageToneCls = "is-alert";
      const victim = getPlayer(game, game.pending.victimId);
      actionButtonsHtml = `
        <span class="coup-wait-note">💔 ${esc(victim ? victim.name : "")} đang chọn lá hạ...</span>
        <button type="button" class="coup-pill is-gold" data-coup-action="ai_step" data-mid="${mid}">🤖 AI chọn lá</button>
      `;
    } else if (game.phase === "exchange" && game.pending) {
      stageToneCls = "is-block";
      const actor = getPlayer(game, game.pending.actorId);
      actionButtonsHtml = `
        <span class="coup-wait-note">⏳ ${esc(actor ? actor.name : "")} đang chọn bài Xoay Thời Gian...</span>
        <button type="button" class="coup-pill is-gold" data-coup-action="ai_step" data-mid="${mid}">🤖 AI chọn bài</button>
      `;
    } else if (game.phase === "action") {
      const isMyTurn = turnPlayer && turnPlayer.id === activeId;
      if (!isMyTurn && turnPlayer) {
        const activePlayer = getPlayer(game, activeId);
        const fastBtn =
          !activePlayer || !isAlive(activePlayer)
            ? `<button type="button" class="coup-pill is-safe" data-coup-action="ai_fast_finish" data-mid="${mid}">⏩ Xem kết quả</button>`
            : "";
        actionButtonsHtml = `
          <span class="coup-wait-note">⏳ Đang tới lượt ${esc(turnPlayer.icon)} ${esc(turnPlayer.name)}</span>
          <button type="button" class="coup-pill is-gold" data-coup-action="ai_step" data-mid="${mid}">🤖 AI đi lượt này</button>
          ${fastBtn}
        `;
      }
    }

    const shakeCls = stageVfx === "shake" || stageVfx === "avada" ? " is-shaking" : "";
    const flashCls =
      stageVfx === "gold" || stageVfx === "teal" || stageVfx === "avada"
        ? ` is-${stageVfx} is-playing`
        : "";
    const stampHtml = stampText
      ? `<div class="coup-stamp is-${esc(stampTone)}${fx && fx.stampText ? " is-popping" : " is-static"}" aria-hidden="true">${esc(stampText)}</div>`
      : "";

    return `
      <div class="coup-stage ${stageToneCls}${shakeCls}">
        <div class="coup-flash-overlay${flashCls}" aria-hidden="true"></div>
        ${stampHtml}
        <div class="coup-spot-col">
          <div class="coup-tarot-3d coup-spot-card${spot.cardFlipped ? " is-flipped" : ""}">
            <div class="coup-tarot-inner">
              <div class="coup-tarot-face">
                <img src="${frontArt}" alt="${esc(spot.title)}" loading="lazy" decoding="async" />
                ${
                  spot.roleKey && spot.roleKey !== "back"
                    ? `<div class="coup-tarot-cap"><div class="coup-tarot-name">${esc(spot.title)}</div></div>`
                    : ""
                }
              </div>
              <div class="coup-tarot-face is-back">
                <img src="${backArt}" alt="Mặt lưng bài" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
          <div class="coup-deck-mini" title="Số lá úp còn lại trong bộ bài">🃏 ${game.deck.length} lá úp</div>
        </div>
        <div class="coup-stage-body">
          <div class="coup-claim-line">
            ${headerLineHtml}
            <span class="coup-role-badge tone-${esc(spot.badgeTone || "gold")}">${esc(spot.badgeText)}</span>
          </div>
          ${spot.speech ? `<div class="coup-speech">${esc(spot.speech)}</div>` : ""}
          ${actionButtonsHtml ? `<div class="coup-pills">${actionButtonsHtml}</div>` : ""}
        </div>
      </div>
    `;
  }

  function renderBottomHandHtml(msg, game, activeUser, ctx, esc) {
    const mid = esc(msg.id);
    const activeId = activeUser ? activeUser.id : "";
    const viewer = getPlayer(game, activeId);
    if (!viewer) return "";

    const alive = isAlive(viewer);
    const turnPlayer = game.players[game.turnIndex];
    const isMyTurn = game.phase === "action" && turnPlayer && turnPlayer.id === viewer.id && alive;
    const mustCoup = alive && viewer.coins >= MANDATORY_COUP_AT;
    const fx = game.fx && typeof game.fx === "object" ? game.fx : null;
    const delta = fx && fx.deltas ? fx.deltas[viewer.id] : null;
    const flippedMap = game.handPreviewFlipped || {};
    const backArt = esc(resolveArt("back", ctx));

    const handCardsHtml = viewer.cards
      .map((c, idx) => {
        const r = ROLES[c.role] || ROLES.goblin;
        const roleArt = esc(resolveArt(r.artKey, ctx));
        const isFlipped = !c.revealed && Boolean(flippedMap[idx]);
        const justLost = Boolean(fx && fx.flipped && fx.flipped.playerId === viewer.id && fx.flipped.cardIndex === idx);
        const cls = [
          "coup-tarot-3d",
          "coup-hand-card",
          idx === 0 ? "is-left" : "is-right",
          c.revealed ? "is-dead" : "",
          isFlipped ? "is-flipped" : "",
          justLost ? "is-just-flipped" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return `
          <button type="button" class="${cls}" data-coup-action="flip_hand_card" data-mid="${mid}" data-keep="${idx}" title="${esc(r.name)}: ${esc(r.power)} (Bấm để lật thử 3D)">
            <span class="coup-tarot-inner">
              <span class="coup-tarot-face">
                <img src="${roleArt}" alt="${esc(r.name)}" loading="lazy" decoding="async" />
                <span class="coup-tarot-cap">
                  <span class="coup-tarot-name">${esc(r.short)}</span>
                  <span class="coup-tarot-sub">${esc(c.revealed ? "Đã hạ" : r.brief)}</span>
                </span>
                ${c.revealed ? `<span class="coup-hand-dead-overlay" aria-hidden="true">✕ ĐÃ HẠ</span>` : ""}
              </span>
              <span class="coup-tarot-face is-back">
                <img src="${backArt}" alt="Mặt lưng Ẩn Danh" loading="lazy" decoding="async" />
                <span class="coup-tarot-cap"><span class="coup-tarot-name">Ẩn Danh</span></span>
              </span>
            </span>
          </button>
        `;
      })
      .join("");

    let controlsBodyHtml = "";
    if (!alive && game.phase !== "finished") {
      controlsBodyHtml = `
        <div class="coup-ghost-box">
          <input type="text" class="coup-bluff-input" data-coup-bluff-input="${mid}" maxlength="${MAX_BLUFF_CHARS}" value="${esc(game.bluffDraft || "")}" placeholder="👻 Bạn đã hóa Bóng Ma Hogwarts — nhắn trêu bàn đấu..." />
          <button type="button" class="coup-pill is-block-btn" data-coup-action="ghost_send" data-mid="${mid}">👻 Gửi</button>
        </div>
      `;
    } else if (isMyTurn) {
      const ACTION_ORDER = ["income", "aid", "tax", "steal", "assassinate", "exchange", "coup"];
      const pillsHtml = ACTION_ORDER.map((id) => {
        const a = ACTIONS[id];
        const disabled = (mustCoup && id !== "coup") || viewer.coins < a.cost;
        const owned = a.claimRole ? playerHasRole(viewer, a.claimRole) : false;
        const cls = [id === "coup" ? "is-danger" : "", owned ? "is-owned" : ""].filter(Boolean).join(" ");
        const dot = owned ? `<span class="coup-owned-dot" aria-hidden="true"></span>` : "";
        const hint = a.claimRole ? `${a.sub} (${owned ? "chính chủ" : "Bế Quan giả danh"})` : a.sub;
        return `<button type="button" class="coup-pill ${cls}" data-coup-action="act_${id}" data-mid="${mid}"${
          a.claimRole ? ` data-role="${a.claimRole}"` : ""
        } title="${esc(hint)}"${disabled ? " disabled" : ""}>${dot}${a.shortBtn}</button>`;
      }).join("");

      controlsBodyHtml = `
        <input type="text" class="coup-bluff-input" data-coup-bluff-input="${mid}" maxlength="${MAX_BLUFF_CHARS}" value="${esc(game.bluffDraft || "")}" placeholder="${
        mustCoup
          ? "⚠️ Giữ ≥ 100k G — gõ câu thoại trước khi niệm Avada Kedavra!"
          : "💬 Gõ lời Bế Quan tự do trước khi chọn phép (không bắt buộc)..."
      }" />
        <div class="coup-pills">${pillsHtml}</div>
      `;
    } else if (game.phase !== "finished") {
      const hint =
        game.phase === "react_action" || game.phase === "react_block"
          ? "👆 Bấm 🧪 Rót Chân Dược!, 🛡️ Hóa Giải hoặc ✅ Tin lời ngay ở sân khấu phía trên!"
          : game.phase === "choose_lose" || game.phase === "exchange"
          ? "👆 Chọn trực tiếp lá bài Tarot ở giữa bàn!"
          : "⏳ Đang chờ lượt tiếp theo...";
      controlsBodyHtml = `<div class="coup-idle-hint">${hint}</div>`;
    }

    const deltaHtml = delta
      ? `<span class="coup-self-delta tone-${esc(delta.tone || "gain")}">${esc(delta.text)}</span>`
      : "";

    return `
      <div class="coup-bottom${isMyTurn ? " is-my-turn" : ""}">
        <div class="coup-hand-col">
          <div class="coup-hand-fan">${handCardsHtml}</div>
        </div>
        <div class="coup-controls-col">
          <div class="coup-self-bar">
            <span class="coup-self-who">${esc(viewer.icon)} <strong>${esc(viewer.name)}</strong> (Bạn)${!alive ? " · 👻 Bóng Ma" : ""}</span>
            <span class="coup-self-stats">
              ${deltaHtml}
              <span class="coup-coins ${mustCoup ? "is-must-coup" : ""}${delta ? " is-coin-pop" : ""}">🪙 ${fmtK(viewer.coins)} G</span>
              <span class="coup-lives-pill">🃏 ${aliveCardsOf(viewer).length}/2 lá</span>
            </span>
          </div>
          ${controlsBodyHtml}
        </div>
      </div>
    `;
  }

  function renderLogHtml(msg, game, esc) {
    const allLogs = game.log || [];
    if (!allLogs.length) return "";
    const limit = game.showFullLog || game.expanded ? EXPANDED_LOG_ITEMS : VISIBLE_LOG_ITEMS;
    const entries = allLogs.slice(-limit).reverse();
    const toggleBtn =
      allLogs.length > VISIBLE_LOG_ITEMS && !game.expanded
        ? `<button type="button" class="coup-log-toggle" data-coup-action="toggle_log" data-mid="${esc(msg.id)}">${
            game.showFullLog ? "Thu gọn" : `Lịch sử (${allLogs.length})`
          }</button>`
        : "";
    return `
      <div class="coup-log">
        <div class="coup-log-row">
          <div class="coup-log-lines">
            ${entries
              .map(
                (item, idx) =>
                  `<div class="coup-log-item type-${esc(item.type || "info")} ${idx === 0 ? "is-latest" : ""}">${esc(item.text)}</div>`
              )
              .join("")}
          </div>
          ${toggleBtn}
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     PUBLIC PLUGIN API (window.FlooCoupGame)
     ========================================================================== */
  function createGameMessage(ctx) {
    const safeCtx = ctx || {};
    const users = Array.isArray(safeCtx.users) && safeCtx.users.length ? safeCtx.users : FALLBACK_USERS;
    const activeUser = safeCtx.activeUser || users[0] || FALLBACK_USERS[0];
    const nowTimeFn = typeof safeCtx.nowTime === "function" ? safeCtx.nowTime : defaultNowTime;
    const rand = Math.random().toString(36).slice(2, 6);

    return {
      id: "coup-" + Date.now() + "-" + rand,
      kind: "coup",
      userId: activeUser.id,
      author: activeUser.name,
      icon: "🎭",
      time: nowTimeFn(),
      game: createFreshGameState(safeCtx),
      reactions: {},
    };
  }

  function renderMessageHtml(msg, ctx) {
    const safeCtx = ctx || {};
    const esc = typeof safeCtx.escapeHtml === "function" ? safeCtx.escapeHtml : defaultEscapeHtml;
    const game = msg && msg.game;
    if (!game || !Array.isArray(game.players)) return "";

    if (game.phase === "finished" && !game.reviewBoard) {
      return renderArchivedSummaryHtml(msg, game, safeCtx, esc);
    }

    const activeUser = safeCtx.activeUser || game.players[0];
    const activeId = activeUser ? activeUser.id : "";
    const fxCls = game.lastFx ? `fx-${game.lastFx}` : "";
    const hasFxCls =
      Number(game.fxSeq || 0) > 0 &&
      (game.lastFx ||
        (game.fx &&
          (Object.keys(game.fx.deltas || {}).length > 0 ||
            Object.keys(game.fx.badgeBySeat || {}).length > 0 ||
            game.fx.flipped ||
            game.fx.stageVfx)))
        ? "has-fx"
        : "";
    const finCls = game.phase === "finished" ? "is-finished" : "";
    const expCls = game.expanded ? "is-expanded" : "";
    const sfxOn = game.sfxEnabled !== false;
    const mid = esc(msg.id);
    const tableArt = esc(resolveArt("table", safeCtx));
    const countNow = clampPlayerCount(game.playerCount || game.players.length);

    return `
      <div class="shout-message-row is-other is-coup-row${game.expanded ? " is-coup-expanded" : ""}" data-mid="${mid}">
        <div class="shout-house-seal" aria-hidden="true">🎭</div>
        <div class="shout-message-content coup-msg-content">
          <div class="coup-card ${finCls} ${expCls} ${fxCls} ${hasFxCls}" data-fx-seq="${Number(game.fxSeq || 0)}" style="background-image:url('${tableArt}')">
            <div class="coup-scrim" aria-hidden="true"></div>
            <div class="coup-inner">
              <div class="coup-head">
                <div class="coup-head-left">
                  <span class="coup-title">🎭 Mật Hội Phù Thủy</span>
                  <span class="coup-meta-pill">Vòng ${Number(game.round || 1)}</span>
                  <span class="coup-meta-pill">🏆 +150kG</span>
                </div>
                <div class="coup-head-tools">
                  <button type="button" class="coup-mini-btn" data-coup-action="cycle_players" data-mid="${mid}" title="Đổi số người chơi (3–6 phù thủy)">👥 ${countNow}P</button>
                  <button type="button" class="coup-mini-btn is-icon-only ${sfxOn ? "is-active" : ""}" data-coup-action="toggle_sfx" data-mid="${mid}" title="${sfxOn ? "Tắt âm thanh" : "Bật âm thanh"}" aria-label="${sfxOn ? "Tắt âm thanh" : "Bật âm thanh"}">${sfxOn ? "🔊" : "🔇"}</button>
                  <button type="button" class="coup-mini-btn ${game.autoAi ? "is-active" : ""}" data-coup-action="toggle_auto_ai" data-mid="${mid}">${game.autoAi ? "🤖 AI" : "👥 Tay"}</button>
                  <button type="button" class="coup-mini-btn ${game.showRules ? "is-active" : ""}" data-coup-action="toggle_rules" data-mid="${mid}">📖 Luật</button>
                  <button type="button" class="coup-mini-btn ${game.expanded ? "is-active" : ""}" data-coup-action="toggle_expand" data-mid="${mid}">${game.expanded ? "⤡ Thu gọn" : "⤢ Mở rộng"}</button>
                  <button type="button" class="coup-mini-btn is-icon-only" data-coup-action="new_game" data-mid="${mid}" title="Ván mới" aria-label="Ván mới">🔄</button>
                </div>
              </div>
              ${game.showRules ? renderRulesDrawer(safeCtx, esc) : ""}
              ${renderOpponentsHtml(game, activeId, safeCtx, esc)}
              ${renderCenterStageHtml(msg, game, activeUser, safeCtx, esc)}
              ${renderBottomHandHtml(msg, game, activeUser, safeCtx, esc)}
              ${renderLogHtml(msg, game, esc)}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function clearEphemeralFx(game) {
    game.lastFx = "";
    game.fx = makeEmptyFx();
  }

  function handleAction(msg, btnEl, ctx) {
    if (!msg || !msg.game || !btnEl) return false;
    const game = msg.game;
    const safeCtx = ctx || {};
    const action = btnEl.getAttribute("data-coup-action") || "";
    const targetAttr = btnEl.getAttribute("data-target") || "";
    const roleAttr = btnEl.getAttribute("data-role") || "";
    const keepAttr = btnEl.getAttribute("data-keep");
    const activeId = safeCtx.activeUser ? safeCtx.activeUser.id : "";

    if (!action) return false;

    // Non-gameplay UI toggles (never replay old VFX!)
    if (action === "toggle_rules") {
      clearEphemeralFx(game);
      game.showRules = !game.showRules;
      playCoupSfx(game, "click");
      return true;
    }

    if (action === "toggle_log") {
      clearEphemeralFx(game);
      game.showFullLog = !game.showFullLog;
      playCoupSfx(game, "click");
      return true;
    }

    if (action === "toggle_sfx") {
      clearEphemeralFx(game);
      game.sfxEnabled = game.sfxEnabled === false;
      if (game.sfxEnabled) playCoupSfx(game, "coin");
      return true;
    }

    if (action === "toggle_expand") {
      clearEphemeralFx(game);
      game.expanded = !game.expanded;
      playCoupSfx(game, "click");
      return true;
    }

    if (action === "toggle_review") {
      clearEphemeralFx(game);
      game.reviewBoard = !game.reviewBoard;
      playCoupSfx(game, "click");
      return true;
    }

    if (action === "flip_hand_card") {
      clearEphemeralFx(game);
      const idx = Number(keepAttr);
      if (!Number.isInteger(idx)) return false;
      game.handPreviewFlipped = game.handPreviewFlipped || {};
      game.handPreviewFlipped[idx] = !game.handPreviewFlipped[idx];
      playCoupSfx(game, "card_flip");
      return true;
    }

    // Gameplay actions reset one-shot fx cleanly
    const prevSfx = game.sfxEnabled !== false;
    const prevExpanded = Boolean(game.expanded);
    const prevAutoAi = game.autoAi !== false;
    const prevCount = clampPlayerCount(game.playerCount || game.players.length);
    clearEphemeralFx(game);
    game.fxSeq = Number(game.fxSeq || 0) + 1;

    const finishAction = (changed, fallbackSfx) => {
      if (!changed) return false;
      const gNow = msg.game;
      const fx = ensureFx(gNow);
      if (!gNow.lastFx) gNow.lastFx = "action";
      playCoupSfx(gNow, fx.sfx || fallbackSfx || "click");
      return true;
    };

    if (action === "toggle_auto_ai") {
      game.autoAi = !game.autoAi;
      if (game.autoAi) autoAdvanceAi(game, safeCtx);
      return finishAction(true, "click");
    }

    if (action === "cycle_players" || action === "set_players") {
      const nextCount =
        action === "set_players"
          ? clampPlayerCount(keepAttr || targetAttr)
          : prevCount >= 6
          ? 3
          : prevCount + 1;
      msg.game = createFreshGameState(safeCtx, {
        playerCount: nextCount,
        sfxEnabled: prevSfx,
        expanded: prevExpanded,
        autoAi: prevAutoAi,
      });
      msg.game.fxSeq = 1;
      msg.game.lastFx = "action";
      playCoupSfx(msg.game, "card_flip");
      return true;
    }

    if (action === "new_game") {
      msg.game = createFreshGameState(safeCtx, {
        playerCount: prevCount,
        sfxEnabled: prevSfx,
        expanded: prevExpanded,
        autoAi: prevAutoAi,
      });
      msg.game.fxSeq = 1;
      msg.game.lastFx = "action";
      msg.time = typeof safeCtx.nowTime === "function" ? safeCtx.nowTime() : msg.time;
      playCoupSfx(msg.game, "truth");
      return true;
    }

    if (action === "ghost_send") {
      const viewer = getPlayer(game, activeId);
      if (!viewer || isAlive(viewer) || game.phase === "finished") return false;
      const text = sanitizeDraft(game.bluffDraft) || pick(BANTER.ghost);
      game.bluffDraft = "";
      pushLog(game, "ghost", `👻 ${viewer.name} (Bóng Ma): "${text}"`);
      setSpotlight(game, {
        roleKey: "back",
        title: "Bóng Ma",
        actorName: `${viewer.name} 👻`,
        targetName: "",
        badgeText: "👻 Tiếng vọng Bóng Ma Hogwarts",
        badgeTone: "block",
        speech: text,
        stampText: "",
        stampTone: "",
      });
      return finishAction(true, "ghost");
    }

    if (action === "ai_step") {
      const stepped = executeOneAiStep(game, null, safeCtx);
      if (stepped && game.autoAi) {
        autoAdvanceAi(game, safeCtx);
      }
      return finishAction(stepped, "click");
    }

    if (action === "ai_fast_finish") {
      let guard = 0;
      let changed = false;
      while (guard++ < 180 && game.phase !== "finished") {
        if (!executeOneAiStep(game, null, safeCtx)) break;
        changed = true;
      }
      return finishAction(changed, "win");
    }

    if (action === "cancel_target") {
      if (!game.uiTargetAction) return false;
      game.uiTargetAction = null;
      return finishAction(true, "click");
    }

    if (action === "confirm_target") {
      const pendingAct = game.uiTargetAction;
      if (!pendingAct || !targetAttr) return false;
      const draft = game.bluffDraft || "";
      const ok = declareAction(game, activeId, pendingAct, targetAttr, safeCtx, draft);
      if (ok) {
        game.bluffDraft = "";
        autoAdvanceAi(game, safeCtx);
      }
      return finishAction(ok, "click");
    }

    if (action.indexOf("act_") === 0) {
      const actId = action.slice(4);
      const actSpec = ACTIONS[actId];
      if (!actSpec || game.phase !== "action") return false;
      const turnPlayer = game.players[game.turnIndex];
      if (!turnPlayer || turnPlayer.id !== activeId) return false;
      if (turnPlayer.coins >= MANDATORY_COUP_AT && actId !== "coup") return false;
      if (turnPlayer.coins < actSpec.cost) return false;

      if (actSpec.needsTarget) {
        const rivals = alivePlayers(game).filter((p) => p.id !== activeId);
        if (!rivals.length) return false;
        if (rivals.length === 1) {
          const draft = game.bluffDraft || "";
          const ok = declareAction(game, activeId, actId, rivals[0].id, safeCtx, draft);
          if (ok) {
            game.bluffDraft = "";
            autoAdvanceAi(game, safeCtx);
          }
          return finishAction(ok, "click");
        }
        game.uiTargetAction = actId;
        return finishAction(true, "click");
      }

      const draft = game.bluffDraft || "";
      const ok = declareAction(game, activeId, actId, null, safeCtx, draft);
      if (ok) {
        game.bluffDraft = "";
        autoAdvanceAi(game, safeCtx);
      }
      return finishAction(ok, "click");
    }

    if (action === "challenge_action") {
      const ok = handleChallengeAction(game, activeId, safeCtx);
      if (ok) autoAdvanceAi(game, safeCtx);
      return finishAction(ok, "bluff");
    }

    if (action === "block_action") {
      const ok = handleBlockAction(game, activeId, roleAttr, safeCtx);
      if (ok) autoAdvanceAi(game, safeCtx);
      return finishAction(ok, roleAttr === "protector" ? "patronus" : "block");
    }

    if (action === "pass_action") {
      const ok = handlePassAction(game, activeId, safeCtx);
      if (ok) autoAdvanceAi(game, safeCtx);
      return finishAction(ok, "click");
    }

    if (action === "challenge_block") {
      const ok = handleChallengeBlock(game, activeId, safeCtx);
      if (ok) autoAdvanceAi(game, safeCtx);
      return finishAction(ok, "bluff");
    }

    if (action === "pass_block") {
      const ok = handlePassBlock(game, activeId, safeCtx);
      if (ok) autoAdvanceAi(game, safeCtx);
      return finishAction(ok, "click");
    }

    if (action === "lose_card") {
      if (game.phase !== "choose_lose" || !game.pending || game.pending.victimId !== activeId) return false;
      const idx = Number(keepAttr);
      if (!Number.isInteger(idx)) return false;
      revealCardAndContinue(game, activeId, idx, game.pending.afterLose, safeCtx);
      autoAdvanceAi(game, safeCtx);
      return finishAction(true, "impact");
    }

    if (action === "toggle_keep") {
      if (game.phase !== "exchange" || !game.pending || game.pending.actorId !== activeId) return false;
      const idx = Number(keepAttr);
      if (!Number.isInteger(idx) || idx < 0 || idx >= game.pending.pool.length) return false;
      const sel = Array.isArray(game.pending.selected) ? game.pending.selected.slice() : [];
      const pos = sel.indexOf(idx);
      if (pos >= 0) {
        sel.splice(pos, 1);
      } else {
        if (sel.length >= game.pending.keepCount) {
          sel.shift();
        }
        sel.push(idx);
      }
      game.pending.selected = sel;
      return finishAction(true, "card_flip");
    }

    if (action === "confirm_exchange") {
      if (game.phase !== "exchange" || !game.pending || game.pending.actorId !== activeId) return false;
      const actor = getPlayer(game, activeId);
      if (!actor) return false;
      const ok = completeExchange(game, actor, game.pending.pool, game.pending.selected || [], safeCtx);
      if (ok) autoAdvanceAi(game, safeCtx);
      return finishAction(ok, "truth");
    }

    return false;
  }

  const FlooCoupGame = {
    ROLES,
    ROLE_LIST,
    ACTIONS,
    DEFAULT_ART,
    setAssets,
    createGameMessage,
    renderMessageHtml,
    handleAction,
    _engine: {
      createFreshGameState,
      declareAction,
      handleChallengeAction,
      handleBlockAction,
      handlePassAction,
      handleChallengeBlock,
      handlePassBlock,
      revealCardAndContinue,
      completeExchange,
      executeOneAiStep,
      aliveCardsOf,
      isAlive,
    },
  };

  if (typeof window !== "undefined") {
    window.FlooCoupGame = FlooCoupGame;
  } else if (typeof globalThis !== "undefined") {
    globalThis.FlooCoupGame = FlooCoupGame;
  }
})();
