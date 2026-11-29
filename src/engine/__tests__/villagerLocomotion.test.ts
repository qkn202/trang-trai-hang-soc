import { describe, expect, it } from 'vitest';
import { FARM_CROPS, FARM_GOODS, getCatalogItem } from '../../data/catalog';
import {
  EXTRA_HP_VILLAGER_GIFT_META,
  EXTRA_HP_VILLAGER_PROFILES,
  NEW_VILLAGER_SPRITE_KEYS,
} from '../../data/villagerSpritesMeta';
import { showsAfterStrip } from '../../hpvn/emoji';
import {
  ALL_ANIMATED_VILLAGER_IDS,
  ALL_VILLAGER_WALK_SPRITE_KEYS,
  CORE_VILLAGER_IDS,
  EXTRA_HP_VILLAGER_IDS,
  VILLAGER_ANIMATION_SETS,
  VILLAGER_WALK_FRAMES,
  createVillagerLocomotionPose,
  evaluateVillagerLocomotion,
  getVillagerAnimationSet,
  getVillagerBaseHeightPx,
  resolveVillagerLocomotionSprite,
} from '../villagerLocomotion';

async function loadNodeFsHelpers(): Promise<{
  existsSync: (p: string) => boolean;
  readFileSync: (p: string) => Uint8Array;
  readdirSync: (p: string) => string[];
  statSync: (p: string) => { size: number };
  join: (...parts: string[]) => string;
  cwd: () => string;
}> {
  const fsMod = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as {
    existsSync: (p: string) => boolean;
    readFileSync: (p: string) => Uint8Array;
    readdirSync: (p: string) => string[];
    statSync: (p: string) => { size: number };
  };
  const pathMod = (await import(/* @vite-ignore */ 'node:' + 'path')) as unknown as {
    join: (...parts: string[]) => string;
  };
  const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
  return {
    existsSync: fsMod.existsSync,
    readFileSync: fsMod.readFileSync,
    readdirSync: fsMod.readdirSync,
    statSync: fsMod.statSync,
    join: pathMod.join,
    cwd: () => proc.cwd(),
  };
}

describe('Main-Map Villager 4-Frame Smooth Locomotion & 4 New Canon HP Villagers', () => {
  it('ships all 44 new Plinth-Free WebP sprites on disk (<= 150 KB each, valid RIFF/WEBP, zero PNG/JPG)', async () => {
    const { existsSync, readFileSync, readdirSync, statSync, join, cwd } = await loadNodeFsHelpers();
    const spritesDir = join(cwd(), 'public', 'sprites');

    expect(ALL_ANIMATED_VILLAGER_IDS.length).toBe(10);
    expect(ALL_VILLAGER_WALK_SPRITE_KEYS.length).toBe(40);
    expect(NEW_VILLAGER_SPRITE_KEYS.length).toBe(44);
    expect(new Set(NEW_VILLAGER_SPRITE_KEYS).size).toBe(44);

    for (const key of NEW_VILLAGER_SPRITE_KEYS) {
      const filePath = join(spritesDir, `${key}.webp`);
      expect(existsSync(filePath), `Missing sprite file: ${filePath}`).toBe(true);
      const size = statSync(filePath).size;
      expect(size, `${key}.webp unexpectedly tiny`).toBeGreaterThan(500);
      expect(size, `${key}.webp exceeds 150 KB HPVN budget`).toBeLessThanOrEqual(150 * 1024);
      const buf = readFileSync(filePath);
      const riff = String.fromCharCode(buf[0], buf[1], buf[2], buf[3]);
      const webp = String.fromCharCode(buf[8], buf[9], buf[10], buf[11]);
      expect(riff).toBe('RIFF');
      expect(webp).toBe('WEBP');
    }

    // Legacy 6 core idle & walk sprites remain intact on disk
    for (const coreId of CORE_VILLAGER_IDS) {
      expect(existsSync(join(spritesDir, `villager_${coreId}_idle.webp`))).toBe(true);
      expect(existsSync(join(spritesDir, `villager_${coreId}_walk.webp`))).toBe(true);
    }

    // Strictly zero PNG/JPG/GIF files anywhere in public/sprites/
    const stray = readdirSync(spritesDir).filter((f) => /\.(png|jpe?g|gif)$/i.test(f));
    expect(stray).toEqual([]);
  });

  it('cycles smoothly through all 4 walk frames for all 10 villagers with 2 bounce beats per cycle', () => {
    const allPresent = () => true;

    for (const id of ALL_ANIMATED_VILLAGER_IDS) {
      const set = getVillagerAnimationSet(id);
      expect(set).toBeDefined();
      expect(VILLAGER_WALK_FRAMES[id]).toEqual(set!.walkFrames);
      expect(VILLAGER_WALK_FRAMES[id].length).toBe(4);

      const seenFrames = new Set<string>();
      const seenIndices = new Set<number>();

      // Sample across a full 2*PI stride cycle in 16 steps
      for (let step = 0; step < 16; step++) {
        const phase = (step / 16) * Math.PI * 2;
        const pose = resolveVillagerLocomotionSprite(
          id,
          set!.idleKey,
          set!.legacyWalkKey,
          true,
          phase,
          allPresent
        );
        expect(pose.usesFourFrameWalk).toBe(true);
        expect(pose.frameIndex).toBeGreaterThanOrEqual(0);
        expect(pose.frameIndex).toBeLessThanOrEqual(3);
        expect(pose.spriteKey).toBe(set!.walkFrames[pose.frameIndex]);
        expect(Number.isFinite(pose.bobOffsetPx)).toBe(true);
        expect(pose.bobOffsetPx).toBeGreaterThanOrEqual(0);
        expect(pose.scaleX).toBeGreaterThan(0.9);
        expect(pose.scaleX).toBeLessThan(1.1);
        expect(pose.scaleY).toBeGreaterThan(0.9);
        expect(pose.scaleY).toBeLessThan(1.1);
        expect(pose.shadowScale).toBeGreaterThanOrEqual(0.75);
        expect(pose.shadowScale).toBeLessThanOrEqual(1);

        seenFrames.add(pose.spriteKey);
        seenIndices.add(pose.frameIndex);
      }

      expect(seenFrames.size).toBe(4);
      expect(seenIndices.size).toBe(4);
    }

    // Contact frames (phase=0, phase=PI) have minimum bob; passing frames (PI/2, 3*PI/2) peak!
    const contactR = resolveVillagerLocomotionSprite('harry', 'villager_harry_idle', 'villager_harry_walk1', true, 0.0, allPresent);
    const passR = resolveVillagerLocomotionSprite('harry', 'villager_harry_idle', 'villager_harry_walk1', true, Math.PI * 0.5, allPresent);
    const contactL = resolveVillagerLocomotionSprite('harry', 'villager_harry_idle', 'villager_harry_walk1', true, Math.PI, allPresent);
    const passL = resolveVillagerLocomotionSprite('harry', 'villager_harry_idle', 'villager_harry_walk1', true, Math.PI * 1.5, allPresent);

    expect(contactR.spriteKey).toBe('villager_harry_walk1');
    expect(passR.spriteKey).toBe('villager_harry_walk2');
    expect(contactL.spriteKey).toBe('villager_harry_walk3');
    expect(passL.spriteKey).toBe('villager_harry_walk4');
    expect(passR.bobOffsetPx).toBeGreaterThan(contactR.bobOffsetPx + 1.5);
    expect(passL.bobOffsetPx).toBeGreaterThan(contactL.bobOffsetPx + 1.5);
    expect(contactL.stepIndex).toBe(1);
  });

  it('falls back safely to legacy walk/idle sprites when 4-frame keys are not yet loaded', () => {
    const legacyOnly = (key: string) => key === 'villager_molly_idle' || key === 'villager_molly_walk';

    const stepA = resolveVillagerLocomotionSprite('molly', 'villager_molly_idle', 'villager_molly_walk', true, 0.2, legacyOnly);
    const stepB = resolveVillagerLocomotionSprite('molly', 'villager_molly_idle', 'villager_molly_walk', true, 1.0, legacyOnly);
    expect(stepA.usesFourFrameWalk).toBe(false);
    expect(stepA.frameIndex).toBe(-1);
    expect(stepA.spriteKey).toBe('villager_molly_idle');
    expect(stepB.usesFourFrameWalk).toBe(false);
    expect(stepB.spriteKey).toBe('villager_molly_walk');

    // Only idle available -> safely stays on idle
    const idleOnly = (key: string) => key === 'villager_molly_idle';
    const onlyIdlePose = resolveVillagerLocomotionSprite('molly', 'villager_molly_idle', 'villager_molly_walk', true, 1.0, idleOnly);
    expect(onlyIdlePose.spriteKey).toBe('villager_molly_idle');
    expect(onlyIdlePose.usesFourFrameWalk).toBe(false);

    // Unknown villager id falls back cleanly without throwing
    const unknownPose = resolveVillagerLocomotionSprite('unknown_npc', 'custom_idle', 'custom_walk', true, 1.0, () => true);
    expect(unknownPose.spriteKey).toBe('custom_walk');
    expect(unknownPose.usesFourFrameWalk).toBe(false);
  });

  it('applies subtle idle breathing, greet cheer hop, reduced-motion freeze, and zero-GC in-place evaluation', () => {
    const out = createVillagerLocomotionPose();
    const idleA = evaluateVillagerLocomotion(
      'luna',
      'villager_luna_idle',
      'villager_luna_walk1',
      false,
      0.5,
      () => true,
      out,
      { idleTimeSec: 0.65 }
    );
    expect(idleA).toBe(out);
    expect(idleA.spriteKey).toBe('villager_luna_idle');
    expect(idleA.usesFourFrameWalk).toBe(false);
    expect(idleA.frameIndex).toBe(-1);
    expect(Math.abs(idleA.bobOffsetPx)).toBeGreaterThan(0.1);
    expect(idleA.scaleY).not.toBe(1);

    // Greet cheer hop lifts idle villager joyfully
    const greetPose = resolveVillagerLocomotionSprite(
      'dobby',
      'villager_dobby_idle',
      'villager_dobby_walk1',
      false,
      0,
      () => true,
      { idleTimeSec: 0.18, greetWave: 1 }
    );
    expect(greetPose.bobOffsetPx).toBeGreaterThan(2.5);

    // Reduced motion zeroes all motion & freezes on idle
    const rmPose = resolveVillagerLocomotionSprite(
      'neville',
      'villager_neville_idle',
      'villager_neville_walk1',
      true,
      3.7,
      () => true,
      { reducedMotion: true, greetWave: 1 }
    );
    expect(rmPose.spriteKey).toBe('villager_neville_idle');
    expect(rmPose.usesFourFrameWalk).toBe(false);
    expect(rmPose.bobOffsetPx).toBe(0);
    expect(rmPose.scaleX).toBe(1);
    expect(rmPose.scaleY).toBe(1);
    expect(rmPose.tiltRad).toBe(0);
    expect(rmPose.shadowScale).toBe(1);

    // Non-finite or negative walkPhase never yields NaN
    const nanPose = resolveVillagerLocomotionSprite('ron', 'villager_ron_idle', 'villager_ron_walk', true, Number.NaN, () => true);
    expect(Number.isFinite(nanPose.bobOffsetPx)).toBe(true);
    expect(nanPose.spriteKey).toBe('villager_ron_walk1');

    // Distinct canon heights (Hagrid tallest, Dobby petite)
    expect(getVillagerBaseHeightPx('hagrid')).toBe(62);
    expect(getVillagerBaseHeightPx('dobby')).toBe(42);
    expect(getVillagerBaseHeightPx('harry')).toBe(52);
    expect(Object.keys(VILLAGER_ANIMATION_SETS).length).toBe(10);
  });

  it('defines all 4 new Canon HP Villager profiles in Lý Lan Vietnamese with valid sprites, favorites & HPVN wording', () => {
    const newKeySet = new Set<string>(NEW_VILLAGER_SPRITE_KEYS);
    expect(EXTRA_HP_VILLAGER_PROFILES.length).toBe(4);
    expect(EXTRA_HP_VILLAGER_PROFILES.map((p) => p.id)).toEqual([...EXTRA_HP_VILLAGER_IDS]);

    for (const prof of EXTRA_HP_VILLAGER_PROFILES) {
      expect(newKeySet.has(prof.idleSprite)).toBe(true);
      expect(newKeySet.has(prof.walkSprite)).toBe(true);
      expect(prof.walkFrames.length).toBe(4);
      for (const wf of prof.walkFrames) {
        expect(newKeySet.has(wf)).toBe(true);
      }
      expect(showsAfterStrip(prof.moodBubble), `moodBubble ${prof.moodBubble} must render a real HPVN icon`).toBe(true);
      expect(prof.greetingsVi.length).toBe(2);
      expect(prof.favoriteItemIds.length).toBe(3);
      for (const itemId of prof.favoriteItemIds) {
        expect(getCatalogItem(itemId), `Invalid favoriteItemId ${itemId} for ${prof.id}`).toBeDefined();
      }

      const giftMeta = EXTRA_HP_VILLAGER_GIFT_META[prof.id];
      expect(giftMeta).toBeDefined();
      for (const gId of giftMeta.favoriteGifts) {
        expect(gId in FARM_CROPS || gId in FARM_GOODS, `Invalid favoriteGift ${gId} for ${prof.id}`).toBe(true);
      }
    }

    // Strictly verify HPVN canon Lý Lan wording across all exported villager copy
    const serialized = JSON.stringify({ EXTRA_HP_VILLAGER_PROFILES, EXTRA_HP_VILLAGER_GIFT_META });
    expect(serialized).not.toMatch(/Puffskein|[Tt]ất [Ll]en|Galleon|Vàng|Playfair|serif/);
    const dobbyProfile = EXTRA_HP_VILLAGER_PROFILES.find((p) => p.id === 'dobby')!;
    expect(dobbyProfile.titleVi.toLowerCase()).toContain('vớ');
    expect(dobbyProfile.greetingsVi.join(' ').toLowerCase()).toContain('vớ');
  });
});
