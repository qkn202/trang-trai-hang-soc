import { DEFAULT_TOON, isGlossyUntoonedSprite, shouldOutline, toonSprite } from './toon';
import { applyGroundBlend, releaseGroundBlendScratch, shouldGroundBlend } from './groundBlend';
import {
  appendAssetVersion,
  decodeHitmasksBinary,
  getRuntimeAtlasBuildHash,
  type OfflineAtlasManifest,
} from '../render/assets/atlasLoader';
import { getDevicePerfProfile } from './deviceProfile';

const MAX_CONNECTED_FARMLAND_CACHE = 96;

function resolveSpriteAssetBaseUrl(): string {
  const envBase =
    typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL;
  if (envBase && envBase !== '/') {
    return envBase.endsWith('/') ? envBase : `${envBase}/`;
  }
  return '/game/trang-trai-hang-soc/';
}

const SPRITE_ASSET_BASE = resolveSpriteAssetBaseUrl();

function shrinkCanvasBacking(src: unknown): void {
  if (typeof HTMLCanvasElement !== 'undefined' && src instanceof HTMLCanvasElement) {
    src.width = 1;
    src.height = 1;
  }
}

async function yieldToMainThread(): Promise<void> {
  const g = globalThis as unknown as {
    scheduler?: { yield?: () => Promise<void> };
  };
  if (g.scheduler && typeof g.scheduler.yield === 'function') {
    await g.scheduler.yield();
    return;
  }
  await new Promise<void>((resolve) => setTimeout(resolve, 0));
}

export const SPRITE_KEYS = [
  // Magical Creature Sanctuaries, Rural Lake, Owlery & Scenery (15)
  'niffler_den',
  'hippogriff_glade',
  'phoenix_perch',
  'dragon_lair',
  'black_lake_boats',
  'hagrid_bowtruckle',
  'owlery_elf_hut',
  'butterbeer_cart',
  'whomping_willow',
  'halloween_arch',
  'snowy_pines',
  'creature_feeder_toy',
  'floo_fireplace_gate',
  'eeylops_owl_emporium',
  'thestral_grove',
  'unicorn_glade',
  // Roaming Magical Beasts & Lake Boat (7)
  'beast_niffler',
  'beast_hippogriff',
  'beast_phoenix',
  'beast_dragon',
  'beast_unicorn',
  'beast_thestral',
  'vehicle_lake_boat',
  // Portrait Sprite for Sảnh Caro Opponent (1)
  'staff_wizard',
  // Puzzle Arcade & Match-3 Shared Pieces/Boosters (18)
  'm3_gem_ruby',
  'm3_gem_sapphire',
  'm3_gem_emerald',
  'm3_gem_topaz',
  'm3_gem_amethyst',
  'm3_gem_candy_pink',
  'm3_sp_rocket_h',
  'm3_sp_bomb',
  'm3_sp_snitch',
  'm3_piece_scroll',
  'm3_icon_star',
  'm3_icon_heart',
  'm3_obs_box_1',
  'm3_obs_box_2',
  'm3_obs_ice',
  'm3_boost_hammer',
  'm3_boost_cannon',
  'm3_boost_shuffle',
  // Sunlit Enchanted Forest Scenery Props (7)
  'env_tree_oak',
  'env_tree_pine',
  'env_pine_snow',
  'env_tree_magic',
  'env_bush_flowers',
  'env_mossy_rock',
  'env_flower_patch',
  // Beast Action Poses (6)
  'beast_niffler_play',
  'beast_hippogriff_bow',
  'beast_phoenix_soar',
  'beast_dragon_roar',
  'beast_unicorn_prance',
  'beast_thestral_wings',
  // 3D Illustrated HUD & Build Dock Icons (9)
  'ui_icon_jigsaw',
  'ui_icon_accio',
  'ui_icon_suitcase',
  'ui_icon_path',
  'ui_icon_terrain',
  'ui_icon_shop',
  'ui_icon_creature',
  'ui_icon_decor',
  'ui_icon_staff',
  // Canon Trang Trại Hang Sóc & Hogsmeade Playrix Township 2.5D Core (22)
  'burrow_house_canon',
  'arthur_ford_shed',
  'molly_apple_bakery',
  'burrow_owl_post',
  'burrow_pumpkin_gnomes',
  'burrow_reed_pond_mill',
  'burrow_apple_orchard',
  'burrow_greenhouse_canon',
  'burrow_honeydukes_canon',
  'burrow_broomsticks_canon',
  'burrow_feast_marquee',
  'staff_molly_weasley',
  'staff_arthur_weasley',
  'guest_ron_gnome',
  'staff_hagrid_farm',
  'ui_icon_pie_ready',
  'ui_icon_owl_orders',
  'ui_icon_seed_sack',
  'ui_icon_hammer_wand',
  'ui_icon_world_map',
  'ui_icon_sweater_ready',
  'ui_icon_watering_can',
  // Full Canon Farmstead Expansion: Workshops, Pastures, Unified Farmland Plot & Attic Match-3 (29 -> 115 Total!)
  'burrow_self_knitting_loom',
  'burrow_cider_apiary',
  'burrow_windmill_canon',
  'hagrid_pumpkin_hut',
  'burrow_chicken_coop',
  'burrow_puffskein_pasture',
  'hogsmeade_stone_bridge',
  'hogsmeade_harvest_fountain',
  'crop_plot_tilled',
  'crop_plot_sprouts',
  'ui_icon_golden_sickle',
  'ui_icon_cider',
  'ui_icon_honey_jar',
  'ui_icon_flour_sack',
  'ui_icon_butterbeer',
  'ui_icon_frog_choc',
  'ui_icon_herb_elixir',
  'ui_icon_mushroom_soup',
  'ui_icon_egg_basket',
  'ui_icon_muggle_plug',
  'm3_farm_strawberry',
  'm3_farm_pumpkin',
  'm3_farm_blueberry',
  'm3_farm_pear',
  'm3_farm_plum',
  'm3_farm_honey',
  'm3_farm_pinwheel',
  'm3_farm_crate',
  'm3_farm_jam_bomb',
  // Flower Gardens, Flower Seeds & Connectable Animal Pastures Expansion (16 -> 131 Total!)
  'burrow_flower_garden',
  'burrow_animal_pasture',
  'beast_hen',
  'beast_hen_peck',
  'beast_sheep',
  'beast_sheep_graze',
  'beast_cow',
  'beast_cow_graze',
  'beast_puffskein',
  'beast_puffskein_bounce',
  'ui_icon_flower_seeds',
  'ui_icon_rose_bouquet',
  'ui_icon_tulip_bluebell',
  'ui_icon_magic_blossom',
  'ui_icon_pasture_bell',
  'ui_icon_milk_wool',
  // Molly Weasley 2.5D Tutorial Coach Portraits (3 -> 134 Total!)
  'npc_molly_welcome',
  'npc_molly_guide',
  'npc_molly_cheer',
  // Bespoke 2.5D Painted Harvest Crop, Fruit & Flower Bushes (22 -> 156 Total!)
  'ui_icon_crop_ottery_wheat',
  'ui_icon_crop_honey_carrot',
  'ui_icon_crop_garden_pumpkin',
  'ui_icon_crop_golden_corn',
  'ui_icon_crop_crisp_cabbage',
  'ui_icon_crop_burrow_potato',
  'ui_icon_crop_ruby_strawberry',
  'ui_icon_crop_burrow_apple',
  'ui_icon_crop_ruby_tomato',
  'ui_icon_crop_dew_blueberry',
  'ui_icon_crop_baby_mandrake',
  'ui_icon_crop_glow_mushroom',
  'ui_icon_crop_meadow_daisy',
  'ui_icon_crop_english_rose',
  'ui_icon_crop_golden_daffodil',
  'ui_icon_crop_rainbow_tulip',
  'ui_icon_crop_dried_lavender',
  'ui_icon_crop_hedge_sunflower',
  'ui_icon_crop_forest_bluebell',
  'ui_icon_crop_blush_peony',
  'ui_icon_crop_moonlight_flower',
  'ui_icon_crop_phoenix_fireflower',
  // Kinetic Mill Rotors, 2.5D Construction & Ribbon Unveiling Props (4 -> 160 Total!)
  'prop_windmill_sails',
  'prop_waterwheel_rotor',
  'prop_construction_site',
  'prop_ribbon_unveil',
  // Walking Weasley Family & Hogsmeade Villagers 2-Pose + 4-Frame Smooth Walk Cycles + 4 New HP Villagers
  'villager_molly_idle',
  'villager_molly_walk',
  'villager_molly_walk1',
  'villager_molly_walk2',
  'villager_molly_walk3',
  'villager_molly_walk4',
  'villager_arthur_idle',
  'villager_arthur_walk',
  'villager_arthur_walk1',
  'villager_arthur_walk2',
  'villager_arthur_walk3',
  'villager_arthur_walk4',
  'villager_ron_idle',
  'villager_ron_walk',
  'villager_ron_walk1',
  'villager_ron_walk2',
  'villager_ron_walk3',
  'villager_ron_walk4',
  'villager_ginny_idle',
  'villager_ginny_walk',
  'villager_ginny_walk1',
  'villager_ginny_walk2',
  'villager_ginny_walk3',
  'villager_ginny_walk4',
  'villager_hagrid_idle',
  'villager_hagrid_walk',
  'villager_hagrid_walk1',
  'villager_hagrid_walk2',
  'villager_hagrid_walk3',
  'villager_hagrid_walk4',
  'villager_hermione_idle',
  'villager_hermione_walk',
  'villager_hermione_walk1',
  'villager_hermione_walk2',
  'villager_hermione_walk3',
  'villager_hermione_walk4',
  'villager_harry_idle',
  'villager_harry_walk1',
  'villager_harry_walk2',
  'villager_harry_walk3',
  'villager_harry_walk4',
  'villager_luna_idle',
  'villager_luna_walk1',
  'villager_luna_walk2',
  'villager_luna_walk3',
  'villager_luna_walk4',
  'villager_neville_idle',
  'villager_neville_walk1',
  'villager_neville_walk2',
  'villager_neville_walk3',
  'villager_neville_walk4',
  'villager_dobby_idle',
  'villager_dobby_walk1',
  'villager_dobby_walk2',
  'villager_dobby_walk3',
  'villager_dobby_walk4',
  // Christmas x Harry Potter Growable Seed Flowers & Winter Plants (12 -> 184 Total!)
  'ui_icon_crop_yule_poinsettia',
  'ui_icon_crop_yule_hellebore',
  'ui_icon_crop_yule_snowdrop',
  'ui_icon_crop_yule_amaryllis',
  'ui_icon_crop_yule_paperwhite',
  'ui_icon_crop_yule_holly_sprig',
  'ui_icon_crop_yule_mistletoe',
  'ui_icon_crop_yule_edelweiss',
  'ui_icon_crop_yule_winter_camellia',
  'ui_icon_crop_yule_frost_orchid',
  'ui_icon_crop_yule_frost_cranberry',
  'ui_icon_crop_yule_dwarf_fir',
  // Christmas x Harry Potter 104 Snowy Festive Decor Collection (104 -> 288 Total!)
  'yule_burrow_gnome_snowman',
  'yule_burrow_knitting_basket',
  'yule_hearth_stockings',
  'yule_gnome_angel_topper',
  'yule_weasley_sweater_rack',
  'yule_molly_pudding_table',
  'yule_arthur_duck_sled',
  'yule_firewood_snow_shed',
  'yule_crookshanks_cushion',
  'yule_great_hall_tree',
  'yule_floating_candelabra',
  'yule_four_house_pillar',
  'yule_crystal_banquet_table',
  'yule_goblet_blue_brazier',
  'yule_gramophone_harp',
  'yule_ice_swan_arch',
  'yule_ice_stag_sculpture',
  'yule_ice_phoenix_fountain',
  'yule_hogsmeade_twin_lamp',
  'yule_snowy_signpost',
  'yule_roasted_chestnut_stand',
  'yule_wizard_cracker_cart',
  'yule_butterbeer_hot_cart',
  'yule_hogsmeade_arch',
  'yule_honeydukes_cane_arch',
  'yule_sugarplum_tower',
  'yule_quill_wrapping_booth',
  'yule_owl_post_box',
  'yule_luggage_gift_trolley',
  'yule_broomstick_snow_rack',
  'yule_floating_parcel_cluster',
  'yule_hedwig_gift_sleigh',
  'yule_flying_car_tree',
  'yule_giant_gift_mountain',
  'yule_hogwarts_snow_loco',
  'yule_puffskein_snowballs',
  'yule_bowtruckle_mistletoe',
  'yule_mandrake_earmuff_pot',
  'yule_niffler_wreath_stash',
  'yule_hagrid_yule_log',
  'yule_frog_choir_stage',
  'yule_hippogriff_warm_nest',
  'yule_castle_snowglobe',
  'yule_holly_hedgerow',
  'yule_candy_cane_fence',
  'yule_lantern_stone_wall',
  'yule_poinsettia_cauldron',
  'yule_snitch_topiary',
  'yule_snowball_fort',
  'yule_frozen_skate_pond',
  'yule_ollivanders_shop',
  'yule_weasley_wheezes_facade',
  'yule_gringotts_dragon_dome',
  'yule_flourish_blotts_front',
  'yule_shrieking_shack_hill',
  'yule_zonkos_joke_corner',
  'yule_hogs_head_porch',
  'yule_puddifoot_tea_pavilion',
  'yule_godrics_hollow_statue',
  'yule_lovegood_rook_house',
  'yule_shell_cottage_mini',
  'yule_hogwarts_boathouse_ice',
  'yule_mirror_of_erised',
  'yule_invisibility_cloak_chest',
  'yule_firebolt_display',
  'yule_dobby_sock_tree',
  'yule_triwizard_golden_egg',
  'yule_hermione_bluebell_jars',
  'yule_sorting_hat_stool',
  'yule_sword_frozen_pool',
  'yule_common_room_armchairs',
  'yule_ministry_phonebox',
  'yule_platform_nine_pillar',
  'yule_fawkes_lemon_perch',
  'yule_silver_fir_trio',
  'yule_blue_spruce_starlight',
  'yule_ribbon_house_pine',
  'yule_candy_spiral_cypress',
  'yule_whomping_willow_winter',
  'yule_weeping_frost_willow',
  'yule_golden_mistletoe_oak',
  'yule_holly_berry_tree',
  'yule_dirigible_plum_tree',
  'yule_owl_hedgerow_topiary',
  'yule_stag_patronus_topiary',
  'yule_birch_fairy_grove',
  'yule_poinsettia_tiered_stand',
  'yule_hellebore_stone_trough',
  'yule_amaryllis_brass_urn',
  'yule_snowdrop_moss_log',
  'yule_winterberry_cinnamon_barrel',
  'yule_frost_rose_trellis',
  'yule_sprout_winter_coldframe',
  'yule_glowing_puffapod_bush',
  'yule_edelweiss_alpine_rockery',
  'yule_crystal_lotus_fountain_pot',
  'yule_poinsettia_roundabout_bed',
  'yule_winter_flora_conservatory',
  'yule_gryffindor_lion_mascot',
  'yule_slytherin_serpent_mascot',
  'yule_ravenclaw_eagle_mascot',
  'yule_hufflepuff_badger_mascot',
  'yule_four_house_hourglasses',
  'yule_mini_hogwarts_castle',
  // Dual-Theme Christmas Expansion: 8 Crops + 10 Dishes + 18 HP/Vietnam Props & Stalls + 7 Beasts & Pets (43 -> 331 Total!)
  'ui_icon_yule_log_cake',
  'ui_icon_yule_flaming_pudding',
  'ui_icon_yule_gingerbread_burrow',
  'ui_icon_yule_spiced_butterbeer',
  'ui_icon_yule_roast_turkey',
  'ui_icon_vn_egg_coffee',
  'ui_icon_vn_grilled_corn_potato',
  'ui_icon_vn_banh_mi_soymilk',
  'ui_icon_vn_pandan_yule_log',
  'ui_icon_vn_che_troi_nuoc',
  'ui_icon_crop_yule_peppermint_cane',
  'ui_icon_crop_yule_sugarplum_bush',
  'ui_icon_crop_yule_ginger_anise',
  'ui_icon_crop_yule_ember_chestnut',
  'ui_icon_crop_vn_dalat_frost_strawberry',
  'ui_icon_crop_vn_noel_golden_kumquat',
  'ui_icon_crop_vn_highland_coffee_berry',
  'ui_icon_crop_vn_winter_sweet_potato',
  'yule_floo_emerald_hearth',
  'yule_snowy_wizard_chess',
  'yule_self_playing_piano',
  'yule_weasley_family_clock',
  'yule_christmas_roast_table',
  'yule_yuleball_ice_arch',
  'yule_honeydukes_winter_cabinet',
  'yule_snitch_sweater_tree',
  'yule_burrow_armchair_tea',
  'yule_vn_stone_cathedral',
  'yule_vn_nativity_grotto',
  'yule_vn_grilled_corn_stall',
  'yule_vn_phin_coffee_cart',
  'yule_vn_christmas_cyclo',
  'yule_vn_bamboo_star_arch',
  'yule_vn_battrang_pots',
  'yule_vn_banh_mi_soymilk_cart',
  'yule_vn_hoian_lantern_stand',
  'beast_yule_phoenix',
  'beast_yule_phoenix_soar',
  'beast_yule_unicorn',
  'beast_yule_unicorn_prance',
  'beast_yule_dragon',
  'beast_yule_dragon_puff',
  'beast_vn_bac_ha_dog',
  'beast_vn_bac_ha_dog_wag',
  'beast_vn_tabby_cat',
  'beast_vn_tabby_cat_play',
  'beast_vn_brocade_calf',
  'beast_vn_brocade_calf_graze',
  'beast_vn_scarf_hen',
  'beast_vn_scarf_hen_peck',
  // Lifelike 4-Frame Walk & Flight Cycle Sprites for All 17 Zoo & Pasture Species (68 -> 406 Total!)
  'beast_hen_walk1',
  'beast_hen_walk2',
  'beast_hen_walk3',
  'beast_hen_walk4',
  'beast_sheep_walk1',
  'beast_sheep_walk2',
  'beast_sheep_walk3',
  'beast_sheep_walk4',
  'beast_cow_walk1',
  'beast_cow_walk2',
  'beast_cow_walk3',
  'beast_cow_walk4',
  'beast_puffskein_walk1',
  'beast_puffskein_walk2',
  'beast_puffskein_walk3',
  'beast_puffskein_walk4',
  'beast_niffler_walk1',
  'beast_niffler_walk2',
  'beast_niffler_walk3',
  'beast_niffler_walk4',
  'beast_hippogriff_walk1',
  'beast_hippogriff_walk2',
  'beast_hippogriff_walk3',
  'beast_hippogriff_walk4',
  'beast_thestral_walk1',
  'beast_thestral_walk2',
  'beast_thestral_walk3',
  'beast_thestral_walk4',
  'beast_unicorn_walk1',
  'beast_unicorn_walk2',
  'beast_unicorn_walk3',
  'beast_unicorn_walk4',
  'beast_phoenix_walk1',
  'beast_phoenix_walk2',
  'beast_phoenix_walk3',
  'beast_phoenix_walk4',
  'beast_dragon_walk1',
  'beast_dragon_walk2',
  'beast_dragon_walk3',
  'beast_dragon_walk4',
  'beast_yule_phoenix_walk1',
  'beast_yule_phoenix_walk2',
  'beast_yule_phoenix_walk3',
  'beast_yule_phoenix_walk4',
  'beast_yule_unicorn_walk1',
  'beast_yule_unicorn_walk2',
  'beast_yule_unicorn_walk3',
  'beast_yule_unicorn_walk4',
  'beast_yule_dragon_walk1',
  'beast_yule_dragon_walk2',
  'beast_yule_dragon_walk3',
  'beast_yule_dragon_walk4',
  'beast_vn_bac_ha_dog_walk1',
  'beast_vn_bac_ha_dog_walk2',
  'beast_vn_bac_ha_dog_walk3',
  'beast_vn_bac_ha_dog_walk4',
  'beast_vn_tabby_cat_walk1',
  'beast_vn_tabby_cat_walk2',
  'beast_vn_tabby_cat_walk3',
  'beast_vn_tabby_cat_walk4',
  'beast_vn_brocade_calf_walk1',
  'beast_vn_brocade_calf_walk2',
  'beast_vn_brocade_calf_walk3',
  'beast_vn_brocade_calf_walk4',
  'beast_vn_scarf_hen_walk1',
  'beast_vn_scarf_hen_walk2',
  'beast_vn_scarf_hen_walk3',
  'beast_vn_scarf_hen_walk4',
  // 8 New Canon Harry Potter Wizarding Landmarks (Lv.150 -> Lv.7.777, Plinth-Free 2.5D -> 458 Total!)
  'hp_ollivanders_wand_shop',
  'hp_weasleys_wizard_wheezes',
  'hp_hogwarts_express_station',
  'hp_gringotts_vault_hall',
  'hp_potions_apothecary_tower',
  'hp_quidditch_pitch_pavilion',
  'hp_astronomy_observatory_tower',
  'hp_hogwarts_grand_castle',
  // V11 Grow a Garden × Harvest Moon × Ao Hồ & Biển Cornish (20 bespoke WebP sprites)
  'hp_cornish_lighthouse',
  'hp_seaside_harbor_pier',
  'hp_lotus_koi_pavilion',
  'hp_mineral_mine_entrance',
  'hp_shipping_bin_stall',
  'hp_beach_tiki_smoothie_bar',
  'prop_sprinkler_magic',
  'prop_lightning_rod',
  'prop_crab_pot_buoy',
  'prop_lotus_lily_cluster',
  'prop_beach_seashell_cluster',
  'ui_icon_crop_jade_lotus',
  'ui_icon_crop_golden_coconut',
  'ui_icon_crop_starfall_blossom',
  'ui_icon_crop_giant_beanstalk',
  'ui_icon_crop_coral_pineapple',
  'ui_icon_crop_moon_kelp',
  'ui_icon_seafood_lobster',
  'ui_icon_mineral_ore',
  'ui_icon_power_berry',
  // Everyday Hang Sóc Farmstead Expansion: 3 Farmland Plot Styles (6) + 4 Fences/Gate + 6 Trees/Nature + 4 Farm Props (20 -> 498 Total!)
  'crop_plot_stone_tilled',
  'crop_plot_stone_sprouts',
  'crop_plot_brick_tilled',
  'crop_plot_brick_sprouts',
  'crop_plot_herb_tilled',
  'crop_plot_herb_sprouts',
  'burrow_oak_picket_fence',
  'burrow_boxwood_hedge_fence',
  'burrow_cobble_wall_fence',
  'burrow_flower_arch_gate',
  'env_tree_sakura',
  'env_tree_autumn_maple',
  'env_tree_weeping_willow',
  'env_tree_golden_birch',
  'env_tree_lemon_citrus',
  'env_bush_lavender_stone',
  'prop_wooden_well',
  'prop_scarecrow_pumpkin',
  'prop_stone_bench_lantern',
  'prop_hay_cart_decor',
  // Mega Expansion Phase 1 (75 Items / 70 New World Sprites): 20 Fences + 20 Trees + 30 Farmland Plot Sprites (70 -> 568 Total!)
  // 20 Fences (1x1 drag-paintable)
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
  // 20 Trees (1x1; baobab_savanna & redwood_giant 2x2)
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
  // 15 Playable Farmland Plot Styles (30 sprites: tilled + sprouts, mask12 connectable)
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
  // Mega Expansion Phase 2 (25 Items / 30 New World Sprites): 5 Remaining Farmland Plots (10) + 20 Architectural 2x2 Houses (20) (30 -> 598 Total!)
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
  // 20 Architectural Houses (2x2 Plinth-Free, cap 160px on mobile atlas)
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
  // 4 Distinct Farmland Plot Style Variants (8 New World Sprites -> 606 Total!):
  // Style A (Organic Unframed), Style B (Wet Rice Paddy), Style C (3D Raised Lantern Planter), Style D (Rounded Storybook Fairy Bed)
  'crop_plot_organic_meadow_tilled',
  'crop_plot_organic_meadow_sprouts',
  'crop_plot_rice_paddy_tilled',
  'crop_plot_rice_paddy_sprouts',
  'crop_plot_raised_lantern_tilled',
  'crop_plot_raised_lantern_sprouts',
  'crop_plot_storybook_fairy_tilled',
  'crop_plot_storybook_fairy_sprouts',
] as const;

export const EXTRA_FARMLAND_PLOT_SLUGS = [
  'stone',
  'brick',
  'herb',
  'bamboo',
  'marble',
  'white_picket',
  'terracotta',
  'moss_log',
  'slate_blue',
  'brass_gear',
  'sakura_wood',
  'wattle',
  'amethyst',
  'sandstone',
  'coral_shell',
  'copper_patina',
  'autumn_hay',
  'crystal_ice',
  'red_lacquer',
  'pebble_river',
  'candy_wafer',
  'volcanic',
  'clover_hedge',
  'organic_meadow',
  'rice_paddy',
  'raised_lantern',
  'storybook_fairy',
] as const;

export type ExtraFarmlandPlotSlug = (typeof EXTRA_FARMLAND_PLOT_SLUGS)[number];

export type FarmlandPlotBaseSpriteKey =
  | 'crop_plot_tilled'
  | `crop_plot_${ExtraFarmlandPlotSlug}_tilled`;

export type FarmlandPlotSproutsSpriteKey =
  | 'crop_plot_sprouts'
  | `crop_plot_${ExtraFarmlandPlotSlug}_sprouts`;

export type ConnectablePlotSpriteKey =
  | FarmlandPlotBaseSpriteKey
  | FarmlandPlotSproutsSpriteKey
  | 'burrow_pumpkin_gnomes'
  | 'burrow_flower_garden'
  | 'burrow_chicken_coop'
  | 'burrow_animal_pasture';

const FARMLAND_PLOT_PAIR_BY_KEY: ReadonlyMap<
  string,
  { tilled: FarmlandPlotBaseSpriteKey; sprouts: FarmlandPlotSproutsSpriteKey }
> = new Map(
  EXTRA_FARMLAND_PLOT_SLUGS.flatMap((slug) => {
    const pair = {
      tilled: `crop_plot_${slug}_tilled` as FarmlandPlotBaseSpriteKey,
      sprouts: `crop_plot_${slug}_sprouts` as FarmlandPlotSproutsSpriteKey,
    };
    return [
      [pair.tilled, pair],
      [pair.sprouts, pair],
    ] as const;
  })
);

const FARMLAND_SPROUTS_KEYS: ReadonlySet<string> = new Set([
  'crop_plot_sprouts',
  ...EXTRA_FARMLAND_PLOT_SLUGS.map((slug) => `crop_plot_${slug}_sprouts`),
]);

export function resolveFarmlandPlotSpritePair(spriteKey?: string): {
  tilled: FarmlandPlotBaseSpriteKey;
  sprouts: FarmlandPlotSproutsSpriteKey;
} {
  if (spriteKey) {
    const matched = FARMLAND_PLOT_PAIR_BY_KEY.get(spriteKey);
    if (matched) return matched;
  }
  return { tilled: 'crop_plot_tilled', sprouts: 'crop_plot_sprouts' };
}

export function isFarmlandSproutsSpriteKey(key: string): key is FarmlandPlotSproutsSpriteKey {
  return FARMLAND_SPROUTS_KEYS.has(key);
}

export const CATALOG_PROP_SPRITE_PATHS: Readonly<Record<string, string>> = {
  catalog_marble_bench: `${SPRITE_ASSET_BASE}paintings/catalog/marble_bench.webp`,
  catalog_floating_candles_post: `${SPRITE_ASSET_BASE}paintings/catalog/floating_candles_post.webp`,
  catalog_patronus_ward_lantern: `${SPRITE_ASSET_BASE}paintings/catalog/patronus_ward_lantern.webp`,
};

/** Non-catalog world/HUD overlay sprites rendered on Canvas 2D without groundBlend. */
export const WORLD_OVERLAY_SPRITE_PATHS: Readonly<Record<string, string>> = {
  ui_gift_box: `${SPRITE_ASSET_BASE}sprites/ui_gift_box.webp`,
};

/** Phase-1 startup sprites required immediately on the opening Hang Sóc farmstead viewport. */
const CRITICAL_BOOT_KEYS: ReadonlySet<string> = new Set([
  // Core Hang Sóc starter buildings & landmarks
  'burrow_house_canon', 'arthur_ford_shed', 'molly_apple_bakery', 'burrow_owl_post',
  'burrow_pumpkin_gnomes', 'burrow_reed_pond_mill', 'burrow_apple_orchard',
  'burrow_greenhouse_canon', 'burrow_honeydukes_canon', 'burrow_broomsticks_canon',
  'burrow_feast_marquee', 'burrow_self_knitting_loom', 'burrow_cider_apiary',
  'burrow_windmill_canon', 'hagrid_pumpkin_hut', 'burrow_chicken_coop',
  'burrow_puffskein_pasture', 'burrow_flower_garden', 'burrow_animal_pasture',
  'floo_fireplace_gate', 'hogsmeade_stone_bridge', 'hogsmeade_harvest_fountain',
  // Connectable plot bases, kinetic props & construction scaffolding
  'crop_plot_tilled', 'crop_plot_sprouts',
  'crop_plot_stone_tilled', 'crop_plot_stone_sprouts',
  'crop_plot_brick_tilled', 'crop_plot_brick_sprouts',
  'crop_plot_herb_tilled', 'crop_plot_herb_sprouts',
  'prop_windmill_sails',
  'prop_waterwheel_rotor', 'prop_construction_site', 'prop_ribbon_unveil',
  // Opening environment greenery & pond boat
  'env_tree_oak', 'env_tree_pine', 'env_tree_magic', 'env_bush_flowers',
  'env_mossy_rock', 'env_flower_patch', 'vehicle_lake_boat',
  // Villagers, staff & tutorial Molly portraits (with 4-frame smooth walks)
  'staff_molly_weasley', 'staff_arthur_weasley', 'guest_ron_gnome', 'staff_hagrid_farm',
  'villager_molly_idle', 'villager_molly_walk', 'villager_molly_walk1', 'villager_molly_walk2', 'villager_molly_walk3', 'villager_molly_walk4',
  'villager_arthur_idle', 'villager_arthur_walk', 'villager_arthur_walk1', 'villager_arthur_walk2', 'villager_arthur_walk3', 'villager_arthur_walk4',
  'villager_ron_idle', 'villager_ron_walk', 'villager_ron_walk1', 'villager_ron_walk2', 'villager_ron_walk3', 'villager_ron_walk4',
  'villager_ginny_idle', 'villager_ginny_walk', 'villager_ginny_walk1', 'villager_ginny_walk2', 'villager_ginny_walk3', 'villager_ginny_walk4',
  'villager_hagrid_idle', 'villager_hagrid_walk', 'villager_hagrid_walk1', 'villager_hagrid_walk2', 'villager_hagrid_walk3', 'villager_hagrid_walk4',
  'villager_hermione_idle', 'villager_hermione_walk', 'villager_hermione_walk1', 'villager_hermione_walk2', 'villager_hermione_walk3', 'villager_hermione_walk4',
  'villager_harry_idle', 'villager_harry_walk1', 'villager_harry_walk2', 'villager_harry_walk3', 'villager_harry_walk4',
  'villager_dobby_idle', 'villager_dobby_walk1', 'villager_dobby_walk2', 'villager_dobby_walk3', 'villager_dobby_walk4',
  'npc_molly_welcome', 'npc_molly_guide', 'npc_molly_cheer',
  // Livestock & early creatures (including 4-frame walk cycles for immediate Lv.1 boot animation)
  'beast_hen', 'beast_hen_peck', 'beast_hen_walk1', 'beast_hen_walk2', 'beast_hen_walk3', 'beast_hen_walk4',
  'beast_sheep', 'beast_sheep_graze', 'beast_sheep_walk1', 'beast_sheep_walk2', 'beast_sheep_walk3', 'beast_sheep_walk4',
  'beast_cow', 'beast_cow_graze', 'beast_cow_walk1', 'beast_cow_walk2', 'beast_cow_walk3', 'beast_cow_walk4',
  'beast_puffskein', 'beast_puffskein_bounce', 'beast_puffskein_walk1', 'beast_puffskein_walk2', 'beast_puffskein_walk3', 'beast_puffskein_walk4',
  'beast_niffler', 'beast_niffler_play', 'beast_niffler_walk1', 'beast_niffler_walk2', 'beast_niffler_walk3', 'beast_niffler_walk4',
  // Early crops & core HUD icons
  'ui_icon_crop_ottery_wheat', 'ui_icon_crop_honey_carrot', 'ui_icon_crop_garden_pumpkin',
  'ui_icon_crop_golden_corn', 'ui_icon_crop_crisp_cabbage', 'ui_icon_crop_burrow_potato',
  'ui_icon_crop_ruby_strawberry', 'ui_icon_crop_meadow_daisy',
  'ui_icon_jigsaw', 'ui_icon_accio', 'ui_icon_suitcase', 'ui_icon_path',
  'ui_icon_terrain', 'ui_icon_shop', 'ui_icon_creature', 'ui_icon_decor',
  'ui_icon_staff', 'ui_icon_pie_ready', 'ui_icon_owl_orders', 'ui_icon_seed_sack',
  'ui_icon_hammer_wand', 'ui_icon_world_map', 'ui_icon_sweater_ready',
  'ui_icon_watering_can', 'ui_icon_golden_sickle', 'ui_icon_cider',
  'ui_icon_honey_jar', 'ui_icon_flour_sack', 'ui_icon_egg_basket',
]);

export function resolveCatalogPropSpriteKey(
  itemId: string,
  spriteKey?: string
): string | undefined {
  if (spriteKey) return spriteKey;
  if (itemId === 'marble_bench') return 'catalog_marble_bench';
  if (itemId === 'floating_candles_post') return 'catalog_floating_candles_post';
  if (itemId === 'patronus_ward_lantern') return 'catalog_patronus_ward_lantern';
  return undefined;
}

/**
 * World sprites drawn directly by Canvas2D overlays (`renderWorldUiOverlays`, `hayDayWorldOverlay`)
 * on top of WebGL2, or needed to synthesize connectable mask12 plots, even when the baked atlas is active.
 */
export const WEBGL2_OVERLAY_REQUIRED_KEYS: ReadonlySet<string> = new Set([
  // Connectable plot base SPRITE_KEYS
  'burrow_chicken_coop',
  'burrow_pumpkin_gnomes',
  'burrow_flower_garden',
  'burrow_animal_pasture',
  // Stroll avatar, Neville visitor & gift box overlay
  'staff_wizard',
  'ui_gift_box',
  // Sạp Đầu Ngõ roadside stalls rendered on Canvas2D overlay
  'butterbeer_cart',
  'yule_roasted_chestnut_stand',
  'yule_vn_banh_mi_soymilk_cart',
  'yule_vn_grilled_corn_stall',
  // Placed Garden Gear & Marine/Lotus world props rendered on Canvas2D overlay
  'prop_sprinkler_magic',
  'prop_lightning_rod',
  'prop_lotus_lily_cluster',
  'prop_crab_pot_buoy',
  'prop_beach_seashell_cluster',
]);

/**
 * Returns true if an individual `.webp` must still be streamed eagerly even when WebGL2's baked atlas is active.
 */
export function shouldLoadIndividualSpriteInWebGL2(
  key: string,
  bakedAtlasKeys: ReadonlySet<string>
): boolean {
  return (
    !bakedAtlasKeys.has(key) ||
    key.startsWith('crop_plot_') ||
    key.startsWith('fence_') ||
    key.startsWith('beast_') ||
    WEBGL2_OVERLAY_REQUIRED_KEYS.has(key)
  );
}

export type SpriteSource = HTMLImageElement | HTMLCanvasElement;

interface AlphaBitmask {
  mw: number;
  mh: number;
  bits: Uint8Array;
}

export class SpriteRegistry {
  private images = new Map<string, SpriteSource>();
  /** 0.5x high-quality downsampled mipmaps for crisp zoomed-out rendering. */
  private mips = new Map<string, HTMLCanvasElement>();
  /** 1/4-res packed 1-bit alpha masks (~1-4KB each) for O(1) pixel-accurate hit-testing. */
  private alphaMasks = new Map<string, AlphaBitmask>();
  /** Raw, untonised artwork — used where the painterly look is wanted. */
  private raw = new Map<string, HTMLImageElement>();
  /** Cached auto-tiled farmland plot variants keyed by `${stageKey}:${mask12}`. */
  private connectedFarmlandCache = new Map<string, SpriteSource>();
  private connectedFarmlandMips = new Map<string, HTMLCanvasElement>();
  private farmlandRawPixels = new Map<string, { w: number; h: number; data: Uint8ClampedArray }>();
  private readScratchCanvas: HTMLCanvasElement | null = null;
  private readScratchCtx: CanvasRenderingContext2D | null = null;
  private toonEnabled = false;
  private toonOpId = 0;
  private bgLoadPromise: Promise<void> = Promise.resolve();
  private batchListeners = new Set<() => void>();

  public onBatchLoaded(cb: () => void): () => void {
    this.batchListeners.add(cb);
    return () => this.batchListeners.delete(cb);
  }

  public whenAllLoaded(): Promise<void> {
    return this.bgLoadPromise;
  }

  private getReadScratchCtx(w: number, h: number): CanvasRenderingContext2D | null {
    if (typeof document === 'undefined') return null;
    if (!this.readScratchCanvas) {
      this.readScratchCanvas = document.createElement('canvas');
      this.readScratchCtx = this.readScratchCanvas.getContext('2d', { willReadFrequently: true });
    }
    if (!this.readScratchCanvas || !this.readScratchCtx) return null;
    if (this.readScratchCanvas.width < w) this.readScratchCanvas.width = w;
    if (this.readScratchCanvas.height < h) this.readScratchCanvas.height = h;
    this.readScratchCtx.clearRect(0, 0, w, h);
    return this.readScratchCtx;
  }

  private releaseReadScratch(): void {
    if (this.readScratchCanvas) {
      this.readScratchCanvas.width = 1;
      this.readScratchCanvas.height = 1;
    }
    releaseGroundBlendScratch();
  }

  private clearCanvasCaches(): void {
    for (const c of this.connectedFarmlandCache.values()) shrinkCanvasBacking(c);
    for (const c of this.connectedFarmlandMips.values()) shrinkCanvasBacking(c);
    for (const c of this.mips.values()) shrinkCanvasBacking(c);
    this.connectedFarmlandCache.clear();
    this.connectedFarmlandMips.clear();
    this.mips.clear();
  }

  /**
   * When false the raw painterly art is served untouched (photo mode,
   * or a quick A/B of the illustrated look).
   */
  public setToonEnabled(enabled: boolean): void {
    this.toonOpId += 1;
    if (this.toonEnabled === enabled) return;
    this.toonEnabled = enabled;
    this.clearCanvasCaches();
    for (const [key, img] of this.raw) {
      const built = this.buildSprite(key, img);
      this.images.set(key, built);
    }
    this.releaseReadScratch();
  }

  /** Cooperative chunked Toon rebuild (~14 sprites/frame) so Settings toggles stay jank-free. */
  public async setToonEnabledAsync(enabled: boolean): Promise<void> {
    const opId = ++this.toonOpId;
    if (this.toonEnabled === enabled) return;
    this.toonEnabled = enabled;
    this.clearCanvasCaches();
    const entries = [...this.raw.entries()];
    const CHUNK = 14;
    for (let i = 0; i < entries.length; i += CHUNK) {
      if (opId !== this.toonOpId) return;
      const slice = entries.slice(i, i + CHUNK);
      for (const [key, img] of slice) {
        this.images.set(key, this.buildSprite(key, img));
      }
      if (i + CHUNK < entries.length) {
        await yieldToMainThread();
      }
    }
    if (opId === this.toonOpId) {
      this.releaseReadScratch();
    }
  }

  public isToonEnabled(): boolean {
    return this.toonEnabled;
  }

  private buildSprite(key: string, img: HTMLImageElement): SpriteSource {
    // The de-plinth pass is a rendering rule (ASSETS.md §1 "Plinth-Free"), not a
    // toon-look option: it must apply in the default painterly mode too. Only the
    // cel-shading is optional.
    const wantsBlend = shouldGroundBlend(key);
    if (!this.toonEnabled || isGlossyUntoonedSprite(key)) {
      if (!wantsBlend) return img;
      return applyGroundBlend(img, key);
    }
    try {
      const out = toonSprite(img, DEFAULT_TOON, shouldOutline(key));
      if (!out) return wantsBlend ? applyGroundBlend(img, key) : img;
      // Melt the hard bottom cut so the structure sits in the ground
      // instead of reading as a sticker on a pedestal.
      return wantsBlend ? applyGroundBlend(out, key) : out;
    } catch {
      return wantsBlend ? applyGroundBlend(img, key) : img;
    }
  }

  private rebuildMip(key: string, src: SpriteSource): void {
    if (key.startsWith('m3_') || key.startsWith('ui_icon_')) return;
    const sw = src.width;
    const sh = src.height;
    if (sw < 200 || sh < 200) {
      this.mips.delete(key);
      return;
    }
    const mw = Math.max(64, Math.round(sw * 0.5));
    const mh = Math.max(64, Math.round(sh * 0.5));
    const canvas = document.createElement('canvas');
    canvas.width = mw;
    canvas.height = mh;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, 0, 0, mw, mh);
    const maxMips = getDevicePerfProfile().maxMipCacheEntries;
    if (this.mips.has(key)) {
      const old = this.mips.get(key);
      if (old && old !== canvas) shrinkCanvasBacking(old);
      this.mips.delete(key);
    }
    this.mips.set(key, canvas);
    while (this.mips.size > maxMips) {
      const oldestKey = this.mips.keys().next().value;
      if (oldestKey === undefined) break;
      const oldestCanvas = this.mips.get(oldestKey);
      if (oldestCanvas) shrinkCanvasBacking(oldestCanvas);
      this.mips.delete(oldestKey);
    }
  }

  private buildAlphaMask(key: string, img: HTMLImageElement): void {
    if (key.startsWith('m3_') || key.startsWith('ui_icon_')) return;
    // Pillar 2: Skip CPU getImageData() readback if pre-baked offline `hitmasks.bin` already loaded this mask!
    if (this.alphaMasks.has(key)) return;
    const sw = img.naturalWidth || img.width;
    const sh = img.naturalHeight || img.height;
    if (!sw || !sh) return;
    const mw = Math.max(8, Math.round(sw * 0.25));
    const mh = Math.max(8, Math.round(sh * 0.25));
    try {
      const ctx = this.getReadScratchCtx(mw, mh);
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, mw, mh);
      const data = ctx.getImageData(0, 0, mw, mh).data;
      const total = mw * mh;
      const bits = new Uint8Array(Math.ceil(total / 8));
      for (let i = 0; i < total; i++) {
        if (data[i * 4 + 3] >= 28) {
          bits[i >> 3] |= 1 << (i & 7);
        }
      }
      this.alphaMasks.set(key, { mw, mh, bits });
    } catch {
      // Ignore if canvas read fails
    }
  }

  private offlineHitmasksLoaded = 0;
  private readonly bakedAtlasWorldKeys = new Set<string>();
  private readonly deferredWorldSpecMap = new Map<string, { key: string; url: string }>();
  private readonly inFlightDeferredKeys = new Set<string>();
  private deferredWorldLoadPromise: Promise<void> | null = null;
  private deferredWorldStreamFn: ((specs: Array<{ key: string; url: string }>) => Promise<void>) | null = null;

  public getOfflineHitmaskCount(): number {
    return this.offlineHitmasksLoaded;
  }

  public getDeferredWorldSpriteCount(): number {
    return this.deferredWorldSpecMap.size;
  }

  public isKeyInBakedAtlas(key: string): boolean {
    return this.bakedAtlasWorldKeys.has(key);
  }

  public loadDeferredWorldSprites(): Promise<void> {
    if (this.deferredWorldLoadPromise) return this.deferredWorldLoadPromise;
    if (this.deferredWorldSpecMap.size === 0 || !this.deferredWorldStreamFn) {
      return Promise.resolve();
    }
    const specs = Array.from(this.deferredWorldSpecMap.values()).filter(
      (s) => !this.images.has(s.key) && !this.inFlightDeferredKeys.has(s.key)
    );
    this.deferredWorldSpecMap.clear();
    if (specs.length === 0) return Promise.resolve();
    for (const s of specs) this.inFlightDeferredKeys.add(s.key);
    this.deferredWorldLoadPromise = this.deferredWorldStreamFn(specs).finally(() => {
      for (const s of specs) {
        this.inFlightDeferredKeys.delete(s.key);
        // Preserve any spec that failed due to transient network error so a later retry can recover
        if (!this.images.has(s.key)) {
          this.deferredWorldSpecMap.set(s.key, s);
        }
      }
      this.deferredWorldLoadPromise = null;
    });
    return this.deferredWorldLoadPromise;
  }

  public applyOfflineHitmasks(
    manifest: OfflineAtlasManifest,
    hitmaskBin: ArrayBuffer
  ): number {
    const decoded = decodeHitmasksBinary(hitmaskBin);
    if (decoded.size === 0 || !Array.isArray(manifest.entries)) return 0;
    let applied = 0;
    for (let i = 0; i < manifest.entries.length; i++) {
      const entry = manifest.entries[i];
      const rec = decoded.get(entry.id);
      if (!rec) continue;
      this.alphaMasks.set(entry.key, {
        mw: rec.cols,
        mh: rec.rows,
        bits: rec.bits,
      });
      applied++;
    }
    this.offlineHitmasksLoaded = applied;
    return applied;
  }

  private async preloadOfflineHitmasks(): Promise<void> {
    if (typeof fetch === 'undefined') return;
    try {
      const base = `${SPRITE_ASSET_BASE}atlases/`;
      const runtimeHash = getRuntimeAtlasBuildHash();
      const manifestUrl = appendAssetVersion(`${base}atlas-manifest.json`, runtimeHash);
      const mRes = await fetch(manifestUrl, { cache: 'no-cache' });
      if (!mRes.ok) return;
      const manifest = (await mRes.json()) as OfflineAtlasManifest;
      if (Array.isArray(manifest.entries)) {
        for (let i = 0; i < manifest.entries.length; i++) {
          const entryKey = manifest.entries[i]?.key;
          if (entryKey) this.bakedAtlasWorldKeys.add(entryKey);
        }
      }
      const hitmaskVer = manifest.buildHash?.trim() || runtimeHash;
      const hitmaskUrl = appendAssetVersion(`${base}hitmasks.bin`, hitmaskVer);
      const hRes = await fetch(hitmaskUrl, { cache: hitmaskVer ? 'default' : 'no-cache' });
      if (!hRes.ok) return;
      const bin = await hRes.arrayBuffer();
      this.applyOfflineHitmasks(manifest, bin);
    } catch {
      // Graceful fallback: per-sprite `buildAlphaMask()` builds masks on demand.
    }
  }

  async loadAll(opts?: { deferBakedAtlasKeys?: boolean }): Promise<void> {
    const hitmaskPreloadPromise = this.preloadOfflineHitmasks();
    const loadSingleWithRetry = (
      key: string,
      assetUrl: string,
      attempt = 0
    ): Promise<{ key: string; img: HTMLImageElement } | null> =>
      new Promise((resolve) => {
        let settled = false;
        const img = new Image();
        img.decoding = 'async';
        const timer = setTimeout(() => {
          if (settled) return;
          settled = true;
          img.onload = null;
          img.onerror = null;
          img.src = '';
          if (attempt < 1) {
            void loadSingleWithRetry(key, assetUrl, attempt + 1).then(resolve);
          } else {
            resolve(null);
          }
        }, 8000);
        img.onload = () => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          this.raw.set(key, img);
          resolve({ key, img });
        };
        img.onerror = () => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          if (attempt < 1) {
            void loadSingleWithRetry(key, assetUrl, attempt + 1).then(resolve);
          } else {
            resolve(null);
          }
        };
        img.src = attempt > 0
          ? `${assetUrl}${assetUrl.includes('?') ? '&' : '?'}r=${attempt}`
          : assetUrl;
      });

    const perfProfile = getDevicePerfProfile();
    const decodeBudgetMs = perfProfile.decodeBudgetMs;
    const netConcurrency = perfProfile.spriteConcurrency;

    const processDecodedList = async (items: Array<{ key: string; img: HTMLImageElement }>) => {
      const nowFn = () =>
        typeof performance !== 'undefined' ? performance.now() : Date.now();
      let deadline = nowFn() + decodeBudgetMs;
      for (let i = 0; i < items.length; i++) {
        const { key, img } = items[i];
        const built = this.buildSprite(key, img);
        this.images.set(key, built);
        this.buildAlphaMask(key, img);
        if (nowFn() >= deadline && i + 1 < items.length) {
          await yieldToMainThread();
          deadline = nowFn() + decodeBudgetMs;
        }
      }
      this.releaseReadScratch();
    };

    const loadWithConcurrency = async (
      specs: Array<{ key: string; url: string }>,
      concurrency = 16
    ): Promise<Array<{ key: string; img: HTMLImageElement }>> => {
      const results: Array<{ key: string; img: HTMLImageElement }> = [];
      let cursor = 0;
      const runWorker = async () => {
        while (cursor < specs.length) {
          const spec = specs[cursor++];
          const item = await loadSingleWithRetry(spec.key, spec.url);
          if (item) results.push(item);
        }
      };
      const count = Math.min(concurrency, specs.length);
      await Promise.all(Array.from({ length: count }, () => runWorker()));
      return results;
    };

    const assetRev = getRuntimeAtlasBuildHash();
    const allSpecs: Array<{ key: string; url: string; critical: boolean }> = [
      ...SPRITE_KEYS.map((key) => ({
        key,
        url: appendAssetVersion(`${SPRITE_ASSET_BASE}sprites/${key}.webp`, assetRev),
        critical: CRITICAL_BOOT_KEYS.has(key),
      })),
      ...Object.entries(CATALOG_PROP_SPRITE_PATHS).map(([key, url]) => ({
        key,
        url: appendAssetVersion(url, assetRev),
        critical: true,
      })),
      ...Object.entries(WORLD_OVERLAY_SPRITE_PATHS).map(([key, url]) => ({
        key,
        url: appendAssetVersion(url, assetRev),
        critical: true,
      })),
    ];

    const phase1Specs = allSpecs.filter((s) => s.critical);
    const phase2Specs = allSpecs.filter((s) => !s.critical);

    const [phase1Loaded] = await Promise.all([
      loadWithConcurrency(phase1Specs, netConcurrency),
      hitmaskPreloadPromise,
    ]);
    await processDecodedList(phase1Loaded);

    const streamSpecsInBatches = async (specs: Array<{ key: string; url: string }>) => {
      const BATCH_SIZE = perfProfile.tier === 'low' ? 12 : perfProfile.tier === 'mid' ? 18 : 24;
      for (let i = 0; i < specs.length; i += BATCH_SIZE) {
        const slice = specs.slice(i, i + BATCH_SIZE);
        const loaded = await loadWithConcurrency(slice, netConcurrency);
        if (loaded.length > 0) {
          await processDecodedList(loaded);
          for (const cb of this.batchListeners) {
            try {
              cb();
            } catch {
              // Ignore listener errors
            }
          }
        }
        await yieldToMainThread();
      }
    };
    this.deferredWorldStreamFn = streamSpecsInBatches;

    const shouldDeferBaked = Boolean(opts?.deferBakedAtlasKeys && this.bakedAtlasWorldKeys.size > 0);
    const immediateBgSpecs = shouldDeferBaked
      ? phase2Specs.filter((s) => shouldLoadIndividualSpriteInWebGL2(s.key, this.bakedAtlasWorldKeys))
      : phase2Specs;
    this.deferredWorldSpecMap.clear();
    if (shouldDeferBaked) {
      for (const { key, url } of phase2Specs) {
        if (!shouldLoadIndividualSpriteInWebGL2(key, this.bakedAtlasWorldKeys)) {
          this.deferredWorldSpecMap.set(key, { key, url });
        }
      }
    }

    if (immediateBgSpecs.length === 0) {
      this.bgLoadPromise = Promise.resolve();
      return;
    }

    // Stream remaining non-baked sprites in background batches tuned to device tier without delaying first paint!
    this.bgLoadPromise = streamSpecsInBatches(immediateBgSpecs);
  }

  /**
   * Pure read-only lookup (never triggers side-effect network fetches — avoids Frame-1 WebGL2 stampedes).
   */
  get(key?: string): SpriteSource | undefined {
    if (!key) return undefined;
    return this.images.get(key);
  }

  /**
   * Returns a pre-downsampled 0.5x mipmap when drawing zoomed out so thin warm
   * outlines stay velvety and never shimmer on Retina/mobile screens.
   * Lazily allocates mipmaps only when zoomed out to save iOS Safari canvas memory.
   */
  getMip(key?: string, targetWidthPx?: number): SpriteSource | undefined {
    if (!key) return undefined;
    const base = this.images.get(key);
    if (!base) return undefined;
    if (
      typeof targetWidthPx === 'number' &&
      !key.startsWith('m3_') &&
      !key.startsWith('ui_icon_') &&
      base.width >= 200 &&
      base.height >= 200
    ) {
      const mipTargetW = Math.max(64, Math.round(base.width * 0.5));
      if (targetWidthPx <= mipTargetW * 1.15) {
        let mip = this.mips.get(key);
        if (!mip) {
          this.rebuildMip(key, base);
          mip = this.mips.get(key);
        } else {
          // Refresh LRU recency on hit so actively visible buildings stay cached on low-RAM mobile
          this.mips.delete(key);
          this.mips.set(key, mip);
        }
        if (mip) return mip;
      }
    }
    return base;
  }

  /**
   * O(1) pixel-accurate hit test against the sprite's 1/4-res alpha bitmask.
   * Normalized (u, v) in [0, 1]. Returns true if opaque (or if no mask exists).
   */
  hitTestAlpha(key: string | undefined, u: number, v: number, flipX = false): boolean {
    if (!key) return true;
    if (u < 0 || u > 1 || v < 0 || v > 1) return false;
    const mask = this.alphaMasks.get(key);
    if (!mask) return true;
    const nu = flipX ? 1 - u : u;
    const cx = Math.min(mask.mw - 1, Math.max(0, Math.floor(nu * mask.mw)));
    const cy = Math.min(mask.mh - 1, Math.max(0, Math.floor(v * mask.mh)));
    const checkBit = (x: number, y: number): boolean => {
      if (x < 0 || y < 0 || x >= mask.mw || y >= mask.mh) return false;
      const idx = y * mask.mw + x;
      return (mask.bits[idx >> 3] & (1 << (idx & 7))) !== 0;
    };
    return (
      checkBit(cx, cy) ||
      checkBit(cx - 1, cy) ||
      checkBit(cx + 1, cy) ||
      checkBit(cx, cy - 1) ||
      checkBit(cx, cy + 1)
    );
  }

  /** Untouched source artwork, bypassing the toon treatment. */
  getRaw(key?: string): HTMLImageElement | undefined {
    if (!key) return undefined;
    return this.raw.get(key);
  }

  private getFarmlandPixels(
    key: ConnectablePlotSpriteKey
  ): {
    w: number;
    h: number;
    data: Uint8ClampedArray;
  } | null {
    const cached = this.farmlandRawPixels.get(key);
    if (cached) return cached;
    const img = this.raw.get(key);
    if (!img) return null;
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    if (!w || !h) return null;
    try {
      const ctx = this.getReadScratchCtx(w, h);
      if (!ctx) return null;
      ctx.drawImage(img, 0, 0, w, h);
      const data = new Uint8ClampedArray(ctx.getImageData(0, 0, w, h).data);
      this.releaseReadScratch();
      const rec = { w, h, data };
      this.farmlandRawPixels.set(key, rec);
      return rec;
    } catch {
      return null;
    }
  }

  /**
   * Returns a seamless 2.5D connected-border variant of a 2x2 connectable plot
   * (`crop_plot_tilled`, `crop_plot_sprouts`, `burrow_pumpkin_gnomes`, `burrow_flower_garden`,
   * `burrow_chicken_coop`, or `burrow_animal_pasture`)
   * where wooden frame planks / ranch rails along shared edges (`nw0..sw1`) disappear so adjacent
   * same-group plots merge into one continuous field, flower bed, pumpkin garden, or animal pasture.
   *
   * `mask12` layout:
   *  0: nw0, 1: nw1, 2: ne0, 3: ne1, 4: se0, 5: se1, 6: sw0, 7: sw1,
   *  8: diagN, 9: diagE, 10: diagS, 11: diagW
   */
  getConnectedFarmlandSprite(
    stageKey: ConnectablePlotSpriteKey,
    mask12: number,
    targetWidthPx?: number
  ): SpriteSource | undefined {
    if ((mask12 & 0xff) === 0) {
      return this.getMip(stageKey, targetWidthPx) ?? this.get(stageKey);
    }

    const cacheKey = `${stageKey}:${mask12}`;
    let built = this.connectedFarmlandCache.get(cacheKey);
    if (!built) {
      const isFarmlandStage = stageKey.startsWith('crop_plot_');
      const baseTilledKey: FarmlandPlotBaseSpriteKey = isFarmlandStage
        ? resolveFarmlandPlotSpritePair(stageKey).tilled
        : 'crop_plot_tilled';
      const tilledRec = this.getFarmlandPixels(baseTilledKey);
      const srcRec = stageKey === baseTilledKey ? tilledRec : this.getFarmlandPixels(stageKey);
      if (!tilledRec || !srcRec || tilledRec.w !== srcRec.w || tilledRec.h !== srcRec.h) {
        return this.getMip(stageKey, targetWidthPx) ?? this.get(stageKey);
      }

      const w = tilledRec.w;
      const h = tilledRec.h;
      const tilled = tilledRec.data;
      const src = srcRec.data;
      const hasSprouts = isFarmlandSproutsSpriteKey(stageKey);
      const isPlanterGarden = stageKey === 'burrow_pumpkin_gnomes' || stageKey === 'burrow_flower_garden';
      const isFlowerGarden = stageKey === 'burrow_flower_garden';
      const isRanchFence = stageKey === 'burrow_chicken_coop' || stageKey === 'burrow_animal_pasture';
      const isPasture = stageKey === 'burrow_animal_pasture';
      const frameData = isRanchFence ? src : tilled;

      const nw0 = (mask12 & (1 << 0)) !== 0;
      const nw1 = (mask12 & (1 << 1)) !== 0;
      const ne0 = (mask12 & (1 << 2)) !== 0;
      const ne1 = (mask12 & (1 << 3)) !== 0;
      const se0 = (mask12 & (1 << 4)) !== 0;
      const se1 = (mask12 & (1 << 5)) !== 0;
      const sw0 = (mask12 & (1 << 6)) !== 0;
      const sw1 = (mask12 & (1 << 7)) !== 0;
      const diagN = (mask12 & (1 << 8)) !== 0;
      const diagE = (mask12 & (1 << 9)) !== 0;
      const diagS = (mask12 & (1 << 10)) !== 0;
      const diagW = (mask12 & (1 << 11)) !== 0;

      const showN = (!nw0 && !ne0) || (nw0 && ne0 && !diagN);
      const showE = (!ne1 && !se0) || (ne1 && se0 && !diagE);
      const showS = (!se1 && !sw1) || (se1 && sw1 && !diagS);
      const showW = (!sw0 && !nw1) || (sw0 && nw1 && !diagW);
      const midNW = nw0 !== nw1;
      const midNE = ne0 !== ne1;
      const midSE = se0 !== se1;
      const midSW = sw0 !== sw1;

      const outCanvas = document.createElement('canvas');
      outCanvas.width = w;
      outCanvas.height = h;
      const outCtx = outCanvas.getContext('2d');
      if (!outCtx) {
        return this.getMip(stageKey, targetWidthPx) ?? this.get(stageKey);
      }
      const outImg = outCtx.createImageData(w, h);
      const dst = outImg.data;

      const sxNorm = 372 / w;
      const syNorm = 223 / h;
      const invSxNorm = w / 372;
      const invSyNorm = h / 223;

      const clamp01 = (v: number): number => (v <= 0 ? 0 : v >= 1 ? 1 : v);
      const posMod = (a: number, m: number): number => {
        const r = a % m;
        return r < 0 ? r + m : r;
      };

      let sR = 0;
      let sG = 0;
      let sB = 0;
      let sA = 0;
      const sampleFrom = (buf: Uint8ClampedArray, x372: number, y223: number): void => {
        let fx = x372 * invSxNorm;
        let fy = y223 * invSyNorm;
        if (fx < 0) fx = 0;
        else if (fx > w - 1.001) fx = w - 1.001;
        if (fy < 0) fy = 0;
        else if (fy > h - 1.001) fy = h - 1.001;
        const x0 = fx | 0;
        const y0 = fy | 0;
        const x1 = x0 + 1 < w ? x0 + 1 : w - 1;
        const y1 = y0 + 1 < h ? y0 + 1 : h - 1;
        const tx = fx - x0;
        const ty = fy - y0;
        const omt = 1 - tx;
        const omy = 1 - ty;
        const i00 = (y0 * w + x0) * 4;
        const i10 = (y0 * w + x1) * 4;
        const i01 = (y1 * w + x0) * 4;
        const i11 = (y1 * w + x1) * 4;
        sR = (buf[i00] * omt + buf[i10] * tx) * omy + (buf[i01] * omt + buf[i11] * tx) * ty;
        sG = (buf[i00 + 1] * omt + buf[i10 + 1] * tx) * omy + (buf[i01 + 1] * omt + buf[i11 + 1] * tx) * ty;
        sB = (buf[i00 + 2] * omt + buf[i10 + 2] * tx) * omy + (buf[i01 + 2] * omt + buf[i11 + 2] * tx) * ty;
        sA = (buf[i00 + 3] * omt + buf[i10 + 3] * tx) * omy + (buf[i01 + 3] * omt + buf[i11 + 3] * tx) * ty;
      };

      const mirrorMid = (t: number, ext0: boolean, ext1: boolean): number => {
        if (ext0 && t < 0.3) return 0.3 + posMod(0.3 - t, 0.4);
        if (ext1 && t > 0.7) return 0.7 - posMod(t - 0.7, 0.4);
        return t;
      };

      const halfSpanMask = (
        t: number,
        c0: boolean,
        c1: boolean,
        extStart: boolean,
        extEnd: boolean
      ): number => {
        const lo0 = extStart ? -0.005 : -0.08;
        const hi1 = extEnd ? 1.005 : 1.08;
        if (!c0 && !c1) {
          return clamp01((t - lo0) / 0.006) * clamp01((hi1 - t) / 0.006);
        }
        if (!c0 && c1) {
          return clamp01((t - lo0) / 0.006) * clamp01((0.505 - t) / 0.006);
        }
        if (c0 && !c1) {
          return clamp01((t - 0.495) / 0.006) * clamp01((hi1 - t) / 0.006);
        }
        return 0;
      };

      const yCenter = isRanchFence ? 125.5 : 114;
      const padClosed = isRanchFence ? 0.022 : 0.032;
      const padOpen = isRanchFence ? -0.018 : -0.016;
      const nwNeInnerBase = isRanchFence ? 37 : 35.5;
      const seSwTopBase = isRanchFence ? 87 : 99.5;

      for (let py = 0; py < h; py++) {
        const yy = py * syNorm;
        const d2 = (yy - yCenter) / 93;
        for (let px = 0; px < w; px++) {
          const xx = px * sxNorm;
          const d1 = (xx - 186) / 186;
          const u = 0.5 * (d1 + d2 + 1);
          const v = 0.5 * (d2 + 1 - d1);

          const uLo = v < 0.5 ? (nw0 ? padOpen : padClosed) : nw1 ? padOpen : padClosed;
          const uHi = v < 0.5 ? (se0 ? 1 - padOpen : 1 - padClosed) : se1 ? 1 - padOpen : 1 - padClosed;
          const vLo = u < 0.5 ? (ne0 ? padOpen : padClosed) : ne1 ? padOpen : padClosed;
          const vHi = u < 0.5 ? (sw0 ? 1 - padOpen : 1 - padClosed) : sw1 ? 1 - padOpen : 1 - padClosed;

          let oR = 0;
          let oG = 0;
          let oB = 0;
          let oA =
            clamp01((u - uLo) / 0.008) *
            clamp01((uHi - u) / 0.008) *
            clamp01((v - vLo) / 0.008) *
            clamp01((vHi - v) / 0.008);

          if (oA > 0) {
            if (isRanchFence) {
              const n1 = Math.sin(u * 12.566 + v * 6.283) * 0.5 + Math.cos((u - v) * 18.85) * 0.5;
              const n2 = Math.sin(u * 31.416 - v * 25.132) * 0.5;
              if (isPasture) {
                // Seamless sunlit emerald-clover pasture ground (#72bc43) + water trough & clover tufts
                const sunGrad = (1 - 0.5 * (u + v)) * 6;
                oR = 114 + n1 * 5 + n2 * 2.5 + sunGrad;
                oG = 188 + n1 * 6.5 + n2 * 3 + sunGrad * 0.9;
                oB = 67 + n1 * 4 + n2 * 2 + sunGrad * 0.3;
              } else {
                // Seamless sunlit golden-sandy chicken yard ground (#f6c773) + crisp interior art
                oR = 246 + n1 * 4.5 + n2 * 2;
                oG = 199 + n1 * 5.5 + n2 * 2;
                oB = 115 + n1 * 5 + n2 * 2;
              }

              const tNw = (186 - xx) / 186;
              const tNe = (xx - 186) / 186;
              const tSe = (372 - xx) / 186;
              const tSw = xx / 186;
              const yBackRailBot = xx >= 186 ? 39.5 + tNe * 93 : 39.5 + tNw * 93;
              const yFrontRailTop = xx >= 186 ? 86.5 + tSe * 93 : 86.5 + tSw * 93;
              const backClear = clamp01((yy - yBackRailBot) / 6.5);
              const frontClear = clamp01((yFrontRailTop - yy) / 3);

              const inNPost = 1 - clamp01(Math.max(Math.abs(xx - 186) - 13, yy - 45) / 2.5);
              const inSPost = 1 - clamp01(Math.max(Math.abs(xx - 186) - 13, 167 - yy) / 2.5);
              const inWPost = 1 - clamp01((xx - 22) / 2.5);
              const inEPost = 1 - clamp01((350 - xx) / 2.5);
              const postClear = (1 - inNPost) * (1 - inSPost) * (1 - inWPost) * (1 - inEPost);

              const mInt = backClear * frontClear * postClear;
              if (mInt > 0) {
                const pIdx = (py * w + px) * 4;
                const spA = (src[pIdx + 3] / 255) * mInt;
                oR = oR * (1 - spA) + src[pIdx] * spA;
                oG = oG * (1 - spA) + src[pIdx + 1] * spA;
                oB = oB * (1 - spA) + src[pIdx + 2] * spA;
              }
            } else if (isPlanterGarden) {
              // Seamless crumbly dark garden humus across shared borders + crisp flowers / pumpkins & cabbages
              const tv = Math.abs(posMod(v * 2, 2) - 1);
              const vSoil = 0.29 + tv * 0.42;
              const uw = posMod(u, 1);
              const uA = 0.155 + uw * 0.7;
              sampleFrom(tilled, 186 + (uA - vSoil) * 186, 114 + (uA + vSoil - 1) * 93);
              oR = 95 + (sR - 100) * 0.35;
              oG = 56 + (sG - 55) * 0.35;
              oB = 31 + (sB - 30) * 0.35;

              const inset = isFlowerGarden ? 0.072 : 0.088;
              const mu = Math.min(u - inset, 1 - inset - u);
              const mv = Math.min(v - inset, 1 - inset - v);
              const mInt = clamp01(Math.min(mu, mv) / (isFlowerGarden ? 0.032 : 0.045));
              if (mInt > 0) {
                const pIdx = (py * w + px) * 4;
                const spA = (src[pIdx + 3] / 255) * mInt;
                oR = oR * (1 - spA) + src[pIdx] * spA;
                oG = oG * (1 - spA) + src[pIdx + 1] * spA;
                oB = oB * (1 - spA) + src[pIdx + 2] * spA;
              }
            } else {
              const tv = Math.abs(posMod(v * 2, 2) - 1);
              const vSoil = 0.29 + tv * 0.42;
              const uw = posMod(u, 1);
              const uA = 0.155 + uw * 0.7;
              sampleFrom(tilled, 186 + (uA - vSoil) * 186, 114 + (uA + vSoil - 1) * 93);
              oR = sR;
              oG = sG;
              oB = sB;

              const distSeam = uw < 1 - uw ? uw : 1 - uw;
              if (distSeam < 0.07) {
                const sw = 1 - distSeam / 0.07;
                const seamW = sw * sw;
                sampleFrom(tilled, 186 + (0.155 - vSoil) * 186, 114 + (0.155 + vSoil - 1) * 93);
                const loR = sR;
                const loG = sG;
                const loB = sB;
                sampleFrom(tilled, 186 + (0.855 - vSoil) * 186, 114 + (0.855 + vSoil - 1) * 93);
                oR = oR * (1 - seamW) + 0.5 * (loR + sR) * seamW;
                oG = oG * (1 - seamW) + 0.5 * (loG + sG) * seamW;
                oB = oB * (1 - seamW) + 0.5 * (loB + sB) * seamW;
              }

              if (hasSprouts && u > 0.12 && u < 0.9 && v > 0.12 && v < 0.9) {
                const pIdx = (py * w + px) * 4;
                const dR = Math.abs(src[pIdx] - tilled[pIdx]);
                const dG = Math.abs(src[pIdx + 1] - tilled[pIdx + 1]);
                const dB = Math.abs(src[pIdx + 2] - tilled[pIdx + 2]);
                const maxDiff = dR > dG ? (dR > dB ? dR : dB) : dG > dB ? dG : dB;
                if (maxDiff > 4) {
                  const spM = clamp01((maxDiff - 4) / 10);
                  oR = oR * (1 - spM) + src[pIdx] * spM;
                  oG = oG * (1 - spM) + src[pIdx + 1] * spM;
                  oB = oB * (1 - spM) + src[pIdx + 2] * spM;
                }
              }
            }
          }

          const blendOver = (mask: number): void => {
            if (mask <= 0) return;
            const la = (sA / 255) * mask;
            if (la <= 0) return;
            const oa = la + oA * (1 - la);
            if (oa > 1e-5) {
              const invOa = 1 / oa;
              oR = (sR * la + oR * oA * (1 - la)) * invOa;
              oG = (sG * la + oG * oA * (1 - la)) * invOa;
              oB = (sB * la + oB * oA * (1 - la)) * invOa;
            }
            oA = oa;
          };

          // 2. NW plank / double-rail
          if (!(nw0 && nw1) && xx <= 202) {
            const t = (186 - xx) / 186;
            const yInner = nwNeInnerBase + t * 93;
            if (yy < yInner + 2) {
              const m = clamp01((yInner - yy) * 0.5) * halfSpanMask(t, nw0, nw1, ne0, sw0);
              if (m > 0) {
                const dt = mirrorMid(t, ne0 || nw0, sw0 || nw1) - t;
                sampleFrom(frameData, xx - dt * 186, yy + dt * 93);
                blendOver(m);
              }
            }
          }

          // 3. NE plank / double-rail
          if (!(ne0 && ne1) && xx >= 170) {
            const t = (xx - 186) / 186;
            const yInner = nwNeInnerBase + t * 93;
            if (yy < yInner + 2) {
              const m = clamp01((yInner - yy) * 0.5) * halfSpanMask(t, ne0, ne1, nw0, se0);
              if (m > 0) {
                const dt = mirrorMid(t, nw0 || ne0, se0 || ne1) - t;
                sampleFrom(frameData, xx + dt * 186, yy + dt * 93);
                blendOver(m);
              }
            }
          }

          // 4. SE plank / double-rail
          if (!(se0 && se1) && xx >= 170) {
            const t = (372 - xx) / 186;
            const yTop = seSwTopBase + t * 93;
            if (yy > yTop - 2) {
              const m = clamp01((yy - yTop) * 0.5) * halfSpanMask(t, se0, se1, ne1, sw1);
              if (m > 0) {
                const dt = mirrorMid(t, ne1 || se0, sw1 || se1) - t;
                sampleFrom(frameData, xx - dt * 186, yy + dt * 93);
                blendOver(m);
              }
            }
          }

          // 5. SW plank / double-rail
          if (!(sw0 && sw1) && xx <= 202) {
            const t = xx / 186;
            const yTop = seSwTopBase + t * 93;
            if (yy > yTop - 2) {
              const m = clamp01((yy - yTop) * 0.5) * halfSpanMask(t, sw0, sw1, nw1, se1);
              if (m > 0) {
                const dt = mirrorMid(t, nw1 || sw0, se1 || sw1) - t;
                sampleFrom(frameData, xx + dt * 186, yy + dt * 93);
                blendOver(m);
              }
            }
          }

          // 6. Corner & T-junction oak stakes
          const stampStake = (
            srcCx: number,
            srcCy: number,
            dstCx: number,
            dstCy: number,
            rx: number,
            ry: number
          ): void => {
            const dx = Math.abs(xx - dstCx) / rx;
            const dy = Math.abs(yy - dstCy) / ry;
            const mx = dx > dy ? dx : dy;
            if (mx >= 1) return;
            const m = clamp01((1 - mx) * 5);
            sampleFrom(frameData, xx - (dstCx - srcCx), yy - (dstCy - srcCy));
            blendOver(m);
          };

          if (isRanchFence) {
            if (showN) stampStake(186, 22, 186, 22, 14, 23);
            if (midNW) stampStake(11, 106, 93, 65, 12, 23);
            if (midNE) stampStake(361, 106, 279, 65, 12, 23);
            if (showW) stampStake(11, 106, 11, 106, 13, 24);
            if (showE) stampStake(361, 106, 361, 106, 13, 24);
            if (midSE) stampStake(186, 195, 279, 148.5, 13, 27);
            if (midSW) stampStake(186, 195, 93, 148.5, 13, 27);
            if (showS) stampStake(186, 195, 186, 195, 14, 27);
          } else {
            if (showN) stampStake(186, 20, 186, 20, 24, 22);
            if (midNW) stampStake(17, 111, 93, 66, 18, 21);
            if (midNE) stampStake(355, 111, 279, 66, 18, 21);
            if (showW) stampStake(17, 111, 17, 111, 20, 23);
            if (showE) stampStake(355, 111, 355, 111, 20, 23);
            if (midSE) stampStake(186, 202, 279, 156, 20, 22);
            if (midSW) stampStake(186, 202, 93, 156, 20, 22);
            if (showS) stampStake(186, 202, 186, 202, 24, 23);
          }

          const outIdx = (py * w + px) * 4;
          dst[outIdx] = Math.round(oR);
          dst[outIdx + 1] = Math.round(oG);
          dst[outIdx + 2] = Math.round(oB);
          dst[outIdx + 3] = Math.round(oA * 255);
        }
      }

      outCtx.putImageData(outImg, 0, 0);

      let finalBuilt: SpriteSource = outCanvas;
      if (this.toonEnabled) {
        try {
          const tooned = toonSprite(outCanvas, DEFAULT_TOON, false);
          if (tooned) finalBuilt = tooned;
        } catch {
          // Keep untooned canvas on fallback
        }
      }

      if (this.connectedFarmlandCache.size >= MAX_CONNECTED_FARMLAND_CACHE) {
        const oldestKey = this.connectedFarmlandCache.keys().next().value;
        if (oldestKey !== undefined) {
          const evicted = this.connectedFarmlandCache.get(oldestKey);
          if (evicted instanceof HTMLCanvasElement) {
            evicted.width = 1;
            evicted.height = 1;
          }
          const evictedMip = this.connectedFarmlandMips.get(oldestKey);
          if (evictedMip) {
            evictedMip.width = 1;
            evictedMip.height = 1;
          }
          this.connectedFarmlandCache.delete(oldestKey);
          this.connectedFarmlandMips.delete(oldestKey);
        }
      }
      this.connectedFarmlandCache.set(cacheKey, finalBuilt);
      built = finalBuilt;

      if (w >= 200 && h >= 200) {
        const mw = Math.max(64, Math.round(w * 0.5));
        const mh = Math.max(64, Math.round(h * 0.5));
        const mip = document.createElement('canvas');
        mip.width = mw;
        mip.height = mh;
        const mctx = mip.getContext('2d');
        if (mctx) {
          mctx.imageSmoothingEnabled = true;
          mctx.imageSmoothingQuality = 'high';
          mctx.drawImage(finalBuilt, 0, 0, mw, mh);
          this.connectedFarmlandMips.set(cacheKey, mip);
        }
      }
    }

    if (typeof targetWidthPx === 'number') {
      const mip = this.connectedFarmlandMips.get(cacheKey);
      if (mip && targetWidthPx <= mip.width * 1.15) {
        return mip;
      }
    }
    return built;
  }
}
