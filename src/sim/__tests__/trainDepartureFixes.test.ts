import { describe, expect, it, vi } from 'vitest';
import { MagicalAudio } from '../../engine/audio';
import { ParkSimulation } from '../simulation';
import { migrateLoadedState } from '../simulationData';
import { createFriendNeighborFromCode } from '../neighborSocial';
import { questsCheckAndDepartCargoTrain } from '../simulationQuests';
import {
  ensureHogwartsExpressState,
  EXPRESS_RESTOCK_DURATION_MS,
  EXPRESS_STAY_DURATION_MS,
  getHogwartsExpressReadyBadgeCount,
  getHogwartsExpressTreasurePreview,
  loadExpressCrate,
  requestExpressCrateHelp,
  tickHogwartsExpress,
} from '../hogwartsExpressEngine';
import { ensureDobbyHelperState, hireDobbyHelper, isDobbyHelperActive } from '../dobbyHelperEngine';
import { ensureDailyProphetEditionState, markDailyProphetRead } from '../dailyProphetEngine';
import {
  bindHogwartsExpressEvents,
  renderHogwartsExpressHtml,
} from '../../ui/hogwartsExpressModal';
import { farmUiRenderWorkshopDialog } from '../../ui/hudFarmAndWorkshop';
import type { GameHUD } from '../../ui/hud';

function createTestSim(level = 12): ParkSimulation {
  const sim = new ParkSimulation(new MagicalAudio());
  sim.state.level = level;
  sim.state.galleons = 50_000;
  sim.state.timeSand = 20;
  sim.state.sandboxMode = false;
  const barn = sim.ensureFarmBarn();
  barn.capacity = 200;
  return sim;
}

describe('Train Departure Fixes — Hogwarts Express & Cargo Train', () => {
  it('auto-dispatches Hogwarts Express immediately when clicking Xếp Kiện Hàng on the 3rd crate in UI', () => {
    const sim = createTestSim(12);
    const now = Date.now();
    const exp = ensureHogwartsExpressState(sim, now);

    // Load crates 0 and 1 first
    for (let i = 0; i < 2; i++) {
      sim.addFarmItemToBarn(exp.crates[i].itemId, exp.crates[i].qty);
      expect(loadExpressCrate(sim, i, now).ok).toBe(true);
    }
    expect(exp.phase).toBe('docked');
    expect(exp.trainsDispatched).toBe(0);

    // Stock crate 2 and simulate clicking [data-express-load="2"] via bindHogwartsExpressEvents
    sim.addFarmItemToBarn(exp.crates[2].itemId, exp.crates[2].qty);
    const preview = getHogwartsExpressTreasurePreview(sim.state.level, exp.trainNumber);
    const starsBefore = sim.state.match3.stars;
    const sickleBefore = sim.state.galleons;

    let clickHandler: (() => void) | null = null;
    const fakeLoadBtn = {
      dataset: { expressLoad: '2' },
      addEventListener: (ev: string, fn: () => void) => {
        if (ev === 'click') clickHandler = fn;
      },
    };
    const fakeBox = {
      querySelectorAll: (sel: string) => (sel === '[data-express-load]' ? [fakeLoadBtn] : []),
      querySelector: () => null,
    } as unknown as HTMLElement;

    const refreshHeader = vi.fn();
    const showToast = vi.fn();
    const rerender = vi.fn();
    const fakeHud = { sim, refreshHeader, showToast } as unknown as GameHUD;

    bindHogwartsExpressEvents(fakeBox, fakeHud, rerender);
    expect(clickHandler).not.toBeNull();
    clickHandler!();

    expect(exp.crates.every((c) => c.loaded)).toBe(true);
    expect(exp.phase).toBe('restocking');
    expect(exp.trainsDispatched).toBe(1);
    expect(sim.state.match3.stars).toBeGreaterThanOrEqual(starsBefore + preview.rewardStars);
    expect(sim.state.galleons).toBeGreaterThanOrEqual(
      sickleBefore + exp.crates[2].rewardSickle + preview.rewardSickle
    );
    expect(refreshHeader).toHaveBeenCalledTimes(1);
    expect(rerender).toHaveBeenCalledTimes(1);
  });

  it('renders Hogsmeade Treasure & Dispatch CTA above crate cards when modal opens with 3/3 loaded', () => {
    const sim = createTestSim(10);
    const t0 = 1_796_000_000_000;
    const exp = ensureHogwartsExpressState(sim, t0);
    for (let i = 0; i < 3; i++) {
      sim.addFarmItemToBarn(exp.crates[i].itemId, exp.crates[i].qty);
      expect(loadExpressCrate(sim, i, t0).ok).toBe(true);
    }

    const fakeHud = { sim } as unknown as GameHUD;
    const html = renderHogwartsExpressHtml(fakeHud, t0);
    const dispatchIdx = html.indexOf('data-express-dispatch="1"');
    const cratesIdx = html.indexOf('3 Kiện Tiếp Tế');
    expect(dispatchIdx).toBeGreaterThan(-1);
    expect(cratesIdx).toBeGreaterThan(-1);
    expect(dispatchIdx).toBeLessThan(cratesIdx);
  });

  it('fulfills Hogwarts Express help request after 5s (even solo via Bác Hagrid) and auto-dispatches when 3/3 complete', () => {
    const sim = createTestSim(11);
    const t0 = 1_796_100_000_000;
    const exp = ensureHogwartsExpressState(sim, t0);
    expect(sim.ensureNeighborSocial().neighbors.length).toBe(0);

    for (let i = 0; i < 2; i++) {
      sim.addFarmItemToBarn(exp.crates[i].itemId, exp.crates[i].qty);
      expect(loadExpressCrate(sim, i, t0).ok).toBe(true);
    }

    const req = requestExpressCrateHelp(sim, 2, t0);
    expect(req.ok).toBe(true);
    expect(exp.crates[2].helpRequested).toBe(true);
    expect(exp.crates[2].helpRequestedAt).toBe(t0);

    // Too early (2s) -> still waiting
    sim.tickNeighborSocialBackground(t0 + 2000);
    expect(exp.crates[2].loaded).toBe(false);
    expect(exp.phase).toBe('docked');

    // After 6s -> Bác Hagrid fulfills crate 2 & train auto-dispatches!
    sim.tickNeighborSocialBackground(t0 + 6000);
    expect(exp.crates[2].loaded).toBe(true);
    expect(exp.crates[2].helpFulfilled).toBe(true);
    expect(exp.crates[2].helperName).toBe('Bác Hagrid');
    expect(exp.phase).toBe('restocking');
    expect(exp.trainsDispatched).toBe(1);
  });

  it('uses a real friend neighbor to fulfill Hogwarts Express help request when available', () => {
    const sim = createTestSim(11);
    const t0 = 1_796_150_000_000;
    sim.ensureNeighborSocial().neighbors.push(createFriendNeighborFromCode('FLOO8888', 'Luna Lovegood'));
    const exp = ensureHogwartsExpressState(sim, t0);

    expect(requestExpressCrateHelp(sim, 0, t0).ok).toBe(true);
    sim.tickNeighborSocialBackground(t0 + 6000);
    expect(exp.crates[0].loaded).toBe(true);
    expect(exp.crates[0].helperName).toBe('Luna Lovegood');
    // Only 1/3 loaded -> stays docked waiting for the other 2 crates
    expect(exp.phase).toBe('docked');
    expect(exp.trainsDispatched).toBe(0);
  });

  it('auto-awards Hogsmeade Treasure Chest at 6h deadline if 3/3 Hogwarts Express crates are loaded', () => {
    const sim = createTestSim(12);
    const t0 = 1_796_200_000_000;
    const exp = ensureHogwartsExpressState(sim, t0);
    for (let i = 0; i < 3; i++) {
      sim.addFarmItemToBarn(exp.crates[i].itemId, exp.crates[i].qty);
      expect(loadExpressCrate(sim, i, t0).ok).toBe(true);
    }

    const preview = getHogwartsExpressTreasurePreview(sim.state.level, exp.trainNumber);
    const starsBefore = sim.state.match3.stars;
    const departAt = t0 + EXPRESS_STAY_DURATION_MS;

    const tick = tickHogwartsExpress(sim, departAt + 1000, true);
    expect(tick.transitioned).toBe(true);
    expect(tick.phase).toBe('restocking');
    expect(tick.trainNumber).toBe(1);
    expect(exp.trainsDispatched).toBe(1);
    expect(exp.phaseEndsAt).toBe(departAt + EXPRESS_RESTOCK_DURATION_MS);
    expect(sim.state.match3.stars).toBeGreaterThanOrEqual(starsBefore + preview.rewardStars);
  });

  it('awards Train #1 chest AND arrives at Train #2 when returning offline past 6h + 4h with 3/3 loaded', () => {
    const sim = createTestSim(12);
    const t0 = 1_796_300_000_000;
    const exp = ensureHogwartsExpressState(sim, t0);
    for (let i = 0; i < 3; i++) {
      sim.addFarmItemToBarn(exp.crates[i].itemId, exp.crates[i].qty);
      expect(loadExpressCrate(sim, i, t0).ok).toBe(true);
    }

    // Calling getHogwartsExpressReadyBadgeCount (like header refresh on boot) must award Train #1 instead of dropping it
    const badge = getHogwartsExpressReadyBadgeCount(
      sim,
      t0 + EXPRESS_STAY_DURATION_MS + EXPRESS_RESTOCK_DURATION_MS + 5000
    );
    expect(exp.trainsDispatched).toBe(1);
    expect(exp.trainNumber).toBe(2);
    expect(exp.phase).toBe('docked');
    expect(badge).toBeGreaterThanOrEqual(0);
  });

  it('preserves hogwartsExpress, dobbyHelper, and dailyProphetEdition across migrateLoadedState()', () => {
    const sim = createTestSim(14);
    const now = Date.now();
    const exp = ensureHogwartsExpressState(sim, now);
    sim.addFarmItemToBarn(exp.crates[0].itemId, exp.crates[0].qty);
    expect(loadExpressCrate(sim, 0, now).ok).toBe(true);
    expect(requestExpressCrateHelp(sim, 1, now).ok).toBe(true);
    exp.trainsDispatched = 4;

    ensureDobbyHelperState(sim);
    const hired = hireDobbyHelper(sim, '6h_sickle', { nowMs: now });
    expect(hired.ok).toBe(true);

    ensureDailyProphetEditionState(sim, now);
    markDailyProphetRead(sim, now);
    const readDateKey = sim.state.dailyProphetEdition!.readDateKey;
    expect(readDateKey).toBeTruthy();

    const roundTripped = migrateLoadedState(JSON.parse(JSON.stringify(sim.state)));

    expect(roundTripped.hogwartsExpress).toBeDefined();
    expect(roundTripped.hogwartsExpress!.trainsDispatched).toBe(4);
    expect(roundTripped.hogwartsExpress!.crates[0].loaded).toBe(true);
    expect(roundTripped.hogwartsExpress!.crates[1].helpRequested).toBe(true);
    expect(roundTripped.hogwartsExpress!.crates[1].helpRequestedAt).toBe(now);

    expect(roundTripped.dobbyHelper).toBeDefined();
    expect(roundTripped.dobbyHelper!.expiresAt).toBe(hired.expiresAt);
    expect(isDobbyHelperActive(roundTripped, now + 1000)).toBe(true);

    expect(roundTripped.dailyProphetEdition).toBeDefined();
    expect(roundTripped.dailyProphetEdition!.readDateKey).toBe(readDateKey);
  });

  it('self-heals a stuck 3/3 Cargo Train on sim.update() and guards empty/visiting cargo departure', () => {
    const sim = createTestSim(10);
    const startTrain = sim.state.supply.cargoTrainIndex;

    // Empty cargoCrates must NEVER trigger a false departure
    const savedCrates = sim.state.supply.cargoCrates;
    sim.state.supply.cargoCrates = [];
    expect(questsCheckAndDepartCargoTrain(sim).departed).toBe(false);
    sim.state.supply.cargoCrates = savedCrates;

    // Force stuck 3/3 fulfilled state
    for (const c of sim.state.supply.cargoCrates) {
      c.fulfilled = true;
    }

    // Visiting neighbor must not depart home cargo train
    sim.activeVisitNeighborId = 'hagrid_valley';
    sim.homeStateWhileVisiting = sim.state;
    expect(sim.checkAndDepartCargoTrain().departed).toBe(false);
    sim.activeVisitNeighborId = null;
    sim.homeStateWhileVisiting = null;

    // Stepping sim.update() past 2s triggers automatic self-heal departure
    for (let i = 0; i < 25; i++) {
      sim.update(0.1);
    }
    expect(sim.state.supply.cargoTrainIndex).toBe(startTrain + 1);
    expect(sim.state.supply.cargoCrates.length).toBe(3);
    expect(sim.state.supply.cargoCrates.every((c) => !c.fulfilled)).toBe(true);
  });

  it('resolves pending Cargo Train helpRequestedAt with 0 neighbors via Bác Hagrid and departs train', () => {
    const sim = createTestSim(10);
    const t0 = 1_796_400_000_000;
    const startTrain = sim.state.supply.cargoTrainIndex;
    expect(sim.ensureNeighborSocial().neighbors.length).toBe(0);

    sim.state.supply.cargoCrates[0].fulfilled = true;
    sim.state.supply.cargoCrates[1].fulfilled = true;
    sim.state.supply.cargoCrates[2].fulfilled = false;
    sim.state.supply.cargoCrates[2].helpRequestedAt = t0;

    sim.tickNeighborSocialBackground(t0 + 6000);
    expect(sim.state.supply.cargoTrainIndex).toBe(startTrain + 1);
    expect(sim.state.supply.cargoCrates.every((c) => !c.fulfilled)).toBe(true);
  });

  it('prevents re-entrancy corruption when sim.onUiChange re-enters getHogwartsExpressReadyBadgeCount after 10h+ offline', () => {
    const sim = createTestSim(12);
    const t0 = 1_796_500_000_000;
    const exp = ensureHogwartsExpressState(sim, t0);
    for (let i = 0; i < 3; i++) {
      sim.addFarmItemToBarn(exp.crates[i].itemId, exp.crates[i].qty);
      expect(loadExpressCrate(sim, i, t0).ok).toBe(true);
    }

    // 14h offline: Train #1 docked [0, 6h], restocked [6h, 10h], Train #2 docked [10h, 16h]
    const tOffline14h = t0 + EXPRESS_STAY_DURATION_MS + EXPRESS_RESTOCK_DURATION_MS + 4 * 3_600_000 + 5000;
    let reentrantCalls = 0;
    sim.onUiChange = () => {
      reentrantCalls += 1;
      getHogwartsExpressReadyBadgeCount(sim, tOffline14h);
    };

    const tick = tickHogwartsExpress(sim, tOffline14h, false);
    expect(tick.transitioned).toBe(true);
    expect(tick.trainNumber).toBe(2);
    expect(tick.phase).toBe('docked');
    expect(reentrantCalls).toBeGreaterThanOrEqual(1);
    expect(exp.trainsDispatched).toBe(1);
    expect(exp.trainNumber).toBe(2);
    expect(exp.phase).toBe('docked');
    expect(exp.phaseStartedAt).toBe(t0 + EXPRESS_STAY_DURATION_MS + EXPRESS_RESTOCK_DURATION_MS);
    expect(exp.phaseEndsAt).toBe(
      t0 + EXPRESS_STAY_DURATION_MS + EXPRESS_RESTOCK_DURATION_MS + EXPRESS_STAY_DURATION_MS
    );
    expect(exp.crates.every((c) => !c.loaded)).toBe(true);
  });

  it('awards Hogsmeade chest even on a corrupted save where phaseEndsAt <= phaseStartedAt with 3/3 loaded', () => {
    const sim = createTestSim(12);
    const t0 = 1_796_600_000_000;
    const exp = ensureHogwartsExpressState(sim, t0);
    for (let i = 0; i < 3; i++) {
      sim.addFarmItemToBarn(exp.crates[i].itemId, exp.crates[i].qty);
      expect(loadExpressCrate(sim, i, t0).ok).toBe(true);
    }
    const preview = getHogwartsExpressTreasurePreview(sim.state.level, exp.trainNumber);
    const starsBefore = sim.state.match3.stars;
    exp.phaseEndsAt = exp.phaseStartedAt - 5000;

    const tick = tickHogwartsExpress(sim, t0 + 10_000, true);
    expect(tick.transitioned).toBe(true);
    expect(exp.trainsDispatched).toBe(1);
    expect(sim.state.match3.stars).toBeGreaterThanOrEqual(starsBefore + preview.rewardStars);
    expect(exp.phaseEndsAt).toBeGreaterThan(t0 + 10_000);
  });

  it('respects silent=true during deadline auto-dispatch (no audio, toast, or onUiChange side effects)', () => {
    const sim = createTestSim(12);
    const t0 = 1_796_700_000_000;
    const exp = ensureHogwartsExpressState(sim, t0);
    for (let i = 0; i < 3; i++) {
      sim.addFarmItemToBarn(exp.crates[i].itemId, exp.crates[i].qty);
      expect(loadExpressCrate(sim, i, t0).ok).toBe(true);
    }

    const whistleSpy = vi.spyOn(sim.audio, 'playTrainWhistle');
    const toastSpy = vi.fn();
    const uiSpy = vi.fn();
    sim.onToast = toastSpy;
    sim.onUiChange = uiSpy;

    const tick = tickHogwartsExpress(sim, t0 + EXPRESS_STAY_DURATION_MS + 1000, true);
    expect(tick.transitioned).toBe(true);
    expect(exp.trainsDispatched).toBe(1);
    expect(whistleSpy).not.toHaveBeenCalled();
    expect(toastSpy).not.toHaveBeenCalled();
    expect(uiSpy).not.toHaveBeenCalled();
  });

  it('self-heals stuck 3/3 Cargo Train in farmUiRenderWorkshopDialog even on barn tab and refreshes header', () => {
    const sim = createTestSim(10);
    const startTrain = sim.state.supply.cargoTrainIndex;
    for (const c of sim.state.supply.cargoCrates) {
      c.fulfilled = true;
    }

    const refreshHeader = vi.fn();
    let badgeText = '3/3';
    const fakeBadgeEl = {
      get textContent() {
        return badgeText;
      },
      set textContent(v: string) {
        badgeText = v;
      },
    };
    const fakeBox = {
      dataset: { activeWsTab: 'barn', wsBound: '1' },
      querySelector: (sel: string) => {
        if (sel === '[data-barn-root="1"]') return {};
        if (sel === '#wsTabCargo .nb-tab-badge') return fakeBadgeEl;
        return null;
      },
      querySelectorAll: () => [],
      addEventListener: vi.fn(),
    } as unknown as HTMLElement;
    const fakeHud = {
      sim,
      activeWorkshopTab: 'barn',
      root: {
        querySelector: (sel: string) => (sel === '#workshopDialogContent' ? fakeBox : null),
      },
      refreshHeader,
      showToast: vi.fn(),
    } as unknown as GameHUD;

    farmUiRenderWorkshopDialog(fakeHud);

    expect(sim.state.supply.cargoTrainIndex).toBe(startTrain + 1);
    expect(sim.state.supply.cargoCrates.every((c) => !c.fulfilled)).toBe(true);
    expect(badgeText).toBe('0/3');
    expect(refreshHeader).toHaveBeenCalledTimes(1);
  });
});
