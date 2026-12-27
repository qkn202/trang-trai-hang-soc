import { gameNow } from './gameClock';
import { FARM_GOODS, getFarmItemMeta } from '../data/catalog';
import { getActiveHouseCupWeekKey } from '../hpvn/houseCup';
import type {
  CommunityEventsState,
  FarmGoodId,
  GameState,
} from '../types/game';
import { getVietnamCalendarKey } from './neighborSocial';
import { computeValleyBeautyScore } from './valleyMapSynergy';
import { getValleyWonderModifiers } from './valleyWondersAndWorldEvents';
import type { ParkSimulation } from './simulation';

export interface WeeklyRaidTierDef {
  tier: 1 | 2 | 3 | 4;
  targetTotalScore: number;
  labelVi: string;
  rewardSickle: number;
  rewardStars: number;
  rewardSand: number;
  rewardCompost: number;
}

export const WEEKLY_HOUSE_RAID_TIERS: readonly WeeklyRaidTierDef[] = [
  {
    tier: 1,
    targetTotalScore: 150,
    labelVi: 'Rương Hợp Lực I · Dựng Trại',
    rewardSickle: 5_000,
    rewardStars: 2,
    rewardSand: 1,
    rewardCompost: 3,
  },
  {
    tier: 2,
    targetTotalScore: 400,
    labelVi: 'Rương Hợp Lực II · Bàn Tiệc Lớn',
    rewardSickle: 10_000,
    rewardStars: 3,
    rewardSand: 2,
    rewardCompost: 5,
  },
  {
    tier: 3,
    targetTotalScore: 800,
    labelVi: 'Rương Hợp Lực III · Pháo Hoa Hogsmeade',
    rewardSickle: 18_000,
    rewardStars: 5,
    rewardSand: 3,
    rewardCompost: 8,
  },
  {
    tier: 4,
    targetTotalScore: 1400,
    labelVi: 'Rương Hợp Lực IV · Huy Chương 4 Nhà',
    rewardSickle: 30_000,
    rewardStars: 8,
    rewardSand: 4,
    rewardCompost: 12,
  },
] as const;

export const SHOWCASE_MAX_VOTES_PER_DAY = 3;

export interface ShowcaseThemeDef {
  id: string;
  titleVi: string;
  hintVi: string;
  icon: string;
}

export const SHOWCASE_WEEKLY_THEMES: readonly ShowcaseThemeDef[] = [
  {
    id: 'autumn_burrow',
    titleVi: 'Mùa Thu Ấm Áp Hang Sóc',
    hintVi: 'Xếp cụm Ruộng – Lò Bánh – Đèn Lồng quanh sân nhà để tối ưu Mỹ Quan!',
    icon: '🍁',
  },
  {
    id: 'moonlit_lotus',
    titleVi: 'Đêm Trăng Hồ Sen Ngọc',
    hintVi: 'Trang trí Thủy Tạ, cầu gỗ và vườn hoa ven Hồ Sen Ngọc.',
    icon: '🪷',
  },
  {
    id: 'cornish_harbor',
    titleVi: 'Bến Cảng Hoàng Hôn Cornish',
    hintVi: 'Quy hoạch Hải Đăng, cầu cảng và tiểu cảnh bãi cát biển.',
    icon: '⚓',
  },
  {
    id: 'hogsmeade_festival',
    titleVi: 'Quảng Trường Lễ Hội Hogsmeade',
    hintVi: 'Kết hợp Kỳ Quan & cụm trang trí lễ hội để ghi điểm kiến trúc cao nhất!',
    icon: '🎆',
  },
] as const;

export interface DiagonExchangeSlotDef {
  slotId: string;
  buyerNameVi: string;
  buyerEmoji: string;
  goodId: FarmGoodId;
  qty: number;
  rewardSickle: number;
  raidScoreBonus: number;
}

const DIAGON_GOOD_POOL: readonly FarmGoodId[] = [
  'cinnamon_apple_pie',
  'pumpkin_pie',
  'blossom_honey_jar',
  'frothy_butterbeer',
  'cream_mushroom_soup',
  'honey_apple_cider',
  'floral_bouquet_gift',
  'choc_frog_sweet',
  'weasley_sweater_w',
];

function hashCommunitySeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createInitialCommunityEventsState(nowMs = gameNow()): CommunityEventsState {
  const weekKey = getActiveHouseCupWeekKey(nowMs);
  const dayKey = getVietnamCalendarKey(nowMs);
  return {
    houseRaid: {
      raidWeekKey: weekKey,
      farmRaidScore: 0,
      examRaidScore: 0,
      examBadgesAvailable: 0,
      claimedRaidTiers: [],
      totalRaidSubmissions: 0,
    },
    showcase: {
      weekKey,
      submittedScore: 0,
      submittedAt: 0,
      voteDayKey: dayKey,
      votesCastToday: 0,
      votedPairIds: [],
      architectBadges: 0,
    },
    diagonExchange: {
      dayKey,
      fulfilledSlotIds: [],
      totalDealsFulfilled: 0,
    },
  };
}

export function sanitizeCommunityEventsState(
  raw: Partial<CommunityEventsState> | undefined | null,
  nowMs = gameNow()
): CommunityEventsState {
  const base = createInitialCommunityEventsState(nowMs);
  if (!raw || typeof raw !== 'object') return base;
  const curWeek = base.houseRaid.raidWeekKey;
  const curDay = base.diagonExchange.dayKey;

  const r = raw.houseRaid && typeof raw.houseRaid === 'object' ? raw.houseRaid : base.houseRaid;
  const sameRaidWeek = r.raidWeekKey === curWeek;
  const cleanClaimed = sameRaidWeek && Array.isArray(r.claimedRaidTiers)
    ? Array.from(
        new Set(
          r.claimedRaidTiers
            .map((n) => Math.floor(Number(n)))
            .filter((n) => n >= 1 && n <= 4)
        )
      ).sort((a, b) => a - b)
    : [];

  const s = raw.showcase && typeof raw.showcase === 'object' ? raw.showcase : base.showcase;
  const sameShowWeek = s.weekKey === curWeek;
  const sameVoteDay = s.voteDayKey === curDay;

  const d = raw.diagonExchange && typeof raw.diagonExchange === 'object' ? raw.diagonExchange : base.diagonExchange;
  const sameDealDay = d.dayKey === curDay;

  return {
    houseRaid: {
      raidWeekKey: curWeek,
      farmRaidScore: sameRaidWeek ? Math.max(0, Math.min(99_999, Math.floor(Number(r.farmRaidScore) || 0))) : 0,
      examRaidScore: sameRaidWeek ? Math.max(0, Math.min(99_999, Math.floor(Number(r.examRaidScore) || 0))) : 0,
      examBadgesAvailable: sameRaidWeek
        ? Math.max(0, Math.min(999, Math.floor(Number(r.examBadgesAvailable) || 0)))
        : 0,
      claimedRaidTiers: cleanClaimed,
      totalRaidSubmissions: Math.max(0, Math.min(999_999, Math.floor(Number(r.totalRaidSubmissions) || 0))),
    },
    showcase: {
      weekKey: curWeek,
      submittedScore: sameShowWeek ? Math.max(0, Math.min(999_999, Math.floor(Number(s.submittedScore) || 0))) : 0,
      submittedAt: sameShowWeek ? Math.max(0, Math.round(Number(s.submittedAt) || 0)) : 0,
      voteDayKey: curDay,
      votesCastToday: sameVoteDay
        ? Math.max(0, Math.min(SHOWCASE_MAX_VOTES_PER_DAY, Math.floor(Number(s.votesCastToday) || 0)))
        : 0,
      votedPairIds:
        sameVoteDay && Array.isArray(s.votedPairIds)
          ? s.votedPairIds.filter((x): x is string => typeof x === 'string').slice(0, 6)
          : [],
      architectBadges: Math.max(0, Math.min(999_999, Math.floor(Number(s.architectBadges) || 0))),
    },
    diagonExchange: {
      dayKey: curDay,
      fulfilledSlotIds:
        sameDealDay && Array.isArray(d.fulfilledSlotIds)
          ? d.fulfilledSlotIds.filter((x): x is string => typeof x === 'string').slice(0, 6)
          : [],
      totalDealsFulfilled: Math.max(0, Math.min(999_999, Math.floor(Number(d.totalDealsFulfilled) || 0))),
    },
  };
}

export function ensureCommunityEventsState(
  stateOrSim: ParkSimulation | GameState,
  nowMs = gameNow()
): CommunityEventsState {
  const st = 'state' in stateOrSim ? stateOrSim.state : stateOrSim;
  const curWeek = getActiveHouseCupWeekKey(nowMs);
  const curDay = getVietnamCalendarKey(nowMs);
  if (
    !st.communityEvents ||
    st.communityEvents.houseRaid.raidWeekKey !== curWeek ||
    st.communityEvents.showcase.weekKey !== curWeek ||
    st.communityEvents.diagonExchange.dayKey !== curDay ||
    st.communityEvents.showcase.voteDayKey !== curDay
  ) {
    st.communityEvents = sanitizeCommunityEventsState(st.communityEvents, nowMs);
  }
  return st.communityEvents;
}

export function getActiveShowcaseTheme(nowMs = gameNow()): ShowcaseThemeDef {
  const weekKey = getActiveHouseCupWeekKey(nowMs);
  const seed = hashCommunitySeed(`valley_showcase#${weekKey}`);
  return SHOWCASE_WEEKLY_THEMES[seed % SHOWCASE_WEEKLY_THEMES.length];
}

export function getDiagonDailyExchangeDeals(
  level: number,
  nowMs = gameNow()
): DiagonExchangeSlotDef[] {
  const dayKey = getVietnamCalendarKey(nowMs);
  const safeLv = Math.max(1, Math.floor(level || 1));
  const buyers: ReadonlyArray<{ name: string; emoji: string }> = [
    { name: 'Tiệm Kẹo Honeydukes', emoji: '🍬' },
    { name: 'Quán Ba Cây Chổi', emoji: '🍺' },
    { name: 'Hiệu Thuốc Hẻm Xéo', emoji: '🧪' },
    { name: 'Hiệu Đũa Ollivander', emoji: '🪄' },
    { name: 'Tiệm Kem Florean', emoji: '🍰' },
  ];
  const out: DiagonExchangeSlotDef[] = [];
  for (let i = 0; i < 3; i++) {
    const seed = hashCommunitySeed(`diagon_deal#${dayKey}#${i}`);
    const goodId = DIAGON_GOOD_POOL[(seed + i * 3) % DIAGON_GOOD_POOL.length];
    const meta = FARM_GOODS[goodId];
    const buyer = buyers[(seed >>> 4) % buyers.length];
    const qty = Math.min(4, 1 + (i === 2 ? 1 : 0) + Math.floor(safeLv / 18));
    const rewardSickle = Math.max(
      2_200,
      Math.round((meta.sellValue * qty * 2.5 * 14 + safeLv * 65) / 100) * 100
    );
    out.push({
      slotId: `diagon_${dayKey}_${i}`,
      buyerNameVi: buyer.name,
      buyerEmoji: buyer.emoji,
      goodId,
      qty,
      rewardSickle,
      raidScoreBonus: 45 + i * 15,
    });
  }
  return out;
}

/** Ghi nhận Huy Hiệu Khảo Thí tự động mỗi khi người chơi thắng 1 màn Mini-game để góp vào Chiến Dịch Hợp Lực 4 Nhà. */
export function awardHouseRaidExamBadge(sim: ParkSimulation, count = 1, nowMs = gameNow()): void {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview || count <= 0) return;
  const ce = ensureCommunityEventsState(sim, nowMs);
  ce.houseRaid.examBadgesAvailable = Math.min(999, ce.houseRaid.examBadgesAvailable + Math.floor(count));
}

export function contributeFarmGoodToHouseRaid(
  sim: ParkSimulation,
  goodId: FarmGoodId,
  qty = 2,
  nowMs = gameNow()
): { ok: boolean; msg: string; addedScore: number } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Hang Sóc để góp đặc sản cho Chiến Dịch Hợp Lực 4 Nhà!', addedScore: 0 };
  }
  if (!(goodId in FARM_GOODS)) {
    return { ok: false, msg: 'Đặc sản đóng góp không hợp lệ!', addedScore: 0 };
  }
  const safeQty = Math.max(1, Math.floor(qty));
  const have = sim.getFarmItemCount(goodId);
  if (!sim.state.sandboxMode && have < safeQty) {
    const meta = getFarmItemMeta(goodId);
    return {
      ok: false,
      msg: `Cần ${safeQty} ${meta.name} trong Kho Đỏ (hiện có ${have})!`,
      addedScore: 0,
    };
  }
  if (!sim.state.sandboxMode) {
    sim.consumeFarmItemFromBarn(goodId, safeQty);
  }
  const ce = ensureCommunityEventsState(sim, nowMs);
  const meta = FARM_GOODS[goodId];
  const addedScore = Math.max(35, Math.round(meta.sellValue * safeQty * 1.4));
  ce.houseRaid.farmRaidScore += addedScore;
  ce.houseRaid.totalRaidSubmissions += 1;

  sim.addXp(25);
  sim.recordFarmScoreAction('owl_order', {
    pointsOverride: 24,
    labelOverrideVi: `Hợp Lực 4 Nhà (${meta.name})`,
    nowMs,
  });
  sim.audio.playHarvestBubble();
  const msg = `🏰 Góp ${safeQty} ${meta.name} vào Chiến Dịch Hợp Lực 4 Nhà: +${addedScore} điểm Hợp Lực!`;
  sim.onToast?.(msg, '🏰');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, addedScore };
}

export function contributeExamBadgesToHouseRaid(
  sim: ParkSimulation,
  nowMs = gameNow()
): { ok: boolean; msg: string; addedScore: number } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Hang Sóc để nộp Huy Hiệu Khảo Thí!', addedScore: 0 };
  }
  const ce = ensureCommunityEventsState(sim, nowMs);
  const badges = sim.state.sandboxMode
    ? Math.max(3, ce.houseRaid.examBadgesAvailable)
    : ce.houseRaid.examBadgesAvailable;
  if (badges <= 0) {
    return {
      ok: false,
      msg: 'Hãy thắng bất kỳ màn Mini-game nào để tích Huy Hiệu Khảo Thí rồi nộp tại đây!',
      addedScore: 0,
    };
  }
  ce.houseRaid.examBadgesAvailable = 0;
  const addedScore = badges * 40;
  ce.houseRaid.examRaidScore += addedScore;
  ce.houseRaid.totalRaidSubmissions += badges;

  sim.addXp(badges * 15);
  sim.audio.playSpell();
  const msg = `⚡ Nộp ${badges} Huy Hiệu Khảo Thí vào Chiến Dịch Hợp Lực 4 Nhà: +${addedScore} điểm!`;
  sim.onToast?.(msg, '⚡');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, addedScore };
}

export function claimWeeklyHouseRaidTier(
  sim: ParkSimulation,
  tier: 1 | 2 | 3 | 4,
  nowMs = gameNow()
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Hang Sóc để nhận Rương Hợp Lực 4 Nhà!' };
  }
  const ce = ensureCommunityEventsState(sim, nowMs);
  const def = WEEKLY_HOUSE_RAID_TIERS.find((t) => t.tier === tier);
  if (!def) return { ok: false, msg: 'Mốc Rương Hợp Lực không hợp lệ!' };
  if (ce.houseRaid.claimedRaidTiers.includes(tier)) {
    return { ok: false, msg: `Bạn đã mở ${def.labelVi} trong tuần này rồi!` };
  }
  const totalScore = ce.houseRaid.farmRaidScore + ce.houseRaid.examRaidScore;
  if (!sim.state.sandboxMode && totalScore < def.targetTotalScore) {
    return {
      ok: false,
      msg: `Cần đạt ${def.targetTotalScore} điểm Hợp Lực 4 Nhà (hiện có ${totalScore})!`,
    };
  }

  ce.houseRaid.claimedRaidTiers.push(tier);
  ce.houseRaid.claimedRaidTiers.sort((a, b) => a - b);

  const wonderMult = getValleyWonderModifiers(sim.state).raidRewardMult;
  const finalSickle = Math.round((def.rewardSickle * wonderMult) / 100) * 100;
  sim.state.galleons += finalSickle;
  if (sim.state.match3) {
    sim.state.match3.stars += def.rewardStars;
    sim.state.match3.totalStarsEarned += def.rewardStars;
  }
  sim.state.timeSand = Math.min(999, Math.max(0, Math.floor(sim.state.timeSand ?? 0)) + def.rewardSand);
  sim.state.herbalCompost = Math.min(99_999, Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + def.rewardCompost);

  if (typeof sim.creditVerifiedMilestoneGrant === 'function') {
    sim.creditVerifiedMilestoneGrant({
      sickle: finalSickle,
      stars: def.rewardStars,
      sand: def.rewardSand,
      compost: def.rewardCompost,
    });
  }

  sim.audio.playLevelUp();
  sim.onRewardFly?.('galleons', finalSickle);
  sim.onRewardFly?.('stars', def.rewardStars);
  const msg = `🎁 Mở ${def.labelVi}: +${finalSickle.toLocaleString('vi-VN')} Sickle · +${def.rewardStars} Sao · +${def.rewardSand} Cát · +${def.rewardCompost} Phân Ủ!`;
  sim.onToast?.(msg, '🎁');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export function submitValleyShowcaseEntry(
  sim: ParkSimulation,
  nowMs = gameNow()
): { ok: boolean; msg: string; score: number } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Trang Trại Hang Sóc để nộp bài Đấu Trường Vườn Đẹp!', score: 0 };
  }
  const ce = ensureCommunityEventsState(sim, nowMs);
  const beauty = computeValleyBeautyScore(sim.state);
  const firstSubmitThisWeek = ce.showcase.submittedAt === 0;
  ce.showcase.submittedScore = Math.max(ce.showcase.submittedScore, beauty.totalScore);
  ce.showcase.submittedAt = nowMs;

  if (firstSubmitThisWeek) {
    const rewardSickle = 3_000 + Math.min(7_000, Math.round(beauty.totalScore * 2));
    sim.state.galleons += rewardSickle;
    ce.showcase.architectBadges += 1;
    if (typeof sim.creditVerifiedMilestoneGrant === 'function') {
      sim.creditVerifiedMilestoneGrant({ sickle: rewardSickle });
    }
    sim.audio.playLevelUp();
    const msg = `📸 Đã dự thi Vườn Đẹp Tuần (${beauty.totalScore} đ · ${beauty.rankTitleVi}): +${rewardSickle.toLocaleString('vi-VN')} Sickle & +1 Huy Hiệu Kiến Trúc!`;
    sim.onToast?.(msg, '📸');
    sim.saveToStorage();
    sim.onUiChange?.();
    return { ok: true, msg, score: beauty.totalScore };
  }

  sim.audio.playClick();
  const msg = `📸 Đã cập nhật kỷ lục dự thi tuần này: ${ce.showcase.submittedScore} điểm Mỹ Quan!`;
  sim.onToast?.(msg, '📸');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, score: ce.showcase.submittedScore };
}

export function castValleyShowcaseBlindVote(
  sim: ParkSimulation,
  pairId: string,
  nowMs = gameNow()
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Hang Sóc để bình chọn Vườn Đẹp!' };
  }
  const ce = ensureCommunityEventsState(sim, nowMs);
  if (ce.showcase.votesCastToday >= SHOWCASE_MAX_VOTES_PER_DAY) {
    return { ok: false, msg: `Bạn đã hoàn tất ${SHOWCASE_MAX_VOTES_PER_DAY}/${SHOWCASE_MAX_VOTES_PER_DAY} lượt chấm Vườn Đẹp hôm nay!` };
  }
  if (ce.showcase.votedPairIds.includes(pairId)) {
    return { ok: false, msg: 'Bạn đã chấm cặp vườn này rồi!' };
  }

  ce.showcase.votesCastToday += 1;
  ce.showcase.votedPairIds.push(pairId);
  const rewardSickle = 1_500;
  sim.state.galleons += rewardSickle;
  const prevDew = Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0));
  sim.state.morningDewPhials = Math.max(prevDew, Math.min(999, prevDew + 1));
  if (typeof sim.creditVerifiedMilestoneGrant === 'function') {
    sim.creditVerifiedMilestoneGrant({ sickle: rewardSickle });
  }
  sim.addXp(20);
  sim.audio.playHarvestBubble();
  const msg = `🏅 Đã chấm Vườn Đẹp (${ce.showcase.votesCastToday}/${SHOWCASE_MAX_VOTES_PER_DAY}): +1.500 Sickle & +1 Sương Mai!`;
  sim.onToast?.(msg, '🏅');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export function fulfillDiagonExchangeDeal(
  sim: ParkSimulation,
  slotId: string,
  nowMs = gameNow()
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Hang Sóc để giao đơn Chợ Hẻm Xéo!' };
  }
  const ce = ensureCommunityEventsState(sim, nowMs);
  if (ce.diagonExchange.fulfilledSlotIds.includes(slotId)) {
    return { ok: false, msg: 'Bạn đã hoàn tất phiếu đặt hàng Hẻm Xéo này hôm nay rồi!' };
  }
  const deals = getDiagonDailyExchangeDeals(sim.state.level, nowMs);
  const deal = deals.find((d) => d.slotId === slotId);
  if (!deal) return { ok: false, msg: 'Phiếu Chợ Hẻm Xéo đã hết hạn!' };

  const have = sim.getFarmItemCount(deal.goodId);
  if (!sim.state.sandboxMode && have < deal.qty) {
    const meta = FARM_GOODS[deal.goodId];
    return { ok: false, msg: `Thiếu ${deal.qty - have} ${meta.name} trong Kho Đỏ!` };
  }
  if (!sim.state.sandboxMode) {
    sim.consumeFarmItemFromBarn(deal.goodId, deal.qty);
  }

  ce.diagonExchange.fulfilledSlotIds.push(slotId);
  ce.diagonExchange.totalDealsFulfilled += 1;
  ce.houseRaid.farmRaidScore += deal.raidScoreBonus;

  sim.state.galleons += deal.rewardSickle;
  sim.state.finance.shopRevenue += deal.rewardSickle;
  if (typeof sim.creditVerifiedMilestoneGrant === 'function') {
    sim.creditVerifiedMilestoneGrant({ sickle: deal.rewardSickle });
  }
  sim.addXp(35);
  sim.recordFarmScoreAction('roadside_sale', {
    pointsOverride: 30,
    labelOverrideVi: `Chợ Hẻm Xéo (${deal.buyerNameVi})`,
    nowMs,
  });
  sim.audio.playCoinChime?.();
  const msg = `${deal.buyerEmoji} Giao đơn ${deal.buyerNameVi}: +${deal.rewardSickle.toLocaleString('vi-VN')} Sickle & +${deal.raidScoreBonus} điểm Hợp Lực 4 Nhà!`;
  sim.onToast?.(msg, deal.buyerEmoji);
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}
