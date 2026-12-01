import { describe, expect, it } from 'vitest';
import {
  LAZY_UPGRADE_SPRITE_KEYS,
  SOIL_TIER_SPRITE_KEYS,
  SPRITE_KEYS,
  TOOL_TIER_SPRITE_KEYS,
  UPGRADE_TIER_BUILDING_KEYS,
  resolveBuildingUpgradeSpriteKey,
  resolveFarmlandSoilSpriteKey,
  resolveHarvestMoonToolSpriteKey,
  resolveLazySpriteFallbackKey,
} from '../spriteLoader';
import { shouldGroundBlend } from '../groundBlend';
import { getCatalogCardImageSrc } from '../../ui/hudShared';
import { CATALOG } from '../../data/catalog';

describe('Harry Potter multi-tier upgrade sprites & lazy resolver', () => {
  it('registers 34 upgradeable buildings x 4 tiers + 4 soils + 28 tool tiers = 168 lazy keys without bloating eager startup', () => {
    expect(UPGRADE_TIER_BUILDING_KEYS).toHaveLength(34);
    expect(SOIL_TIER_SPRITE_KEYS).toHaveLength(4);
    expect(TOOL_TIER_SPRITE_KEYS).toHaveLength(28);
    expect(LAZY_UPGRADE_SPRITE_KEYS).toHaveLength(168);

    const eagerSet = new Set<string>(SPRITE_KEYS);
    for (const lazyKey of LAZY_UPGRADE_SPRITE_KEYS) {
      expect(eagerSet.has(lazyKey)).toBe(false);
    }

    // Every upgradeable building base key must already exist in eager SPRITE_KEYS
    for (const baseKey of UPGRADE_TIER_BUILDING_KEYS) {
      expect(eagerSet.has(baseKey)).toBe(true);
    }
  });

  it('resolves building upgrade sprite keys per star level 1..5', () => {
    expect(resolveBuildingUpgradeSpriteKey('burrow_house_canon', 1)).toBe('burrow_house_canon');
    expect(resolveBuildingUpgradeSpriteKey('burrow_house_canon', 2)).toBe('burrow_house_canon_s2');
    expect(resolveBuildingUpgradeSpriteKey('burrow_house_canon', 3)).toBe('burrow_house_canon_s3');
    expect(resolveBuildingUpgradeSpriteKey('burrow_house_canon', 4)).toBe('burrow_house_canon_s4');
    expect(resolveBuildingUpgradeSpriteKey('burrow_house_canon', 5)).toBe('burrow_house_canon_s5');
    expect(resolveBuildingUpgradeSpriteKey('burrow_house_canon', 99)).toBe('burrow_house_canon_s5');
    expect(resolveBuildingUpgradeSpriteKey('burrow_house_canon', 0)).toBe('burrow_house_canon');
    expect(resolveBuildingUpgradeSpriteKey('non_upgradeable_prop', 5)).toBe('non_upgradeable_prop');
    expect(resolveBuildingUpgradeSpriteKey(undefined, 4)).toBeUndefined();
  });

  it('resolves farmland soil tiers 1..5 and sprouting plots cleanly', () => {
    expect(resolveFarmlandSoilSpriteKey(1, false)).toBe('crop_plot_tilled');
    expect(resolveFarmlandSoilSpriteKey(2, false)).toBe('crop_plot_tier_2');
    expect(resolveFarmlandSoilSpriteKey(3, false)).toBe('crop_plot_tier_3');
    expect(resolveFarmlandSoilSpriteKey(4, false)).toBe('crop_plot_tier_4');
    expect(resolveFarmlandSoilSpriteKey(5, false)).toBe('crop_plot_tier_5');
    expect(resolveFarmlandSoilSpriteKey(9, false)).toBe('crop_plot_tier_5');
    expect(resolveFarmlandSoilSpriteKey(5, true)).toBe('crop_plot_sprouts');
  });

  it('resolves all 4 Harvest Moon HP tools across 7 tiers (0..6)', () => {
    expect(resolveHarvestMoonToolSpriteKey('watering_can', 0)).toBe('ui_tool_watering_can_t0');
    expect(resolveHarvestMoonToolSpriteKey('sickle', 5)).toBe('ui_tool_sickle_t5');
    expect(resolveHarvestMoonToolSpriteKey('hoe', 6)).toBe('ui_tool_hoe_t6');
    expect(resolveHarvestMoonToolSpriteKey('fishing_rod', 99)).toBe('ui_tool_fishing_rod_t6');
    expect(resolveHarvestMoonToolSpriteKey('fishing_rod', -2)).toBe('ui_tool_fishing_rod_t0');
  });

  it('provides progressive instant fallbacks for unloaded lazy keys', () => {
    expect(resolveLazySpriteFallbackKey('burrow_house_canon_s5')).toBe('burrow_house_canon_s4');
    expect(resolveLazySpriteFallbackKey('burrow_house_canon_s2')).toBe('burrow_house_canon');
    expect(resolveLazySpriteFallbackKey('crop_plot_tier_5')).toBe('crop_plot_tilled');
    expect(resolveLazySpriteFallbackKey('crop_plot_tier_2')).toBe('crop_plot_tilled');
    expect(resolveLazySpriteFallbackKey('ui_tool_watering_can_t6')).toBe('ui_icon_watering_can');
    expect(resolveLazySpriteFallbackKey('ui_tool_sickle_t5')).toBe('ui_icon_golden_sickle');
    expect(resolveLazySpriteFallbackKey('ui_tool_hoe_t6')).toBe('ui_icon_mineral_ore');
    expect(resolveLazySpriteFallbackKey('ui_tool_fishing_rod_t6')).toBe('ui_icon_seafood_lobster');
    expect(resolveLazySpriteFallbackKey('burrow_house_canon')).toBeUndefined();
  });

  it('applies plinth-free ground blending to upgraded HP buildings/soil while sparing UI/tool icons', () => {
    expect(shouldGroundBlend('burrow_house_canon_s5')).toBe(true);
    expect(shouldGroundBlend('hp_gringotts_vault_hall_s4')).toBe(true);
    expect(shouldGroundBlend('hp_beach_tiki_smoothie_bar_s3')).toBe(true);
    expect(shouldGroundBlend('crop_plot_tier_5')).toBe(true);
    expect(shouldGroundBlend('ui_tool_watering_can_t6')).toBe(false);
    expect(shouldGroundBlend('m3_farm_pumpkin')).toBe(false);
  });

  it('surfaces tier-specific WebP thumbnails in Inspector via getCatalogCardImageSrc', () => {
    const burrow = CATALOG.find((c) => c.spriteKey === 'burrow_house_canon');
    expect(burrow).toBeDefined();
    expect(getCatalogCardImageSrc(burrow!, 1)).toContain('/sprites/burrow_house_canon.webp');
    expect(getCatalogCardImageSrc(burrow!, 4)).toContain('/sprites/burrow_house_canon_s4.webp');

    const farmland = CATALOG.find((c) => c.id === 'farmland_plot');
    expect(farmland).toBeDefined();
    expect(getCatalogCardImageSrc(farmland!, 1, 5)).toContain('/sprites/crop_plot_tier_5.webp');
  });
});
