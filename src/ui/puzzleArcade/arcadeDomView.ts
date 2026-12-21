// DOM template builder & zero-rebuild live counter updater for Đại Sảnh Khảo Thí.

import { formatDurationCompactVi } from '../../data/catalog';
import { getMilestoneBossMeta, MAX_MINIGAME_STAGE } from '../../data/match3Levels';
import { levelBarHtml, lvIcon, lvStat, LV_MISTAKE } from '../../hpvn/levelBar';
import { compactSickle, liftToolIcons } from '../../hpvn/toolIcons';
import { BONUS_ARCADE_META } from '../../sim/bonusArcadeGames';
import { isScoredLeaderboardGame } from '../../sim/minigameLeaderboard';
import {
  MINIGAME_FARM_SPECIALTIES,
  type MinigameFarmSpecialtyOutcome,
} from '../../sim/minigameSynergy';
import { MAX_DAILY_MINIGAME_RESCUES } from '../../sim/neighborSocial';
import {
  CreatureOnetEngine,
  FishShooterEngine,
  getVisualOnetShiftSpec,
  JIGSAW_OIL_SCHOOLS,
  MasterJigsawEngine,
  MinesweeperEngine,
  sanitizeJigsawPreferredStyles,
  SudokuPuzzleEngine,
  TurningPointReview,
} from '../../sim/puzzleArcadeEngine';
import { ParkSimulation } from '../../sim/simulation';
import {
  BonusArcadeGameId,
  BuildReductionResult,
  LeaderboardGameId,
  LeaderboardRankChange,
  MinigameRescueContext,
  PuzzleArcadeMode,
} from '../../types/game';
import {
  BonusArcadeBridgeController,
  buildBonusArcadeTabGroupLabelHtml,
} from '../bonusArcadeBridge';
import { sharedMinigameViewport } from '../minigameViewControls';
import { OnetBoardMetrics } from './boardLayoutMetrics';

export function escapeArcadeHtml(val: unknown): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatPaidToolPill(cost: number, paidLeft: number): string {
  return `${cost.toLocaleString('vi-VN')} S · ${paidLeft}`;
}

export interface ArcadeVictorySummaryData {
  starsEarned: number;
  sandEarned: number;
  goldEarned: number;
  xpEarned: number;
  newlyRestoredPainting: boolean;
  nextStage: number;
  featuredBonusApplied?: boolean;
  newMasterLevel?: number;
  isMasterReplay?: boolean;
  buildReduction?: BuildReductionResult;
  leaderboardRankUp?: LeaderboardRankChange;
  specialtyReward?: MinigameFarmSpecialtyOutcome;
}

export interface ArcadeRescueOutcomeData {
  tokensEarned: number;
  goldEarned: number;
  xpEarned: number;
  buildReduction?: BuildReductionResult;
}

export interface ArcadeDomViewHost {
  readonly root: HTMLElement;
  readonly sim: ParkSimulation;
  readonly mode: PuzzleArcadeMode;
  readonly activeBonusGame: BonusArcadeGameId | null;
  readonly bonusBridge: BonusArcadeBridgeController;
  readonly sudokuEngine: SudokuPuzzleEngine | null;
  readonly minesEngine: MinesweeperEngine | null;
  readonly fishEngine: FishShooterEngine | null;
  readonly onetEngine: CreatureOnetEngine | null;
  readonly jigsawEngine: MasterJigsawEngine | null;
  readonly rescueContext: MinigameRescueContext | null;
  readonly rescueVictoryOutcome: ArcadeRescueOutcomeData | null;
  readonly victorySummary: ArcadeVictorySummaryData | null;
  readonly victoryClaimed: boolean;
  readonly snackPieUsedThisAttempt: boolean;
  readonly inspectingTurningPoint: boolean;
  readonly jigsawStylePopoverOpen: boolean;
  readonly unscoredDisciplineBadge: string;
  lossStreakResetForStage: boolean;
  canvas: HTMLCanvasElement | null;
  isYuleSkinActive: () => boolean;
  ensureYuleArcadeAssetsLoaded: () => void;
  isMobileBoardLayout: () => boolean;
  getActiveEngineStage: () => number;
  getActiveTurningPointReview: () => TurningPointReview | null;
  renderTurningPointCardHtml: (rev: TurningPointReview, won?: boolean) => string;
  computeOnetBoardMetrics: (engine: CreatureOnetEngine) => OnetBoardMetrics;
  getVirtualCanvasSize: () => { w: number; h: number };
  cleanupJigsawTrayDrag: () => void;
  captureJigsawTrayScrollState: () => void;
  bindDOMControls: (box: HTMLElement) => void;
  mountCanvas: (box: HTMLElement) => void;
}

export function renderFishMissionsBarHtml(fe: FishShooterEngine): string {
  const needsMissionsOnly = fe.score >= fe.targetScore && !fe.allMissionsCompleted;
  const pillsHtml = fe.missions
    .map((m) => {
      const cls = `pa-fish-mission-pill${m.completed ? ' is-done' : ''}${
        needsMissionsOnly && !m.completed ? ' is-urgent' : ''
      }`;
      const progress = m.completed ? '✓' : `${m.current}/${m.target}`;
      return `<span class="${cls}" data-fish-mission-id="${escapeArcadeHtml(m.id)}" title="${escapeArcadeHtml(m.labelVi)}"><span class="pa-fish-mission-lbl">${escapeArcadeHtml(m.labelVi)}</span><strong class="pa-fish-mission-count">${progress}</strong></span>`;
    })
    .join('');
  return `
    <div id="paFishMissionsBar" class="pa-fish-missions-bar${needsMissionsOnly ? ' is-urgent' : ''}${fe.allMissionsCompleted ? ' is-all-done' : ''}" role="region" aria-label="Nhiệm vụ qua màn Bắn Cá">
      <span class="pa-fish-missions-head">Nhiệm vụ <strong id="paFishMissionRatio">${fe.completedMissionsCount}/${fe.missions.length}</strong></span>
      <div class="pa-fish-missions-list">${pillsHtml}</div>
    </div>
  `;
}

export function renderPuzzleArcadeDom(host: ArcadeDomViewHost): void {
  const box = host.root.querySelector('#puzzleArcadeDialogContent') as HTMLElement | null;
  if (!box) return;

  const dlg = host.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
  const modalInner = host.root.querySelector(
    '#puzzleArcadeDialog .pa-modal-inner'
  ) as HTMLElement | null;
  const orientRes = sharedMinigameViewport.applyDialogOrientation(dlg, modalInner, false);
  const activeBonus = host.activeBonusGame;
  const activeBonusMeta = activeBonus ? BONUS_ARCADE_META[activeBonus] : null;
  if (dlg?.dataset) {
    dlg.dataset.paActiveMode = activeBonus ?? host.mode;
    const curFold =
      orientRes.effectiveLayout === 'portrait' ||
      Boolean(globalThis.matchMedia?.('(max-height: 450px) and (orientation: landscape)').matches);
    const curDesktopWide = Boolean(globalThis.matchMedia?.('(min-width: 980px)').matches);
    dlg.dataset.paDockSig = `${orientRes.effectiveLayout}:${curFold ? 1 : 0}:${curDesktopWide ? 1 : 0}`;
  }
  modalInner?.classList.toggle('pa-great-hall-mode', !activeBonus && host.mode === 'chess');
  modalInner?.classList.toggle('pa-potions-sudoku-mode', !activeBonus && host.mode === 'sudoku');
  modalInner?.classList.toggle('pa-marauder-caro-mode', !activeBonus && host.mode === 'caro');
  modalInner?.classList.toggle('pa-bonus-embed-mode', Boolean(activeBonus));

  const modalTitle = host.root.querySelector('#puzzleArcadeDialogTitle') as HTMLElement | null;
  if (modalTitle) {
    if (host.isYuleSkinActive()) {
      host.ensureYuleArcadeAssetsLoaded();
    }

    if (activeBonusMeta) {
      modalTitle.innerHTML = `<img src="${activeBonusMeta.spriteIcon}" alt="" style="width:28px;height:28px;object-fit:contain;vertical-align:-7px;margin-right:6px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.45));" />${escapeArcadeHtml(activeBonusMeta.titleVi)}`;
    } else if (host.mode === 'chess') {
      modalTitle.innerHTML =
        '<img src="/game/trang-trai-hang-soc/paintings/plimpy_icon.webp?v=sea2" alt="" style="width:28px;height:28px;object-fit:contain;vertical-align:-7px;margin-right:6px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.5));" />Bắn Cá Hồ Đen';
    } else if (host.mode === 'sudoku') {
      modalTitle.innerHTML =
        '<img src="/game/trang-trai-hang-soc/sprites/m3_piece_scroll.webp" alt="" style="width:26px;height:26px;object-fit:contain;vertical-align:-6px;margin-right:6px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.45));" />Số Học Huyền Bí';
    } else if (host.mode === 'caro') {
      modalTitle.innerHTML =
        '<img src="/game/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1" alt="" style="width:28px;height:28px;object-fit:contain;vertical-align:-7px;margin-right:6px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.5));" />Dò Mìn Phép Thuật';
    } else if (host.mode === 'jigsaw') {
      modalTitle.innerHTML =
        '<img src="/game/trang-trai-hang-soc/sprites/ui_icon_jigsaw.webp" alt="" style="width:28px;height:28px;object-fit:contain;vertical-align:-7px;margin-right:6px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.45));" />Tranh Ghép Phép Thuật';
    } else {
      modalTitle.innerHTML =
        '<img src="/game/trang-trai-hang-soc/sprites/beast_niffler.webp" alt="" style="width:28px;height:28px;object-fit:contain;vertical-align:-7px;margin-right:6px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.45));" />Sinh Vật Huyền Bí';
    }
  }

  const st = host.sim.state;
  const talismanQty = host.sim.getPhoenixTalismanCount();
  const talismanDisp = st.sandboxMode ? '∞' : String(talismanQty);
  const talismanDaily = host.sim.getPhoenixTalismanDailyStatus();
  const usedTodayInMode = talismanDaily.usedByGame[host.mode] === true;
  const talismanTooltip = usedTodayInMode
    ? `Bùa Phượng Hoàng — Đã dùng 1/1 lượt hôm nay ở môn này (${talismanDaily.usedCount}/${talismanDaily.maxDaily} môn hôm nay, mở lại sau 00:00)`
    : `Bùa Phượng Hoàng — Tối đa 1 lần/môn/ngày (Đã dùng ${talismanDaily.usedCount}/${talismanDaily.maxDaily} môn hôm nay)`;
  const reqTrial = host.sim.getRequiredLevelTrial();
  const curInfo = host.sim.getDisciplineStageInfo(host.mode);
  const activeLbGame: LeaderboardGameId = activeBonus ?? host.mode;
  const isScoredMode = isScoredLeaderboardGame(activeLbGame);
  const activeModeRank = isScoredMode ? host.sim.getPlayerMinigameRank(activeLbGame, 'valley') : 0;

  let stageSub = '';
  let stageStats = '';
  let stageAlert: string | undefined;
  let stageAction = '';
  let canActiveTalisman = false;
  const rescueBtn = (can: boolean): string =>
    can
      ? `<button id="btnPaRescuePhoenixTalisman" type="button" class="pa-tool-btn talisman hs-lv-act">Bùa ×${talismanDisp}</button>`
      : '';
  const timeIcon = lvIcon('res_time_sand');
  let controlsHtml = '';
  let statusBannerHtml = '';

  const socialState = host.sim.ensureNeighborSocial();
  const activeStageNum = host.getActiveEngineStage();
  const bossMeta = getMilestoneBossMeta(activeStageNum);
  if (bossMeta) {
    statusBannerHtml += `
      <div class="pa-boss-strip">
        <span class="pa-boss-crown">👑 TRÙM MỐC ${activeStageNum}</span>
        <span class="pa-boss-text"><strong>${escapeArcadeHtml(bossMeta.bossGuardianVi)}</strong> • <em>${escapeArcadeHtml(bossMeta.mechanicTagVi)}</em></span>
      </div>
    `;
  }
  const mySosArcade =
    !host.rescueContext &&
    socialState.playerMinigameSos &&
    !socialState.playerMinigameSos.claimed &&
    socialState.playerMinigameSos.kind === host.mode &&
    socialState.playerMinigameSos.stage === activeStageNum
      ? socialState.playerMinigameSos
      : null;
  const rescuesReceivedLeft = Math.max(
    0,
    MAX_DAILY_MINIGAME_RESCUES - socialState.dailyRescuesReceivedCount
  );

  if (host.rescueContext) {
    statusBannerHtml += `
      <div class="pa-trial-strip urgent">
        <span>⚔️ <strong>CỨU MÀN ${host.rescueContext.stage}</strong> (${escapeArcadeHtml(host.rescueContext.neighborEmoji)} <strong class="hs-raw">${escapeArcadeHtml(host.rescueContext.neighborName)}</strong>) • <strong>+3 🍀 + 95 Sickle</strong></span>
      </div>
    `;
  } else if (mySosArcade) {
    if (mySosArcade.rescuedAt) {
      statusBannerHtml += `
        <div class="pa-trial-strip done">
          <span>🎉 <strong>${escapeArcadeHtml(mySosArcade.rescuerEmoji ?? '🦉')} ${escapeArcadeHtml(mySosArcade.rescuerName ?? 'Hàng xóm')}</strong> đã cứu Màn ${mySosArcade.stage}!</span>
          <button type="button" id="btnPaClaimSosRescue" class="pa-mini-pill active">🎉 Qua Màn</button>
        </div>
      `;
    } else {
      statusBannerHtml += `
        <div class="pa-trial-strip">
          <span>🦉 Đang gọi cứu viện <strong>Màn ${mySosArcade.stage}</strong>...</span>
        </div>
      `;
    }
  }

  if (host.mode === 'caro' && host.minesEngine && host.minesEngine.status === 'playing' && !activeBonus) {
    const dlgEl = host.root.querySelector('#puzzleArcadeDialog') as HTMLElement | null;
    dlgEl?.setAttribute?.('data-mines-mode', host.minesEngine.flagMode ? 'flag' : 'dig');
  } else {
    const dlgEl = host.root.querySelector('#puzzleArcadeDialog') as HTMLElement | null;
    dlgEl?.removeAttribute?.('data-mines-mode');
  }

  if (host.mode === 'sudoku' && host.sudokuEngine) {
    const se = host.sudokuEngine;
    stageSub = escapeArcadeHtml(se.classicDifficultyVi);
    stageStats =
      lvStat('Đã điền', `<strong id="paSudokuFilled">${se.filledCount}/81</strong>`) +
      lvStat(
        'Lỗi',
        `<strong id="paSudokuMistakes" class="${se.mistakesCount > 0 ? 'pa-err-inline' : ''}">${se.mistakesCount}/${se.maxMistakes}</strong>`,
        LV_MISTAKE
      );
    const canSudokuHint =
      se.status === 'playing' && (st.sandboxMode || se.freeHintsLeft + se.paidHintsLeft > 0);
    const talismanLocked = se.talismanUsed || usedTodayInMode;
    const canTalisman =
      (se.status === 'playing' || se.status === 'lost') &&
      !talismanLocked &&
      (st.sandboxMode || talismanQty > 0);
    canActiveTalisman = canTalisman;
    const hintCostLbl = st.sandboxMode
      ? '∞'
      : se.freeHintsLeft > 0
        ? `${se.freeHintsLeft}`
        : se.paidHintsLeft > 0
          ? formatPaidToolPill(se.hintGoldCost, se.paidHintsLeft)
          : '0';
    controlsHtml = `
      <button id="btnPaSudokuUndo" type="button" class="pa-tool-btn" ${!se.canUndo ? 'disabled' : ''} title="Hoàn tác bước vừa điền (Z)">
        ↩️ Hoàn Tác
      </button>
      <button id="btnPaSudokuPencil" type="button" class="pa-tool-btn ${se.pencilMode ? 'active' : ''}" aria-pressed="${se.pencilMode}" ${se.status !== 'playing' ? 'disabled' : ''} title="Bật/tắt chế độ ghi chú bút chì 1–9 (N)">
        ✏️ Ghi Chú${se.pencilMode ? ' ✓' : ''}
      </button>
      <button id="btnPaSudokuClear" type="button" class="pa-tool-btn ${se.eraseMode ? 'active' : ''}" aria-pressed="${se.eraseMode}" ${se.status !== 'playing' && se.status !== 'lost' ? 'disabled' : ''} title="Xoá ô đang chọn hoặc bật tẩy (Del / Backspace)">
        🧹 Xoá${se.eraseMode ? ' ✓' : ''}
      </button>
      <button id="btnPaSudokuHint" type="button" class="pa-tool-btn gold" ${!canSudokuHint ? 'disabled' : ''} title="Điền đúng 1 ô trên bảng (H)">
        💡 Gợi Ý <span class="pa-cost-pill">${hintCostLbl}</span>
      </button>
      <button id="btnPaPhoenixTalisman" type="button" class="pa-tool-btn talisman" ${!canTalisman ? 'disabled' : ''} title="${talismanTooltip}">
        🔥 Bùa <span class="pa-cost-pill">${talismanLocked ? '✓ 1/1' : `×${talismanDisp}`}</span>
      </button>
      <button id="btnPaRestart" type="button" class="pa-tool-btn">
        🔄 Ván Mới
      </button>
    `;
    if (se.status === 'lost') {
      stageAlert = `Sai ${se.mistakesCount}/${se.maxMistakes} · Hoàn Tác hoặc Xoá`;
      stageAction = rescueBtn(canTalisman);
    } else if (se.fullBoardMismatch) {
      stageAlert = `Kín 81/81 nhưng chưa đúng · ${se.mistakesCount}/${se.maxMistakes}`;
    }
  } else if (host.mode === 'caro' && host.minesEngine) {
    const me = host.minesEngine;
    stageSub = `${me.rows}×${me.cols} · Khiên ${st.sandboxMode ? '∞' : me.shieldsLeft}`;
    const flagStatIcon =
      '<img class="hs-ico" src="/game/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1" alt="" aria-hidden="true">';
    stageStats =
      lvStat('Thời gian', `<strong id="paMinesTimer">${me.formatElapsedTime()}</strong>`, timeIcon) +
      lvStat(
        'Cờ cắm',
        `<strong id="paMinesFlags">${me.flaggedCount}/${me.totalMines}</strong>`,
        flagStatIcon
      ) +
      lvStat('Mìn còn', `<strong id="paMinesLeft">${me.remainingMinesCount}</strong>`, lvIcon('m3_sp_bomb')) +
      lvStat(
        'Đã mở',
        `<strong id="paMinesProgress">${me.revealedSafeCount}/${me.safeCellCount}</strong>`,
        lvIcon('m3_icon_star')
      );
    const canMinesHint =
      me.status === 'playing' && (st.sandboxMode || me.freeHintsLeft + me.paidHintsLeft > 0);
    const talismanLocked = me.talismanUsed || usedTodayInMode;
    const canTalisman =
      (me.status === 'playing' || me.status === 'lost') &&
      !talismanLocked &&
      (st.sandboxMode || talismanQty > 0);
    canActiveTalisman = canTalisman;
    const hintLbl = st.sandboxMode
      ? '∞'
      : me.freeHintsLeft > 0
        ? `${me.freeHintsLeft}`
        : me.paidHintsLeft > 0
          ? formatPaidToolPill(me.hintGoldCost, me.paidHintsLeft)
          : '0';
    controlsHtml = `
      <div class="pa-submode-switch" role="group" aria-label="Chế độ mở ô hoặc cắm cờ">
        <button id="btnPaMinesDig" type="button" class="pa-mini-pill ${!me.flagMode ? 'active' : ''}" aria-pressed="${!me.flagMode}" ${me.status !== 'playing' ? 'disabled' : ''} title="Chế độ Mở Ô: chạm ô để mở (F hoặc chạm ô trắng)">🪄 Mở Ô</button>
        <button id="btnPaMinesFlag" type="button" class="pa-mini-pill ${me.flagMode ? 'active' : ''}" aria-pressed="${me.flagMode}" ${me.status !== 'playing' ? 'disabled' : ''} title="Chế độ Cắm Cờ: chạm ô để cắm hoặc gỡ cờ đánh dấu (F hoặc chạm ô trắng)"><span class="pa-ico"><img class="hs-ico" src="/game/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1" alt="" aria-hidden="true" draggable="false"></span>Cắm Cờ</button>
      </div>
      <button id="btnPaMinesHint" type="button" class="pa-tool-btn gold" ${!canMinesHint ? 'disabled' : ''} title="Dò và mở an toàn 1 ô trên Bản Đồ Đạo Tặc (H)">
        🪄 Dò An Toàn <span class="pa-cost-pill">${hintLbl}</span>
      </button>
      <button id="btnPaPhoenixTalisman" type="button" class="pa-tool-btn talisman" ${!canTalisman ? 'disabled' : ''} title="${talismanTooltip}">
        🔥 Bùa <span class="pa-cost-pill">${talismanLocked ? '✓ 1/1' : `×${talismanDisp}`}</span>
      </button>
      <button id="btnPaRestart" type="button" class="pa-tool-btn">
        🔄 Ván Mới
      </button>
    `;
    if (me.status === 'lost') {
      const minesRev = me.getTurningPointReview();
      stageAlert = 'Chạm mìn nổ';
      stageAction = rescueBtn(canTalisman);
      if (minesRev) statusBannerHtml += `<div class="pa-alert-strip">${host.renderTurningPointCardHtml(minesRev)}</div>`;
    }
  } else if (host.mode === 'chess' && host.fishEngine) {
    const fe = host.fishEngine;
    const isCompactFishBar = host.isMobileBoardLayout();
    const activeWeaponText =
      fe.activeWeaponTimer > 0 && fe.activeWeapon !== 'normal'
        ? isCompactFishBar
          ? `${fe.activeWeaponDef.shortVi} ${Math.ceil(fe.activeWeaponTimer)}s`
          : `${fe.activeWeaponDef.shortVi} (${Math.ceil(fe.activeWeaponTimer)}s)`
        : 'Ngọc ∞';
    if (isCompactFishBar) {
      stageSub = `<span id="paFishSub">Đũa ×${fe.cannonTier}</span> · <span id="paFishAmmo">${escapeArcadeHtml(activeWeaponText)}</span>`;
      stageStats =
        lvStat(
          'Thời gian',
          `<strong id="paFishTimer" class="${!st.sandboxMode && fe.isTimeCritical ? 'pa-err-inline' : ''}">${st.sandboxMode ? '∞' : fe.formatRemainingTime()}</strong>`,
          timeIcon
        ) +
        lvStat(
          'Điểm',
          `<strong id="paFishScore">${fe.score.toLocaleString('vi-VN')}/${fe.targetScore.toLocaleString('vi-VN')}</strong>`,
          lvIcon('m3_icon_star')
        );
    } else {
      stageSub = `<span id="paFishSub">Đũa ×${fe.cannonTier} · Combo ×${Math.max(1, fe.combo)}</span>`;
      stageStats =
        lvStat(
          'Thời gian',
          `<strong id="paFishTimer" class="${!st.sandboxMode && fe.isTimeCritical ? 'pa-err-inline' : ''}">${st.sandboxMode ? '∞' : fe.formatRemainingTime()}</strong>`,
          timeIcon
        ) +
        lvStat(
          'Điểm',
          `<strong id="paFishScore">${fe.score.toLocaleString('vi-VN')}/${fe.targetScore.toLocaleString('vi-VN')}</strong>`,
          lvIcon('m3_icon_star')
        ) +
        lvStat(
          'Loại đạn',
          `<strong id="paFishAmmo">${escapeArcadeHtml(activeWeaponText)}</strong>`,
          lvIcon('m3_gem_sapphire')
        );
    }
    const canFishSkill =
      fe.status === 'playing' && (st.sandboxMode || fe.freeSkillsLeft + fe.paidSkillsLeft > 0);
    const talismanLocked = fe.talismanUsed || usedTodayInMode;
    const canTalisman =
      (fe.status === 'playing' || fe.status === 'lost') &&
      !talismanLocked &&
      (st.sandboxMode || talismanQty > 0);
    canActiveTalisman = canTalisman;
    const skillLbl = st.sandboxMode
      ? '∞'
      : fe.freeSkillsLeft > 0
        ? `${fe.freeSkillsLeft}`
        : fe.paidSkillsLeft > 0
          ? formatPaidToolPill(fe.skillGoldCost, fe.paidSkillsLeft)
          : '0';
    controlsHtml = `
      <button id="btnPaFishAuto" type="button" class="pa-tool-btn ${fe.autoFire ? 'active' : ''}" aria-pressed="${fe.autoFire}" ${fe.status !== 'playing' ? 'disabled' : ''} title="Bật/tắt chế độ Đài Đũa bắn liên tục tự động (A)"><span class="pa-ico"><img class="hs-ico" src="/game/trang-trai-hang-soc/sprites/m3_gem_sapphire.webp" alt="" aria-hidden="true" draggable="false"></span>Liên Thanh <span class="pa-cost-pill">${fe.autoFire ? 'BẬT' : 'TẮT'}</span></button>
      <button id="btnPaFishPower" type="button" class="pa-tool-btn ${fe.cannonTier > 1 ? 'active' : ''}" ${fe.status !== 'playing' ? 'disabled' : ''} title="Đổi bậc Đũa Phép ×1 / ×2 / ×3 (C)"><span class="pa-ico"><img class="hs-ico" src="/game/trang-trai-hang-soc/sprites/ui_icon_hammer_wand.webp" alt="" aria-hidden="true" draggable="false"></span>Đũa Phép <span class="pa-cost-pill">×${fe.cannonTier}</span></button>
      <button id="btnPaFishSkill" type="button" class="pa-tool-btn gold" ${!canFishSkill ? 'disabled' : ''} title="Băng Phong Glacius đóng băng toàn Hồ Đen (H)"><span class="pa-ico"><img class="hs-ico" src="/game/trang-trai-hang-soc/sprites/m3_obs_ice.webp" alt="" aria-hidden="true" draggable="false"></span>Băng Phong <span class="pa-cost-pill">${skillLbl}</span></button>
      <button id="btnPaPhoenixTalisman" type="button" class="pa-tool-btn talisman" ${!canTalisman ? 'disabled' : ''} title="${talismanTooltip}">
        🔥 Bùa <span class="pa-cost-pill">${talismanLocked ? '✓ 1/1' : `×${talismanDisp}`}</span>
      </button>
      <button id="btnPaRestart" type="button" class="pa-tool-btn">
        🔄 Ván Mới
      </button>
    `;
    if (fe.status === 'lost') {
      const fishRev = fe.getTurningPointReview();
      stageAlert =
        fe.score >= fe.targetScore && !fe.allMissionsCompleted
          ? `Hết giờ · Chưa xong nhiệm vụ (${fe.completedMissionsCount}/${fe.missions.length})`
          : `Hết giờ · ${fe.score.toLocaleString('vi-VN')}/${fe.targetScore.toLocaleString('vi-VN')} điểm · NV ${fe.completedMissionsCount}/${fe.missions.length}`;
      stageAction = rescueBtn(canTalisman);
      if (fishRev) statusBannerHtml += `<div class="pa-alert-strip">${host.renderTurningPointCardHtml(fishRev)}</div>`;
    }
    statusBannerHtml += renderFishMissionsBarHtml(fe);
  } else if (host.mode === 'blocks' && host.onetEngine) {
    const oe = host.onetEngine;
    const om = host.computeOnetBoardMetrics(oe);
    const visualShift = getVisualOnetShiftSpec(
      oe.shiftMode,
      om.transposed,
      sharedMinigameViewport.getState('blocks').boardQuarterTurns
    );
    stageSub = `${oe.rows}×${oe.cols} · <span id="paOnetShiftTag" class="hs-lv-tag" data-shift-raw="${escapeArcadeHtml(visualShift.badgeVi)}">${escapeArcadeHtml(visualShift.badgeVi)}</span>`;
    stageStats =
      lvStat(
        'Thời gian',
        `<strong id="paOnetTimer" class="${!st.sandboxMode && oe.isTimeCritical ? 'pa-err-inline' : ''}">${st.sandboxMode ? '∞' : oe.formatRemainingTime()}</strong>`,
        timeIcon
      ) +
      lvStat(
        'Lượt đổi',
        `<strong id="paOnetLives" class="${!st.sandboxMode && oe.lives <= 2 ? 'pa-err-inline' : ''}">${st.sandboxMode ? '∞' : oe.lives}</strong>`,
        lvIcon('m3_icon_heart')
      ) +
      lvStat('Cặp đã nối', `<strong id="paOnetProgress">${oe.matchedPairs}/${oe.totalPairs}</strong>`, lvIcon('ui_icon_jigsaw'));
    const canHint =
      oe.status === 'playing' && (st.sandboxMode || oe.freeHintsLeft + oe.paidHintsLeft > 0);
    const canShuffle =
      (oe.status === 'playing' || (oe.status === 'lost' && oe.lossReason !== 'timeout')) &&
      (st.sandboxMode || oe.lives + oe.paidShufflesLeft > 0);
    const talismanLocked = oe.talismanUsed || usedTodayInMode;
    const canTalisman =
      (oe.status === 'playing' || oe.status === 'lost') &&
      !talismanLocked &&
      (st.sandboxMode || talismanQty > 0);
    canActiveTalisman = canTalisman;
    const hintCostLbl = st.sandboxMode
      ? '∞'
      : oe.freeHintsLeft > 0
        ? `${oe.freeHintsLeft}`
        : oe.paidHintsLeft > 0
          ? formatPaidToolPill(oe.hintGoldCost, oe.paidHintsLeft)
          : '0';
    const shuffleCostLbl = st.sandboxMode
      ? '❤️∞'
      : oe.lives > 0
        ? `❤️${oe.lives}`
        : oe.paidShufflesLeft > 0
          ? formatPaidToolPill(oe.shuffleGoldCost, oe.paidShufflesLeft)
          : '0';
    controlsHtml = `
      <button id="btnPaOnetHint" type="button" class="pa-tool-btn gold" ${!canHint ? 'disabled' : ''} title="Dò Cặp (H)">
        🔍 Dò <span class="pa-cost-pill">${hintCostLbl}</span>
      </button>
      <button id="btnPaOnetShuffle" type="button" class="pa-tool-btn" ${!canShuffle ? 'disabled' : ''} title="Đổi Vị Trí Bàn Cờ (S)">
        🔀 Đổi <span class="pa-cost-pill">${shuffleCostLbl}</span>
      </button>
      <button id="btnPaPhoenixTalisman" type="button" class="pa-tool-btn talisman" ${!canTalisman ? 'disabled' : ''} title="${talismanTooltip}">
        🔥 Bùa <span class="pa-cost-pill">${talismanLocked ? '✓ 1/1' : `×${talismanDisp}`}</span>
      </button>
      <button id="btnPaRestart" type="button" class="pa-tool-btn">
        🔄 Ván Mới
      </button>
    `;
    if (oe.status === 'lost') {
      stageAlert = oe.lossReason === 'timeout' ? `Hết giờ · còn ${oe.remainingPairs} cặp` : 'Hết đường nối';
      stageAction = rescueBtn(canTalisman);
    }
  } else if (host.mode === 'jigsaw' && host.jigsawEngine) {
    const je = host.jigsawEngine;
    stageSub = `${je.rows}×${je.cols} · ${escapeArcadeHtml(je.artwork.titleVi)}`;
    stageStats =
      lvStat(
        'Thời gian',
        `<strong id="paJigsawTimer" class="${!st.sandboxMode && je.isTimeCritical ? 'pa-err-inline' : ''}">${st.sandboxMode ? '∞' : je.formatRemainingTime()}</strong>`,
        timeIcon
      ) +
      lvStat(
        'Mảnh đã ghép',
        `<strong id="paJigsawProgress">${je.lockedCount.toLocaleString('vi-VN')}/${je.totalPieces.toLocaleString('vi-VN')}</strong>`,
        lvIcon('ui_icon_jigsaw')
      );
    const canHint =
      je.status === 'playing' && (st.sandboxMode || je.freeHintsLeft + je.paidHintsLeft > 0);
    const talismanLocked = je.talismanUsed || usedTodayInMode;
    const canTalisman =
      (je.status === 'playing' || je.status === 'lost') &&
      !talismanLocked &&
      (st.sandboxMode || talismanQty > 0);
    canActiveTalisman = canTalisman;
    const hintCostLbl = st.sandboxMode
      ? '∞'
      : je.freeHintsLeft > 0
        ? `${je.freeHintsLeft}`
        : je.paidHintsLeft > 0
          ? formatPaidToolPill(je.hintGoldCost, je.paidHintsLeft)
          : '0';
    const prefStyles = sanitizeJigsawPreferredStyles(st.puzzleArcade.jigsawPreferredStyles);
    const selectedStyleCount = prefStyles ? prefStyles.length : JIGSAW_OIL_SCHOOLS.length;
    const isStyleFiltered = Boolean(prefStyles && prefStyles.length < JIGSAW_OIL_SCHOOLS.length);
    controlsHtml = `
      <button id="btnPaJigsawStyleFilter" type="button" class="pa-tool-btn pa-jigsaw-style-btn ${isStyleFiltered || host.jigsawStylePopoverOpen ? 'active' : ''}" aria-expanded="${host.jigsawStylePopoverOpen}" aria-controls="paJigsawStylePopover" title="Chọn trường phái tranh sơn dầu cổ điển">
        🌟 Trường Phái <span class="pa-cost-pill">(${selectedStyleCount}/8)</span>
      </button>
      <button id="btnPaJigsawPreview" type="button" class="pa-tool-btn ${je.showGhostPreview ? 'active' : ''}" aria-pressed="${je.showGhostPreview}" ${je.status !== 'playing' ? 'disabled' : ''} title="Bật/tắt ảnh mẫu mờ trên khung tranh (P)">
        👁️ Mẫu${je.showGhostPreview ? ' ✓' : ''}
      </button>
      <button id="btnPaJigsawHint" type="button" class="pa-tool-btn gold" ${!canHint ? 'disabled' : ''} title="Tự khớp chuẩn mảnh tranh vào khung (H)">
        💡 Gợi Ý <span class="pa-cost-pill">${hintCostLbl}</span>
      </button>
      <button id="btnPaJigsawTidy" type="button" class="pa-tool-btn" ${je.status !== 'playing' ? 'disabled' : ''} title="Thu gọn các mảnh đơn lẻ trên mặt bàn về khay (T)">
        🧹 Gọn Bàn
      </button>
      <button id="btnPaPhoenixTalisman" type="button" class="pa-tool-btn talisman" ${!canTalisman ? 'disabled' : ''} title="${talismanTooltip}">
        🔥 Bùa <span class="pa-cost-pill">${talismanLocked ? '✓ 1/1' : `×${talismanDisp}`}</span>
      </button>
      <button id="btnPaRestart" type="button" class="pa-tool-btn">
        🔄 Ván Mới
      </button>
    `;
    if (je.status === 'lost') {
      const jigRev = je.getTurningPointReview();
      stageAlert = `Hết giờ · còn ${je.remainingPieces.toLocaleString('vi-VN')} mảnh`;
      stageAction = rescueBtn(canTalisman);
      if (jigRev) statusBannerHtml += `<div class="pa-alert-strip">${host.renderTurningPointCardHtml(jigRev)}</div>`;
    }
  }

  if (!host.rescueContext && !host.victorySummary) {
    controlsHtml += mySosArcade?.rescuedAt
      ? `
        <button id="btnPaSideClaimSos" type="button" class="pa-tool-btn active">
          🎉 Qua Màn!
        </button>
      `
      : `
        <button id="btnPaAskFriendSos" type="button" class="pa-tool-btn" ${rescuesReceivedLeft <= 0 && !mySosArcade ? 'disabled' : ''} title="Nhờ bạn bè giải cứu">
          ${mySosArcade ? '🦉 Đang gọi' : `🆘 Cứu ${rescuesReceivedLeft}/${MAX_DAILY_MINIGAME_RESCUES}`}
        </button>
      `;
  }

  let inspectReturnBarHtml = '';
  let victoryOverlayHtml = '';
  if (host.rescueContext && host.rescueVictoryOutcome) {
    const rv = host.rescueVictoryOutcome;
    victoryOverlayHtml = `
      <div class="pa-victory-overlay" role="region" aria-label="Giải cứu thành công">
        <div class="pa-victory-card">
          <div class="pa-victory-title">
            Cứu <span class="hs-raw">${escapeArcadeHtml(host.rescueContext.neighborName)}</span> · Xong
          </div>
          <div class="m3-reward-badges">
            <span class="m3-reward-chip star">+${rv.tokensEarned} Huy hiệu</span>
            <span class="m3-reward-chip">+${rv.goldEarned} Sickle</span>
            <span class="m3-reward-chip">+${rv.xpEarned} XP</span>
            ${
              rv.buildReduction && rv.buildReduction.reducedSec > 0
                ? `<span class="m3-reward-chip">Xây −${formatDurationCompactVi(rv.buildReduction.reducedSec)}</span>`
                : ''
            }
            ${
              host.mode === 'caro' && host.minesEngine
                ? `<span class="m3-reward-chip" id="paMinesClearTime">Thời gian ${host.minesEngine.formatElapsedTime()}</span>`
                : ''
            }
          </div>
          <div class="pa-victory-actions">
            <button id="btnPaBackToPark" type="button" class="brass-btn gold-cta">Về vườn</button>
          </div>
        </div>
      </div>
    `;
  } else if (host.victorySummary) {
    const vs = host.victorySummary;
    const winReview = host.getActiveTurningPointReview();
    const isStagePeakWin = curInfo.isMaxed || activeStageNum >= MAX_MINIGAME_STAGE;

    if (host.inspectingTurningPoint && winReview) {
      inspectReturnBarHtml = `
        <div class="pa-inspect-return-bar" role="region" aria-label="Đang soi Gương Chiếu Hậu Pháp Thuật">
          <span>${escapeArcadeHtml(winReview.playedCoordVi)} → <strong>${escapeArcadeHtml(winReview.recommendedCoordVi)}</strong></span>
          <div class="pa-inspect-return-actions">
            <button id="btnPaReturnVictoryCard" type="button" class="brass-btn gold-cta">Bảng thưởng</button>
            <button id="btnPaNextStage" type="button" class="brass-btn">${isStagePeakWin ? 'Chơi lại' : `Màn ${vs.nextStage}`}</button>
          </div>
        </div>
      `;
    } else {
      victoryOverlayHtml = `
        <div class="pa-victory-overlay" role="region" aria-label="Hoàn thành màn giải đố">
          <div class="pa-victory-card">
            <div class="pa-victory-title">${
              isStagePeakWin
                ? `${MAX_MINIGAME_STAGE}/${MAX_MINIGAME_STAGE} · Xong`
                : `Màn ${activeStageNum} · Xong`
            }</div>
            <div class="m3-reward-badges">
              ${
                vs.starsEarned > 0
                  ? `<span class="m3-reward-chip star">+${vs.starsEarned} ★</span>`
                  : isStagePeakWin
                    ? `<span class="m3-reward-chip star">${MAX_MINIGAME_STAGE}/${MAX_MINIGAME_STAGE}</span>`
                    : ''
              }
              ${vs.goldEarned > 0 ? `<span class="m3-reward-chip">+${vs.goldEarned} Sickle</span>` : ''}
              ${
                vs.specialtyReward
                  ? `<span class="m3-reward-chip specialty" title="${escapeArcadeHtml(vs.specialtyReward.detailToastVi)}">${escapeArcadeHtml(vs.specialtyReward.badgeLabelVi)}</span>`
                  : ''
              }
              ${
                host.mode === 'jigsaw' && host.jigsawEngine
                  ? `<span class="m3-reward-chip pa-victory-art">${escapeArcadeHtml(host.jigsawEngine.artwork.titleVi)}</span>`
                  : ''
              }
              ${
                host.mode === 'caro' && host.minesEngine
                  ? `<span class="m3-reward-chip" id="paMinesClearTime">Thời gian ${host.minesEngine.formatElapsedTime()}</span>`
                  : ''
              }
            </div>
            ${winReview ? host.renderTurningPointCardHtml(winReview, true) : ''}
            <div class="pa-victory-actions">
              <button id="btnPaNextStage" type="button" class="brass-btn gold-cta">
                ${isStagePeakWin ? `Chơi lại` : `Màn ${vs.nextStage}`}
              </button>
              ${
                isScoredMode
                  ? `<button id="btnPaVictoryLeaderboard" type="button" class="brass-btn">Hạng ${activeModeRank}</button>`
                  : ''
              }
              <button id="btnPaBackToPark" type="button" class="brass-btn">Về vườn · ${st.sandboxMode ? '∞' : st.match3.stars} ★</button>
              ${winReview?.highlightCells.length ? '<button id="btnPaVictoryReviewInspect" type="button" class="brass-btn">Soi bàn</button>' : ''}
            </div>
          </div>
        </div>
      `;
    }
  }

  const trialBadgeFor = (kind: PuzzleArcadeMode | 'match3'): string => {
    if (!reqTrial || st.sandboxMode || host.sim.isHeadmasterPreview) return '';
    if (reqTrial.kind !== kind) return '';
    return `<span class="pa-tab-trial" role="img" aria-label="Môn Đề Cử"></span>`;
  };

  const fmtTabLv = (kind: PuzzleArcadeMode | 'match3'): string => {
    const inf = host.sim.getDisciplineStageInfo(kind);
    return inf.isMaxed ? `👑${inf.maxStage}` : `${inf.currentStage}/${inf.maxStage}`;
  };

  const isFailedNow =
    !activeBonus &&
    ((host.mode === 'sudoku' && host.sudokuEngine?.status === 'lost') ||
      (host.mode === 'blocks' && host.onetEngine?.status === 'lost') ||
      (host.mode === 'jigsaw' && host.jigsawEngine?.status === 'lost') ||
      (host.mode === 'caro' && host.minesEngine?.status === 'lost') ||
      (host.mode === 'chess' && host.fishEngine?.status === 'lost'));
  if (isFailedNow && !host.lossStreakResetForStage && !host.rescueContext) {
    host.lossStreakResetForStage = true;
    host.sim.resetExamWinStreak();
    host.sim.recordMinigamePlay(host.mode);
  }
  if (isFailedNow && !host.victorySummary && !host.rescueVictoryOutcome && !inspectReturnBarHtml) {
    inspectReturnBarHtml = `
      <div class="pa-inspect-return-bar pa-loss-return-bar" role="region" aria-label="Kết thúc lượt chơi">
        <span>${escapeArcadeHtml(stageAlert ?? 'Chưa qua màn')} · Màn ${activeStageNum}</span>
        <div class="pa-inspect-return-actions">
          ${canActiveTalisman ? `<button id="btnPaLossTalisman" type="button" class="brass-btn">Bùa ×${talismanDisp}</button>` : ''}
          <button id="btnPaLossRetry" type="button" class="brass-btn gold-cta">Chơi Lại</button>
          <button id="btnPaLossHome" type="button" class="brass-btn">Về vườn</button>
        </div>
      </div>
    `;
  }

  const paKit = host.sim.getMollySupplyForMinigame(host.mode);
  const paSynergyDockHtml = activeBonus
    ? ''
    : `
    <div class="aaa-synergy-dock" role="region" aria-label="Hộp Tiếp Tế Bà Molly">
      <button
        id="btnPaSnackApplePie"
        type="button"
        class="aaa-snack-btn"
        ${host.snackPieUsedThisAttempt || host.victoryClaimed || !paKit.ready ? 'disabled' : ''}
        title="${escapeArcadeHtml(paKit.tooltipVi)}"
      >
        <img src="/game/trang-trai-hang-soc/sprites/ui_icon_pie_ready.webp" alt="" width="20" height="20" class="aaa-synergy-sprite" />
        <span><span class="aaa-lbl-full">${escapeArcadeHtml(paKit.shortLabelVi)} </span><strong>${host.snackPieUsedThisAttempt ? '✓' : st.sandboxMode ? '∞' : `×${paKit.haveQty}`}</strong></span>
      </button>
    </div>
  `;

  const synergyInControls =
    (host.root.querySelector('#puzzleArcadeDialog') as HTMLElement | null)?.dataset?.mgLayout === 'portrait' ||
    globalThis.matchMedia?.('(min-width: 980px)').matches ||
    globalThis.matchMedia?.('(max-height: 450px) and (orientation: landscape)').matches;

  if (!activeBonus && host.mode === 'jigsaw') {
    host.cleanupJigsawTrayDrag();
    host.captureJigsawTrayScrollState();
  }

  const bonusTabsHtml = host.bonusBridge.buildTabsHtml();
  const bonusMarkup = activeBonus ? host.bonusBridge.buildViewMarkup() : null;

  let jigsawStylePopoverHtml = '';
  if (!activeBonus && host.mode === 'jigsaw' && host.jigsawEngine) {
    const je = host.jigsawEngine;
    const prefStyles = sanitizeJigsawPreferredStyles(st.puzzleArcade.jigsawPreferredStyles);
    const isMixAll = !prefStyles;
    const prefSet = new Set<string>(prefStyles ?? []);
    const lockNoteHtml =
      je.lockedCount > 0
        ? '<p class="pa-jigsaw-style-note">Tranh hiện tại đã ghép mảnh — trường phái mới sẽ áp dụng từ màn kế tiếp.</p>'
        : '<p class="pa-jigsaw-style-note">Chọn trường phái sơn dầu yêu thích để đổi tranh ngay trước khi ghép mảnh đầu tiên.</p>';
    const cardsHtml = JIGSAW_OIL_SCHOOLS.map((school) => {
      const isSelected = isMixAll || prefSet.has(school.id);
      return `
        <button
          type="button"
          class="pa-jigsaw-style-card${isSelected ? ' is-selected' : ''}${isMixAll ? ' is-mix-all' : ''}"
          data-jigsaw-oil-style="${school.id}"
          aria-pressed="${isSelected}"
        >
          <span class="pa-jigsaw-style-thumb-wrap">
            <img class="pa-jigsaw-style-thumb" src="${school.previewImageUrl}" alt="" loading="lazy" decoding="async" />
            ${isSelected ? '<span class="pa-jigsaw-style-check" aria-hidden="true">✓</span>' : ''}
          </span>
          <span class="pa-jigsaw-style-card-body">
            <span class="pa-jigsaw-style-card-name">${school.emoji} ${escapeArcadeHtml(school.nameVi)}</span>
            <span class="pa-jigsaw-style-card-meta">${school.paintingCount} tranh</span>
          </span>
        </button>
      `;
    }).join('');
    jigsawStylePopoverHtml = `
      <div
        id="paJigsawStylePopover"
        class="pa-jigsaw-style-popover"
        role="region"
        aria-label="Chọn trường phái tranh sơn dầu cổ điển"
        ${host.jigsawStylePopoverOpen ? '' : 'hidden'}
      >
        ${
          host.jigsawStylePopoverOpen
            ? `
          <div class="pa-jigsaw-style-panel">
            <div class="pa-jigsaw-style-head">
              <strong class="pa-jigsaw-style-title">🌟 Trường Phái Sơn Dầu Cổ Điển</strong>
              <button id="btnPaJigsawStyleClose" type="button" class="pa-jigsaw-style-close" aria-label="Đóng chọn trường phái">✕</button>
            </div>
            ${lockNoteHtml}
            <button
              id="btnPaJigsawStyleMixAll"
              type="button"
              class="pa-jigsaw-style-mix-btn${isMixAll ? ' active' : ''}"
              aria-pressed="${isMixAll}"
            >
              <span>🌟 Trộn Cả 8 Trường Phái (Mặc Định)</span>
              <span class="pa-jigsaw-style-mix-tag">${isMixAll ? '✓ 40 tranh' : '40 tranh'}</span>
            </button>
            <div class="pa-jigsaw-style-grid">
              ${cardsHtml}
            </div>
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  let renderedLevelBarHtml = '';
  let renderedStageViewportHtml = '';
  let renderedControlsBarHtml = '';

  if (activeBonus && bonusMarkup) {
    renderedLevelBarHtml = bonusMarkup.levelBarHtml;
    renderedStageViewportHtml = bonusMarkup.stageViewportHtml;
    renderedControlsBarHtml = bonusMarkup.controlsBarHtml;
  } else {
    renderedLevelBarHtml = levelBarHtml({
      stage: `Màn ${activeStageNum}/${MAX_MINIGAME_STAGE}`,
      sub: `${trialBadgeFor(host.mode) ? 'Đề cử · ' : ''}${stageSub}`,
      stats: stageStats,
      alert: stageAlert,
      action: stageAction,
    });
    const virtSize = host.getVirtualCanvasSize();
    renderedStageViewportHtml = `
      <div class="pa-stage-viewport ${host.mode === 'jigsaw' ? 'pa-jigsaw-stage-viewport' : ''}">
        <div class="mg-stage-pan-area">
          <div class="pa-canvas-shell" data-pa-board-mode="${host.mode}">
            <canvas id="paBoardCanvas" width="${virtSize.w}" height="${virtSize.h}" aria-label="Bàn chơi Đại Sảnh Khảo Thí Phép Thuật"></canvas>
            ${inspectReturnBarHtml}
          </div>
        </div>
        ${host.mode === 'jigsaw' ? '<div id="paJigsawTrayDock" class="pa-jigsaw-tray-dock" role="region" aria-label="Khay mảnh ghép thông minh"></div>' : ''}
      </div>
    `;
    renderedControlsBarHtml = `
      <div class="pa-controls-bar">
        ${controlsHtml}
        ${synergyInControls ? paSynergyDockHtml : ''}
      </div>
    `;
  }

  box.innerHTML = `
    <div class="pa-layout-shell" data-pa-active-mode="${activeBonus ?? host.mode}" data-pa-bonus-active="${activeBonus ? 'true' : 'false'}">
      <aside class="pa-side-dock" aria-label="Bảng chọn trò chơi và công cụ">
        <div class="pa-top-bar">
          <div class="pa-dock-head-row">
            <div class="pa-currencies">
              <span class="m3-res-chip" title="Sao Phép Thuật">
                <img src="/game/trang-trai-hang-soc/sprites/m3_icon_star.webp" alt="Sao" class="m3-res-icon" />
                <strong id="paStarsText">${st.sandboxMode ? '∞' : compactSickle(st.match3.stars)}</strong>
              </span>
              <span class="m3-res-chip" title="Cát Xoay Thời Gian">
                <img src="/game/trang-trai-hang-soc/sprites/res_time_sand.webp" alt="" class="m3-res-icon" />
                <strong id="paSandText">${st.sandboxMode ? '∞' : st.timeSand}</strong>
              </span>
              <span class="m3-res-chip" title="Sickle">
                <span class="g-coin" style="font-size:11px;">S</span>
                <strong id="paGoldText">${st.sandboxMode ? '∞' : compactSickle(st.galleons)}</strong>
              </span>
              <span class="m3-res-chip" title="Bùa Phượng Hoàng">
                <img src="/game/trang-trai-hang-soc/sprites/beast_phoenix.webp" alt="" class="m3-res-icon" />
                <strong id="paTalismanText">${talismanDisp}</strong>
              </span>
              <button id="btnPaToggleYuleSkin" type="button" class="m3-res-chip yule-skin-toggle-pill ${host.isYuleSkinActive() ? 'is-yule-active' : ''}" aria-pressed="${host.isYuleSkinActive()}" title="Bật/Tắt giao diện Giáng Sinh">
                <span>Noel</span>
              </button>
            </div>
            <button id="btnPaOpenLeaderboard" type="button" class="minigame-lb-chip" title="${isScoredMode ? 'Bảng Xếp Hạng môn này' : 'Bảng Xếp Hạng 10 Môn Tính Điểm (Bùa Gặt • Dò Mìn • Số Học • Bắn Cá • Sinh Vật • Tranh Ghép • Khảm Ngọc • Vườn Thủ • Bắn Bóng • Nông Trại)'}">
              <img src="/game/trang-trai-hang-soc/sprites/ui_trophy_cup.webp" alt="" class="m3-res-icon" />
              <strong id="paRankText">${isScoredMode ? `#${compactSickle(activeModeRank)}` : host.unscoredDisciplineBadge}</strong>
            </button>
            <form method="dialog" class="pa-inline-close-form">
              <button type="submit" value="close" class="brass-btn pa-inline-close-btn" title="Về Trang Trại (Esc)" aria-label="Về Trang Trại"><img src="/game/trang-trai-hang-soc/sprites/burrow_house_canon.webp" alt="" class="m3-res-icon pa-close-home-ico" aria-hidden="true" /><span class="pa-close-home-lbl">Về vườn</span></button>
            </form>
          </div>

          <div class="pa-mode-tabs-wrap">
            <div class="pa-mode-tabs" role="tablist"${globalThis.matchMedia?.('(min-width: 980px)').matches ? ' aria-orientation="vertical"' : ''} aria-label="Chọn môn khảo thí phép thuật Hogwarts" ${host.rescueContext ? 'style="opacity:0.65;pointer-events:none;"' : ''}>
              ${buildBonusArcadeTabGroupLabelHtml('Cúp Nhà (6)', false)}
              <button type="button" role="tab" aria-selected="${!activeBonus && host.mode === 'caro'}" data-pa-mode="caro" class="pa-mode-tab ${!activeBonus && host.mode === 'caro' ? 'active' : ''}" title="Dò Mìn Phép Thuật • ${MINIGAME_FARM_SPECIALTIES.caro.shortTagVi}">
                <span class="pa-tab-name"><span class="pa-tab-name-full">Dò Mìn Phép Thuật</span><span class="pa-tab-name-short"><span class="pa-tab-ico"></span> Dò Mìn</span></span> <span class="pa-tab-badges"><span class="pa-tab-lv">${fmtTabLv('caro')}</span>${trialBadgeFor('caro')}</span>
              </button>
              <button type="button" role="tab" aria-selected="${!activeBonus && host.mode === 'sudoku'}" data-pa-mode="sudoku" class="pa-mode-tab ${!activeBonus && host.mode === 'sudoku' ? 'active' : ''}" title="Số Học Huyền Bí • ${MINIGAME_FARM_SPECIALTIES.sudoku.shortTagVi}">
                <span class="pa-tab-name"><span class="pa-tab-name-full">🔢 Số Học Huyền Bí</span><span class="pa-tab-name-short"><span class="pa-tab-ico">🔢</span> Số Học</span></span> <span class="pa-tab-badges"><span class="pa-tab-lv">${fmtTabLv('sudoku')}</span>${trialBadgeFor('sudoku')}</span>
              </button>
              <button type="button" role="tab" aria-selected="${!activeBonus && host.mode === 'chess'}" data-pa-mode="chess" class="pa-mode-tab ${!activeBonus && host.mode === 'chess' ? 'active' : ''}" title="Bắn Cá Hồ Đen • ${MINIGAME_FARM_SPECIALTIES.chess.shortTagVi}">
                <span class="pa-tab-name"><span class="pa-tab-name-full">Bắn Cá Hồ Đen</span><span class="pa-tab-name-short"><span class="pa-tab-ico"></span> Bắn Cá</span></span> <span class="pa-tab-badges"><span class="pa-tab-lv">${fmtTabLv('chess')}</span>${trialBadgeFor('chess')}</span>
              </button>
              <button type="button" role="tab" aria-selected="${!activeBonus && host.mode === 'blocks'}" data-pa-mode="blocks" class="pa-mode-tab ${!activeBonus && host.mode === 'blocks' ? 'active' : ''}" title="Sinh Vật Huyền Bí • ${MINIGAME_FARM_SPECIALTIES.blocks.shortTagVi}">
                <span class="pa-tab-name"><span class="pa-tab-name-full">🦄 Sinh Vật Huyền Bí</span><span class="pa-tab-name-short"><span class="pa-tab-ico">🦄</span> Sinh Vật</span></span> <span class="pa-tab-badges"><span class="pa-tab-lv">${fmtTabLv('blocks')}</span>${trialBadgeFor('blocks')}</span>
              </button>
              <button type="button" role="tab" aria-selected="${!activeBonus && host.mode === 'jigsaw'}" data-pa-mode="jigsaw" class="pa-mode-tab ${!activeBonus && host.mode === 'jigsaw' ? 'active' : ''}" title="Tranh Ghép Phép Thuật • ${MINIGAME_FARM_SPECIALTIES.jigsaw.shortTagVi}">
                <span class="pa-tab-name"><span class="pa-tab-name-full">🧩 Tranh Ghép Phép Thuật</span><span class="pa-tab-name-short"><span class="pa-tab-ico">🧩</span> Tranh Ghép</span></span> <span class="pa-tab-badges"><span class="pa-tab-lv">${fmtTabLv('jigsaw')}</span>${trialBadgeFor('jigsaw')}</span>
              </button>
              <button id="btnPaGoMatch3" type="button" role="tab" aria-selected="false" class="pa-mode-tab" title="Bùa Gặt Honeydukes • ${MINIGAME_FARM_SPECIALTIES.match3.shortTagVi}">
                <span class="pa-tab-name"><span class="pa-tab-name-full">🍬 Bùa Gặt Honeydukes</span><span class="pa-tab-name-short"><span class="pa-tab-ico">🍬</span> Bùa Gặt</span></span> <span class="pa-tab-badges"><span class="pa-tab-lv">${fmtTabLv('match3')}</span>${trialBadgeFor('match3')}</span>
              </button>
              ${buildBonusArcadeTabGroupLabelHtml('Cúp Nhà Mới (3)', true)}
              ${bonusTabsHtml}
            </div>
          </div>
        </div>

        ${renderedLevelBarHtml}

        ${activeBonus ? '' : statusBannerHtml}
        ${synergyInControls || activeBonus ? '' : paSynergyDockHtml}
      </aside>

      ${renderedStageViewportHtml}

      ${renderedControlsBarHtml}
      ${jigsawStylePopoverHtml}
      ${activeBonus ? '' : victoryOverlayHtml}
    </div>
  `;

  liftToolIcons(box);
  host.bindDOMControls(box);
  if (activeBonus) {
    host.canvas = null;
    sharedMinigameViewport.unbindStageInteractions('arcade');
  } else {
    host.mountCanvas(box);
  }
}

export function updatePuzzleArcadeLiveCounters(host: ArcadeDomViewHost): void {
  const box = host.root.querySelector('#puzzleArcadeDialogContent') as HTMLElement | null;
  if (!box) return;
  const st = host.sim.state;
  const starsEl = box.querySelector('#paStarsText');
  if (starsEl) starsEl.textContent = st.sandboxMode ? '∞' : compactSickle(st.match3.stars);
  const sandEl = box.querySelector('#paSandText');
  if (sandEl) sandEl.textContent = st.sandboxMode ? '∞' : String(st.timeSand);
  const goldEl = box.querySelector('#paGoldText');
  if (goldEl) goldEl.textContent = st.sandboxMode ? '∞' : compactSickle(st.galleons);
  const talEl = box.querySelector('#paTalismanText');
  if (talEl) talEl.textContent = st.sandboxMode ? '∞' : String(host.sim.getPhoenixTalismanCount());

  if (host.mode === 'sudoku' && host.sudokuEngine) {
    const se = host.sudokuEngine;
    const filledEl = box.querySelector('#paSudokuFilled');
    if (filledEl) {
      filledEl.textContent = `${se.filledCount}/81`;
    }
    const mistEl = box.querySelector('#paSudokuMistakes');
    if (mistEl) {
      mistEl.textContent = `${se.mistakesCount}/${se.maxMistakes}`;
      mistEl.classList.toggle('pa-err-inline', se.mistakesCount > 0);
    }
    const undoBtn = box.querySelector('#btnPaSudokuUndo') as HTMLButtonElement | null;
    if (undoBtn) {
      undoBtn.disabled = !se.canUndo;
    }
    const hintBtn = box.querySelector('#btnPaSudokuHint') as HTMLButtonElement | null;
    if (hintBtn) {
      const canHint =
        se.status === 'playing' && (st.sandboxMode || se.freeHintsLeft + se.paidHintsLeft > 0);
      hintBtn.disabled = !canHint;
      const pill = hintBtn.querySelector('.pa-cost-pill');
      if (pill) {
        pill.textContent = st.sandboxMode
          ? '∞'
          : se.freeHintsLeft > 0
            ? `${se.freeHintsLeft}`
            : se.paidHintsLeft > 0
              ? formatPaidToolPill(se.hintGoldCost, se.paidHintsLeft)
              : '0';
      }
    }
  } else if (host.mode === 'caro' && host.minesEngine) {
    const me = host.minesEngine;
    const dlgEl = host.root.querySelector('#puzzleArcadeDialog') as HTMLElement | null;
    if (me.status === 'playing' && !host.activeBonusGame) {
      dlgEl?.setAttribute?.('data-mines-mode', me.flagMode ? 'flag' : 'dig');
    } else {
      dlgEl?.removeAttribute?.('data-mines-mode');
    }
    const timerEl = box.querySelector('#paMinesTimer');
    if (timerEl) {
      timerEl.textContent = me.formatElapsedTime();
    }
    const flagsEl = box.querySelector('#paMinesFlags');
    if (flagsEl) {
      flagsEl.textContent = `${me.flaggedCount}/${me.totalMines}`;
    }
    const leftEl = box.querySelector('#paMinesLeft');
    if (leftEl) {
      leftEl.textContent = String(me.remainingMinesCount);
    }
    const progEl = box.querySelector('#paMinesProgress');
    if (progEl) {
      progEl.textContent = `${me.revealedSafeCount}/${me.safeCellCount}`;
    }
    const digBtn = box.querySelector('#btnPaMinesDig') as HTMLButtonElement | null;
    if (digBtn) {
      digBtn.disabled = me.status !== 'playing';
      digBtn.classList.toggle('active', !me.flagMode);
      digBtn.setAttribute('aria-pressed', String(!me.flagMode));
    }
    const flagBtn = box.querySelector('#btnPaMinesFlag') as HTMLButtonElement | null;
    if (flagBtn) {
      flagBtn.disabled = me.status !== 'playing';
      flagBtn.classList.toggle('active', me.flagMode);
      flagBtn.setAttribute('aria-pressed', String(me.flagMode));
    }
    const hintBtn = box.querySelector('#btnPaMinesHint') as HTMLButtonElement | null;
    if (hintBtn) {
      hintBtn.disabled =
        me.status !== 'playing' || (!st.sandboxMode && me.freeHintsLeft + me.paidHintsLeft <= 0);
      const pill = hintBtn.querySelector('.pa-cost-pill');
      if (pill) {
        pill.textContent = st.sandboxMode
          ? '∞'
          : me.freeHintsLeft > 0
            ? String(me.freeHintsLeft)
            : me.paidHintsLeft > 0
              ? formatPaidToolPill(me.hintGoldCost, me.paidHintsLeft)
              : '0';
      }
    }
  } else if (host.mode === 'chess' && host.fishEngine) {
    const fe = host.fishEngine;
    const isCompactFishBar = host.isMobileBoardLayout();
    const subEl = box.querySelector('#paFishSub');
    if (subEl) {
      subEl.textContent = isCompactFishBar
        ? `Đũa ×${fe.cannonTier}`
        : `Đũa ×${fe.cannonTier} · Combo ×${Math.max(1, fe.combo)}`;
    }
    const timerEl = box.querySelector('#paFishTimer');
    if (timerEl) {
      timerEl.textContent = st.sandboxMode ? '∞' : fe.formatRemainingTime();
      timerEl.classList.toggle('pa-err-inline', !st.sandboxMode && fe.isTimeCritical);
    }
    const scoreEl = box.querySelector('#paFishScore');
    if (scoreEl) {
      scoreEl.textContent = `${fe.score.toLocaleString('vi-VN')}/${fe.targetScore.toLocaleString('vi-VN')}`;
    }
    const ammoEl = box.querySelector('#paFishAmmo');
    if (ammoEl) {
      ammoEl.textContent =
        fe.activeWeaponTimer > 0 && fe.activeWeapon !== 'normal'
          ? isCompactFishBar
            ? `${fe.activeWeaponDef.shortVi} ${Math.ceil(fe.activeWeaponTimer)}s`
            : `${fe.activeWeaponDef.shortVi} (${Math.ceil(fe.activeWeaponTimer)}s)`
          : 'Ngọc ∞';
      ammoEl.classList.remove('pa-err-inline');
    }
    const autoBtn = box.querySelector('#btnPaFishAuto') as HTMLButtonElement | null;
    if (autoBtn) {
      autoBtn.disabled = fe.status !== 'playing';
      autoBtn.classList.toggle('active', fe.autoFire);
      autoBtn.setAttribute('aria-pressed', String(fe.autoFire));
      const pill = autoBtn.querySelector('.pa-cost-pill');
      if (pill) pill.textContent = fe.autoFire ? 'BẬT' : 'TẮT';
    }
    const powerBtn = box.querySelector('#btnPaFishPower') as HTMLButtonElement | null;
    if (powerBtn) {
      powerBtn.disabled = fe.status !== 'playing';
      powerBtn.classList.toggle('active', fe.cannonTier > 1);
      const pill = powerBtn.querySelector('.pa-cost-pill');
      if (pill) pill.textContent = `×${fe.cannonTier}`;
    }
    const skillBtn = box.querySelector('#btnPaFishSkill') as HTMLButtonElement | null;
    if (skillBtn) {
      skillBtn.disabled =
        fe.status !== 'playing' || (!st.sandboxMode && fe.freeSkillsLeft + fe.paidSkillsLeft <= 0);
      const pill = skillBtn.querySelector('.pa-cost-pill');
      if (pill) {
        pill.textContent = st.sandboxMode
          ? '∞'
          : fe.freeSkillsLeft > 0
            ? String(fe.freeSkillsLeft)
            : fe.paidSkillsLeft > 0
              ? formatPaidToolPill(fe.skillGoldCost, fe.paidSkillsLeft)
              : '0';
      }
    }
    const missionRatioEl = box.querySelector('#paFishMissionRatio');
    if (missionRatioEl) {
      missionRatioEl.textContent = `${fe.completedMissionsCount}/${fe.missions.length}`;
    }
    const needsMissionsOnly = fe.score >= fe.targetScore && !fe.allMissionsCompleted;
    const missionsBar = box.querySelector('#paFishMissionsBar');
    if (missionsBar) {
      missionsBar.classList.toggle('is-urgent', needsMissionsOnly);
      missionsBar.classList.toggle('is-all-done', fe.allMissionsCompleted);
    }
    for (const m of fe.missions) {
      const pillEl = box.querySelector<HTMLElement>(`[data-fish-mission-id="${m.id}"]`);
      if (!pillEl) continue;
      pillEl.classList.toggle('is-done', m.completed);
      pillEl.classList.toggle('is-urgent', needsMissionsOnly && !m.completed);
      const countEl = pillEl.querySelector('.pa-fish-mission-count');
      if (countEl) {
        countEl.textContent = m.completed ? '✓' : `${m.current}/${m.target}`;
      }
    }
  } else if (host.mode === 'blocks' && host.onetEngine) {
    const oe = host.onetEngine;
    const timerEl = box.querySelector('#paOnetTimer');
    if (timerEl) {
      timerEl.textContent = st.sandboxMode ? '∞' : oe.formatRemainingTime();
      timerEl.classList.toggle('pa-err-inline', !st.sandboxMode && oe.isTimeCritical);
    }
    const livesEl = box.querySelector('#paOnetLives');
    if (livesEl) {
      livesEl.textContent = st.sandboxMode ? '∞' : String(oe.lives);
      livesEl.classList.toggle('pa-err-inline', !st.sandboxMode && oe.lives <= 2);
    }
    const prog = box.querySelector('#paOnetProgress');
    if (prog) {
      prog.textContent = `${oe.matchedPairs}/${oe.totalPairs}`;
    }
    const hintBtn = box.querySelector('#btnPaOnetHint') as HTMLButtonElement | null;
    if (hintBtn) {
      const canHint =
        oe.status === 'playing' && (st.sandboxMode || oe.freeHintsLeft + oe.paidHintsLeft > 0);
      hintBtn.disabled = !canHint;
      const pill = hintBtn.querySelector('.pa-cost-pill');
      if (pill) {
        pill.textContent = st.sandboxMode
          ? '∞'
          : oe.freeHintsLeft > 0
            ? String(oe.freeHintsLeft)
            : oe.paidHintsLeft > 0
              ? formatPaidToolPill(oe.hintGoldCost, oe.paidHintsLeft)
              : '0';
      }
    }
    const shufBtn = box.querySelector('#btnPaOnetShuffle') as HTMLButtonElement | null;
    if (shufBtn) {
      const canShuf =
        (oe.status === 'playing' || (oe.status === 'lost' && oe.lossReason !== 'timeout')) &&
        (st.sandboxMode || oe.lives + oe.paidShufflesLeft > 0);
      shufBtn.disabled = !canShuf;
      const pill = shufBtn.querySelector('.pa-cost-pill');
      if (pill) {
        pill.textContent = st.sandboxMode
          ? '❤️∞'
          : oe.lives > 0
            ? `❤️${oe.lives}`
            : oe.paidShufflesLeft > 0
              ? formatPaidToolPill(oe.shuffleGoldCost, oe.paidShufflesLeft)
              : '0';
      }
    }
  } else if (host.mode === 'jigsaw' && host.jigsawEngine) {
    const je = host.jigsawEngine;
    const timerEl = box.querySelector('#paJigsawTimer');
    if (timerEl) {
      timerEl.textContent = st.sandboxMode ? '∞' : je.formatRemainingTime();
      timerEl.classList.toggle('pa-err-inline', !st.sandboxMode && je.isTimeCritical);
    }
    const prog = box.querySelector('#paJigsawProgress');
    if (prog) {
      prog.textContent = `${je.lockedCount.toLocaleString('vi-VN')}/${je.totalPieces.toLocaleString('vi-VN')}`;
    }
    const hintBtn = box.querySelector('#btnPaJigsawHint') as HTMLButtonElement | null;
    if (hintBtn) {
      const canHint =
        je.status === 'playing' && (st.sandboxMode || je.freeHintsLeft + je.paidHintsLeft > 0);
      hintBtn.disabled = !canHint;
      const pill = hintBtn.querySelector('.pa-cost-pill');
      if (pill) {
        pill.textContent = st.sandboxMode
          ? '∞'
          : je.freeHintsLeft > 0
            ? String(je.freeHintsLeft)
            : je.paidHintsLeft > 0
              ? formatPaidToolPill(je.hintGoldCost, je.paidHintsLeft)
              : '0';
      }
    }
  }
}
