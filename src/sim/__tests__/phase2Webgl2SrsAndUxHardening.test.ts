import { describe, expect, it, vi } from 'vitest';
import { MagicalAudio } from '../../engine/audio';
import { shouldGroundBlend } from '../../engine/groundBlend';
import { dedupePreservedHotspots, ScreenHotspot } from '../../engine/renderer';
import {
  shouldLoadIndividualSpriteInWebGL2,
  SPRITE_KEYS,
  SpriteRegistry,
} from '../../engine/spriteLoader';
import { TERRAIN_STRIDE, WorldRenderSnapshotCollector } from '../../render/worldSnapshot';
import { CURATED_QUIZ_BANK } from '../../data/languageQuizBank';
import {
  createInitialLanguageQuizState,
  generateNextQuizChallenge,
  hasQuizTtsVoice,
  recordQuizAttempt,
  speakQuizText,
} from '../languageQuizEngine';
import { ParkSimulation } from '../simulation';
import { refreshFarmStatus } from '../../ui/accessibility';

import indexHtml from '../../../index.html?raw';
import mainSrc from '../../main.ts?raw';
import webgl2Src from '../../render/webgl2/webgl2WorldRenderer.ts?raw';
import rendererSrc from '../../engine/renderer.ts?raw';
import audioSrc from '../../engine/audio.ts?raw';
import languageQuizBankSrc from '../../data/languageQuizBank.ts?raw';
import seedQuizModalSrc from '../../ui/seedQuizModal.ts?raw';
import puzzleArcadeModalSrc from '../../ui/puzzleArcadeModal.ts?raw';
import match3ModalSrc from '../../ui/match3Modal.ts?raw';
import hudSrc from '../../ui/hud.ts?raw';
import hudHeaderSrc from '../../ui/hudHeaderAndDock.ts?raw';
import hudShellSrc from '../../ui/hudShell.ts?raw';
import bridgeSrc from '../../hpvn/bridge.ts?raw';

describe('Phase 2 Track 2A: WebGL2 Mobile Perf, PBR Revival, Visual Parity & Audio', () => {
  it('encodes volcanic terrain as dark basalt in WorldRenderSnapshotCollector (not green grass)', () => {
    const sim = new ParkSimulation(new MagicalAudio());
    const testX = 34;
    const testY = 34;
    sim.grid[testY][testX].terrain = 'volcanic';

    const collector = new WorldRenderSnapshotCollector();
    const cam = { x: 0, y: 0, zoom: 1, viewRot: 0 as const };
    collector.collect(
      sim,
      cam,
      1280,
      720,
      Date.now(),
      { resolve: () => undefined },
      100,
      12,
      { wx: 0, wy: 0, active: false },
      false
    );

    // Find the volcanic tile's RGB entry in terrainData (stride 8: [wx, wy, r, g, b, pathKind, elev, seed])
    let foundVolcanicBasalt = false;
    for (let i = 0; i < collector.terrainCount; i++) {
      const base = i * TERRAIN_STRIDE;
      const r = collector.terrainData[base + 2];
      const g = collector.terrainData[base + 3];
      const b = collector.terrainData[base + 4];
      if (r >= 0.25 && r <= 0.31 && g >= 0.21 && g <= 0.27 && b >= 0.20 && b <= 0.26) {
        foundVolcanicBasalt = true;
        break;
      }
    }
    expect(foundVolcanicBasalt).toBe(true);
  });

  it('includes all 14 actual V11 hp_* landmarks (in SPRITE_KEYS) and modular prefixes in shouldGroundBlend()', () => {
    const spriteKeySet = new Set<string>(SPRITE_KEYS);
    const v11Landmarks = [
      'hp_ollivanders_wand_shop',
      'hp_weasleys_wizard_wheezes',
      'hp_hogwarts_express_station',
      'hp_gringotts_vault_hall',
      'hp_potions_apothecary_tower',
      'hp_quidditch_pitch_pavilion',
      'hp_astronomy_observatory_tower',
      'hp_hogwarts_grand_castle',
      'hp_cornish_lighthouse',
      'hp_seaside_harbor_pier',
      'hp_lotus_koi_pavilion',
      'hp_mineral_mine_entrance',
      'hp_shipping_bin_stall',
      'hp_beach_tiki_smoothie_bar',
    ];
    for (const key of v11Landmarks) {
      expect(spriteKeySet.has(key), `${key} must exist in SPRITE_KEYS`).toBe(true);
      expect(shouldGroundBlend(key), `expected shouldGroundBlend('${key}') to be true`).toBe(true);
    }
    expect(shouldGroundBlend('fence_white_picket')).toBe(true);
    expect(shouldGroundBlend('env_tree_wisteria')).toBe(true);
    expect(shouldGroundBlend('m3_apple')).toBe(false);
    expect(shouldGroundBlend('ui_icon_star')).toBe(false);
  });

  it('keeps Canvas2D overlay sprites eager while deferring static baked-atlas buildings in WebGL2 mode', () => {
    const reg = new SpriteRegistry();
    expect(typeof reg.loadDeferredWorldSprites).toBe('function');
    expect(typeof reg.getDeferredWorldSpriteCount).toBe('function');
    expect(reg.getDeferredWorldSpriteCount()).toBe(0);

    const bakedAtlasKeys = new Set<string>([
      'staff_wizard',
      'ui_gift_box',
      'beast_unicorn',
      'beast_phoenix_walk1',
      'beast_dragon',
      'beast_vn_bac_ha_dog',
      'butterbeer_cart',
      'yule_roasted_chestnut_stand',
      'yule_vn_banh_mi_soymilk_cart',
      'yule_vn_grilled_corn_stall',
      'prop_sprinkler_magic',
      'prop_lightning_rod',
      'prop_lotus_lily_cluster',
      'prop_crab_pot_buoy',
      'prop_beach_seashell_cluster',
      'crop_plot_stone_tilled',
      'fence_white_picket',
      'burrow_chicken_coop',
      'burrow_pumpkin_gnomes',
      'hp_hogwarts_grand_castle',
      'hp_astronomy_observatory_tower',
      'house_windmill_cottage',
      'yule_mini_hogwarts_castle',
    ]);

    for (const requiredKey of [
      'staff_wizard',
      'ui_gift_box',
      'beast_unicorn',
      'beast_phoenix_walk1',
      'beast_dragon',
      'beast_vn_bac_ha_dog',
      'butterbeer_cart',
      'yule_roasted_chestnut_stand',
      'yule_vn_banh_mi_soymilk_cart',
      'yule_vn_grilled_corn_stall',
      'prop_sprinkler_magic',
      'prop_lightning_rod',
      'prop_lotus_lily_cluster',
      'prop_crab_pot_buoy',
      'prop_beach_seashell_cluster',
      'crop_plot_stone_tilled',
      'fence_white_picket',
      'burrow_chicken_coop',
      'burrow_pumpkin_gnomes',
    ]) {
      expect(
        shouldLoadIndividualSpriteInWebGL2(requiredKey, bakedAtlasKeys),
        `${requiredKey} must load eagerly for Canvas2D overlays`
      ).toBe(true);
    }

    for (const deferrableKey of [
      'hp_hogwarts_grand_castle',
      'hp_astronomy_observatory_tower',
      'house_windmill_cottage',
      'yule_mini_hogwarts_castle',
    ]) {
      expect(
        shouldLoadIndividualSpriteInWebGL2(deferrableKey, bakedAtlasKeys),
        `${deferrableKey} should be deferred when baked atlas is active`
      ).toBe(false);
    }

    expect(shouldLoadIndividualSpriteInWebGL2('unbaked_new_landmark', bakedAtlasKeys)).toBe(true);
  });

  it('keeps SpriteRegistry.get() pure (no Frame-1 stampede) and preserves failed deferred specs for retry', async () => {
    const reg = new SpriteRegistry();
    const streamSpy = vi.fn(async () => {
      // Simulate transient network failure (image not inserted into reg.images)
    });
    const priv = reg as unknown as {
      deferredWorldSpecMap: Map<string, { key: string; url: string }>;
      deferredWorldStreamFn: ((specs: Array<{ key: string; url: string }>) => Promise<void>) | null;
      bakedAtlasWorldKeys: Set<string>;
    };
    priv.bakedAtlasWorldKeys.add('hp_hogwarts_grand_castle');
    priv.deferredWorldSpecMap.set('hp_hogwarts_grand_castle', {
      key: 'hp_hogwarts_grand_castle',
      url: '/game/trang-trai-hang-soc/sprites/hp_hogwarts_grand_castle.webp',
    });
    priv.deferredWorldStreamFn = streamSpy;

    expect(reg.isKeyInBakedAtlas('hp_hogwarts_grand_castle')).toBe(true);
    expect(reg.getDeferredWorldSpriteCount()).toBe(1);

    // Pure lookups must NEVER trigger individual downloads (prevents Frame-1 WebGL2 stampede)
    expect(reg.get('hp_hogwarts_grand_castle')).toBeUndefined();
    expect(reg.getMip('hp_hogwarts_grand_castle', 120)).toBeUndefined();
    expect(streamSpy).not.toHaveBeenCalled();
    expect(reg.getDeferredWorldSpriteCount()).toBe(1);

    // Explicit fallback loadDeferredWorldSprites() streams once and re-retains failed specs for retry
    await reg.loadDeferredWorldSprites();
    expect(streamSpy).toHaveBeenCalledTimes(1);
    expect(reg.getDeferredWorldSpriteCount()).toBe(1);
  });

  it('guards WebGL2 mobile bloom, lazy PBR re-upload, GRID_SIZE-1, Path-A isStale, bakedAtlasLoading & hotspot aspect ratio', () => {
    expect(webgl2Src).toContain(
      'this.useHalfFloatFbo && profile.bloomEnabled && settings.bloomIntensity > 0.02'
    );
    expect(webgl2Src).toContain('requestedAuthoredMaterials');
    expect(webgl2Src).toContain('if (!this.uploadAuthoredMaterialForKey(key))');
    expect(webgl2Src).toContain('this.materialMaps.requestLoad(key)');
    expect(webgl2Src).toContain('Math.min(GRID_SIZE - 1');
    expect(webgl2Src).not.toContain('Math.min(71,');
    expect(webgl2Src).toContain('atlasLoadEpoch');
    expect(webgl2Src).toContain('this.bakedAtlasLoading && this.sprites.isKeyInBakedAtlas(key)');
    expect(webgl2Src).toContain('void this.tryPreloadKtx2AtlasBundle();');
    expect(webgl2Src).toContain('if (this.sprites.isToonEnabled())');
    expect(webgl2Src).toContain('if (!bakedAtlasUploaded && !isStale())');
    expect(webgl2Src).toContain('atlasHandle.height / atlasHandle.width');

    const pathAIdx = webgl2Src.indexOf('// Path A: Hardware-compressed KTX2');
    const pathBIdx = webgl2Src.indexOf('// Path B: Pre-composited WebP');
    const pathASlice = webgl2Src.slice(pathAIdx, pathBIdx);
    expect(pathASlice).toContain('if (isStale()) return;');

    // invalidateSpriteAtlas() must reset bakedAtlasLoading when bumping atlasLoadEpoch
    const invIdx = webgl2Src.indexOf('public invalidateSpriteAtlas(): void');
    const invSlice = webgl2Src.slice(invIdx, invIdx + 200);
    expect(invSlice).toContain('this.atlasLoadEpoch += 1;');
    expect(invSlice).toContain('this.bakedAtlasLoading = false;');
  });

  it('dedupes WebGL2+Canvas2D hotspots by (kind, id) while preserving visitor_gift & Canvas2D-only hotspots', () => {
    const hotspots: ScreenHotspot[] = [
      // Populated by WebGL2WorldRenderer.syncInteractiveHotspots
      { kind: 'zone_plaque', id: 'zone_2', sx: 100, sy: 100, radius: 24 },
      { kind: 'neighbor_help', id: 'b_10', sx: 200, sy: 200, radius: 24 },
      { kind: 'bubble', id: 'b_bakery', sx: 300, sy: 300, radius: 24 },
      { kind: 'home_lantern', id: 'lantern_1', sx: 400, sy: 400, radius: 24 },
    ];
    const existingCount = hotspots.length;

    // Appended by Canvas2D renderWorldUiOverlays: mix of duplicates + Canvas2D-only gameplay hotspots
    hotspots.push(
      { kind: 'zone_plaque', id: 'zone_2', sx: 100, sy: 100, radius: 24 }, // duplicate -> removed
      { kind: 'neighbor_help', id: 'b_10', sx: 200, sy: 200, radius: 24 }, // duplicate -> removed
      { kind: 'visitor_gift', id: 'daily_gift_basket', sx: 220, sy: 240, radius: 26 }, // Canvas2D-only -> KEPT
      { kind: 'bubble', id: 'b_bakery', sx: 300, sy: 300, radius: 24 }, // duplicate -> removed
      { kind: 'bubble', id: 'b_ripe_wheat_7', sx: 320, sy: 320, radius: 24 }, // ripe crop not in WebGL2 -> KEPT
      { kind: 'home_lantern', id: 'lantern_1', sx: 400, sy: 400, radius: 24 }, // duplicate -> removed
      { kind: 'roaming_pet', id: 'pet_1', sx: 450, sy: 450, radius: 24 } // Canvas2D-only -> KEPT
    );

    dedupePreservedHotspots(hotspots, existingCount);

    expect(hotspots.map((h) => `${h.kind}:${h.id}`)).toEqual([
      'zone_plaque:zone_2',
      'neighbor_help:b_10',
      'bubble:b_bakery',
      'home_lantern:lantern_1',
      'visitor_gift:daily_gift_basket',
      'bubble:b_ripe_wheat_7',
      'roaming_pet:pet_1',
    ]);

    expect(rendererSrc).toContain('dedupePreservedHotspots(this.hotspots, preservedHotspotCount);');
    const overlaysIdx = rendererSrc.indexOf('public renderWorldUiOverlays(');
    const overlaysSlice = rendererSrc.slice(overlaysIdx, overlaysIdx + 12500);
    expect(overlaysSlice).not.toContain('this.presentation.particlePool.tick(');
    expect(overlaysSlice).not.toContain('this.presentation.particlePool.render(');
  });

  it('gates WebGL2 init behind ensureWebGL2Renderer, binds toon-changed unconditionally & backs off/resets BGM retries', () => {
    expect(mainSrc).toContain('const ensureWebGL2Renderer =');
    expect(mainSrc).toContain('deferBakedAtlasKeys: true');
    expect(mainSrc).toContain('sprites.loadDeferredWorldSprites()');
    const toonEvtIdx = mainSrc.indexOf("window.addEventListener('hangsoc:toon-changed'");
    const ensureGpuIdx = mainSrc.indexOf('const ensureWebGL2Renderer =');
    expect(toonEvtIdx).toBeGreaterThan(-1);
    expect(toonEvtIdx).toBeLessThan(ensureGpuIdx);

    expect(audioSrc).toContain('bgmPlayBackoffUntil');
    const pauseIdx = audioSrc.indexOf('public pause(): void');
    const pauseSlice = audioSrc.slice(pauseIdx, pauseIdx + 700);
    expect(pauseSlice).toContain('this.setRainIntensity(0)');
    const resumeIdx = audioSrc.indexOf('public resume(): void');
    const resumeSlice = audioSrc.slice(resumeIdx, resumeIdx + 250);
    expect(resumeSlice).toContain('this.bgmPlayBackoffUntil = 0;');
  });
});

describe('Phase 2 Track 2B: Leitner 5-Box SRS & Web Speech TTS', () => {
  it('unblocks Leitner Box 3 and Box 4 due cards (not capped at box <= 2)', () => {
    const quiz = createInitialLanguageQuizState();
    const prof = quiz.profiles.en;
    const sample = CURATED_QUIZ_BANK.find((q) => q.lang === 'en' && q.tier === 'beginner');
    expect(sample).toBeDefined();
    const qId = sample!.id;

    prof.totalAnswered = 100;
    prof.recentIds = [];
    prof.srsBoxes = {
      [qId]: { box: 3, dueAtTurn: 95, lapses: 0 },
    };

    const ch3 = generateNextQuizChallenge(quiz, 10);
    expect(ch3.qId).toBe(qId);
    expect(ch3.isReview).toBe(true);
    expect(ch3.srsBox).toBe(3);

    prof.srsBoxes = {
      [qId]: { box: 4, dueAtTurn: 98, lapses: 0 },
    };
    const ch4 = generateNextQuizChallenge(quiz, 10);
    expect(ch4.qId).toBe(qId);
    expect(ch4.isReview).toBe(true);
    expect(ch4.srsBox).toBe(4);
  });

  it('supports prioritizeDueSrs 2-turn review mode while preserving endless anti-repeat default', () => {
    const quiz = createInitialLanguageQuizState();
    const prof = quiz.profiles.en;
    const sample = CURATED_QUIZ_BANK.find((q) => q.lang === 'en' && q.tier === 'beginner')!;
    const qId = sample.id;

    // Answered 3 turns ago (still in recentIds[0], outside last 2 turns)
    prof.totalAnswered = 10;
    prof.recentIds = [qId, 'other_a', 'other_b'];
    prof.srsBoxes = {
      [qId]: { box: 1, dueAtTurn: 9, lapses: 1 },
    };

    const defaultCh = generateNextQuizChallenge(quiz, 10);
    expect(defaultCh.qId).not.toBe(qId);

    const srsCh = generateNextQuizChallenge(quiz, 10, { prioritizeDueSrs: true });
    expect(srsCh.qId).toBe(qId);
    expect(srsCh.isReview).toBe(true);

    // Within last 2 turns -> never repeated back-to-back even in prioritizeDueSrs mode
    prof.recentIds = ['other_a', qId];
    const notBackToBack = generateNextQuizChallenge(quiz, 10, { prioritizeDueSrs: true });
    expect(notBackToBack.qId).not.toBe(qId);
  });

  it('decrements totalMastered when a Box-5 card lapses on a wrong answer', () => {
    const quiz = createInitialLanguageQuizState();
    const prof = quiz.profiles.en as typeof quiz.profiles.en & { totalMastered?: number };
    const ch = generateNextQuizChallenge(quiz, 10);

    prof.srsBoxes = { [ch.qId]: { box: 4, dueAtTurn: 0, lapses: 0 } };
    prof.totalMastered = 0;
    const winRes = recordQuizAttempt(quiz, ch, true, true, '2026-12-06');
    expect(winRes.newSrsBox).toBe(5);
    expect(prof.totalMastered).toBe(1);

    const lapseRes = recordQuizAttempt(quiz, ch, false, true, '2026-12-06');
    expect(lapseRes.newSrsBox).toBe(1);
    expect(prof.totalMastered).toBe(0);

    // Must not go negative on further lapses
    recordQuizAttempt(quiz, ch, false, true, '2026-12-06');
    expect(prof.totalMastered).toBe(0);
  });

  it('handles missing speechSynthesis safely and fixes "thelinen" typo in quiz bank', () => {
    expect(hasQuizTtsVoice('en')).toBe(false);
    expect(speakQuizText('Hello Hogwarts', 'en')).toBe(false);

    expect(languageQuizBankSrc).not.toContain('thelinen');
    expect(languageQuizBankSrc).toContain('the linen');

    expect(seedQuizModalSrc).toContain('speakOrRevealFallback');
    expect(seedQuizModalSrc).toContain("this.onToast('Thiết bị chưa hỗ trợ phát âm");
  });
});

describe('Phase 2 Track 2C: DOM/Observer, FTUE, Safe-Area & A11y Hardening', () => {
  it('dirty-checks refreshFarmStatus and renders emoji-free semantic table', () => {
    const sim = new ParkSimulation(new MagicalAudio());
    let writeCount = 0;
    let storedHtml = '';
    const fakeEl = {
      get innerHTML() {
        return storedHtml;
      },
      set innerHTML(val: string) {
        writeCount += 1;
        storedHtml = val;
      },
    };
    const prevDoc = (globalThis as Record<string, unknown>).document;
    (globalThis as Record<string, unknown>).document = {
      getElementById: vi.fn((id: string) => (id === 'a11y-farm-status' ? fakeEl : null)),
      hidden: false,
    };

    try {
      refreshFarmStatus(sim);
      expect(writeCount).toBe(1);
      expect(storedHtml).toContain('Trạng Thái Trang Trại Hang Sóc');
      expect(storedHtml).not.toContain('🌟');
      expect(storedHtml).not.toContain('⏳');

      // Calling again with unchanged state performs zero DOM writes
      refreshFarmStatus(sim);
      expect(writeCount).toBe(1);

      // Changing state triggers a fresh write
      sim.state.galleons += 500;
      refreshFarmStatus(sim);
      expect(writeCount).toBe(2);
    } finally {
      (globalThis as Record<string, unknown>).document = prevDoc;
    }
  });

  it('adds inline boot shell, gates House Cup intro during tutorial, and hardens showStop()', () => {
    expect(indexHtml).toContain('id="hangsoc-boot-shell"');
    expect(indexHtml).toContain('prefers-reduced-motion');

    expect(mainSrc).toContain("getElementById('hangsoc-boot-shell')?.remove()");
    expect(mainSrc).toContain('!sim.isTutorialActive()');
    expect(mainSrc).toContain('appHardStopped');
    expect(mainSrc).toContain('if (appHardStopped) return;');
    expect(mainSrc).toContain('if (appHardStopped || fullscreenBgTimer || document.hidden) return;');
    expect(mainSrc).toContain('!mainRafId && !appHardStopped');
    expect(mainSrc).toContain("setAttribute('role', 'alertdialog')");
    expect(mainSrc).toContain("setAttribute('aria-modal', 'true')");
  });

  it('pauses hidden timers, skips hidden quest tracker rebuilds (refreshing on open), fixes sickle aria-label & scopes nav observer', () => {
    expect(hudSrc).toContain("if (typeof document !== 'undefined' && document.hidden) return;");
    expect(hudHeaderSrc).toContain('Mở Sổ Cái & Quầy Gringotts');
    expect(hudHeaderSrc).toContain("if (panel?.classList.contains('hidden')) return;");
    expect(hudShellSrc).toContain('e.stopPropagation()');
    expect(hudShellSrc).toContain('if (isNowVisible) {\n        hud.refreshQuestTracker();');
    expect(bridgeSrc).toContain('isIgnoredNavTarget');
    expect(bridgeSrc).toContain('#a11y-farm-status');
  });

  it('never hijacks browser Cmd/Ctrl zoom shortcuts and supports Shift+0 across all 3 minigame modals', () => {
    expect(seedQuizModalSrc).toContain('if (ev.ctrlKey || ev.metaKey || ev.altKey) return;');
    expect(seedQuizModalSrc).toContain("(ev.key === '0' || ev.key === ')' || ev.code === 'Digit0') && ev.shiftKey");
    expect(match3ModalSrc).toContain('if (ev.ctrlKey || ev.metaKey || ev.altKey) return;');
    expect(match3ModalSrc).toContain("(ev.key === '0' || ev.key === ')' || ev.code === 'Digit0') && ev.shiftKey");
    expect(puzzleArcadeModalSrc).toContain('if (!e.ctrlKey && !e.metaKey && !e.altKey)');
    expect(puzzleArcadeModalSrc).toContain("(e.key === '0' || e.key === ')' || e.code === 'Digit0') && e.shiftKey");
  });

  it('restores tutorial focus-visible/44px touch targets, styles all 16 dialogs (transitions + oak/HC/FC) & eliminates raw safe-area leaks', async () => {
    const fsMod = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as {
      readFileSync: (p: string, enc: string) => string;
      readdirSync: (p: string) => string[];
    };
    const pathMod = (await import(/* @vite-ignore */ 'node:' + 'path')) as unknown as {
      resolve: (...parts: string[]) => string;
      join: (...parts: string[]) => string;
    };
    const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
    const stylesDir = pathMod.resolve(proc.cwd(), 'src/styles');
    const polishCss = fsMod.readFileSync(
      pathMod.join(stylesDir, 'hpvnPolishAndDialogs.css'),
      'utf8'
    );
    expect(polishCss.length).toBeGreaterThan(1000);
    expect(polishCss).not.toContain('outline: none');
    expect(polishCss).toContain('#tutorialCoachCard [data-tutorial-focus]:focus-visible');
    expect(polishCss).toContain('#tutorialCoachCard .tutorial-primary-cta');
    expect(polishCss).toContain('min-block-size: 44px;');
    for (const dlgId of [
      '#dailyProphetDialog',
      '#hogwartsExpressDialog',
      '#dobbyHelperDialog',
      '#riverFishingDialog',
    ]) {
      const count = polishCss.split(dlgId).length - 1;
      expect(count, `${dlgId} should appear across all modal transition & oak/HC/FC rules`).toBeGreaterThanOrEqual(14);
    }

    // Zero raw env(safe-area-inset-*) outside :root --host-inset-* token definitions across ALL src/styles/*.css
    const cssFiles = fsMod.readdirSync(stylesDir).filter((f) => f.endsWith('.css'));
    expect(cssFiles.length).toBeGreaterThan(8);
    const rawLeaks: string[] = [];
    for (const file of cssFiles) {
      const content = fsMod.readFileSync(pathMod.join(stylesDir, file), 'utf8');
      const lines = content.split(/\r?\n/);
      lines.forEach((line, idx) => {
        if (
          line.includes('env(safe-area-inset-') &&
          !/^\s*--host-inset-(top|right|bottom|left)\s*:/.test(line)
        ) {
          rawLeaks.push(`${file}:${idx + 1}: ${line.trim()}`);
        }
      });
    }
    expect(rawLeaks).toEqual([]);
  });
});
