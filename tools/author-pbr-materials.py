#!/usr/bin/env python3
"""
tools/author-pbr-materials.py — Artist-Grade PBR-Lite Normal & Material Mask Authoring Pipeline.

Reads 120 Hero Landmark, Workshop, Cottage, Market Stall, Flora, Arch & Yule sprites from
`public/sprites/*.webp` (strictly READ-ONLY!) and authors pixel-accurate tangent Normal Maps
(`<key>_normal.webp`) + Semantic PBR Material Masks (`<key>_mask.webp`: R=emissive, G=specular,
B=snowCap, A=rainWet) under `public/materials/`, registering all 120 in
`public/materials/materials-manifest.json`.
"""

from __future__ import annotations

import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SPRITES_DIR = ROOT / "public" / "sprites"
OUT_DIR = ROOT / "public" / "materials"

# 120 Hero Landmarks, Workshops, Cottages, Stalls, Flora, Arches & Yule Showpieces (240 WebP maps total)
# Archetype tunes semantic HSV material detection (glass, hearth fire, lanterns, roofs, foliage)
HERO_MATERIAL_SPECS: dict[str, dict] = {
    # --- 24 Core Landmarks & Workshops ---
    "burrow_house_canon": {"emissive": "cottage_windows", "roof": "terracotta", "base_spec": 0.42, "snow": True},
    "molly_apple_bakery": {"emissive": "fire_hearth", "roof": "stone_oven", "base_spec": 0.36, "snow": True},
    "burrow_greenhouse_canon": {"emissive": "greenhouse_glow", "roof": "glass_dome", "base_spec": 0.78, "snow": True},
    "burrow_windmill_canon": {"emissive": "cottage_windows", "roof": "slate_cone", "base_spec": 0.44, "snow": True},
    "burrow_reed_pond_mill": {"emissive": "none", "roof": "water_mill", "base_spec": 0.62, "snow": True},
    "burrow_apple_orchard": {"emissive": "none", "roof": "foliage", "base_spec": 0.14, "snow": True},
    "burrow_cider_apiary": {"emissive": "cottage_windows", "roof": "warm_wood", "base_spec": 0.46, "snow": True},
    "burrow_self_knitting_loom": {"emissive": "cottage_windows", "roof": "warm_wood", "base_spec": 0.38, "snow": True},
    "burrow_owl_post": {"emissive": "cottage_windows", "roof": "terracotta", "base_spec": 0.40, "snow": True},
    "burrow_honeydukes_canon": {"emissive": "cottage_windows", "roof": "glazed_candy", "base_spec": 0.54, "snow": True},
    "burrow_broomsticks_canon": {"emissive": "cottage_windows", "roof": "slate_cone", "base_spec": 0.46, "snow": True},
    "burrow_feast_marquee": {"emissive": "festive_lanterns", "roof": "silk_canopy", "base_spec": 0.34, "snow": True},
    "arthur_ford_shed": {"emissive": "cottage_windows", "roof": "metal_car", "base_spec": 0.64, "snow": True},
    "hagrid_pumpkin_hut": {"emissive": "cottage_windows", "roof": "slate_cone", "base_spec": 0.38, "snow": True},
    "hogsmeade_stone_bridge": {"emissive": "festive_lanterns", "roof": "wet_stone", "base_spec": 0.48, "snow": True},
    "hogsmeade_harvest_fountain": {"emissive": "none", "roof": "water_mill", "base_spec": 0.72, "snow": True},
    "floo_fireplace_gate": {"emissive": "emerald_floo", "roof": "wet_stone", "base_spec": 0.56, "snow": True},
    "eeylops_owl_emporium": {"emissive": "cottage_windows", "roof": "slate_cone", "base_spec": 0.46, "snow": True},
    "dragon_lair": {"emissive": "fire_hearth", "roof": "wet_stone", "base_spec": 0.40, "snow": True},
    "phoenix_perch": {"emissive": "fire_hearth", "roof": "metal_car", "base_spec": 0.62, "snow": True},
    "unicorn_glade": {"emissive": "ice_magic", "roof": "water_mill", "base_spec": 0.58, "snow": True},
    "yule_mini_hogwarts_castle": {"emissive": "cottage_windows", "roof": "slate_cone", "base_spec": 0.56, "snow": False},
    "yule_goblet_blue_brazier": {"emissive": "ice_magic", "roof": "glass_dome", "base_spec": 0.84, "snow": False},
    "yule_ollivanders_shop": {"emissive": "cottage_windows", "roof": "slate_cone", "base_spec": 0.50, "snow": False},
    # --- 12 Farm Coops, Pastures, Docks & Magical Habitats ---
    "burrow_chicken_coop": {"emissive": "none", "roof": "warm_wood", "base_spec": 0.24, "snow": True},
    "burrow_puffskein_pasture": {"emissive": "none", "roof": "warm_wood", "base_spec": 0.22, "snow": True},
    "burrow_pumpkin_gnomes": {"emissive": "none", "roof": "foliage", "base_spec": 0.16, "snow": True},
    "burrow_flower_garden": {"emissive": "none", "roof": "foliage", "base_spec": 0.14, "snow": True},
    "burrow_animal_pasture": {"emissive": "none", "roof": "warm_wood", "base_spec": 0.20, "snow": True},
    "black_lake_boats": {"emissive": "festive_lanterns", "roof": "water_mill", "base_spec": 0.68, "snow": True},
    "butterbeer_cart": {"emissive": "festive_lanterns", "roof": "warm_wood", "base_spec": 0.44, "snow": True},
    "hagrid_bowtruckle": {"emissive": "none", "roof": "foliage", "base_spec": 0.16, "snow": True},
    "hippogriff_glade": {"emissive": "none", "roof": "wet_stone", "base_spec": 0.30, "snow": True},
    "niffler_den": {"emissive": "festive_lanterns", "roof": "metal_car", "base_spec": 0.58, "snow": True},
    "owlery_elf_hut": {"emissive": "cottage_windows", "roof": "terracotta", "base_spec": 0.40, "snow": True},
    "thestral_grove": {"emissive": "ice_magic", "roof": "foliage", "base_spec": 0.24, "snow": True},
    # --- 8 Signature Valley Trees & Enchanted Flora ---
    "whomping_willow": {"emissive": "none", "roof": "foliage", "base_spec": 0.12, "snow": True},
    "env_tree_oak": {"emissive": "none", "roof": "foliage", "base_spec": 0.10, "snow": True},
    "env_tree_pine": {"emissive": "none", "roof": "foliage", "base_spec": 0.10, "snow": True},
    "env_tree_magic": {"emissive": "ice_magic", "roof": "foliage", "base_spec": 0.22, "snow": True},
    "env_pine_snow": {"emissive": "none", "roof": "foliage", "base_spec": 0.16, "snow": False},
    "snowy_pines": {"emissive": "none", "roof": "foliage", "base_spec": 0.16, "snow": False},
    "env_bush_flowers": {"emissive": "none", "roof": "foliage", "base_spec": 0.10, "snow": True},
    "halloween_arch": {"emissive": "fire_hearth", "roof": "wet_stone", "base_spec": 0.38, "snow": True},
    # --- 16 Yule & Hogsmeade Luminous Centerpieces ---
    "yule_arthur_duck_sled": {"emissive": "festive_lanterns", "roof": "metal_car", "base_spec": 0.62, "snow": False},
    "yule_birch_fairy_grove": {"emissive": "festive_lanterns", "roof": "foliage", "base_spec": 0.24, "snow": False},
    "yule_blue_spruce_starlight": {"emissive": "ice_magic", "roof": "foliage", "base_spec": 0.30, "snow": False},
    "yule_burrow_gnome_snowman": {"emissive": "none", "roof": "warm_wood", "base_spec": 0.28, "snow": False},
    "yule_butterbeer_hot_cart": {"emissive": "festive_lanterns", "roof": "warm_wood", "base_spec": 0.48, "snow": False},
    "yule_castle_snowglobe": {"emissive": "ice_magic", "roof": "glass_dome", "base_spec": 0.86, "snow": False},
    "yule_christmas_roast_table": {"emissive": "festive_lanterns", "roof": "warm_wood", "base_spec": 0.44, "snow": False},
    "yule_crystal_banquet_table": {"emissive": "ice_magic", "roof": "glass_dome", "base_spec": 0.82, "snow": False},
    "yule_crystal_lotus_fountain_pot": {"emissive": "ice_magic", "roof": "glass_dome", "base_spec": 0.84, "snow": False},
    "yule_floating_candelabra": {"emissive": "fire_hearth", "roof": "metal_car", "base_spec": 0.72, "snow": False},
    "yule_floo_emerald_hearth": {"emissive": "emerald_floo", "roof": "wet_stone", "base_spec": 0.56, "snow": False},
    "yule_flourish_blotts_front": {"emissive": "cottage_windows", "roof": "slate_cone", "base_spec": 0.48, "snow": False},
    "yule_flying_car_tree": {"emissive": "festive_lanterns", "roof": "metal_car", "base_spec": 0.66, "snow": False},
    "yule_four_house_hourglasses": {"emissive": "festive_lanterns", "roof": "glass_dome", "base_spec": 0.82, "snow": False},
    "yule_four_house_pillar": {"emissive": "festive_lanterns", "roof": "wet_stone", "base_spec": 0.52, "snow": False},
    "yule_frost_rose_trellis": {"emissive": "ice_magic", "roof": "glass_dome", "base_spec": 0.64, "snow": False},
    # --- 10 Remaining Valley Farm Plots, Props, Flora & Boats ---
    "creature_feeder_toy": {"emissive": "none", "roof": "warm_wood", "base_spec": 0.28, "snow": True},
    "crop_plot_tilled": {"emissive": "none", "roof": "warm_wood", "base_spec": 0.10, "snow": True},
    "crop_plot_sprouts": {"emissive": "none", "roof": "foliage", "base_spec": 0.12, "snow": True},
    "env_flower_patch": {"emissive": "none", "roof": "foliage", "base_spec": 0.10, "snow": True},
    "env_mossy_rock": {"emissive": "none", "roof": "wet_stone", "base_spec": 0.34, "snow": True},
    "prop_construction_site": {"emissive": "none", "roof": "warm_wood", "base_spec": 0.24, "snow": True},
    "prop_ribbon_unveil": {"emissive": "festive_lanterns", "roof": "silk_canopy", "base_spec": 0.44, "snow": False},
    "prop_waterwheel_rotor": {"emissive": "none", "roof": "water_mill", "base_spec": 0.56, "snow": True},
    "prop_windmill_sails": {"emissive": "none", "roof": "warm_wood", "base_spec": 0.28, "snow": True},
    "vehicle_lake_boat": {"emissive": "festive_lanterns", "roof": "water_mill", "base_spec": 0.58, "snow": True},
    # --- 16 Cottages, Workshops, Coldframes, Shops & Grand Seasonal Landmarks ---
    "yule_great_hall_tree": {"emissive": "festive_lanterns", "roof": "foliage", "base_spec": 0.34, "snow": False},
    "yule_gringotts_dragon_dome": {"emissive": "fire_hearth", "roof": "glass_dome", "base_spec": 0.72, "snow": False},
    "yule_hogwarts_boathouse_ice": {"emissive": "ice_magic", "roof": "glass_dome", "base_spec": 0.78, "snow": False},
    "yule_hogwarts_snow_loco": {"emissive": "fire_hearth", "roof": "metal_car", "base_spec": 0.68, "snow": False},
    "yule_hogs_head_porch": {"emissive": "cottage_windows", "roof": "slate_cone", "base_spec": 0.46, "snow": False},
    "yule_lovegood_rook_house": {"emissive": "cottage_windows", "roof": "wet_stone", "base_spec": 0.48, "snow": False},
    "yule_puddifoot_tea_pavilion": {"emissive": "cottage_windows", "roof": "glazed_candy", "base_spec": 0.58, "snow": False},
    "yule_shell_cottage_mini": {"emissive": "cottage_windows", "roof": "terracotta", "base_spec": 0.52, "snow": False},
    "yule_shrieking_shack_hill": {"emissive": "cottage_windows", "roof": "slate_cone", "base_spec": 0.42, "snow": False},
    "yule_weasley_wheezes_facade": {"emissive": "festive_lanterns", "roof": "glazed_candy", "base_spec": 0.56, "snow": False},
    "yule_winter_flora_conservatory": {"emissive": "greenhouse_glow", "roof": "glass_dome", "base_spec": 0.80, "snow": False},
    "yule_zonkos_joke_corner": {"emissive": "cottage_windows", "roof": "glazed_candy", "base_spec": 0.54, "snow": False},
    "yule_vn_stone_cathedral": {"emissive": "cottage_windows", "roof": "wet_stone", "base_spec": 0.54, "snow": False},
    "yule_vn_nativity_grotto": {"emissive": "festive_lanterns", "roof": "wet_stone", "base_spec": 0.48, "snow": False},
    "yule_firewood_snow_shed": {"emissive": "none", "roof": "warm_wood", "base_spec": 0.30, "snow": False},
    "yule_sprout_winter_coldframe": {"emissive": "greenhouse_glow", "roof": "glass_dome", "base_spec": 0.74, "snow": False},
    # --- 12 Market Stalls, Carts, Booths & Street Furniture ---
    "yule_roasted_chestnut_stand": {"emissive": "fire_hearth", "roof": "warm_wood", "base_spec": 0.44, "snow": False},
    "yule_quill_wrapping_booth": {"emissive": "festive_lanterns", "roof": "warm_wood", "base_spec": 0.44, "snow": False},
    "yule_wizard_cracker_cart": {"emissive": "festive_lanterns", "roof": "glazed_candy", "base_spec": 0.50, "snow": False},
    "yule_honeydukes_winter_cabinet": {"emissive": "cottage_windows", "roof": "glass_dome", "base_spec": 0.66, "snow": False},
    "yule_molly_pudding_table": {"emissive": "fire_hearth", "roof": "warm_wood", "base_spec": 0.46, "snow": False},
    "yule_vn_banh_mi_soymilk_cart": {"emissive": "festive_lanterns", "roof": "metal_car", "base_spec": 0.52, "snow": False},
    "yule_vn_phin_coffee_cart": {"emissive": "festive_lanterns", "roof": "warm_wood", "base_spec": 0.50, "snow": False},
    "yule_vn_grilled_corn_stall": {"emissive": "fire_hearth", "roof": "warm_wood", "base_spec": 0.44, "snow": False},
    "yule_vn_hoian_lantern_stand": {"emissive": "festive_lanterns", "roof": "silk_canopy", "base_spec": 0.54, "snow": False},
    "yule_vn_christmas_cyclo": {"emissive": "festive_lanterns", "roof": "metal_car", "base_spec": 0.60, "snow": False},
    "yule_ministry_phonebox": {"emissive": "cottage_windows", "roof": "glass_dome", "base_spec": 0.70, "snow": False},
    "yule_owl_post_box": {"emissive": "festive_lanterns", "roof": "metal_car", "base_spec": 0.56, "snow": False},
    # --- 12 Arches, Lampposts, Walls, Hedges & Frozen Ponds/Fountains ---
    "yule_hogsmeade_arch": {"emissive": "festive_lanterns", "roof": "wet_stone", "base_spec": 0.50, "snow": False},
    "yule_hogsmeade_twin_lamp": {"emissive": "festive_lanterns", "roof": "metal_car", "base_spec": 0.72, "snow": False},
    "yule_lantern_stone_wall": {"emissive": "festive_lanterns", "roof": "wet_stone", "base_spec": 0.50, "snow": False},
    "yule_honeydukes_cane_arch": {"emissive": "festive_lanterns", "roof": "glazed_candy", "base_spec": 0.62, "snow": False},
    "yule_ice_swan_arch": {"emissive": "ice_magic", "roof": "glass_dome", "base_spec": 0.84, "snow": False},
    "yule_yuleball_ice_arch": {"emissive": "ice_magic", "roof": "glass_dome", "base_spec": 0.84, "snow": False},
    "yule_vn_bamboo_star_arch": {"emissive": "festive_lanterns", "roof": "warm_wood", "base_spec": 0.46, "snow": False},
    "yule_candy_cane_fence": {"emissive": "none", "roof": "glazed_candy", "base_spec": 0.54, "snow": False},
    "yule_holly_hedgerow": {"emissive": "none", "roof": "foliage", "base_spec": 0.16, "snow": False},
    "yule_ice_phoenix_fountain": {"emissive": "ice_magic", "roof": "glass_dome", "base_spec": 0.86, "snow": False},
    "yule_ice_stag_sculpture": {"emissive": "ice_magic", "roof": "glass_dome", "base_spec": 0.84, "snow": False},
    "yule_frozen_skate_pond": {"emissive": "ice_magic", "roof": "water_mill", "base_spec": 0.80, "snow": False},
    # --- 10 Orchards, Enchanted Trees, Magical Relics & Topiaries ---
    "yule_golden_mistletoe_oak": {"emissive": "festive_lanterns", "roof": "foliage", "base_spec": 0.24, "snow": False},
    "yule_holly_berry_tree": {"emissive": "none", "roof": "foliage", "base_spec": 0.20, "snow": False},
    "yule_dirigible_plum_tree": {"emissive": "festive_lanterns", "roof": "foliage", "base_spec": 0.28, "snow": False},
    "yule_silver_fir_trio": {"emissive": "ice_magic", "roof": "foliage", "base_spec": 0.26, "snow": False},
    "yule_weeping_frost_willow": {"emissive": "ice_magic", "roof": "foliage", "base_spec": 0.28, "snow": False},
    "yule_whomping_willow_winter": {"emissive": "none", "roof": "foliage", "base_spec": 0.18, "snow": False},
    "yule_hermione_bluebell_jars": {"emissive": "ice_magic", "roof": "glass_dome", "base_spec": 0.84, "snow": False},
    "yule_mirror_of_erised": {"emissive": "ice_magic", "roof": "metal_car", "base_spec": 0.80, "snow": False},
    "yule_sword_frozen_pool": {"emissive": "ice_magic", "roof": "water_mill", "base_spec": 0.82, "snow": False},
    "yule_stag_patronus_topiary": {"emissive": "ice_magic", "roof": "foliage", "base_spec": 0.36, "snow": False},
}


def _gauss_f32(arr: np.ndarray, radius: float) -> np.ndarray:
    im = Image.fromarray(np.clip(arr * 255.0, 0, 255).astype(np.uint8), mode="L")
    return np.asarray(im.filter(ImageFilter.GaussianBlur(radius=radius)), dtype=np.float32) / 255.0


def _sobel_xy(field: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    p = np.pad(field, 1, mode="edge")
    gx = (
        (p[:-2, 2:] + 2.0 * p[1:-1, 2:] + p[2:, 2:])
        - (p[:-2, :-2] + 2.0 * p[1:-1, :-2] + p[2:, :-2])
    ) * 0.25
    gy = (
        (p[2:, :-2] + 2.0 * p[2:, 1:-1] + p[2:, 2:])
        - (p[:-2, :-2] + 2.0 * p[:-2, 1:-1] + p[:-2, 2:])
    ) * 0.25
    return gx, gy


def _rgb_to_hsv(rgb: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    cmax = np.maximum(np.maximum(r, g), b)
    cmin = np.minimum(np.minimum(r, g), b)
    delta = cmax - cmin
    h = np.zeros_like(cmax)
    nz = delta > 1e-5
    rm = nz & (cmax == r)
    gm = nz & (cmax == g)
    bm = nz & (cmax == b)
    h[rm] = ((g[rm] - b[rm]) / delta[rm]) % 6.0
    h[gm] = ((b[gm] - r[gm]) / delta[gm]) + 2.0
    h[bm] = ((r[bm] - g[bm]) / delta[bm]) + 4.0
    h = (h / 6.0) % 1.0
    s = np.where(cmax > 1e-5, delta / np.maximum(cmax, 1e-5), 0.0)
    return h, s, cmax


def author_material_pair(key: str, spec: dict) -> dict | None:
    src_path = SPRITES_DIR / f"{key}.webp"
    if not src_path.exists():
        return None

    with Image.open(src_path) as im:
        rgba_full = im.convert("RGBA")
        orig_w, orig_h = rgba_full.size
        # Author at crisp half-res matching WebGL2 `normalAtlasSize` (max 256px)
        tw = max(32, round(orig_w * 0.5))
        th = max(32, round(orig_h * 0.5))
        rgba = np.asarray(rgba_full.resize((tw, th), Image.Resampling.LANCZOS), dtype=np.float32) / 255.0

    rgb = rgba[:, :, :3]
    alpha = rgba[:, :, 3]
    solid = alpha > 0.08
    h, s, v = _rgb_to_hsv(rgb)
    lum = rgb[:, :, 0] * 0.299 + rgb[:, :, 1] * 0.587 + rgb[:, :, 2] * 0.114

    # 1) Multi-scale volumetric 2.5D normal field:
    #    Combines macro silhouette depth, subtle vertical roof tilt, and outline-protected painted relief!
    a_s1 = _gauss_f32(alpha, 1.8)
    a_s2 = _gauss_f32(alpha, 5.5)
    a_s3 = _gauss_f32(alpha, 12.0)
    ax1, ay1 = _sobel_xy(a_s1)
    ax2, ay2 = _sobel_xy(a_s2)
    ax3, ay3 = _sobel_xy(a_s3)

    # Protect dark ink outlines (lum < 0.24) from creating inverted normal trenches
    ink_protect = np.clip((lum - 0.18) / 0.24, 0.0, 1.0)
    lum_clean = lum * ink_protect + _gauss_f32(lum, 2.2) * (1.0 - ink_protect)
    l_s1 = _gauss_f32(lum_clean, 1.0)
    l_s2 = _gauss_f32(lum_clean, 2.8)
    lx1, ly1 = _sobel_xy(l_s1)
    lx2, ly2 = _sobel_xy(l_s2)

    # Screen coords: +X right, +Y down. Empty alpha above => ay > 0 => normal points UP (negative Y).
    nx = -(ax1 * 1.1 + ax2 * 1.8 + ax3 * 1.6) - (lx1 * 1.25 + lx2 * 1.35)
    ny = -(ay1 * 1.1 + ay2 * 1.8 + ay3 * 1.6) - (ly1 * 1.25 + ly2 * 1.35)

    yy, xx = np.mgrid[0:th, 0:tw].astype(np.float32)
    u_norm = xx / max(1.0, tw - 1)
    v_norm = yy / max(1.0, th - 1)

    # Archetype-specific 3D volumetric form bias (curved glass dome, conical roof, soft foliage crown)
    roof_kind = spec["roof"]
    if roof_kind == "glass_dome":
        dome_x = (u_norm - 0.5) * 0.65
        dome_y = (v_norm - 0.38) * 0.72
        nx = nx * 0.75 + dome_x * 0.55
        ny = ny * 0.75 + dome_y * 0.55
    elif roof_kind in ("slate_cone", "terracotta", "glazed_candy"):
        upper = np.clip((0.55 - v_norm) / 0.45, 0.0, 1.0)
        nx += (u_norm - 0.5) * 0.34 * upper
        ny -= 0.26 * upper
    elif roof_kind == "foliage":
        dome_x = (u_norm - 0.5) * 0.52
        dome_y = (v_norm - 0.42) * 0.58
        nx = nx * 0.8 + dome_x * 0.45
        ny = ny * 0.8 + dome_y * 0.45

    nz = np.ones_like(nx)
    nlen = np.sqrt(nx * nx + ny * ny + nz * nz)
    nx = np.where(solid, nx / np.maximum(nlen, 1e-5), 0.0)
    ny = np.where(solid, ny / np.maximum(nlen, 1e-5), 0.0)
    nz = np.where(solid, nz / np.maximum(nlen, 1e-5), 1.0)

    normal_rgba = np.zeros((th, tw, 4), dtype=np.uint8)
    normal_rgba[:, :, 0] = np.clip((nx * 0.5 + 0.5) * 255.0, 0, 255).astype(np.uint8)
    normal_rgba[:, :, 1] = np.clip((ny * 0.5 + 0.5) * 255.0, 0, 255).astype(np.uint8)
    normal_rgba[:, :, 2] = np.clip((nz * 0.5 + 0.5) * 255.0, 0, 255).astype(np.uint8)
    normal_rgba[:, :, 3] = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)

    # 2) Semantic PBR Material Mask (R=Emissive, G=Specular/Gloss, B=SnowCap, A=RainWet)
    emissive = np.zeros((th, tw), dtype=np.float32)
    em_kind = spec["emissive"]
    local_bg = _gauss_f32(lum, 3.2)
    local_pop = np.clip((lum - local_bg - 0.04) / 0.22, 0.0, 1.0)

    if em_kind == "fire_hearth":
        # Strict roaring fire core (high luminance + bright orange-yellow hue + local contrast pop so wood tables/apples stay matte!)
        warm_fire = ((h >= 0.04) & (h <= 0.145)) & (s > 0.58) & (v > 0.72) & (local_pop > 0.14)
        if key == "molly_apple_bakery":
            # Restrict strictly to the stone oven firebox (upper-right quadrant), never the picnic table or apples
            warm_fire = warm_fire & (u_norm >= 0.58) & (u_norm <= 0.86) & (v_norm >= 0.24) & (v_norm <= 0.56)
        emissive = np.where(warm_fire, np.clip((v - 0.64) * 3.0, 0.0, 1.0), 0.0)
        emissive = _gauss_f32(emissive, 0.9) * 1.15
    elif em_kind == "emerald_floo":
        # Emerald Floo flame core (hue 0.28..0.48, vivid green/cyan glow)
        floo_green = ((h >= 0.26) & (h <= 0.49)) & (s > 0.36) & (v > 0.52)
        emissive = np.where(floo_green, np.clip((v - 0.42) * 2.1, 0.0, 1.0), 0.0)
        emissive = _gauss_f32(emissive, 1.0) * 1.12
    elif em_kind == "ice_magic":
        # Luminous sapphire / glacier cyan / bright pearl magic
        cool_glow = ((h >= 0.47) & (h <= 0.68)) & (s > 0.22) & (v > 0.64)
        bright_core = (v > 0.86) & (s < 0.35) & (local_pop > 0.25)
        emissive = np.where(cool_glow | bright_core, np.clip((v - 0.52) * 2.0, 0.0, 1.0), 0.0)
        emissive = _gauss_f32(emissive, 0.85) * 1.1
    elif em_kind == "greenhouse_glow":
        # Warm glowing doorway interior & luminous purple/gold magical specimens
        warm_door = ((h >= 0.06) & (h <= 0.16)) & (s > 0.34) & (v > 0.56) & (v_norm > 0.36)
        magic_bloom = ((h >= 0.70) & (h <= 0.85)) & (s > 0.35) & (v > 0.58)
        emissive = np.where(warm_door, 0.78, np.where(magic_bloom, 0.42, 0.0))
        emissive = _gauss_f32(emissive, 0.8)
    elif em_kind in ("cottage_windows", "festive_lanterns"):
        # Warm amber/honey window panes & hanging lanterns (strictly contrast-gated so pale walls never glow!)
        warm_pane = ((h >= 0.06) & (h <= 0.16)) & (s > 0.40) & (v > 0.64)
        sky_pane = ((h >= 0.52) & (h <= 0.65)) & (s > 0.18) & (v > 0.62) & (local_pop > 0.35)
        raw_w = np.where(warm_pane, 0.88 * (0.45 + 0.55 * local_pop), 0.0)
        if em_kind == "cottage_windows":
            raw_w = np.maximum(raw_w, np.where(sky_pane, 0.38, 0.0))
        emissive = _gauss_f32(raw_w, 0.65)

    emissive = np.clip(np.where(solid, emissive, 0.0), 0.0, 1.0)

    # G channel: Semantic Specular / Glossiness
    base_spec = float(spec["base_spec"])
    gloss = np.full((th, tw), base_spec, dtype=np.float32)

    # Suppress specular on lush organic green foliage (trees/bushes/moss) so leaves never look glossy plastic
    is_green_foliage = ((h >= 0.18) & (h <= 0.42)) & (s > 0.25) & (v < 0.85)
    if roof_kind != "glass_dome":
        gloss = np.where(is_green_foliage, np.minimum(gloss, 0.11), gloss)

    # Boost specular on glass panes, crystal water, turquoise Ford Anglia metal, terracotta roof glazes
    if roof_kind == "glass_dome":
        is_glass = ((h >= 0.36) & (h <= 0.62)) & (v > 0.48)
        gloss = np.where(is_glass, 0.88 + 0.08 * v, 0.34)
    elif roof_kind == "water_mill":
        is_water = ((h >= 0.46) & (h <= 0.64)) & (s > 0.16)
        gloss = np.where(is_water, 0.86, 0.28)
    elif roof_kind == "metal_car":
        is_cyan_car = ((h >= 0.42) & (h <= 0.58)) & (s > 0.22)
        gloss = np.where(is_cyan_car, 0.85, 0.36)
    elif roof_kind == "terracotta":
        is_tile = ((h <= 0.09) | (h >= 0.94)) & (s > 0.35) & (v > 0.36)
        gloss = np.where(is_tile, 0.56 + 0.16 * np.clip(-ny, 0.0, 1.0), 0.26)
    elif roof_kind == "slate_cone":
        is_slate = ((h >= 0.50) & (h <= 0.68)) & (v < 0.72)
        gloss = np.where(is_slate, 0.58 + 0.18 * np.clip(-ny, 0.0, 1.0), 0.28)
    elif roof_kind == "glazed_candy":
        gloss = np.where(v > 0.55, 0.66, 0.32)

    gloss = np.clip(np.where(solid, gloss * (0.72 + 0.38 * lum), 0.0), 0.04, 0.96)

    # B channel: Winter snow cap weight (upward roof surfaces, zero on windows & pre-snowed yule_*)
    if spec["snow"]:
        upward = np.clip((-ny - 0.08) / 0.42, 0.0, 1.0)
        height_gate = np.clip((0.78 - v_norm) / 0.32, 0.0, 1.0)
        snow_mask = np.clip(upward * height_gate * (1.0 - emissive) * ink_protect, 0.0, 1.0)
    else:
        snow_mask = np.zeros((th, tw), dtype=np.float32)

    # A channel: Rain wetness responsiveness (higher on roofs/exposed tops)
    rain_wet = np.clip(0.55 + 0.45 * np.clip(-ny + 0.2, 0.0, 1.0), 0.0, 1.0)
    rain_wet = np.where(solid, rain_wet, 0.0)

    mask_rgba = np.zeros((th, tw, 4), dtype=np.uint8)
    mask_rgba[:, :, 0] = np.clip(emissive * 255.0, 0, 255).astype(np.uint8)
    mask_rgba[:, :, 1] = np.clip(gloss * 255.0, 0, 255).astype(np.uint8)
    mask_rgba[:, :, 2] = np.clip(snow_mask * 255.0, 0, 255).astype(np.uint8)
    mask_rgba[:, :, 3] = np.clip(rain_wet * 255.0, 0, 255).astype(np.uint8)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    normal_name = f"{key}_normal.webp"
    mask_name = f"{key}_mask.webp"
    Image.fromarray(normal_rgba, mode="RGBA").save(OUT_DIR / normal_name, format="WEBP", quality=88, method=6)
    Image.fromarray(mask_rgba, mode="RGBA").save(OUT_DIR / mask_name, format="WEBP", quality=88, method=6)

    return {
        "normal": normal_name,
        "mask": mask_name,
        "authoredRes": max(orig_w, orig_h),
    }


def main() -> None:
    entries: dict[str, dict] = {}
    total_bytes = 0
    for key, spec in HERO_MATERIAL_SPECS.items():
        res = author_material_pair(key, spec)
        if res:
            entries[key] = res
            total_bytes += (OUT_DIR / res["normal"]).stat().st_size
            total_bytes += (OUT_DIR / res["mask"]).stat().st_size

    manifest = {
        "version": 1,
        "note": f"Authored PBR-Lite Normal & Material Mask maps for {len(entries)} Hero Landmarks, Workshops, Flora & Yule Showpieces.",
        "entries": entries,
    }
    (OUT_DIR / "materials-manifest.json").write_text(
        json.dumps(manifest, indent=2), encoding="utf-8"
    )
    print(
        f"✓ Authored {len(entries) * 2} PBR-Lite maps ({len(entries)} hero landmarks, "
        f"{total_bytes / 1024:.1f} KB total) -> {OUT_DIR}"
    )


if __name__ == "__main__":
    main()
