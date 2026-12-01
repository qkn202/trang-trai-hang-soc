import { resolveHarvestMoonToolSpriteKey } from '../engine/spriteLoader';
import {
  FARM_CROPS,
  FARM_GOODS,
  formatDurationCompactVi,
  formatDurationCountdownVi,
  getFarmItemIconSrc,
  getFarmItemMeta,
} from '../data/catalog';
import {
  buyFromRotatingGearStock,
  buyFromRotatingSeedStock,
  computeGrowGardenMultiplier,
  computeTrophySellValue,
  CROP_ENV_MUTATION_META,
  CROP_VARIANT_META,
  ensureGrowGardenState,
  GARDEN_GEAR_CATALOG,
  GARDEN_GEAR_ORDER,
  getRotatingGearStock,
  getRotatingSeedStock,
  getSizeRankLabelVi,
  isStarfallEventActive,
  MAX_PLACED_GARDEN_GEAR,
  MAX_TROPHY_HARVESTS,
  quickDeployGardenGearNearPlots,
  sellAllUnlockedTrophies,
  sellTrophyHarvest,
  toggleTrophyLock,
  type GardenGearKind,
} from '../sim/growGardenEngine';
import {
  claimVillagerHeartEvent,
  depositToShippingBin,
  DISH_STAMINA_RESTORE,
  eatDishForMineStamina,
  ensureHarvestMoonState,
  enterHarvestContest,
  FARM_TOOL_META,
  FARM_TOOL_ORDER,
  getMaxMineStamina,
  getNextToolUpgradeRecipe,
  getSeasonalFestivalStatus,
  getToolAreaRadius,
  getVillagerHeartCount,
  HOT_SPRING_COOLDOWN_MS,
  isVillagerBirthdayToday,
  MINE_ORE_META,
  MINE_ORE_ORDER,
  MINE_SWING_STAMINA_COST,
  mineRockTile,
  offerToLotusGoddessPond,
  POWER_BERRY_META,
  settleShippingBin,
  soakInHotSpring,
  syncMineStamina,
  TOOL_TIER_LABELS_VI,
  upgradeFarmTool,
  useSeedMaker,
  VILLAGER_BIRTHDAYS,
  type FarmToolKind,
  type MineDepthKind,
  type MineOreId,
  type PowerBerryId,
} from '../sim/harvestMoonEngine';
import { VALLEY_VILLAGER_PROFILES } from '../sim/simulationData';
import type { FarmCropId, FarmGoodId, FarmItemId, ValleyVillagerId } from '../types/game';
import type { GameHUD } from './hud';
import { escapeHtml } from './hudShared';

const SPRITE_BASE = '/game/trang-trai-hang-soc/sprites/';

export function renderGrowGardenTabHtml(hud: GameHUD, nowMs = Date.now()): string {
  const sim = hud.sim;
  const st = sim.state;
  const gg = ensureGrowGardenState(sim);
  const seedStock = getRotatingSeedStock(sim, nowMs);
  const gearStock = getRotatingGearStock(sim, nowMs);
  const starfall = isStarfallEventActive(nowMs);
  const weather = sim.getCurrentWeather(nowMs);
  const unlockedTrophies = gg.trophyHarvests.filter((t) => !t.locked);
  const totalUnlockedValue = unlockedTrophies.reduce(
    (sum, t) => sum + computeTrophySellValue(t.cropId, t.weightKg, t.variant, t.mutations, st.level),
    0
  );

  const seedCardsHtml = seedStock.offers
    .map((offer) => {
      const meta = FARM_CROPS[offer.cropId];
      const locked = !st.sandboxMode && st.level < meta.unlockLevel;
      const soldOut = !st.sandboxMode && (!offer.inStock || offer.qtyLeft <= 0);
      const canBuy = !locked && !soldOut && (st.sandboxMode || st.galleons >= offer.unitCost);
      return `
        <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${getFarmItemIconSrc(offer.cropId)}" alt="${escapeHtml(meta.name)}" style="width:36px;height:36px;object-fit:contain;" />
            <div style="flex:1;min-width:0;">
              <div class="hs-card-title" style="font-size:13px;">${escapeHtml(meta.name)}</div>
              <div style="font-size:11px;opacity:0.82;">
                ${offer.isRareMultiHarvest ? '♻️ Thu nhiều vụ' : '🌱 Một vụ'} · Còn <strong>${st.sandboxMode ? '∞' : offer.qtyLeft}/${offer.qtyTotal}</strong>
              </div>
            </div>
          </div>
          <button
            type="button"
            class="brass-btn ${canBuy ? 'gold-cta' : ''}"
            data-gg-buy-seed="${offer.cropId}"
            ${locked || soldOut ? 'disabled' : ''}
            style="width:100%;padding:5px 8px;font-size:12px;"
          >
            ${
              locked
                ? `🔒 Mở ở Cấp ${meta.unlockLevel}`
                : soldOut
                  ? 'Hết lô phiên này'
                  : `🪙 Mua 1 hạt (${st.sandboxMode ? '0' : offer.unitCost.toLocaleString('vi-VN')} Sickle)`
            }
          </button>
        </div>
      `;
    })
    .join('');

  const gearCardsHtml = gearStock.offers
    .map((offer) => {
      const meta = GARDEN_GEAR_CATALOG[offer.kind];
      const owned = gg.gearInventory[offer.kind] ?? 0;
      const locked = !st.sandboxMode && st.level < meta.unlockLevel;
      const soldOut = !st.sandboxMode && (!offer.inStock || offer.qtyLeft <= 0);
      const canBuy = !locked && !soldOut && (st.sandboxMode || st.galleons >= offer.unitCost);
      const isPlaceable =
        offer.kind === 'sprinkler_basic' ||
        offer.kind === 'sprinkler_silver' ||
        offer.kind === 'sprinkler_master' ||
        offer.kind === 'lightning_rod' ||
        offer.kind === 'star_caller';
      return `
        <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${SPRITE_BASE}${meta.iconKey}.webp" alt="${escapeHtml(meta.nameVi)}" style="width:36px;height:36px;object-fit:contain;" />
            <div style="flex:1;min-width:0;">
              <div class="hs-card-title" style="font-size:13px;">${escapeHtml(meta.nameVi)}</div>
              <div style="font-size:11px;opacity:0.82;">${escapeHtml(meta.descVi)}</div>
              <div style="font-size:11px;font-weight:700;color:#92400e;">Túi: ×${owned} · Kho phiên: ${st.sandboxMode ? '∞' : offer.qtyLeft}/${offer.qtyTotal}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button
              type="button"
              class="brass-btn ${canBuy ? 'gold-cta' : ''}"
              data-gg-buy-gear="${offer.kind}"
              ${locked || soldOut ? 'disabled' : ''}
              style="flex:1;padding:5px 8px;font-size:12px;"
            >
              ${locked ? `🔒 Cấp ${meta.unlockLevel}` : soldOut ? 'Hết' : `🪙 ${st.sandboxMode ? '0' : offer.unitCost.toLocaleString('vi-VN')}`}
            </button>
            ${
              isPlaceable && (owned > 0 || st.sandboxMode)
                ? `<button type="button" class="brass-btn" data-gg-deploy-gear="${offer.kind}" style="padding:5px 8px;font-size:12px;" title="Đặt nhanh cạnh luống đất">📍 Đặt ruộng</button>`
                : ''
            }
          </div>
        </div>
      `;
    })
    .join('');

  const activeGearListHtml =
    gg.placedGear.length === 0
      ? `<div style="font-size:12px;opacity:0.78;">Chưa đặt Vòi Phun / Cột Thu Sét / Đèn Sao Băng nào trên vườn. Mua ở Sạp Dụng Cụ rồi bấm "Đặt ruộng"!</div>`
      : `<div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${gg.placedGear
            .map((g) => {
              const m = GARDEN_GEAR_CATALOG[g.kind];
              const leftLabel =
                g.expiresAt > 0
                  ? formatDurationCompactVi(Math.max(0, Math.ceil((g.expiresAt - nowMs) / 1000)))
                  : `${g.chargesLeft} lần`;
              return `<span class="hs-glance-chip is-ok">${escapeHtml(m.nameVi)} (${g.gx},${g.gy}) · ${leftLabel}</span>`;
            })
            .join('')}
        </div>`;

  const trophyCardsHtml =
    gg.trophyHarvests.length === 0
      ? `<div class="quest-card-mini" style="font-size:12px;opacity:0.84;">
          Tủ Quý đang trống. Khi thu hoạch cây có <strong>Đột Biến thời tiết</strong>, <strong>Biến Thể (Bạc/Hoàng Kim/Cầu Vồng)</strong> hoặc <strong>Quả Ngoại Cỡ</strong>, nông sản sẽ tự cân ký (kg) và trưng bày tại đây!
        </div>`
      : `<div class="grid-2col">
          ${gg.trophyHarvests
            .map((tr) => {
              const meta = FARM_CROPS[tr.cropId];
              const mult = computeGrowGardenMultiplier(tr.variant, tr.mutations);
              const val = computeTrophySellValue(tr.cropId, tr.weightKg, tr.variant, tr.mutations, st.level);
              const vMeta = CROP_VARIANT_META[tr.variant];
              const mutBadges = tr.mutations
                .map((mId) => `<span class="hs-glance-chip" style="border-color:${CROP_ENV_MUTATION_META[mId].color};">${escapeHtml(CROP_ENV_MUTATION_META[mId].labelVi)}</span>`)
                .join('');
              return `
                <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
                  <div style="display:flex;align-items:flex-start;gap:8px;">
                    <img src="${getFarmItemIconSrc(tr.cropId)}" alt="${escapeHtml(meta.name)}" style="width:40px;height:40px;object-fit:contain;" />
                    <div style="flex:1;min-width:0;">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                        <span class="hs-card-title" style="font-size:13px;">${escapeHtml(meta.name)}</span>
                        <span style="font-size:11px;font-weight:700;color:#b45309;">${tr.weightKg.toFixed(2)} kg</span>
                      </div>
                      <div class="hs-glance-strip" style="margin-top:4px;">
                        <span class="hs-glance-chip is-gold">${escapeHtml(getSizeRankLabelVi(tr.sizeRank))}</span>
                        ${tr.variant !== 'normal' ? `<span class="hs-glance-chip is-gold">${escapeHtml(vMeta.labelVi)} ×${vMeta.mult}</span>` : ''}
                        <span class="hs-glance-chip">Hệ số ×${mult}</span>
                        ${mutBadges}
                      </div>
                    </div>
                  </div>
                  <div style="display:flex;gap:5px;flex-wrap:wrap;">
                    <button type="button" class="brass-btn" data-gg-lock-trophy="${escapeHtml(tr.id)}" style="padding:4px 8px;font-size:11px;" title="Khóa chống bán nhầm">
                      ${tr.locked ? '🔒 Đã khóa' : '🔓 Khóa'}
                    </button>
                    <button type="button" class="brass-btn" data-gg-seedmaker-trophy="${escapeHtml(tr.id)}" data-gg-seedmaker-crop="${tr.cropId}" ${tr.locked ? 'disabled' : ''} style="padding:4px 8px;font-size:11px;" title="Ép thành 3 hạt mang Gen Tinh Tuyển">
                      🌱 Ép 3 hạt
                    </button>
                    <button type="button" class="brass-btn" data-gg-contest-trophy="${escapeHtml(tr.id)}" style="padding:4px 8px;font-size:11px;" title="Đem trái này dự Hội Thi Mùa Vụ">
                      🏆 Dự thi
                    </button>
                    <button type="button" class="brass-btn gold-cta" data-gg-sell-trophy="${escapeHtml(tr.id)}" ${tr.locked ? 'disabled' : ''} style="flex:1;padding:4px 8px;font-size:12px;">
                      🪙 Bán +${val.toLocaleString('vi-VN')}
                    </button>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>`;

  const ownedDeployable = GARDEN_GEAR_ORDER.filter((k) => (gg.gearInventory[k] ?? 0) > 0);
  const ownedGearSummary =
    ownedDeployable.length > 0
      ? ownedDeployable
          .map((k) => `${GARDEN_GEAR_CATALOG[k].nameVi} ×${gg.gearInventory[k]}`)
          .join(' · ')
      : 'Chưa có dụng cụ dự trữ';

  const heaviestKg = Object.values(gg.cropMaxWeightKg).reduce<number>(
    (mx, w) => Math.max(mx, Number(w) || 0),
    0
  );

  return `
    <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <div>
        <div class="hs-card-title">✨ Quầy Cân Đột Biến &amp; Sạp Hạt 5 Phút (Grow a Garden)</div>
        <div style="font-size:12px;opacity:0.84;">
          Thời tiết: <strong>${escapeHtml(weather.labelVi)}</strong> ·
          ${starfall.active ? `<strong style="color:#7c3aed;">☄️ Mưa Sao Băng đang rơi (${formatDurationCountdownVi(starfall.remainingSec)})!</strong>` : 'Đổi kho Sạp Hạt &amp; Dụng Cụ sau ' + `<strong>${formatDurationCountdownVi(seedStock.remainingSec)}</strong>`}
        </div>
      </div>
      <div class="hs-glance-strip">
        <span class="hs-glance-chip is-gold">⚖️ Kỷ lục: ${heaviestKg.toFixed(2)} kg</span>
        <span class="hs-glance-chip">✨ Đột biến: ${gg.totalMutationsHarvested}</span>
        <span class="hs-glance-chip">🏆 Ngoại cỡ: ${gg.totalGiantHarvests}</span>
      </div>
    </div>

    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div class="hs-card-title">🏆 Tủ Nông Sản Quý &amp; Quầy Cân (${gg.trophyHarvests.length}/${MAX_TROPHY_HARVESTS})</div>
        <button
          type="button"
          class="brass-btn ${unlockedTrophies.length > 0 ? 'gold-cta' : ''}"
          data-gg-sell-all="1"
          ${unlockedTrophies.length === 0 ? 'disabled' : ''}
          style="padding:5px 10px;font-size:12px;"
        >
          🪙 Bán tất cả chưa khóa (${unlockedTrophies.length} món · +${totalUnlockedValue.toLocaleString('vi-VN')} Sickle)
        </button>
      </div>
      ${trophyCardsHtml}
    </div>

    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div class="hs-card-title">🌱 Sạp Hạt Xoay Vòng 5 Phút (gồm Cây Thu Nhiều Vụ)</div>
        <span class="hs-glance-chip">⏱️ Làm mới sau ${formatDurationCountdownVi(seedStock.remainingSec)}</span>
      </div>
      <div class="grid-2col">${seedCardsHtml}</div>
    </div>

    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div class="hs-card-title">⚡ Tiệm Dụng Cụ &amp; Vòi Phun (${gg.placedGear.length}/${MAX_PLACED_GARDEN_GEAR} đang đặt)</div>
        <span style="font-size:11px;opacity:0.82;">${escapeHtml(ownedGearSummary)}</span>
      </div>
      <div class="grid-2col" style="margin-bottom:8px;">${gearCardsHtml}</div>
      ${activeGearListHtml}
    </div>
  `;
}

export function renderHarvestMoonTabHtml(hud: GameHUD, nowMs = Date.now()): string {
  const sim = hud.sim;
  const st = sim.state;
  const hm = ensureHarvestMoonState(sim);
  const gg = ensureGrowGardenState(sim);
  const stam = syncMineStamina(sim, nowMs);
  const maxStam = getMaxMineStamina(hm);
  const stamPct = Math.max(0, Math.min(100, Math.round((stam.current / Math.max(1, maxStam)) * 100)));
  const hotSpringWaitSec = Math.max(0, Math.ceil((HOT_SPRING_COOLDOWN_MS - (nowMs - hm.lastHotSpringAt)) / 1000));
  const hotSpringReady = st.sandboxMode || hotSpringWaitSec <= 0;
  const lakeMineUnlocked = st.sandboxMode || st.unlockedZones.includes('ho_sen_ngoc') || st.level >= 12;

  const orePillsHtml = MINE_ORE_ORDER.map((oreId) => {
    const meta = MINE_ORE_META[oreId];
    const qty = hm.ores[oreId] ?? 0;
    return `
      <span class="hs-glance-chip ${qty > 0 ? 'is-gold' : ''}">
        <img src="${SPRITE_BASE}ui_icon_mineral_ore.webp" alt="${escapeHtml(meta.nameVi)}" style="width:16px;height:16px;vertical-align:middle;" />
        ${escapeHtml(meta.nameVi)}: <strong>×${qty}</strong>
      </span>
    `;
  }).join('');

  const edibleDishes = (Object.keys(DISH_STAMINA_RESTORE) as FarmGoodId[])
    .filter((gid) => st.sandboxMode || sim.getFarmItemCount(gid) > 0)
    .slice(0, 4);

  const dishesHtml =
    edibleDishes.length > 0
      ? edibleDishes
          .map((gid) => {
            const meta = FARM_GOODS[gid];
            const gain = DISH_STAMINA_RESTORE[gid] ?? 20;
            const qty = sim.getFarmItemCount(gid);
            return `
              <button type="button" class="brass-btn" data-hm-eat-dish="${gid}" style="padding:4px 8px;font-size:12px;">
                🥧 ${escapeHtml(meta.name)} (+${gain}⚡ · ×${st.sandboxMode ? '∞' : qty})
              </button>
            `;
          })
          .join('')
      : `<span style="font-size:11px;opacity:0.78;">Nấu đặc sản ở Lò Bánh / Quán Biển để ăn hồi Thể Lực Hầm Mỏ!</span>`;

  const berryPillsHtml = (Object.keys(POWER_BERRY_META) as PowerBerryId[])
    .map((bid) => {
      const owned = hm.powerBerries.includes(bid);
      const bMeta = POWER_BERRY_META[bid];
      return `
        <span class="hs-glance-chip ${owned ? 'is-ok' : ''}" title="${escapeHtml(bMeta.hintVi)}">
          <img src="${SPRITE_BASE}ui_icon_power_berry.webp" alt="${escapeHtml(bMeta.nameVi)}" style="width:15px;height:15px;vertical-align:middle;opacity:${owned ? '1' : '0.35'};" />
          ${owned ? '✓ ' : ''}${escapeHtml(bMeta.nameVi)}
        </span>
      `;
    })
    .join('');

  const toolsHtml = FARM_TOOL_ORDER.map((toolKind) => {
    const meta = FARM_TOOL_META[toolKind];
    const tier = hm.toolTiers[toolKind];
    const nextRec = getNextToolUpgradeRecipe(tier);
    const area = getToolAreaRadius(tier);
    const canForge =
      Boolean(nextRec) &&
      (st.sandboxMode ||
        (st.galleons >= (nextRec?.sickleCost ?? 0) &&
          (!nextRec?.oreId || (hm.ores[nextRec.oreId] ?? 0) >= nextRec.oreQty)));
    return `
      <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <img src="${SPRITE_BASE}${resolveHarvestMoonToolSpriteKey(toolKind, tier)}.webp" alt="${escapeHtml(meta.nameVi)}" style="width:40px;height:40px;object-fit:contain;" />
          <div style="flex:1;min-width:0;">
            <div class="hs-card-title" style="font-size:13px;">${escapeHtml(meta.nameVi)}</div>
            <div style="font-size:12px;font-weight:700;color:#b45309;">${escapeHtml(TOOL_TIER_LABELS_VI[tier])} ${toolKind !== 'fishing_rod' ? `· Vùng ${area.labelVi}` : ''}</div>
            <div style="font-size:11px;opacity:0.82;">${escapeHtml(meta.benefitSummaryVi)}</div>
          </div>
        </div>
        ${
          nextRec
            ? `<button type="button" class="brass-btn ${canForge ? 'gold-cta' : ''}" data-hm-upgrade-tool="${toolKind}" style="width:100%;padding:5px 8px;font-size:12px;">
                🔨 ${escapeHtml(nextRec.labelVi)} (${st.sandboxMode ? '0' : nextRec.sickleCost.toLocaleString('vi-VN')} Sickle${nextRec.oreId ? ` + ${nextRec.oreQty} ${escapeHtml(MINE_ORE_META[nextRec.oreId].nameVi)}` : ''})
              </button>`
            : `<div style="font-size:12px;font-weight:700;color:#15803d;text-align:center;">✓ Đạt cấp Thần Khí Tối Thượng!</div>`
        }
      </div>
    `;
  }).join('');

  // Quick barn crops for Seed Maker, Goddess Pond, and Shipping Bin
  const inStockCrops = (Object.keys(FARM_CROPS) as FarmCropId[])
    .filter((cid) => st.sandboxMode || sim.getFarmItemCount(cid) > 0)
    .slice(0, 4);
  const topCropId: FarmCropId = inStockCrops[0] ?? 'ottery_wheat';
  const topCropMeta = FARM_CROPS[topCropId];

  const shippingItemsHtml =
    hm.shippingBin.length === 0
      ? `<div style="font-size:12px;opacity:0.78;">Thùng Xuất Hàng đang trống. Bỏ nông sản hoặc quặng vào để chốt sổ cuối ngày (+15% giá bán Sickle)!</div>`
      : `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
          ${hm.shippingBin
            .map(
              (e) =>
                `<span class="hs-glance-chip is-gold">${escapeHtml(e.labelVi)} ×${e.qty} (${(e.qty * e.unitSickle).toLocaleString('vi-VN')} Sickle)</span>`
            )
            .join('')}
        </div>`;

  const shippableCandidates: Array<{ id: FarmItemId | MineOreId; label: string; qty: number }> = [];
  for (const cid of inStockCrops.slice(0, 3)) {
    shippableCandidates.push({ id: cid, label: FARM_CROPS[cid].name, qty: sim.getFarmItemCount(cid) });
  }
  for (const oreId of MINE_ORE_ORDER) {
    const qty = hm.ores[oreId] ?? 0;
    if (qty > 0 || st.sandboxMode) {
      shippableCandidates.push({ id: oreId, label: MINE_ORE_META[oreId].nameVi, qty });
      if (shippableCandidates.length >= 5) break;
    }
  }

  const festival = getSeasonalFestivalStatus(sim);
  const bestTrophy = gg.trophyHarvests[0] ?? null;

  const villagerHeartCards = VALLEY_VILLAGER_PROFILES.slice(0, 6)
    .map((v) => {
      const vId = v.id as ValleyVillagerId;
      const hearts = getVillagerHeartCount(sim, vId);
      const isBday = isVillagerBirthdayToday(sim, vId);
      const bdayDef = VILLAGER_BIRTHDAYS[vId];
      const nextMilestone = ([3, 6, 10] as const).find((m) => !hm.claimedHeartEvents.includes(`${vId}:${m}`));
      const canClaim = Boolean(nextMilestone && (st.sandboxMode || hearts >= nextMilestone));
      return `
        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
          <div>
            <div class="hs-card-title" style="font-size:13px;">
              ${escapeHtml(v.nameVi)} ${isBday ? '<span class="hs-glance-chip is-gold">🎁 Sinh nhật ×3!</span>' : ''}
            </div>
            <div style="font-size:11px;opacity:0.84;">
              ❤ ${hearts}/10 Tim ${bdayDef ? `· ${escapeHtml(bdayDef.heartPerkVi)}` : ''}
            </div>
          </div>
          ${
            nextMilestone
              ? `<button type="button" class="brass-btn ${canClaim ? 'gold-cta' : ''}" data-hm-heart-event="${vId}:${nextMilestone}" ${canClaim ? '' : 'disabled'} style="padding:4px 8px;font-size:11px;">
                  ❤ Mở Sự Kiện ${nextMilestone} Tim
                </button>`
              : `<span class="hs-glance-chip is-ok">✓ Đủ 10 Tim</span>`
          }
        </div>
      `;
    })
    .join('');

  return `
    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
        <div class="hs-card-title">⛏ Hầm Mỏ 2 Tầng &amp; Thể Lực Hầm Mỏ (Harvest Moon)</div>
        <div class="hs-glance-strip">
          <span class="hs-glance-chip is-gold">⚡ Thể lực: ${stam.current}/${maxStam}</span>
          <span class="hs-glance-chip">⛏ Đã đào: ${hm.totalOresMined} quặng</span>
        </div>
      </div>
      <div class="quest-bar" style="height:9px;margin-bottom:8px;">
        <div class="quest-bar-fill" style="width:${stamPct}%;"></div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        <button type="button" class="brass-btn gold-cta" data-hm-mine="spring_mine" style="flex:1;padding:6px 10px;font-size:12px;">
          ⛏ Đào Mỏ Mùa Xuân · Tầng ${hm.springMineFloor} (−${MINE_SWING_STAMINA_COST}⚡)
        </button>
        <button type="button" class="brass-btn ${lakeMineUnlocked ? 'gold-cta' : ''}" data-hm-mine="lake_abyss_mine" ${lakeMineUnlocked ? '' : 'disabled'} style="flex:1;padding:6px 10px;font-size:12px;">
          ${lakeMineUnlocked ? `❄️ Đào Mỏ Hồ Băng · Tầng ${hm.lakeMineFloor} (−${MINE_SWING_STAMINA_COST}⚡)` : '🔒 Mỏ Hồ Băng (Mở Hồ Sen Cấp 12)'}
        </button>
        <button type="button" class="brass-btn ${hotSpringReady ? 'gold-cta' : ''}" data-hm-hotspring="1" ${hotSpringReady ? '' : 'disabled'} style="padding:6px 10px;font-size:12px;">
          💧 ${hotSpringReady ? 'Ngâm Suối Nước Nóng (+50%⚡)' : `Suối chờ ${formatDurationCompactVi(hotSpringWaitSec)}`}
        </button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${orePillsHtml}</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${dishesHtml}</div>
      <div style="font-size:11px;font-weight:700;margin-bottom:4px;">🍓 Quả Sức Mạnh (${hm.powerBerries.length}/5 · mỗi quả +20 Thể Lực tối đa):</div>
      <div class="hs-glance-strip">${berryPillsHtml}</div>
    </div>

    <div class="quest-card-mini">
      <div class="hs-card-title" style="margin-bottom:8px;">🔨 Lò Rèn Nông Cụ 6 Bậc (Gỗ → Đồng → Bạc → Hoàng Kim → Mithril → Cổ Vật → Thần Khí)</div>
      <div class="grid-2col">${toolsHtml}</div>
    </div>

    <div class="grid-2col">
      <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
        <div>
          <div class="hs-card-title">📦 Thùng Xuất Hàng Harvest Moon (+15% Sickle)</div>
          <div style="font-size:11px;opacity:0.82;margin-bottom:6px;">
            Tổng đã xuất: <strong>${hm.totalShippedItems} món</strong> · <strong>${hm.totalShippedSickle.toLocaleString('vi-VN')} Sickle</strong>
            ${hm.lastShippingSummary ? ` · Lần gần nhất: +${hm.lastShippingSummary.totalSickle.toLocaleString('vi-VN')} Sickle` : ''}
          </div>
          ${shippingItemsHtml}
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">
            ${shippableCandidates
              .map(
                (c) =>
                  `<button type="button" class="brass-btn" data-hm-ship-add="${c.id}" style="padding:4px 8px;font-size:11px;">+1 ${escapeHtml(c.label)} (×${st.sandboxMode ? '∞' : c.qty})</button>`
              )
              .join('')}
          </div>
        </div>
        <button type="button" class="owl-green-send-btn" data-hm-ship-settle="1" ${hm.shippingBin.length === 0 ? 'disabled' : ''} style="width:100%;padding:7px 10px;font-size:12px;">
          🪙 Chốt Sổ Xuất Hàng (${hm.shippingBin.reduce((s, e) => s + e.qty * e.unitSickle, 0).toLocaleString('vi-VN')} Sickle)
        </button>
      </div>

      <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
        <div>
          <div class="hs-card-title">🪷 Hồ Tiên Sen Ngọc &amp; 🌱 Máy Ép Hạt</div>
          <div style="font-size:12px;opacity:0.84;margin:4px 0;">
            Lễ vật dâng Hồ Tiên: <strong>${hm.goddessOfferingsCount}/10</strong> (đủ 10 nhận Quả Sức Mạnh Hồ Tiên!)
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" class="brass-btn gold-cta" data-hm-goddess-offer="${topCropId}" style="flex:1;padding:5px 8px;font-size:12px;">
              🪷 Dâng 1 ${escapeHtml(topCropMeta.name)}
            </button>
            <button type="button" class="brass-btn" data-hm-seedmaker-crop="${topCropId}" style="flex:1;padding:5px 8px;font-size:12px;">
              🌱 Ép 1 ${escapeHtml(topCropMeta.name)} → +2 hạt
            </button>
          </div>
          <div class="hs-card-title" style="font-size:13px;">🏆 ${escapeHtml(festival.festival.titleVi)}</div>
          <div style="font-size:11px;opacity:0.84;margin:3px 0;">
            ${escapeHtml(festival.seasonNameVi)} · Ngày ${festival.dayInSeason}/15 · Đã đoạt giải: <strong>${hm.contestWinsCount}</strong> lần
          </div>
          ${
            hm.lastContestResult
              ? `<div style="font-size:11px;font-weight:700;color:#15803d;">Kết quả gần nhất: ${escapeHtml(hm.lastContestResult.entryLabelVi)} (${hm.lastContestResult.score}/100)</div>`
              : ''
          }
        </div>
        <button
          type="button"
          class="brass-btn gold-cta"
          data-hm-enter-contest="${bestTrophy ? `trophy:${bestTrophy.id}` : `crop:${topCropId}`}"
          style="width:100%;padding:6px 10px;font-size:12px;"
        >
          🏆 Dự Thi Bằng ${bestTrophy ? escapeHtml(FARM_CROPS[bestTrophy.cropId].name) + ` (${bestTrophy.weightKg.toFixed(1)}kg)` : escapeHtml(topCropMeta.name)}
        </button>
      </div>
    </div>

    <div class="quest-card-mini">
      <div class="hs-card-title" style="margin-bottom:6px;">❤ Dân Làng 10 Tim &amp; Sinh Nhật Bốn Mùa (Tặng quà ngày sinh nhật ×3 Tim!)</div>
      <div class="grid-2col">${villagerHeartCards}</div>
    </div>
  `;
}

export function handleGrowGardenOrHarvestMoonClick(
  btn: HTMLButtonElement,
  hud: GameHUD,
  rerender: () => void
): boolean {
  const sim = hud.sim;

  if (btn.dataset.ggBuySeed) {
    const res = buyFromRotatingSeedStock(sim, btn.dataset.ggBuySeed as FarmCropId);
    hud.showToast(res.msg, res.ok ? '🌱' : '🪙');
    rerender();
    hud.refreshHeader();
    return true;
  }
  if (btn.dataset.ggBuyGear) {
    const res = buyFromRotatingGearStock(sim, btn.dataset.ggBuyGear as GardenGearKind);
    hud.showToast(res.msg, res.ok ? '⚡' : '🪙');
    rerender();
    hud.refreshHeader();
    return true;
  }
  if (btn.dataset.ggDeployGear) {
    const kind = btn.dataset.ggDeployGear;
    if (
      kind === 'sprinkler_basic' ||
      kind === 'sprinkler_silver' ||
      kind === 'sprinkler_master' ||
      kind === 'lightning_rod' ||
      kind === 'star_caller'
    ) {
      const res = quickDeployGardenGearNearPlots(sim, kind);
      hud.showToast(res.msg, res.ok ? '📍' : '⚠️');
      rerender();
    }
    return true;
  }
  if (btn.dataset.ggLockTrophy) {
    const res = toggleTrophyLock(sim, btn.dataset.ggLockTrophy);
    hud.showToast(res.msg, res.locked ? '🔒' : '🔓');
    rerender();
    return true;
  }
  if (btn.dataset.ggSellTrophy) {
    const res = sellTrophyHarvest(sim, btn.dataset.ggSellTrophy);
    hud.showToast(res.msg, res.ok ? '🪙' : '🔒');
    rerender();
    hud.refreshHeader();
    return true;
  }
  if (btn.dataset.ggSellAll) {
    const res = sellAllUnlockedTrophies(sim);
    hud.showToast(res.msg, res.ok ? '🪙' : '🔒');
    rerender();
    hud.refreshHeader();
    return true;
  }
  if (btn.dataset.ggSeedmakerTrophy && btn.dataset.ggSeedmakerCrop) {
    const res = useSeedMaker(sim, btn.dataset.ggSeedmakerCrop as FarmCropId, btn.dataset.ggSeedmakerTrophy);
    hud.showToast(res.msg, res.ok ? '🌱' : '⚠️');
    rerender();
    return true;
  }
  if (btn.dataset.ggContestTrophy) {
    const res = enterHarvestContest(sim, { trophyId: btn.dataset.ggContestTrophy });
    hud.showToast(res.msg, res.ok ? '🏆' : '⚠️');
    rerender();
    hud.refreshHeader();
    return true;
  }
  if (btn.dataset.hmMine) {
    const res = mineRockTile(sim, btn.dataset.hmMine as MineDepthKind);
    hud.showToast(res.msg, res.ok ? '⛏' : '⚡');
    rerender();
    hud.refreshHeader();
    return true;
  }
  if (btn.dataset.hmHotspring) {
    const res = soakInHotSpring(sim);
    hud.showToast(res.msg, res.ok ? '💧' : '⏱️');
    rerender();
    return true;
  }
  if (btn.dataset.hmEatDish) {
    const res = eatDishForMineStamina(sim, btn.dataset.hmEatDish as FarmGoodId);
    hud.showToast(res.msg, res.ok ? '🥧' : '⚠️');
    rerender();
    return true;
  }
  if (btn.dataset.hmUpgradeTool) {
    const res = upgradeFarmTool(sim, btn.dataset.hmUpgradeTool as FarmToolKind);
    hud.showToast(res.msg, res.ok ? '🔨' : '⚠️');
    rerender();
    hud.refreshHeader();
    return true;
  }
  if (btn.dataset.hmShipAdd) {
    const res = depositToShippingBin(sim, btn.dataset.hmShipAdd as FarmItemId | MineOreId, 1);
    hud.showToast(res.msg, res.ok ? '📦' : '⚠️');
    rerender();
    return true;
  }
  if (btn.dataset.hmShipSettle) {
    const res = settleShippingBin(sim);
    hud.showToast(res.msg, res.ok ? '🪙' : '⚠️');
    rerender();
    hud.refreshHeader();
    return true;
  }
  if (btn.dataset.hmGoddessOffer) {
    const res = offerToLotusGoddessPond(sim, btn.dataset.hmGoddessOffer as FarmCropId);
    hud.showToast(res.msg, res.ok ? '🪷' : '⚠️');
    rerender();
    return true;
  }
  if (btn.dataset.hmSeedmakerCrop) {
    const res = useSeedMaker(sim, btn.dataset.hmSeedmakerCrop as FarmCropId);
    hud.showToast(res.msg, res.ok ? '🌱' : '⚠️');
    rerender();
    return true;
  }
  if (btn.dataset.hmEnterContest) {
    const raw = btn.dataset.hmEnterContest;
    const res = raw.startsWith('trophy:')
      ? enterHarvestContest(sim, { trophyId: raw.slice(7) })
      : enterHarvestContest(sim, { cropId: raw.slice(5) as FarmCropId });
    hud.showToast(res.msg, res.ok ? '🏆' : '⚠️');
    rerender();
    hud.refreshHeader();
    return true;
  }
  if (btn.dataset.hmHeartEvent) {
    const [vId, mStr] = btn.dataset.hmHeartEvent.split(':');
    const milestone = Number(mStr) as 3 | 6 | 10;
    const res = claimVillagerHeartEvent(sim, vId as ValleyVillagerId, milestone);
    hud.showToast(res.msg, res.ok ? '❤' : '⚠️');
    rerender();
    hud.refreshHeader();
    return true;
  }

  return false;
}
