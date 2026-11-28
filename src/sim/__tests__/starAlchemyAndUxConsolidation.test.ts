import { afterEach, describe, expect, it, vi } from 'vitest';
import { ZONES } from '../../data/zones';
import { MagicalAudio } from '../../engine/audio';
import { ParkSimulation, setFarmStore } from '../simulation';
import {
  STAR_ALCHEMY_MAX_DEW_PHIALS,
  STAR_ALCHEMY_MAX_PHOENIX_TALISMANS,
  STAR_ALCHEMY_RECIPES,
  STAR_ALCHEMY_UNLOCK_LEVEL,
  STAR_ALCHEMY_UNLOCK_STAGE,
  STAR_ALCHEMY_UNLOCK_ZONES,
} from '../starAlchemySink';
import { questsUiRenderHarvestFeastDialog } from '../../ui/hudQuestsAndSettings';
import { farmUiRenderWorkshopDialog } from '../../ui/hudFarmAndWorkshop';
import { shellMountDOM } from '../../ui/hudShell';
import type { GameHUD } from '../../ui/hud';

function createFreshSim(): ParkSimulation {
  setFarmStore({ read: () => null, write: () => {} });
  const sim = new ParkSimulation(new MagicalAudio());
  sim.state.sandboxMode = false;
  sim.state.level = 10;
  sim.state.unlockedZones = [ZONES[0].id];
  sim.state.match3.stars = 500;
  sim.state.match3.currentLevel = 10;
  sim.state.match3.maxClearedLevel = 9;
  sim.state.puzzleArcade.caroStage = 10;
  sim.state.puzzleArcade.caroCleared = 9;
  sim.state.puzzleArcade.sudokuStage = 10;
  sim.state.puzzleArcade.sudokuCleared = 9;
  sim.state.puzzleArcade.chessStage = 10;
  sim.state.puzzleArcade.chessCleared = 9;
  sim.state.puzzleArcade.blockStage = 10;
  sim.state.puzzleArcade.blockCleared = 9;
  sim.state.puzzleArcade.jigsawStage = 10;
  sim.state.puzzleArcade.jigsawCleared = 9;
  sim.state.herbalCompost = 2;
  sim.state.morningDewPhials = 3;
  sim.state.timeSand = 4;
  sim.state.phoenixTalismans = 1;
  return sim;
}

type FakeEl = {
  innerHTML: string;
  textContent: string;
  dataset: Record<string, string>;
  scrollTop: number;
  parentElement: FakeEl | null;
  classList: { toggle: () => void; add: () => void; remove: () => void; contains: () => boolean };
  addEventListener: ReturnType<typeof vi.fn>;
  closest: (sel: string) => FakeEl | null;
  querySelector: (sel: string) => FakeEl | null;
  querySelectorAll: (sel: string) => FakeEl[];
};

function makeFakeBox(): FakeEl {
  return {
    innerHTML: '',
    textContent: '',
    dataset: {},
    scrollTop: 0,
    parentElement: null,
    classList: {
      toggle: () => {},
      add: () => {},
      remove: () => {},
      contains: () => false,
    },
    addEventListener: vi.fn(),
    closest: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
  };
}

describe('Batch 3 — Endgame Star Alchemy Sink, Events Hub UX Consolidation & Menu Cleanup', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('1. Star Alchemy Sink Unlock Conditions', () => {
    it('stays locked below Level 50, < 10 zones, and < stage 777, and unlocks via each of the 3 gates', () => {
      const sim = createFreshSim();
      const locked = sim.getStarAlchemySummary();
      expect(locked.unlocked).toBe(false);
      expect(locked.recipes.every((r) => !r.canTransmute)).toBe(true);
      expect(sim.transmuteMagicStars('star_to_compost').ok).toBe(false);

      // Gate A: Level >= 50
      sim.state.level = STAR_ALCHEMY_UNLOCK_LEVEL;
      expect(sim.getStarAlchemySummary().unlocked).toBe(true);

      // Reset & Gate B: All 10 zones unlocked
      sim.state.level = 12;
      sim.state.unlockedZones = ZONES.slice(0, STAR_ALCHEMY_UNLOCK_ZONES).map((z) => z.id);
      expect(sim.getStarAlchemySummary().unlocked).toBe(true);

      // Reset & Gate C: Cleared stage 777+ in any discipline (e.g., Sudoku)
      sim.state.unlockedZones = [ZONES[0].id];
      sim.state.puzzleArcade.sudokuCleared = STAR_ALCHEMY_UNLOCK_STAGE;
      expect(sim.getStarAlchemySummary().unlocked).toBe(true);
    });
  });

  describe('2. Star Alchemy Sink Recipes, Caps, Quotas & Vietnam-Day Rollover', () => {
    it('transmutes all 4 recipes, deducts exact stars, grants exact resources, enforces caps & daily quotas, and resets on next VN day', () => {
      const sim = createFreshSim();
      sim.state.level = 60;
      sim.state.match3.stars = 500;
      const day1Ms = Date.UTC(2026, 10, 28, 4, 0, 0); // 11:00 VN on 2026-11-28
      const day2Ms = Date.UTC(2026, 10, 29, 4, 0, 0); // 11:00 VN on 2026-11-29

      expect(STAR_ALCHEMY_RECIPES.map((r) => r.id)).toEqual([
        'star_to_compost',
        'star_to_dew',
        'star_to_sand',
        'star_to_phoenix',
      ]);

      // 1. star_to_compost: 6 stars -> +2 compost (cap 10/day)
      const rCompost = sim.transmuteMagicStars('star_to_compost', day1Ms);
      expect(rCompost.ok).toBe(true);
      expect(sim.state.match3.stars).toBe(494);
      expect(sim.state.herbalCompost).toBe(4);

      // 2. star_to_dew: 8 stars -> +1 dew (cap 99, 8/day)
      const rDew = sim.transmuteMagicStars('star_to_dew', day1Ms);
      expect(rDew.ok).toBe(true);
      expect(sim.state.match3.stars).toBe(486);
      expect(sim.state.morningDewPhials).toBe(4);

      // 3. star_to_sand: 15 stars -> +1 timeSand (4/day)
      const rSand = sim.transmuteMagicStars('star_to_sand', day1Ms);
      expect(rSand.ok).toBe(true);
      expect(sim.state.match3.stars).toBe(471);
      expect(sim.state.timeSand).toBe(5);

      // 4. star_to_phoenix: 25 stars -> +1 talisman (cap 12, 2/day)
      const rPhoenix1 = sim.transmuteMagicStars('star_to_phoenix', day1Ms);
      expect(rPhoenix1.ok).toBe(true);
      expect(sim.state.match3.stars).toBe(446);
      expect(sim.state.phoenixTalismans).toBe(2);

      // Enforce daily cap for star_to_phoenix (2/day)
      expect(sim.transmuteMagicStars('star_to_phoenix', day1Ms).ok).toBe(true);
      expect(sim.state.phoenixTalismans).toBe(3);
      const rPhoenix3SameDay = sim.transmuteMagicStars('star_to_phoenix', day1Ms);
      expect(rPhoenix3SameDay.ok).toBe(false);
      expect(sim.state.match3.stars).toBe(421);

      // Enforce resource cap: morningDewPhials at 99 refuses transmutation without spending stars
      sim.state.morningDewPhials = STAR_ALCHEMY_MAX_DEW_PHIALS;
      const starsBeforeDewCap = sim.state.match3.stars;
      expect(sim.transmuteMagicStars('star_to_dew', day1Ms).ok).toBe(false);
      expect(sim.state.match3.stars).toBe(starsBeforeDewCap);

      // Reset on next Vietnam day -> star_to_phoenix unlocks fresh 2/day quota
      const day2Summary = sim.getStarAlchemySummary(day2Ms);
      const phoenixStatusDay2 = day2Summary.recipes.find((r) => r.def.id === 'star_to_phoenix')!;
      expect(phoenixStatusDay2.remainingToday).toBe(2);

      // Enforce phoenixTalismans cap 12 on day 2
      sim.state.phoenixTalismans = STAR_ALCHEMY_MAX_PHOENIX_TALISMANS;
      expect(sim.transmuteMagicStars('star_to_phoenix', day2Ms).ok).toBe(false);

      // Lower talismans below cap -> transmutation succeeds on new day
      sim.state.phoenixTalismans = 11;
      expect(sim.transmuteMagicStars('star_to_phoenix', day2Ms).ok).toBe(true);
      expect(sim.state.phoenixTalismans).toBe(12);

      // Insufficient stars check
      sim.state.match3.stars = 5;
      expect(sim.transmuteMagicStars('star_to_compost', day2Ms).ok).toBe(false);
    });
  });

  describe('3. UX Consolidation — Events Hub (#harvestFeastDialog), Market Redirect & Decluttered Menu', () => {
    it('renders County Fair + Multitask Board inside #harvestFeastDialog (fair tab) and shows a compact redirect banner in #workshopDialog (market tab)', () => {
      const sim = createFreshSim();
      sim.state.level = 55; // unlock Star Alchemy for barn render verification
      const feastBox = makeFakeBox();
      const wsBox = makeFakeBox();
      const fakeHud = {
        sim,
        activeFeastTab: 'fair' as 'feast' | 'fair',
        activeWorkshopTab: 'market' as 'barn' | 'stand' | 'market' | 'brew' | 'cargo' | 'synergy',
        selectedStandItemId: 'ottery_wheat',
        selectedStandPriceTier: 'fair',
        lastWsBrewId: null,
        root: {
          querySelector: (sel: string) => {
            if (sel === '#harvestFeastDialogContent') return feastBox;
            if (sel === '#workshopDialogContent') return wsBox;
            return null;
          },
          querySelectorAll: () => [],
        },
        showToast: vi.fn(),
        refreshHeader: vi.fn(),
        refreshAll: vi.fn(),
        refreshHarvestFeastBadges: vi.fn(),
        openHarvestFeastDialog: vi.fn(),
      } as unknown as GameHUD;

      // 1. #harvestFeastDialog on 'fair' tab renders 2-tab switcher + County Fair & Multitask Board
      questsUiRenderHarvestFeastDialog(fakeHud);
      expect(feastBox.innerHTML).toContain('id="feastTabPass"');
      expect(feastBox.innerHTML).toContain('id="feastTabFair"');
      expect(feastBox.innerHTML).toContain('data-cf-panel="1"');
      expect(feastBox.innerHTML).toContain('Hội Chợ Ruy-Băng Hàng Ngày');
      expect(feastBox.innerHTML).toContain('Bảng Sự Kiện Đa Nhiệm (4 Ô)');

      // 2. #harvestFeastDialog on 'feast' tab renders 30-tier Feast Pass + tab switcher without County Fair stack
      fakeHud.activeFeastTab = 'feast';
      questsUiRenderHarvestFeastDialog(fakeHud);
      expect(feastBox.innerHTML).toContain('feast-hero-banner');
      expect(feastBox.innerHTML).not.toContain('data-cf-panel="1"');

      // 3. #workshopDialog on 'market' tab renders crisp redirect banner instead of full County Fair stack
      farmUiRenderWorkshopDialog(fakeHud);
      expect(wsBox.innerHTML).toContain('data-market-fair-hub-banner="1"');
      expect(wsBox.innerHTML).toContain('data-open-feast-tab="fair"');
      expect(wsBox.innerHTML).toContain('Mở Hội Chợ →');
      expect(wsBox.innerHTML).not.toContain('data-cf-panel="1"');
      expect(wsBox.innerHTML).toContain('Sạp Tiêu Điểm');
      expect(wsBox.innerHTML).toContain('3 Thương Vụ Thương Lái Hogsmeade');

      // 4. #workshopDialog on 'barn' tab renders Star Alchemy Sink card with all 4 recipes
      fakeHud.activeWorkshopTab = 'barn';
      farmUiRenderWorkshopDialog(fakeHud);
      expect(wsBox.innerHTML).toContain('data-star-alchemy-root="1"');
      expect(wsBox.innerHTML).toContain('Đài Tinh Luyện Sao');
      expect(wsBox.innerHTML).toContain('data-star-alchemy="star_to_compost"');
      expect(wsBox.innerHTML).toContain('data-star-alchemy="star_to_dew"');
      expect(wsBox.innerHTML).toContain('data-star-alchemy="star_to_sand"');
      expect(wsBox.innerHTML).toContain('data-star-alchemy="star_to_phoenix"');
    });

    it('declutters #managePopoverMenu into concise groups while preserving all required element IDs', () => {
      let mountedHtml = '';
      vi.stubGlobal('document', {
        createElement: () => ({
          className: '',
          innerHTML: '',
        }),
      });
      shellMountDOM({
        questCollapsed: false,
        minimapCollapsed: true,
        root: {
          appendChild: (el: { innerHTML: string }) => {
            mountedHtml = el.innerHTML;
          },
          querySelector: () => null,
        },
      } as unknown as GameHUD);

      const menuStart = mountedHtml.indexOf('id="managePopoverMenu"');
      const menuEnd = mountedHtml.indexOf('</nav>', menuStart);
      const menuMarkup = mountedHtml.slice(menuStart, menuEnd);

      // Required IDs preserved
      for (const id of [
        'btnOpenWorldMap',
        'btnOpenHarvestFeast',
        'badgeFeastCount',
        'btnOpenAlbum',
        'btnOpenSuitcase',
        'btnOpenMenuSeedQuiz',
        'btnOpenSettings',
        'btnOpenWorkshop',
        'btnManageOpenNeighbors',
        'btnOpenFinance',
        'btnOpenMatch3',
        'btnOpenPuzzleArcade',
        'btnAccioAll',
      ]) {
        expect(menuMarkup).toContain(`id="${id}"`);
      }

      // Secondary tools & top-bar duplicates tucked inside collapsible <details class="hg-menu-more">
      expect(menuMarkup).toContain('class="hg-menu-more"');
      expect(menuMarkup).toContain('Lễ Hội &amp; Hội Chợ');
    });
  });

  describe('4. CSS Line Budget Guard', () => {
    it('keeps src/styles/main.css strictly under 8,500 lines', async () => {
      const fsMod = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as {
        readFileSync: (p: string, enc: string) => string;
      };
      const pathMod = (await import(/* @vite-ignore */ 'node:' + 'path')) as unknown as {
        resolve: (...parts: string[]) => string;
      };
      const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
      const cssLines = fsMod
        .readFileSync(pathMod.resolve(proc.cwd(), 'src/styles/main.css'), 'utf8')
        .split('\n').length;
      expect(cssLines).toBeLessThan(8500);
    });
  });
});
