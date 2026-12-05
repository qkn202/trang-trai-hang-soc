import { afterEach, describe, expect, it, vi } from 'vitest';
import { MagicalAudio } from '../../engine/audio';
import { getWinsRequiredForNextLevel } from '../../data/levels';
import { getFarmHarvestChestXp, ParkSimulation, setFarmStore } from '../simulation';
import {
  formatProgressiveUnlockToastVi,
  getNewlyUnlockedFeatures,
  getNextProgressiveUnlock,
  getProgressiveHudSummary,
  isProgressiveFeatureUnlocked,
  PROGRESSIVE_MILESTONES,
} from '../progressiveDisclosure';
import { shellMountDOM } from '../../ui/hudShell';
import { headerSyncProgressiveHudVisibility } from '../../ui/hudHeaderAndDock';
import type { GameHUD } from '../../ui/hud';

function createFreshSim(level = 1, sandboxMode = false): ParkSimulation {
  setFarmStore({ read: () => null, write: () => {} });
  const sim = new ParkSimulation(new MagicalAudio());
  sim.state.sandboxMode = sandboxMode;
  sim.state.level = level;
  sim.state.xp = 0;
  sim.state.puzzleLevelWinsProgress = 0;
  return sim;
}

class MockClassList {
  private set: Set<string>;
  constructor(initial: string[] = []) {
    this.set = new Set(initial);
  }
  add(...tokens: string[]): void {
    tokens.forEach((t) => this.set.add(t));
  }
  remove(...tokens: string[]): void {
    tokens.forEach((t) => this.set.delete(t));
  }
  toggle(token: string, force?: boolean): boolean {
    if (force === undefined) {
      if (this.set.has(token)) {
        this.set.delete(token);
        return false;
      }
      this.set.add(token);
      return true;
    }
    if (force) this.set.add(token);
    else this.set.delete(token);
    return force;
  }
  contains(token: string): boolean {
    return this.set.has(token);
  }
}

interface MockNode {
  id?: string;
  classList: MockClassList;
  dataset: Record<string, string>;
  style: Record<string, string>;
  textContent: string;
  pill?: MockNode;
  querySelector: (sel: string) => MockNode | null;
}

function makeMockNode(opts: {
  id?: string;
  classes?: string[];
  dataset?: Record<string, string>;
  hasPill?: boolean;
}): MockNode {
  const pill: MockNode | undefined = opts.hasPill
    ? {
        classList: new MockClassList(['hg-tier-lock-pill', 'hidden']),
        dataset: {},
        style: {},
        textContent: '',
        querySelector: () => null,
      }
    : undefined;
  return {
    id: opts.id,
    classList: new MockClassList(opts.classes ?? []),
    dataset: { ...(opts.dataset ?? {}) },
    style: {},
    textContent: '',
    pill,
    querySelector: (sel: string) => (sel === '.hg-tier-lock-pill' ? (pill ?? null) : null),
  };
}

describe('AAA Lever 1 — Progressive Disclosure (Mở khóa tính năng theo cấp)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('1. Tier Unlock Logic & Sandbox / Headmaster Override', () => {
    it('unlocks core_farm and house_cup_trials at Lv.1 while keeping Lv.3/Lv.4/Lv.5 tiers in preview mode', () => {
      const sim = createFreshSim(1, false);
      expect(PROGRESSIVE_MILESTONES.map((m) => [m.id, m.unlockLevel])).toEqual([
        ['core_farm', 1],
        ['house_cup_trials', 1],
        ['events_and_social', 3],
        ['derby_and_bonus', 4],
        ['layout_and_photo', 5],
      ]);

      expect(isProgressiveFeatureUnlocked(sim.state, 'core_farm')).toBe(true);
      expect(isProgressiveFeatureUnlocked(sim.state, 'house_cup_trials')).toBe(true);
      expect(isProgressiveFeatureUnlocked(sim.state, 'events_and_social')).toBe(false);
      expect(isProgressiveFeatureUnlocked(sim.state, 'derby_and_bonus')).toBe(false);
      expect(isProgressiveFeatureUnlocked(sim.state, 'layout_and_photo')).toBe(false);

      const summary = sim.getProgressiveHudSummary();
      expect(summary.quietOnboardingMode).toBe(true);
      expect(summary.allUnlocked).toBe(false);
      expect(summary.nextUnlock?.id).toBe('events_and_social');
      expect(summary.nextUnlock?.unlockLevel).toBe(3);
    });

    it('unlocks every tier immediately when sandboxMode is true at Lv.1', () => {
      const sim = createFreshSim(1, true);
      expect(isProgressiveFeatureUnlocked(sim.state, 'core_farm')).toBe(true);
      expect(isProgressiveFeatureUnlocked(sim.state, 'house_cup_trials')).toBe(true);
      expect(isProgressiveFeatureUnlocked(sim.state, 'events_and_social')).toBe(true);
      expect(isProgressiveFeatureUnlocked(sim.state, 'derby_and_bonus')).toBe(true);
      expect(isProgressiveFeatureUnlocked(sim.state, 'layout_and_photo')).toBe(true);
      expect(getNextProgressiveUnlock(sim.state)).toBeNull();

      const summary = getProgressiveHudSummary(sim.state);
      expect(summary.allUnlocked).toBe(true);
      expect(summary.quietOnboardingMode).toBe(false);
    });

    it('unlocks every tier immediately when isHeadmasterPreview is true at Lv.1', () => {
      const sim = createFreshSim(1, false);
      sim.isHeadmasterPreview = true;
      const summary = sim.getProgressiveHudSummary();
      expect(summary.allUnlocked).toBe(true);
      expect(summary.eventsAndSocial).toBe(true);
      expect(summary.derbyAndBonus).toBe(true);
      expect(summary.layoutAndPhoto).toBe(true);
      expect(summary.quietOnboardingMode).toBe(false);
      expect(summary.nextUnlock).toBeNull();
    });
  });

  describe('2. Level Transitions & Next Unlock Clearing', () => {
    it('returns exact newly unlocked milestones when crossing Lv.2->3, Lv.3->4, and Lv.4->5', () => {
      expect(getNewlyUnlockedFeatures(1, 2)).toEqual([]);
      expect(getNewlyUnlockedFeatures(2, 3).map((m) => m.id)).toEqual(['events_and_social']);
      expect(getNewlyUnlockedFeatures(3, 4).map((m) => m.id)).toEqual(['derby_and_bonus']);
      expect(getNewlyUnlockedFeatures(4, 5).map((m) => m.id)).toEqual(['layout_and_photo']);
      expect(getNewlyUnlockedFeatures(2, 5).map((m) => m.id)).toEqual([
        'events_and_social',
        'derby_and_bonus',
        'layout_and_photo',
      ]);
      expect(getNewlyUnlockedFeatures(5, 6)).toEqual([]);
      expect(getNewlyUnlockedFeatures(5, 5)).toEqual([]);
    });

    it('clears getNextProgressiveUnlock(state) to null upon reaching Lv.5+', () => {
      const sim = createFreshSim(3, false);
      expect(getNextProgressiveUnlock(sim.state)?.id).toBe('derby_and_bonus');

      sim.state.level = 4;
      expect(getNextProgressiveUnlock(sim.state)?.id).toBe('layout_and_photo');

      sim.state.level = 5;
      expect(getNextProgressiveUnlock(sim.state)).toBeNull();
      expect(getProgressiveHudSummary(sim.state).allUnlocked).toBe(true);
    });

    it('fires celebratory toast and logs activity entry when leveling from Lv.2 -> Lv.3 via gameplay', () => {
      const sim = createFreshSim(2, false);
      const toasts: string[] = [];
      sim.onToast = (msg) => {
        toasts.push(msg);
      };

      // At Lv.2, earning the required level-scaled Farm Harvest Chests advances smoothly to Lv.3
      sim.addXp(getFarmHarvestChestXp(2) * getWinsRequiredForNextLevel(2));
      if (sim.state.level < 3) {
        // Complete a Match-3 win if Lv.2 still needs additional progress
        sim.completeMatch3LevelVictory(0);
      }

      expect(sim.state.level).toBe(3);
      const expected = formatProgressiveUnlockToastVi(getNewlyUnlockedFeatures(2, 3), 3)!;
      expect(toasts.some((t) => t.includes('Cấp 3') && t.includes('Lễ Hội'))).toBe(true);
      expect(toasts).toContain(expected);
      expect(
        sim.state.neighborSocial?.activityLog.some((entry) => entry.textVi === expected)
      ).toBe(true);
    });
  });

  describe('3. HUD Shell Markup & Calm Early-Level Badge Suppression', () => {
    it('mounts all progressive disclosure data attributes and #hgMenuNextUnlock while preserving all DOM IDs', () => {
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

      expect(mountedHtml).toContain('id="hgMenuNextUnlock"');
      expect(mountedHtml).toContain('id="btnOpenHarvestFeast"');
      expect(mountedHtml).toContain('id="btnOpenNeighbors"');
      expect(mountedHtml).toContain('id="btnOpenSuitcase"');
      expect(mountedHtml).toContain('id="btnMenuLayoutEdit"');
      expect(mountedHtml).toContain('id="btnToggleLayoutEdit"');
      expect(mountedHtml).toContain('id="btnPhotoMode"');
      expect(mountedHtml).toContain('data-unlock-feature="events_and_social" data-unlock-level="3"');
      expect(mountedHtml).toContain('data-unlock-feature="derby_and_bonus" data-unlock-level="4"');
      expect(mountedHtml).toContain('data-unlock-feature="layout_and_photo" data-unlock-level="5"');
    });

    it('suppresses Lv.3 social/event red badges at Lv.1, applies .is-tier-preview, and clears all preview marks at Lv.5', () => {
      const sim = createFreshSim(1, false);
      const nextUnlockBar = makeMockNode({ id: 'hgMenuNextUnlock', classes: ['hidden'] });
      const nextUnlockText = makeMockNode({ id: 'hgMenuNextUnlockText' });
      const btnFeast = makeMockNode({
        id: 'btnOpenHarvestFeast',
        dataset: { unlockFeature: 'events_and_social', unlockLevel: '3' },
        hasPill: true,
      });
      const btnNeighbors = makeMockNode({
        id: 'btnOpenNeighbors',
        dataset: { unlockFeature: 'events_and_social', unlockLevel: '3' },
        hasPill: true,
      });
      const btnSuitcase = makeMockNode({
        id: 'btnOpenSuitcase',
        dataset: { unlockFeature: 'events_and_social', unlockLevel: '3' },
        hasPill: true,
      });
      const btnBlockBlast = makeMockNode({
        dataset: { unlockFeature: 'derby_and_bonus', unlockLevel: '4' },
        hasPill: true,
      });
      const btnLayout = makeMockNode({
        id: 'btnMenuLayoutEdit',
        dataset: { unlockFeature: 'layout_and_photo', unlockLevel: '5' },
        hasPill: true,
      });
      const badgeFeast = makeMockNode({ id: 'badgeFeastCount' });
      const badgeNeighbor = makeMockNode({ id: 'badgeNeighborCount' });
      const badgeSuitcase = makeMockNode({ id: 'badgeSuitcaseCount' });

      const byId: Record<string, MockNode> = {
        '#hgMenuNextUnlock': nextUnlockBar,
        '#hgMenuNextUnlockText': nextUnlockText,
        '#btnOpenHarvestFeast': btnFeast,
        '#btnOpenNeighbors': btnNeighbors,
        '#btnOpenSuitcase': btnSuitcase,
        '#btnMenuLayoutEdit': btnLayout,
        '#badgeFeastCount': badgeFeast,
        '#badgeNeighborCount': badgeNeighbor,
        '#badgeSuitcaseCount': badgeSuitcase,
      };
      const tieredNodes = [btnFeast, btnNeighbors, btnSuitcase, btnBlockBlast, btnLayout];

      const fakeHud = {
        sim,
        minimapCollapsed: true,
        minimapHudVisible: false,
        root: {
          querySelector: (sel: string) => byId[sel] ?? null,
          querySelectorAll: (sel: string) => (sel === '[data-unlock-feature]' ? tieredNodes : []),
        },
      } as unknown as GameHUD;

      // Lv.1: preview marks active, Lv.3 badges suppressed, next-unlock strip visible
      headerSyncProgressiveHudVisibility(fakeHud);
      expect(nextUnlockBar.classList.contains('hidden')).toBe(false);
      expect(nextUnlockText.textContent).toContain('Cấp 3');
      expect(btnFeast.classList.contains('is-tier-preview')).toBe(true);
      expect(btnFeast.pill?.classList.contains('hidden')).toBe(false);
      expect(btnFeast.pill?.textContent).toBe('Cấp 3');
      expect(btnBlockBlast.classList.contains('is-tier-preview')).toBe(true);
      expect(btnBlockBlast.pill?.textContent).toBe('Cấp 4');
      expect(btnLayout.classList.contains('is-tier-preview')).toBe(true);
      expect(btnLayout.pill?.textContent).toBe('Cấp 5');
      expect(btnSuitcase.classList.contains('hidden')).toBe(false);
      expect(badgeFeast.classList.contains('hidden')).toBe(true);
      expect(badgeNeighbor.classList.contains('hidden')).toBe(true);
      expect(badgeSuitcase.classList.contains('hidden')).toBe(true);

      // Lv.5: every preview mark & next-unlock strip cleared
      sim.state.level = 5;
      headerSyncProgressiveHudVisibility(fakeHud);
      expect(nextUnlockBar.classList.contains('hidden')).toBe(true);
      for (const node of tieredNodes) {
        expect(node.classList.contains('is-tier-preview')).toBe(false);
        expect(node.dataset.unlockBadge).toBeUndefined();
        expect(node.pill?.classList.contains('hidden')).toBe(true);
      }
    });
  });
});
