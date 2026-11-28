import { describe, expect, it } from 'vitest';
import { PASTURE_ANIMALS } from '../../data/catalog';
import { SPRITE_KEYS } from '../spriteLoader';
import {
  ALL_BEAST_WALK_SPRITE_KEYS,
  BEAST_ANIMATION_SETS,
  createBeastLocomotionPose,
  evaluateBeastLocomotion,
  evaluateMovingBeastPose,
  getBeastAnimationSet,
  resolveEscapedSpeciesBaseKey,
  resolveSanctuaryBeastBaseKey,
} from '../beastLocomotion';

async function loadNodeFsHelpers(): Promise<{
  existsSync: (p: string) => boolean;
  statSync: (p: string) => { size: number };
  join: (...parts: string[]) => string;
  cwd: () => string;
}> {
  const fsMod = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as {
    existsSync: (p: string) => boolean;
    statSync: (p: string) => { size: number };
  };
  const pathMod = (await import(/* @vite-ignore */ 'node:' + 'path')) as unknown as {
    join: (...parts: string[]) => string;
  };
  const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
  return {
    existsSync: fsMod.existsSync,
    statSync: fsMod.statSync,
    join: pathMod.join,
    cwd: () => proc.cwd(),
  };
}

describe('Lifelike 4-Frame Beast Walking Animation System (17 Zoo & Pasture Species)', () => {
  it('registers all 68 new walk-cycle sprites (17 species x 4 frames) in SPRITE_KEYS and ships valid <=150KB WebP files on disk', async () => {
    const { existsSync, statSync, join, cwd } = await loadNodeFsHelpers();
    const spritesDir = join(cwd(), 'public', 'sprites');
    const keySet = new Set<string>(SPRITE_KEYS);
    const speciesList = Object.values(BEAST_ANIMATION_SETS);
    expect(speciesList.length).toBe(17);
    expect(ALL_BEAST_WALK_SPRITE_KEYS.length).toBe(68);

    for (const set of speciesList) {
      expect(keySet.has(set.idleKey)).toBe(true);
      expect(keySet.has(set.actionKey)).toBe(true);
      expect(set.walkFrames.length).toBe(4);
      for (const wf of set.walkFrames) {
        expect(keySet.has(wf)).toBe(true);
        const filePath = join(spritesDir, `${wf}.webp`);
        expect(existsSync(filePath)).toBe(true);
        const size = statSync(filePath).size;
        expect(size).toBeGreaterThan(500);
        expect(size).toBeLessThanOrEqual(150 * 1024);
      }
    }

    // All 15 pasture animals expose their 4 walkFrames cleanly
    for (const animal of Object.values(PASTURE_ANIMALS)) {
      expect(animal.walkFrames?.length).toBe(4);
      const set = getBeastAnimationSet(animal.spritePair[0]);
      expect(set).toBeDefined();
      expect(animal.walkFrames).toEqual(set!.walkFrames);
    }

    // All sanctuary habitats resolve cleanly
    for (const habId of [
      'niffler_den',
      'hippogriff_glade',
      'thestral_grove',
      'unicorn_glade',
      'phoenix_perch',
      'dragon_lair',
    ]) {
      const baseKey = resolveSanctuaryBeastBaseKey(habId);
      expect(baseKey).not.toBeNull();
      expect(getBeastAnimationSet(baseKey!)).toBeDefined();
    }
    expect(resolveSanctuaryBeastBaseKey('hagrid_bowtruckle')).toBeNull();
  });

  it('cycles smoothly through all 4 walk frames while moving and plants feet cleanly during graze/action pause', () => {
    const out = createBeastLocomotionPose();
    for (const set of Object.values(BEAST_ANIMATION_SETS)) {
      const seenWalkFrames = new Set<string>();
      let sawWalk = false;
      let sawPause = false;
      let sawAction = false;

      // Sample across 2 full segments at 100ms resolution
      const totalMs = Math.ceil(set.segmentSec * 2200);
      for (let t = 0; t <= totalMs; t += 100) {
        evaluateBeastLocomotion(set.baseKey, t, 42.7, 36, 16, false, false, out);
        expect(Number.isFinite(out.offsetX)).toBe(true);
        expect(Number.isFinite(out.offsetY)).toBe(true);
        expect(Number.isFinite(out.liftY)).toBe(true);
        expect(Number.isFinite(out.rotRad)).toBe(true);
        expect(out.scaleX).toBeGreaterThan(0.85);
        expect(out.scaleY).toBeGreaterThan(0.85);

        if (out.isWalking) {
          sawWalk = true;
          if (set.walkFrames.includes(out.spriteKey)) {
            seenWalkFrames.add(out.spriteKey);
          }
        } else {
          sawPause = true;
          if (out.spriteKey === set.actionKey) {
            sawAction = true;
          }
        }
      }

      expect(sawWalk).toBe(true);
      expect(sawPause).toBe(true);
      expect(sawAction).toBe(true);
      expect(seenWalkFrames.size).toBe(4);
    }
  });

  it('keeps left-facing legacy idle/action sprites aligned with right-facing walk sprites so beasts never moonwalk', () => {
    const out = createBeastLocomotionPose();
    // Bac Ha dog idle & wag face LEFT natively, walk1..4 face RIGHT natively
    const dogSet = BEAST_ANIMATION_SETS.beast_vn_bac_ha_dog;
    expect(dogSet.idleFacingLeft).toBe(true);
    expect(dogSet.walkFacingLeft).toBe(false);

    // Moving right (`wantsLeft = false`) -> walk sprite does NOT flip, idle sprite DOES flip
    evaluateMovingBeastPose('beast_vn_bac_ha_dog', 1.2, true, false, false, out);
    expect(out.spriteKey).toBe('beast_vn_bac_ha_dog_walk1');
    expect(out.flipX).toBe(false);

    evaluateMovingBeastPose('beast_vn_bac_ha_dog', 0, false, false, false, out);
    expect(out.spriteKey).toBe('beast_vn_bac_ha_dog');
    expect(out.flipX).toBe(true);

    // Moving left (`wantsLeft = true`) -> walk sprite flips, idle sprite does NOT flip
    evaluateMovingBeastPose('beast_vn_bac_ha_dog', 2.4, true, true, false, out);
    expect(out.flipX).toBe(true);

    evaluateMovingBeastPose('beast_vn_bac_ha_dog', 0, false, true, false, out);
    expect(out.flipX).toBe(false);
  });

  it('handles night doze, reduced motion, and escaped species locomotion safely', () => {
    const out = createBeastLocomotionPose();
    evaluateBeastLocomotion('beast_cow', 12000, 11, 30, 12, true, false, out);
    expect(out.isWalking).toBe(false);
    expect(out.spriteKey).toBe('beast_cow');
    expect(out.liftY).toBe(0);

    evaluateBeastLocomotion('beast_hippogriff', 12000, 11, 30, 12, false, true, out);
    expect(out.isWalking).toBe(false);
    expect(out.rotRad).toBe(0);

    for (const sp of ['dragon', 'hippogriff', 'unicorn', 'thestral', 'phoenix', 'niffler']) {
      const base = resolveEscapedSpeciesBaseKey(sp);
      evaluateMovingBeastPose(base, 3.6, true, false, false, out);
      expect(out.spriteKey).toMatch(/_walk[1-4]$/);
    }
  });
});
