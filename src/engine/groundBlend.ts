/**
 * "De-plinth" pass.
 *
 * Buildings are drawn as cut-out isometric sprites: their bottom silhouette
 * ends in a hard cut where the artwork meets the grass, so at a glance every
 * structure looks like it is standing on a flat cut-out pedestal rather than
 * growing out of the ground.
 *
 * This pass softens that contact. For each structure sprite we find the
 * rows near the bottom that carry the silhouette, and fade the outermost
 * opaque pixels out with a short vertical gradient — so the last few pixels
 * of the base melt into the terrain instead of stopping dead.
 *
 * The effect is deliberately subtle: it removes the "sticker" read without
 * eating the artwork (a building must not look like it is dissolving).
 */

/** Structure sprites whose base should melt into the ground. */
const GROUND_BLEND_KEYS = new Set([
  // Magical Creature Sanctuaries, Owlery & Rural Scenery
  'niffler_den',
  'hippogriff_glade',
  'phoenix_perch',
  'dragon_lair',
  'hagrid_bowtruckle',
  'owlery_elf_hut',
  'butterbeer_cart',
  'halloween_arch',
  'snowy_pines',
  'creature_feeder_toy',
  'floo_fireplace_gate',
  'eeylops_owl_emporium',
  'thestral_grove',
  'unicorn_glade',
  'whomping_willow',
  // Canon Hang Sóc structures & 4-stage farm plots
  'burrow_house_canon',
  'arthur_ford_shed',
  'molly_apple_bakery',
  'burrow_owl_post',
  'burrow_self_knitting_loom',
  'burrow_cider_apiary',
  'burrow_windmill_canon',
  'burrow_reed_pond_mill',
  'burrow_apple_orchard',
  'burrow_chicken_coop',
  'burrow_puffskein_pasture',
  'burrow_greenhouse_canon',
  'hagrid_pumpkin_hut',
  'hogsmeade_stone_bridge',
  'burrow_honeydukes_canon',
  'burrow_broomsticks_canon',
  'hogsmeade_harvest_fountain',
  'burrow_feast_marquee',
  'burrow_pumpkin_gnomes',
  'burrow_flower_garden',
  'burrow_animal_pasture',
  // Unified farmland plots lie flat on the terrain, so their base melts into the field.
  'crop_plot_tilled',
  'crop_plot_sprouts',
  'crop_plot_stone_tilled',
  'crop_plot_stone_sprouts',
  'crop_plot_brick_tilled',
  'crop_plot_brick_sprouts',
  'crop_plot_herb_tilled',
  'crop_plot_herb_sprouts',
  // Everyday Hang Sóc modular fences & garden arch gate
  'burrow_oak_picket_fence',
  'burrow_boxwood_hedge_fence',
  'burrow_cobble_wall_fence',
  'burrow_flower_arch_gate',
  // Enchanted-forest & farmstead scenery: hard cut where it meets the grass, so it needs
  // the same contact softening as the buildings.
  'env_tree_oak',
  'env_tree_pine',
  'env_tree_magic',
  'env_tree_sakura',
  'env_tree_autumn_maple',
  'env_tree_weeping_willow',
  'env_tree_golden_birch',
  'env_tree_lemon_citrus',
  'env_bush_flowers',
  'env_bush_lavender_stone',
  'env_flower_patch',
  'env_mossy_rock',
  'env_pine_snow',
  'prop_construction_site',
  'prop_wooden_well',
  'prop_scarecrow_pumpkin',
  'prop_stone_bench_lantern',
  'prop_hay_cart_decor',
  'catalog_marble_bench',
  'catalog_floating_candles_post',
  'catalog_patronus_ward_lantern',
  // Mega Expansion Phase 1: 20 Fences + 20 Trees + 30 Farmland Plot Sprites
  'fence_white_picket',
  'fence_bamboo_zen',
  'fence_wrought_iron_victorian',
  'fence_split_rail_ranch',
  'fence_red_brick_pillar',
  'fence_rose_trellis',
  'fence_wisteria_vine',
  'fence_mushroom_log',
  'fence_driftwood_rope',
  'fence_cactus_adobe',
  'fence_crystal_rune',
  'fence_candy_wafer',
  'fence_slate_dry_stone',
  'fence_pumpkin_hay',
  'fence_sunflower_wattle',
  'fence_brass_steampunk',
  'fence_nordic_timber',
  'fence_pagoda_red_rail',
  'fence_topiary_spiral',
  'fence_stained_glass_garden',
  'env_tree_wisteria',
  'env_tree_jacaranda',
  'env_tree_flamboyant_red',
  'env_tree_cypress_tuscan',
  'env_tree_olive_ancient',
  'env_tree_palm_coconut',
  'env_tree_ginkgo_gold',
  'env_tree_bamboo_grove',
  'env_tree_peach_blossom',
  'env_tree_apricot_tet',
  'env_tree_baobab_savanna',
  'env_tree_redwood_giant',
  'env_tree_orange_grove',
  'env_tree_cherry_fruit',
  'env_tree_magnolia_cream',
  'env_tree_blue_spruce',
  'env_tree_bonsai_pine',
  'env_tree_crystal_starlight',
  'env_tree_candy_cotton',
  'env_tree_lantern_banyan',
  'crop_plot_bamboo_tilled',
  'crop_plot_bamboo_sprouts',
  'crop_plot_marble_tilled',
  'crop_plot_marble_sprouts',
  'crop_plot_white_picket_tilled',
  'crop_plot_white_picket_sprouts',
  'crop_plot_terracotta_tilled',
  'crop_plot_terracotta_sprouts',
  'crop_plot_moss_log_tilled',
  'crop_plot_moss_log_sprouts',
  'crop_plot_slate_blue_tilled',
  'crop_plot_slate_blue_sprouts',
  'crop_plot_brass_gear_tilled',
  'crop_plot_brass_gear_sprouts',
  'crop_plot_sakura_wood_tilled',
  'crop_plot_sakura_wood_sprouts',
  'crop_plot_wattle_tilled',
  'crop_plot_wattle_sprouts',
  'crop_plot_amethyst_tilled',
  'crop_plot_amethyst_sprouts',
  'crop_plot_sandstone_tilled',
  'crop_plot_sandstone_sprouts',
  'crop_plot_coral_shell_tilled',
  'crop_plot_coral_shell_sprouts',
  'crop_plot_copper_patina_tilled',
  'crop_plot_copper_patina_sprouts',
  'crop_plot_autumn_hay_tilled',
  'crop_plot_autumn_hay_sprouts',
  'crop_plot_crystal_ice_tilled',
  'crop_plot_crystal_ice_sprouts',
  // Mega Expansion Phase 2: 5 Remaining Farmland Plots (10) + 20 Architectural Houses (20)
  'crop_plot_red_lacquer_tilled',
  'crop_plot_red_lacquer_sprouts',
  'crop_plot_pebble_river_tilled',
  'crop_plot_pebble_river_sprouts',
  'crop_plot_candy_wafer_tilled',
  'crop_plot_candy_wafer_sprouts',
  'crop_plot_volcanic_tilled',
  'crop_plot_volcanic_sprouts',
  'crop_plot_clover_hedge_tilled',
  'crop_plot_clover_hedge_sprouts',
  'crop_plot_organic_meadow_tilled',
  'crop_plot_organic_meadow_sprouts',
  'crop_plot_rice_paddy_tilled',
  'crop_plot_rice_paddy_sprouts',
  'crop_plot_raised_lantern_tilled',
  'crop_plot_raised_lantern_sprouts',
  'crop_plot_storybook_fairy_tilled',
  'crop_plot_storybook_fairy_sprouts',
  'house_english_thatch',
  'house_half_timber_tudor',
  'house_japanese_machiya',
  'house_mediterranean_villa',
  'house_fairy_mushroom',
  'house_hobbit_hill',
  'house_alpine_chalet',
  'house_coastal_boathouse',
  'house_wizard_spire',
  'house_victorian_conservatory',
  'house_windmill_cottage',
  'house_gingerbread_bakery',
  'house_treehouse_oak',
  'house_adobe_pueblo',
  'house_nordic_red_cabin',
  'house_french_provence',
  'house_bamboo_stilt_viet',
  'house_pumpkin_harvest',
  'house_clockwork_workshop',
  'house_crystal_observatory',
  // V11 Hogwarts & Coastal Landmark Buildings (14 sprites)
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
]);

/**
 * Fraction of the sprite height (measured from the bottom) that the
 * dissolve occupies. Small enough to keep the artwork intact.
 */
const BLEND_DEPTH = 0.055;

/**
 * Fraction of the height that may be dissolved when the sprite carries a
 * baked-in grass plate (a wide green base patch). That plate is itself a
 * hard "pedestal" and needs a much deeper cut than an ordinary base.
 */
const PLINTH_DEPTH = 0.18;

/**
 * Sprites whose artwork ships with a baked-in grass or ice-slab pedestal.
 * Core 172 Hang Sóc sprites are Plinth-Free; a couple of Yule miniature dioramas
 * (`yule_mini_hogwarts_castle`, `yule_hogwarts_boathouse_ice`) carry an isometric
 * ice base that benefits from deeper edge melting (`PLINTH_DEPTH = 0.18`).
 */
const PLINTH_KEYS = new Set<string>([
  'yule_mini_hogwarts_castle',
  'yule_hogwarts_boathouse_ice',
]);

export function isPlinthSpriteKey(key: string): boolean {
  return PLINTH_KEYS.has(key);
}

export function shouldGroundBlend(key: string): boolean {
  return (
    GROUND_BLEND_KEYS.has(key) ||
    key.startsWith('yule_') ||
    key.startsWith('house_') ||
    key.startsWith('crop_plot_') ||
    key.startsWith('hp_') ||
    key.startsWith('fence_') ||
    key.startsWith('env_tree_')
  );
}

let sharedBlendReadCanvas: HTMLCanvasElement | null = null;
let sharedBlendReadCtx: CanvasRenderingContext2D | null = null;

function getSharedBlendReadCtx(w: number, h: number): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!sharedBlendReadCanvas) {
    sharedBlendReadCanvas = document.createElement('canvas');
    sharedBlendReadCtx = sharedBlendReadCanvas.getContext('2d', { willReadFrequently: true });
  }
  if (!sharedBlendReadCanvas || !sharedBlendReadCtx) return null;
  if (sharedBlendReadCanvas.width < w) sharedBlendReadCanvas.width = w;
  if (sharedBlendReadCanvas.height < h) sharedBlendReadCanvas.height = h;
  sharedBlendReadCtx.clearRect(0, 0, w, h);
  return sharedBlendReadCtx;
}

/**
 * Releases the temporary CPU readback scratch buffer after bulk sprite loading
 * so mobile/iOS WebKit recovers software canvas memory immediately.
 */
export function releaseGroundBlendScratch(): void {
  if (sharedBlendReadCanvas) {
    sharedBlendReadCanvas.width = 1;
    sharedBlendReadCanvas.height = 1;
  }
}

/**
 * Fades the bottom edge of a sprite image or already-tooned sprite canvas so it
 * blends into the terrain instead of sitting on a hard cut-out line.
 *
 * Uses a single shared `willReadFrequently` scratch canvas for pixel readback and
 * writes the final pixels onto a standard GPU-accelerated `<canvas>` so 60fps
 * `drawImage()` calls on iOS Safari / mobile browsers stay on the GPU fast path.
 */
export function applyGroundBlend(
  source: HTMLCanvasElement | HTMLImageElement,
  key: string
): HTMLCanvasElement | HTMLImageElement {
  const w =
    source instanceof HTMLCanvasElement
      ? source.width
      : source.naturalWidth || source.width;
  const h =
    source instanceof HTMLCanvasElement
      ? source.height
      : source.naturalHeight || source.height;
  if (!w || !h) return source;

  const readCtx = getSharedBlendReadCtx(w, h);
  if (!readCtx) return source;

  let data: ImageData;
  try {
    readCtx.drawImage(source, 0, 0, w, h);
    data = readCtx.getImageData(0, 0, w, h);
  } catch {
    return source; // tainted canvas — leave the artwork alone
  }
  const px = data.data;

  // Find the lowest row that still has any opaque pixel: that is the true
  // bottom of the silhouette, and where the "pedestal" cut happens.
  const alphaAt = (x: number, y: number) => px[(y * w + x) * 4 + 3];
  let lowest = -1;
  for (let y = h - 1; y >= 0; y--) {
    let any = false;
    for (let x = 0; x < w; x++) {
      if (alphaAt(x, y) > 8) {
        any = true;
        break;
      }
    }
    if (any) {
      lowest = y;
      break;
    }
  }
  if (lowest < 0) return source;

  const depth = PLINTH_KEYS.has(key)
    ? Math.max(6, Math.round(h * PLINTH_DEPTH))
    : Math.max(4, Math.round(h * BLEND_DEPTH));
  const top = Math.max(0, lowest - depth);

  for (let y = top; y <= lowest; y++) {
    // 0 at the top of the dissolve band, 1 at the very bottom.
    const t = (y - top) / Math.max(1, lowest - top);
    // Ease so most of the band stays solid and only the last slice fades.
    const fade = Math.max(0, Math.min(1, (t - 0.35) / 0.65));
    const mul = 1 - fade * fade;
    if (mul >= 1) continue;
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4 + 3;
      const a = px[i];
      if (a === 0) continue;
      px[i] = Math.round(a * mul);
    }
  }

  const outCanvas = document.createElement('canvas');
  outCanvas.width = w;
  outCanvas.height = h;
  const outCtx = outCanvas.getContext('2d');
  if (!outCtx) return source;

  try {
    outCtx.putImageData(data, 0, 0);
  } catch {
    return source;
  }
  return outCanvas;
}
