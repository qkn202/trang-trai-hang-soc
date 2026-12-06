import '../styles/leaderboardModal.css';
import { avatarGlyph } from '../hpvn/emoji';
import {
  fetchHouseCup,
  formatHouseCupWeeklySchedulePillVi,
  houseCupMinStagesForPoints,
} from '../hpvn/houseCup';
import { buildAvatarBadgeHtml, wireAvatarImgFallbacks } from './hudSocialAndTutorial';
import {
  FARM_DAILY_COMMERCE_XP_CAP,
  FARM_MILESTONE_BANDS,
  FARM_SCORE_ACTION_TABLE,
  getFarmScoreSummary,
} from '../sim/farmScoreEngine';
import {
  ALL_LEADERBOARD_GAMES,
  fetchCloudLeaderboardEntries,
  fetchCloudOverallLeaderboardEntries,
  getActiveLeaderboardWeekKey,
  HOUSE_CUP_LEADERBOARD_GAMES,
  isOverallOnlyLeaderboardGame,
  isScoredLeaderboardGame,
  LEADERBOARD_GAME_META,
  LeaderboardRowEntry,
  normalizeScoredLeaderboardGame,
  submitPlayerCloudLeaderboardEntry,
} from '../sim/minigameLeaderboard';
import { ParkSimulation } from '../sim/simulation';
import { LeaderboardGameId, LeaderboardScope } from '../types/game';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// the member's HPVN profile picture when there is one (as on the Floo list; a broken link falls back); otherwise every row
// carries the same wizard (the server sends 🧙 for all, the player is 🧙‍♂️): those show the name's initial on a disc of the
// house colour (main.css «BXH»); a real portrait or another chosen avatar stays
const SHARED_AVATARS = new Set(['', '🧙', '🧙‍♂️', '🧙‍♀️', '🌐']);
function avatarHtml(e: LeaderboardRowEntry): string {
  if (e.portraitSprite) return `<img class="hs-lb-av" src="/game/trang-trai-hang-soc/sprites/${escapeHtml(e.portraitSprite)}.webp" alt="">`;
  const glyph = avatarGlyph(SHARED_AVATARS.has(e.avatarEmoji) ? '' : e.avatarEmoji, e.name);
  return buildAvatarBadgeHtml(e.avatarUrl, glyph, 'hs-lb-av');
}
const houseHtml = (e: LeaderboardRowEntry): string => `<span class="hs-lb-house">${escapeHtml(e.house)}</span>`;
// the player's board name is «<vườn> (Bạn)»: the suffix becomes a tag that a long garden name cannot cut
const nameHtml = (e: LeaderboardRowEntry): string =>
  `<span class="hs-lb-line"><span class="hs-lb-name hs-raw">${escapeHtml(e.isPlayer ? e.name.replace(/\s*\(Bạn\)$/, '') : e.name)}</span>${
    e.isPlayer ? '<span class="hs-lb-tag">Bạn</span>' : e.isFriend ? '<span class="hs-lb-tag">Bạn bè</span>' : ''
  }</span>`;
// a row that leaves the board for a garden: one button over the row, with a chevron at its right edge (main.css «BXH»)
const visitHtml = (e: LeaderboardRowEntry): string =>
  !e.isPlayer && e.neighborId
    ? `<button type="button" class="hs-lb-hit" data-lb-visit="${escapeHtml(e.neighborId)}" aria-label="Thăm vườn ${escapeHtml(e.name)}"></button>`
    : '';

function houseRankPtsTag(e: LeaderboardRowEntry, compact = false, isFarm = false): string {
  const minStages = houseCupMinStagesForPoints();
  const pts = Math.max(0, Math.floor(e.cupContributionPoints || 0));
  if (pts > 0) {
    return compact
      ? `<span class="hs-lb-house-pts">+${pts} đ Nhà</span>`
      : `<span class="hs-lb-house-pts">· +${pts} đ Nhà</span>`;
  }
  const cur = Math.max(0, Math.floor(e.primaryValue));
  if (e.isPlayer) {
    const unit = isFarm ? 'mốc' : 'màn';
    return compact
      ? `<span class="hs-lb-house-need is-pod">${cur}/${minStages} ${unit}</span>`
      : `<span class="hs-lb-house-need">· ${cur}/${minStages} Cúp Nhà</span>`;
  }
  return '';
}

// a real podium: three blocks side by side as steps (#2 · #1 highest · #3), the rank cut into each block face with the
// primary metric under it; the avatar stands on its block in a metal ring (#1 larger, with its house crest), the name between them
function podiumHtml(e: LeaderboardRowEntry, place: 1 | 2 | 3, isOverall = false, isFarm = false): string {
  const crest = place === 1
    ? `<img class="hs-lb-crest" src="/game/trang-trai-hang-soc/sprites/crest-${escapeHtml(e.house.toLowerCase())}.webp" alt="${escapeHtml(e.house)}">`
    : '';
  const metricsHtml = isOverall
    ? `<span class="hs-lb-pts">${escapeHtml(e.primaryDisplayVi)}</span><span class="hs-lb-pod-lv">${escapeHtml(e.house)}</span>`
    : `<span class="hs-lb-pts">${escapeHtml(e.ratingDisplayVi)}</span><span class="hs-lb-pod-lv">${escapeHtml(e.primaryDisplayVi)}</span>${houseRankPtsTag(e, true, isFarm)}`;
  return `
    <li class="hs-lb-pod place-${place}${e.isPlayer ? ' is-me' : ''}" data-house="${escapeHtml(e.house)}">
      <span class="hs-lb-pod-av">${avatarHtml(e)}${crest}</span>
      ${nameHtml(e)}
      <span class="hs-lb-block"><span class="hs-lb-place" role="img" aria-label="Hạng ${place}">${place}</span>${metricsHtml}</span>
      ${visitHtml(e)}
    </li>`;
}

// the sub line: the house gives way, weekly stages («10 màn tuần») and House Cup contribution stay whole; the points column
// holds weekly weighted points on weekly mode, or total stages cleared on overall mode
function rowHtml(e: LeaderboardRowEntry, isOverall = false, isFarm = false): string {
  if (isOverall) {
    return `
    <li class="hs-lb-row${e.isPlayer ? ' is-me' : ''}" data-house="${escapeHtml(e.house)}">
      <span class="hs-lb-rank">${e.rank.toLocaleString('vi-VN')}</span>
      ${avatarHtml(e)}
      <span class="hs-lb-who">${nameHtml(e)}<span class="hs-lb-sub">${houseHtml(e)}<span class="hs-lb-lv">· Tổng tích luỹ</span></span></span>
      <span class="hs-lb-pts">${escapeHtml(e.primaryDisplayVi)}</span>
      ${visitHtml(e)}
    </li>`;
  }
  const league = e.isPlayer && e.primaryValue >= houseCupMinStagesForPoints()
    ? `<span class="hs-lb-lv">· ${escapeHtml(e.league.labelVi)}</span>`
    : '';
  return `
    <li class="hs-lb-row${e.isPlayer ? ' is-me' : ''}" data-house="${escapeHtml(e.house)}">
      <span class="hs-lb-rank">${e.rank.toLocaleString('vi-VN')}</span>
      ${avatarHtml(e)}
      <span class="hs-lb-who">${nameHtml(e)}<span class="hs-lb-sub">${houseHtml(e)}<span class="hs-lb-lv">· ${escapeHtml(e.primaryDisplayVi)}</span>${houseRankPtsTag(e, false, isFarm)}${league}</span></span>
      <span class="hs-lb-pts">${escapeHtml(e.ratingDisplayVi)}</span>
      ${visitHtml(e)}
    </li>`;
}

export class LeaderboardModalController {
  public activeGameId: LeaderboardGameId = 'match3';
  public activeScope: LeaderboardScope = 'valley';
  public onJumpToGame?: (gameId: LeaderboardGameId) => void;
  public onVisitNeighbor?: (neighborId: string) => void;
  public onOpenNeighborBook?: () => void;
  public onEnsureMounted?: () => void;

  private readonly root: HTMLElement;
  private readonly sim: ParkSimulation;

  constructor(root: HTMLElement, sim: ParkSimulation) {
    this.root = root;
    this.sim = sim;
  }

  public configure(gameId?: LeaderboardGameId, scope?: LeaderboardScope): void {
    if (gameId) {
      this.activeGameId = isScoredLeaderboardGame(gameId)
        ? gameId
        : ALL_LEADERBOARD_GAMES.includes(this.activeGameId) ? this.activeGameId : normalizeScoredLeaderboardGame(gameId);
    } else if (!ALL_LEADERBOARD_GAMES.includes(this.activeGameId)) {
      this.activeGameId = 'match3';
    }
    if (scope === 'valley' || scope === 'personal') {
      this.activeScope = scope;
    } else if (scope === 'overall' || scope === 'friends') {
      this.activeScope = 'overall';
    }
    if (isOverallOnlyLeaderboardGame(this.activeGameId) && this.activeScope !== 'personal') {
      this.activeScope = 'overall';
    }
  }

  public syncCloud(): void {
    const dlg = this.root.querySelector('#albumDialog') as HTMLDialogElement | null;
    void submitPlayerCloudLeaderboardEntry(this.sim.state, this.activeGameId)
      .catch(() => {})
      .then(() =>
        Promise.all([
          fetchHouseCup().catch(() => null),
          fetchCloudOverallLeaderboardEntries(this.activeGameId).catch(() => []),
          ...HOUSE_CUP_LEADERBOARD_GAMES.map((gid) => fetchCloudLeaderboardEntries(gid)),
        ])
      )
      .then(() => {
        if (dlg?.open && this.root.querySelector('#leaderboardTabMount')) {
          this.render();
        }
      });
  }

  public open(gameId?: LeaderboardGameId, scope?: LeaderboardScope): void {
    this.configure(gameId, scope);
    const dlg = this.root.querySelector('#albumDialog') as HTMLDialogElement | null;
    if (!this.root.querySelector('#leaderboardTabMount')) {
      this.onEnsureMounted?.();
      if (!this.root.querySelector('#leaderboardTabMount')) {
        const content = this.root.querySelector('#albumDialogContent') as HTMLElement | null;
        if (content) {
          const mount = document.createElement('div');
          mount.id = 'leaderboardTabMount';
          content.appendChild(mount);
        }
      }
    }
    this.render();
    if (dlg && !dlg.open) {
      dlg.showModal();
    }
    this.syncCloud();
  }

  public close(): void {
    const dlg = this.root.querySelector('#albumDialog') as HTMLDialogElement | null;
    if (dlg?.open) dlg.close();
  }

  public render(mountEl?: HTMLElement | null): void {
    const container =
      mountEl ?? (this.root.querySelector('#leaderboardTabMount') as HTMLElement | null);
    if (!container) return;

    // HPVN BXH Cá Nhân Tuần (khớp Cúp Nhà): game tabs · scope + play · 1-line weekly cycle kicker · podium of three · rows.
    const gameTabsHtml = ALL_LEADERBOARD_GAMES.map((gid) => {
      const m = LEADERBOARD_GAME_META[gid];
      const isAct = gid === this.activeGameId;
      return `<button type="button" role="tab" aria-selected="${isAct}" data-lb-game="${gid}" class="lb-game-tab ${isAct ? 'active' : ''}" title="${escapeHtml(m.titleVi)}"><span class="lb-tab-copy"><strong>${escapeHtml(m.tabVi)}</strong></span></button>`;
    }).join('');

    const isOverallOnly = isOverallOnlyLeaderboardGame(this.activeGameId);
    const normalizedScope: 'valley' | 'overall' | 'personal' = isOverallOnly
      ? this.activeScope === 'personal'
        ? 'personal'
        : 'overall'
      : this.activeScope === 'friends'
        ? 'overall'
        : this.activeScope;
    const scope = (id: 'valley' | 'overall' | 'personal', label: string) =>
      `<button type="button" role="tab" aria-selected="${normalizedScope === id}" data-lb-scope="${id}" class="lb-scope-pill ${normalizedScope === id ? 'active' : ''}">${label}</button>`;
    const meta = LEADERBOARD_GAME_META[this.activeGameId];
    const isFarm = this.activeGameId === 'farm';
    const weekKey = getActiveLeaderboardWeekKey(undefined, this.activeGameId);
    const schedulePill = formatHouseCupWeeklySchedulePillVi();
    const kickerHtml = isOverallOnly
      ? `<div class="hs-lb-week-bar is-overall">
          <span class="hs-lb-week-key">BXH Cá Nhân Tổng</span>
          <span class="hs-lb-week-sched">Tổng màn đã chơi · Không tính Cúp Nhà</span>
        </div>`
      : normalizedScope === 'overall'
        ? `<div class="hs-lb-week-bar is-overall">
            <span class="hs-lb-week-key">Xếp Hạng Tổng · Top 3</span>
            <span class="hs-lb-week-sched">${isFarm ? 'Tổng mốc vụ mùa · Mọi thời đại' : 'Tổng màn đã chơi · Mọi thời đại'}</span>
          </div>`
        : `<div class="hs-lb-week-bar">
            <span class="hs-lb-week-key">BXH Tuần ${escapeHtml(weekKey)}</span>
            <span class="hs-lb-week-sched">${escapeHtml(schedulePill)}</span>
          </div>`;
    const scopePillsHtml = isOverallOnly
      ? `${scope('overall', 'Xếp Hạng Tổng')}${scope('personal', 'Kỷ Lục')}`
      : `${scope('valley', 'Thung Lũng')}${scope('overall', 'Xếp Hạng Tổng')}${scope('personal', 'Kỷ Lục')}`;
    const playCtaLabel = isFarm ? 'Về vườn' : 'Chơi';
    const toolbarHtml = `
      <div class="hs-lb-bar">
        <div class="lb-scope-pills" role="tablist" aria-label="Phạm vi bảng xếp hạng">${scopePillsHtml}</div>
        <button id="btnLbPlayActiveGame" type="button" class="brass-btn gold-cta hs-lb-play" aria-label="${escapeHtml(playCtaLabel)} ${escapeHtml(meta.shortVi)}">${playCtaLabel}</button>
      </div>
      ${kickerHtml}`;

    const farmProgressHtml =
      isFarm && normalizedScope !== 'personal' ? this.renderFarmScoreCardHtml() : '';

    container.innerHTML = `
      <div class="lb-shell">
        <div class="lb-game-tabs" role="tablist" aria-label="Chọn bảng xếp hạng từng môn">${gameTabsHtml}</div>
        ${toolbarHtml}
        ${farmProgressHtml}
        ${normalizedScope === 'personal' ? this.renderRecordsHtml() : this.renderStandingHtml(normalizedScope)}
      </div>
    `;
    wireAvatarImgFallbacks(container);
    const activeTab = container.querySelector('.lb-game-tab.active') as HTMLElement | null;
    if (activeTab && typeof activeTab.scrollIntoView === 'function') {
      activeTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }

    this.bindEvents(container);
  }

  private renderFarmScoreCardHtml(): string {
    const fs = getFarmScoreSummary(this.sim.state);
    const derby = this.sim.getWeeklyDerbySummary();
    const qualCls = fs.qualifiedForHouseCup ? 'is-ok' : '';
    const qualText = fs.qualifiedForHouseCup
      ? `✓ Đủ mốc Cúp Nhà (${fs.weeklyMilestonesCleared} mốc tuần · ${fs.weeklyWeightedScore.toLocaleString('vi-VN')} đ)`
      : `Mốc tuần: ${fs.weeklyMilestonesCleared}/${fs.minMilestonesForHouseCup} để ghi điểm Cúp Nhà`;
    const bandPills = FARM_MILESTONE_BANDS.map(
      (b) =>
        `<span class="hs-lb-farm-band">${escapeHtml(b.labelVi)}: ${b.xpRequired} XP → +${b.cupPointsPerMilestone} đ</span>`
    ).join('');
    const actionRows = (
      [
        'derby_task',
        'cargo_depart',
        'owl_order',
        'county_fair_basket',
        'cargo_crate',
        'workshop_batch',
        'multitask_claim',
        'neighbor_help',
        'grow_garden_trophy',
        'pasture_harvest',
        'fishing_catch',
        'sea_harvest',
        'mine_ore',
        'tool_forge',
        'shipping_bin',
        'goddess_and_seed_maker',
        'harvest_contest',
        'visitor_sale',
      ] as const
    )
      .map((k) => {
        const a = FARM_SCORE_ACTION_TABLE[k];
        return `<li class="hs-lb-farm-rule"><span>${a.emoji} ${escapeHtml(a.labelVi)}</span><strong>${escapeHtml(a.rangeNoteVi)}</strong></li>`;
      })
      .join('');
    const recentHtml =
      fs.recentLog.length > 0
        ? `<div class="hs-lb-farm-recent">Gần đây: ${fs.recentLog
            .slice(0, 3)
            .map((r) => `${escapeHtml(r.labelVi)} (+${r.points} XP)`)
            .join(' · ')}</div>`
        : '';

    const farmLevel = Math.max(1, Math.floor(this.sim.state.level ?? 1));
    const ordersDelivered = Math.max(0, Math.floor(this.sim.state.farmBarn?.ordersDelivered ?? 0));
    const cargoTrainsSent = Math.max(0, Math.floor(this.sim.state.stats?.cargoTrainsSent ?? 0));
    const earlyTag = fs.earlyBoatDepartures > 0 ? ` (${fs.earlyBoatDepartures} sớm)` : '';
    const commerceCappedCls = fs.dailyCommerceXp >= fs.dailyCommerceCap ? 'is-capped' : '';

    return `
      <section class="hs-lb-farm-card" aria-label="Tiến độ Mốc Vụ Mùa Nông Trại">
        <div class="hs-lb-farm-top">
          <div class="hs-lb-farm-title-wrap">
            <strong class="hs-lb-farm-title">🌾 Mốc Vụ Mùa #${fs.currentMilestone}</strong>
            <span class="hs-lb-farm-reward hs-glance-chip is-gold" title="Thưởng vượt Mốc Vụ Mùa hiện tại (+1 Sao Phép Thuật mỗi mốc)">🏆 +${fs.nextMilestoneCupPoints} đ · 🪙 +25 · 🌟 +1</span>
          </div>
          <span class="hs-lb-farm-xp">⭐ ${fs.milestoneXp.toLocaleString('vi-VN')}/${fs.milestoneXpRequired.toLocaleString('vi-VN')} XP</span>
        </div>
        <div class="hs-lb-farm-bar" role="progressbar" aria-label="Tiến độ Mốc Vụ Mùa hiện tại" aria-valuemin="0" aria-valuemax="${fs.milestoneXpRequired}" aria-valuenow="${fs.milestoneXp}">
          <div class="hs-lb-farm-fill" style="width:${fs.milestoneProgressPct}%"></div>
        </div>
        <div class="hs-lb-farm-pillars" aria-label="Hai trụ cột tính điểm tuần Nông Trại">
          <div class="hs-lb-farm-pillar is-derby">
            <div class="hs-lb-farm-pillar-head">
              <strong>🏆 Trụ cột 1 · Derby Tuần</strong>
              <span class="hs-lb-farm-pillar-val">${derby.tasksCompleted}/${derby.maxTasks} suất</span>
            </div>
            <div class="hs-lb-farm-pillar-sub">Tuần này: <strong>+${fs.weeklyDerbyXp.toLocaleString('vi-VN')} XP</strong> · Không bị trần ngày</div>
          </div>
          <div class="hs-lb-farm-pillar is-commerce ${commerceCappedCls}">
            <div class="hs-lb-farm-pillar-head">
              <strong>📦 Trụ cột 2 · Thương Vụ Ngày</strong>
              <span class="hs-lb-farm-pillar-val">${fs.dailyCommerceXp.toLocaleString('vi-VN')}/${fs.dailyCommerceCap.toLocaleString('vi-VN')} XP</span>
            </div>
            <div class="hs-lb-farm-mini-bar" role="progressbar" aria-label="Quỹ Thương Vụ hôm nay" aria-valuemin="0" aria-valuemax="${fs.dailyCommerceCap}" aria-valuenow="${fs.dailyCommerceXp}">
              <div class="hs-lb-farm-mini-fill" style="width:${fs.dailyCommercePct}%"></div>
            </div>
            <div class="hs-lb-farm-pillar-sub">Tuần này: <strong>+${fs.weeklyCommerceXp.toLocaleString('vi-VN')} XP</strong> · Đơn Cú · Tàu sớm · Xưởng</div>
          </div>
        </div>
        <div class="hs-lb-farm-meta hs-glance-strip">
          <span class="hs-lb-farm-qual hs-glance-chip ${qualCls}" title="${escapeHtml(qualText)}">${
            fs.qualifiedForHouseCup
              ? `✓ Cúp Nhà · ${fs.weeklyMilestonesCleared} mốc`
              : `🎯 Tuần ${fs.weeklyMilestonesCleared}/${fs.minMilestonesForHouseCup} mốc`
          }</span>
          <span class="hs-glance-chip is-gold" title="Điểm quy đổi Cúp Nhà tuần này">🏆 ${fs.weeklyWeightedScore.toLocaleString('vi-VN')} đ</span>
          <span class="hs-lb-farm-total hs-glance-chip" title="Tổng Mốc Vụ Mùa đã vượt mọi thời đại">🌾 Tổng ${fs.clearedMilestones.toLocaleString('vi-VN')}</span>
        </div>
        <div class="hs-lb-farm-reputation" aria-label="Danh vọng Nông Trại tích luỹ">
          <span class="hs-lb-rep-lbl">🏅 Danh vọng:</span>
          <span class="hs-lb-rep-chip">⭐ Cấp ${farmLevel.toLocaleString('vi-VN')}</span>
          <span class="hs-lb-rep-chip">🦉 ${ordersDelivered.toLocaleString('vi-VN')} Đơn Cú</span>
          <span class="hs-lb-rep-chip">🚂 ${cargoTrainsSent.toLocaleString('vi-VN')} Tàu${escapeHtml(earlyTag)}</span>
          <span class="hs-lb-rep-chip">🤝 ${fs.totalNeighborHelps.toLocaleString('vi-VN')} Giúp bạn</span>
        </div>
        ${recentHtml}
        <details class="hs-lb-farm-details">
          <summary>📖 Luật xếp hạng Nông Trại (Derby + Thương Vụ · Chống spam lúa)</summary>
          <p class="hs-lb-farm-policy-note">
            <strong>Công bằng tân thủ &amp; vườn lớn:</strong> <strong>Trụ cột 1 (Derby)</strong> giới hạn cứng 7+1 suất/tuần, thưởng 75% điểm Derby (90–260 XP/nhiệm vụ) không bị trần ngày. <strong>Trụ cột 2 (Thương Vụ)</strong> tính Đơn Cú chuỗi, Xuất bến Tàu sớm, Hội Chợ, Xưởng &amp; Giúp bạn với trần <strong>${FARM_DAILY_COMMERCE_XP_CAP} XP/ngày</strong>. Trồng/tưới lúa và cho ăn thô không cộng điểm BXH để chống spam lúa 45 giây.
          </p>
          <div class="hs-lb-farm-bands">${bandPills}</div>
          <ul class="hs-lb-farm-rules">${actionRows}</ul>
        </details>
      </section>
    `;
  }

  private renderStandingHtml(scope: 'valley' | 'overall'): string {
    const isOverallOnly = isOverallOnlyLeaderboardGame(this.activeGameId);
    const effectiveScope: 'valley' | 'overall' = isOverallOnly ? 'overall' : scope;
    const standing = this.sim.getMinigameLeaderboard(this.activeGameId, effectiveScope, 'all');
    const isFarm = this.activeGameId === 'farm';
    if (effectiveScope === 'overall') {
      const listEntries = isOverallOnly ? standing.entries : standing.entries.slice(0, 3);
      if (!listEntries.length) {
        return `<p class="hs-lb-note">${isFarm ? 'Chưa có chủ vườn nào vượt mốc vụ mùa.' : 'Chưa có học viên hoàn thành màn nào.'}</p>`;
      }
      if (listEntries.length < 3) {
        return `<ol class="hs-lb-list">${listEntries.map((e) => rowHtml(e, true, isFarm)).join('')}</ol>`;
      }
      const top = ([1, 2, 3] as const).map((place) => podiumHtml(listEntries[place - 1], place, true, isFarm)).join('');
      const rest = isOverallOnly ? listEntries.slice(3).map((e) => rowHtml(e, true, isFarm)).join('') : '';
      return `<ol class="hs-lb-podium" aria-label="Top 3 xếp hạng tổng">${top}</ol>${rest ? `<ol class="hs-lb-list" start="4">${rest}</ol>` : ''}`;
    }

    const { entries } = standing;
    const legacyNote = standing.isLegacyCloudFallback
      ? `<p class="hs-lb-note">Đang chờ máy chủ HPVN đồng bộ BXH Tuần ${escapeHtml(standing.weekKey)} cho các thành viên khác.</p>`
      : '';
    if (!entries.length) return legacyNote || `<p class="hs-lb-note">Chưa có học viên ghi điểm tuần này.</p>`;
    if (entries.length < 3) return `<ol class="hs-lb-list">${entries.map((e) => rowHtml(e, false, isFarm)).join('')}</ol>${legacyNote}`;
    const top = ([1, 2, 3] as const).map((place) => podiumHtml(entries[place - 1], place, false, isFarm)).join('');
    const rest = entries.slice(3).map((e) => rowHtml(e, false, isFarm)).join('');
    return `<ol class="hs-lb-podium" aria-label="Top 3 tuần ${escapeHtml(standing.weekKey)}">${top}</ol>${rest ? `<ol class="hs-lb-list" start="4">${rest}</ol>` : ''}${legacyNote}`;
  }

  private renderRecordsHtml(): string {
    const rows = this.sim.getAllPersonalLeaderboardSummaries().map((s) => {
      const isOverallOnly = isOverallOnlyLeaderboardGame(s.gameId);
      const cupTag =
        !isOverallOnly && s.cupContributionPoints > 0
          ? `<span class="hs-lb-house-pts">· +${s.cupContributionPoints} đ Nhà</span>`
          : '';
      const allTimeCompact = s.allTimeStageDisplayVi.replace(/\/[\d.,]+$/, '');
      const subHtml = isOverallOnly
        ? `<span class="hs-lb-lv">BXH Tổng #${s.valleyRank}/${s.valleyTotal}</span><span>· Không tính Cúp Nhà</span>`
        : `<span class="hs-lb-lv">${escapeHtml(s.primaryDisplayVi)}</span><span>· Hạng ${s.valleyRank}/${s.valleyTotal}</span>${cupTag}<span class="hs-lb-lv">· Đỉnh ${escapeHtml(allTimeCompact)}</span>`;
      const ptsDisplay = isOverallOnly ? s.primaryDisplayVi : s.ratingDisplayVi;
      return `
      <li class="hs-lb-row is-game">
        <img class="hs-lb-av" src="${s.meta.spriteIcon}" alt="">
        <span class="hs-lb-who"><span class="hs-lb-line"><span class="hs-lb-name">${escapeHtml(s.meta.tabVi)}</span></span><span class="hs-lb-sub">${subHtml}</span></span>
        <span class="hs-lb-pts">${escapeHtml(ptsDisplay)}</span>
        <button type="button" class="hs-lb-hit" data-lb-jump-play="${s.gameId}" aria-label="Chơi ${escapeHtml(s.meta.shortVi)}"></button>
      </li>`;
    }).join('');
    return `<ol class="hs-lb-list is-records">${rows}</ol>`;
  }

  private bindEvents(container: HTMLElement): void {
    container.querySelectorAll<HTMLButtonElement>('[data-lb-game]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const gid = btn.dataset.lbGame as LeaderboardGameId | undefined;
        if (!gid || !ALL_LEADERBOARD_GAMES.includes(gid)) return;
        this.sim.audio.playClick();
        const wasOverallOnly = isOverallOnlyLeaderboardGame(this.activeGameId);
        const nextOverallOnly = isOverallOnlyLeaderboardGame(gid);
        this.activeGameId = gid;
        if (nextOverallOnly) {
          this.activeScope = 'overall';
        } else if (
          this.activeScope === 'personal' ||
          (wasOverallOnly && this.activeScope === 'overall')
        ) {
          this.activeScope = 'valley';
        }
        this.render();
        void submitPlayerCloudLeaderboardEntry(this.sim.state, gid)
          .catch(() => {})
          .then(() =>
            Promise.all([
              nextOverallOnly ? Promise.resolve([]) : fetchCloudLeaderboardEntries(gid),
              fetchCloudOverallLeaderboardEntries(gid),
            ])
          )
          .then(([weeklyCloud, overallCloud]) => {
            const dlg = this.root.querySelector('#albumDialog') as HTMLDialogElement | null;
            if (dlg?.open && (weeklyCloud.length > 0 || overallCloud.length > 0) && this.activeGameId === gid) {
              this.render();
            }
          });
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-lb-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sc = btn.dataset.lbScope as LeaderboardScope | undefined;
        if (!sc) return;
        this.sim.audio.playClick();
        this.activeScope = sc === 'friends' ? 'overall' : sc;
        this.render();
        if (this.activeScope === 'overall') {
          const gid = this.activeGameId;
          void fetchCloudOverallLeaderboardEntries(gid).then((overallCloud) => {
            const dlg = this.root.querySelector('#albumDialog') as HTMLDialogElement | null;
            if (dlg?.open && overallCloud.length > 0 && this.activeGameId === gid && this.activeScope === 'overall') {
              this.render();
            }
          });
        }
      });
    });

    container.querySelector('#btnLbPlayActiveGame')?.addEventListener('click', () => {
      this.sim.audio.playClick();
      const target = this.activeGameId;
      this.close();
      this.onJumpToGame?.(target);
    });

    container.querySelectorAll<HTMLButtonElement>('[data-lb-jump-play]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const gid = btn.dataset.lbJumpPlay as LeaderboardGameId | undefined;
        if (!gid) return;
        this.sim.audio.playClick();
        this.close();
        this.onJumpToGame?.(gid);
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-lb-visit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nid = btn.dataset.lbVisit;
        if (!nid) return;
        this.sim.audio.playClick();
        this.close();
        this.onVisitNeighbor?.(nid);
      });
    });
  }
}
