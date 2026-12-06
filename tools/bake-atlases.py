#!/usr/bin/env python3
"""
tools/bake-atlases.py — Read-only Offline World Sprite Atlas & 1-Bit Alpha Hitmask Baker.

- Strictly READ-ONLY on `public/sprites/*.webp` (never modifies artist files).
- Shelf-packs all world sprites (excluding UI/Match-3 icons `m3_*`, `ui_icon_*`)
  into 2048x2048 GPU `TEXTURE_2D_ARRAY` layers with 4px bleed-safe padding for
  4-level trilinear mipmaps and 2-tier mobile-safe resolution matching
  `resolveWebGL2SpriteMaxDim` (`webgl2WorldRenderer.ts`).
- Applies the exact `applyGroundBlend` alpha-dissolve rules from
  `src/engine/groundBlend.ts` (including `PLINTH_KEYS` at 18% depth and
  `GROUND_BLEND_KEYS` / `yule_*` at 5.5% depth) before compositing.
- Emits by default:
    * `public/atlases/world_atlas_0.webp`, `world_atlas_1.webp`, ...
      (pre-composited RGBA WebP sheets; chunked into 2048x256 GPU-uploadable
      strips when `--max-webp-kb` > 0 so every file stays <= 150 KB for HPVN)
    * `public/atlases/atlas-manifest.json` (OfflineAtlasManifest v1 with `pages` & `pageRects`)
    * `public/atlases/hitmasks.bin`        (1/4-res 1-bit alpha hitmasks, binary codec `HITM` v1)
- Optional `--ktx2`: invokes `toktx` to transcode ASTC 4x4 / ETC2 `.ktx2` layers.
"""

from __future__ import annotations

import argparse
import hashlib
import io
import json
import math
import re
import shutil
import struct
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image

ATLAS_SIZE = 2048
ATLAS_PAD = 4
DEFAULT_BASE_MAX_DIM = 320
DEFAULT_STRIP_HEIGHT = 256
DEFAULT_MAX_WEBP_KB = 146
HITMASK_MAGIC = 0x4D544948  # 'HITM' little-endian
HITMASK_VERSION = 1
HITMASK_DOWNSAMPLE = 4
ALPHA_THRESHOLD = 28

BLEND_DEPTH = 0.055
PLINTH_DEPTH = 0.18

# Fallback sets synchronized with `src/engine/groundBlend.ts`
FALLBACK_GROUND_BLEND_KEYS = {
    "niffler_den",
    "hippogriff_glade",
    "phoenix_perch",
    "dragon_lair",
    "hagrid_bowtruckle",
    "owlery_elf_hut",
    "butterbeer_cart",
    "halloween_arch",
    "snowy_pines",
    "creature_feeder_toy",
    "floo_fireplace_gate",
    "eeylops_owl_emporium",
    "thestral_grove",
    "unicorn_glade",
    "whomping_willow",
    "burrow_house_canon",
    "arthur_ford_shed",
    "molly_apple_bakery",
    "burrow_owl_post",
    "burrow_self_knitting_loom",
    "burrow_cider_apiary",
    "burrow_windmill_canon",
    "burrow_reed_pond_mill",
    "burrow_apple_orchard",
    "burrow_chicken_coop",
    "burrow_puffskein_pasture",
    "burrow_greenhouse_canon",
    "hagrid_pumpkin_hut",
    "hogsmeade_stone_bridge",
    "burrow_honeydukes_canon",
    "burrow_broomsticks_canon",
    "hogsmeade_harvest_fountain",
    "burrow_feast_marquee",
    "burrow_pumpkin_gnomes",
    "burrow_flower_garden",
    "burrow_animal_pasture",
    "crop_plot_tilled",
    "crop_plot_sprouts",
    "crop_plot_stone_tilled",
    "crop_plot_stone_sprouts",
    "crop_plot_brick_tilled",
    "crop_plot_brick_sprouts",
    "crop_plot_herb_tilled",
    "crop_plot_herb_sprouts",
    "burrow_oak_picket_fence",
    "burrow_boxwood_hedge_fence",
    "burrow_cobble_wall_fence",
    "burrow_flower_arch_gate",
    "env_tree_oak",
    "env_tree_pine",
    "env_tree_magic",
    "env_tree_sakura",
    "env_tree_autumn_maple",
    "env_tree_weeping_willow",
    "env_tree_golden_birch",
    "env_tree_lemon_citrus",
    "env_bush_flowers",
    "env_bush_lavender_stone",
    "env_flower_patch",
    "env_mossy_rock",
    "env_pine_snow",
    "prop_construction_site",
    "prop_wooden_well",
    "prop_scarecrow_pumpkin",
    "prop_stone_bench_lantern",
    "prop_hay_cart_decor",
    "catalog_marble_bench",
    "catalog_floating_candles_post",
    "catalog_patronus_ward_lantern",
}

FALLBACK_PLINTH_KEYS = {
    "yule_mini_hogwarts_castle",
    "yule_hogwarts_boathouse_ice",
}


def load_ground_blend_sets(repo_root: Path) -> tuple[set[str], set[str]]:
    gb_path = repo_root / "src" / "engine" / "groundBlend.ts"
    if not gb_path.exists():
        return set(FALLBACK_GROUND_BLEND_KEYS), set(FALLBACK_PLINTH_KEYS)

    text = gb_path.read_text(encoding="utf-8")
    gb_match = re.search(r"const\s+GROUND_BLEND_KEYS\s*=\s*new\s+Set\(\[(.*?)\]\)", text, re.S)
    pl_match = re.search(r"const\s+PLINTH_KEYS\s*=\s*new\s+Set<string>\(\[(.*?)\]\)", text, re.S)

    gb_keys = (
        set(re.findall(r"'([^']+)'", gb_match.group(1)))
        if gb_match
        else set(FALLBACK_GROUND_BLEND_KEYS)
    )
    pl_keys = (
        set(re.findall(r"'([^']+)'", pl_match.group(1)))
        if pl_match
        else set(FALLBACK_PLINTH_KEYS)
    )
    return gb_keys, pl_keys


def load_catalog_dims(repo_root: Path) -> dict[str, tuple[int, int, str]]:
    """Parse (width, height, category) from `src/data/catalog.ts` for 2-tier mobile packing."""
    cat_path = repo_root / "src" / "data" / "catalog.ts"
    dims: dict[str, tuple[int, int, str]] = {}
    if not cat_path.exists():
        return dims
    text = cat_path.read_text(encoding="utf-8")
    for m in re.finditer(
        r"id:\s*'([^']+)'[\s\S]{0,500}?category:\s*'([^']+)'[\s\S]{0,400}?width:\s*(\d+),\s*height:\s*(\d+)",
        text,
    ):
        dims[m.group(1)] = (int(m.group(3)), int(m.group(4)), m.group(2))
    for m in re.finditer(
        r"yuleDecor\(\s*'([^']+)'\s*,\s*'[^']*'\s*,\s*'[^']*'\s*,\s*(\d+)\s*,\s*(\d+)",
        text,
    ):
        dims[m.group(1)] = (int(m.group(2)), int(m.group(3)), "decor")
    return dims


def should_apply_ground_blend(key: str, ground_blend_keys: set[str]) -> bool:
    return (
        key in ground_blend_keys
        or key.startswith(("yule_", "fence_", "house_", "crop_plot_", "env_tree_"))
    )


def apply_ground_blend_rgba(
    rgba: Image.Image,
    key: str,
    plinth_keys: set[str],
) -> Image.Image:
    """Exact NumPy mirror of `applyGroundBlend()` in `src/engine/groundBlend.ts`."""
    arr = np.asarray(rgba, dtype=np.uint8).copy()
    h, _w, _ = arr.shape
    if h == 0:
        return rgba

    alpha = arr[:, :, 3]
    opaque_rows = np.flatnonzero((alpha > 8).any(axis=1))
    if opaque_rows.size == 0:
        return rgba
    lowest = int(opaque_rows[-1])

    if key in plinth_keys:
        depth = max(6, round(h * PLINTH_DEPTH))
    else:
        depth = max(4, round(h * BLEND_DEPTH))
    top = max(0, lowest - depth)
    span = max(1, lowest - top)

    for y in range(top, lowest + 1):
        t = (y - top) / span
        fade = max(0.0, min(1.0, (t - 0.35) / 0.65))
        mul = 1.0 - fade * fade
        if mul >= 1.0:
            continue
        row = alpha[y]
        nz = row > 0
        if np.any(nz):
            # Match JS Math.round(a * mul) (half-up for non-negative values)
            row[nz] = np.floor(row[nz].astype(np.float64) * mul + 0.5).astype(np.uint8)

    # Zero RGB on fully transparent pixels for optimal WebP compression & zero color bleed
    arr[arr[:, :, 3] == 0, :3] = 0
    return Image.fromarray(arr, mode="RGBA")


def resolve_sprite_max_dim(
    key: str,
    base_max_dim: int,
    catalog_dims: dict[str, tuple[int, int, str]],
) -> int:
    """Matches `resolveWebGL2SpriteMaxDim` in `src/render/webgl2/webgl2WorldRenderer.ts`."""
    if (
        "_walk" in key
        or "_idle" in key
        or key.startswith(
            (
                "beast_",
                "villager_",
                "staff_",
                "guest_",
                "ui_icon_",
                "m3_",
                "catalog_",
                "env_",
                "fence_",
                "res_",
                "ui_",
                "crest-",
                "npc_",
                "item_",
            )
        )
        or (
            key.startswith("prop_")
            and key not in ("prop_construction_site", "prop_hay_cart_decor")
        )
        or key == "vehicle_lake_boat"
    ):
        return min(base_max_dim, 128)
    if (
        key.startswith(("conn:", "crop_plot_", "house_"))
        or key in ("prop_construction_site", "prop_hay_cart_decor")
    ):
        return min(base_max_dim, 160)
    if key in catalog_dims:
        cw, ch, cat = catalog_dims[key]
        if cw <= 1 and ch <= 1:
            return min(base_max_dim, 128)
        if cw <= 2 and ch <= 2 and cat == "decor":
            return min(base_max_dim, 160)
    return base_max_dim


def pack_1bit_hitmask(alpha: np.ndarray) -> tuple[int, int, bytes]:
    h, w = alpha.shape
    cols = max(8, round(w * 0.25)) if w >= 32 else max(1, math.ceil(w / HITMASK_DOWNSAMPLE))
    rows = max(8, round(h * 0.25)) if h >= 32 else max(1, math.ceil(h / HITMASK_DOWNSAMPLE))
    im = Image.fromarray(alpha, mode="L").resize((cols, rows), Image.Resampling.BILINEAR)
    arr = np.asarray(im, dtype=np.uint8)
    flat = (arr >= ALPHA_THRESHOLD).reshape(-1)
    total = flat.size
    out = bytearray(math.ceil(total / 8))
    nz = np.flatnonzero(flat)
    for idx in nz.tolist():
        out[idx >> 3] |= 1 << (idx & 7)
    return cols, rows, bytes(out)


def encode_hitmasks_bin(records: list[tuple[int, int, int, int, int, bytes]]) -> bytes:
    parts = [struct.pack("<IHHI", HITMASK_MAGIC, HITMASK_VERSION, len(records), 0)]
    for rid, cols, rows, orig_w, orig_h, bits in records:
        parts.append(struct.pack("<HHHHHH", rid, cols, rows, orig_w, orig_h, len(bits)))
        parts.append(bits)
    return b"".join(parts)


def encode_webp_within_budget(
    img: Image.Image,
    max_bytes: int,
    quality_ladder: tuple[int, ...] = (82, 78, 74, 70, 66, 62, 56, 50),
) -> tuple[bytes, int]:
    """Encodes straight-RGBA WebP with adaptive quality stepping to honor per-file size caps."""
    best_data = b""
    best_q = quality_ladder[-1]
    for q in quality_ladder:
        buf = io.BytesIO()
        aq = min(90, q + 6)
        img.save(buf, format="WEBP", quality=q, alpha_quality=aq, method=6)
        data = buf.getvalue()
        best_data = data
        best_q = q
        if max_bytes <= 0 or len(data) <= max_bytes:
            return data, q
    return best_data, best_q


def try_transcode_ktx2(layer_images: list[Image.Image], out_dir: Path) -> dict[str, list[str]]:
    toktx = shutil.which("toktx")
    if not toktx:
        print("ℹ [bake-atlases] `toktx` not found on PATH — skipping KTX2 transcoding.")
        return {}

    variants: dict[str, list[str]] = {"astc": [], "bc7": [], "etc2": []}
    with tempfile.TemporaryDirectory(prefix="hangsoc_ktx2_") as tmp:
        tmp_path = Path(tmp)
        for idx, im in enumerate(layer_images):
            src_png = tmp_path / f"world_L{idx}.png"
            im.save(src_png, format="PNG")

            astc_name = f"world_astc_L{idx}.ktx2"
            subprocess.run(
                [
                    toktx, "--t2", "--encode", "astc", "--astc_blk_d", "4x4",
                    "--genmipmap", "--srgb", str(out_dir / astc_name), str(src_png),
                ],
                check=True,
            )
            variants["astc"].append(astc_name)

            etc2_name = f"world_etc2_L{idx}.ktx2"
            subprocess.run(
                [
                    toktx, "--t2", "--bcmp",
                    "--genmipmap", "--srgb", str(out_dir / etc2_name), str(src_png),
                ],
                check=False,
            )
            if (out_dir / etc2_name).exists():
                variants["etc2"].append(etc2_name)
    return {k: v for k, v in variants.items() if v}


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--sprites", default="public/sprites")
    parser.add_argument("--out", default="public/atlases")
    parser.add_argument("--base-max-dim", type=int, default=DEFAULT_BASE_MAX_DIM)
    parser.add_argument(
        "--strip-height",
        type=int,
        default=DEFAULT_STRIP_HEIGHT,
        help="Horizontal strip height per WebP sheet (256 keeps every sheet <= 150 KB; 2048 emits 1 file/layer).",
    )
    parser.add_argument(
        "--max-webp-kb",
        type=int,
        default=DEFAULT_MAX_WEBP_KB,
        help="Max KB per emitted WebP sheet (0 disables cap; default 146 KB honors HPVN <= 150 KB gate).",
    )
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--ktx2", action="store_true")
    args = parser.parse_args()

    repo_root = Path(__file__).resolve().parent.parent
    sprites_dir = Path(args.sprites).resolve()
    out_dir = Path(args.out).resolve()
    if not sprites_dir.exists():
        raise SystemExit(f"❌ Missing sprites directory: {sprites_dir}")

    ground_blend_keys, plinth_keys = load_ground_blend_sets(repo_root)
    catalog_dims = load_catalog_dims(repo_root)

    files = sorted(
        p for p in sprites_dir.iterdir()
        if p.is_file() and p.suffix.lower() in (".webp", ".png")
    )

    # HUD / DOM-only sprites (matching tools/validate-sprites.mjs DOM_ONLY_PREFIXES) never enter WebGL2 world atlas
    DOM_ONLY_PREFIXES = ("m3_", "ui_icon_", "ui_", "res_", "crest-", "item_")
    items = []
    for p in files:
        key = p.stem
        if key.startswith(DOM_ONLY_PREFIXES):
            continue
        with Image.open(p) as im:
            orig_w, orig_h = im.size
        max_dim = resolve_sprite_max_dim(key, args.base_max_dim, catalog_dims)
        scale = min(1.0, max_dim / max(1, orig_w, orig_h))
        pw = max(4, round(orig_w * scale))
        ph = max(4, round(orig_h * scale))
        items.append((key, p, orig_w, orig_h, pw, ph))

    # Tight shelf packing (descending height -> width -> key for determinism)
    items.sort(key=lambda x: (-x[5], -x[4], x[0]))

    layer = 0
    cur_x = ATLAS_PAD
    cur_y = ATLAS_PAD
    row_h = 0

    entries = []
    hitmask_records = []
    running_offset = 12
    layer_images: list[Image.Image] = []

    for sid, (key, path, orig_w, orig_h, pw, ph) in enumerate(items):
        if cur_x + pw + ATLAS_PAD > ATLAS_SIZE:
            cur_x = ATLAS_PAD
            cur_y += row_h + ATLAS_PAD
            row_h = 0
        if cur_y + ph + ATLAS_PAD > ATLAS_SIZE:
            layer += 1
            cur_x = ATLAS_PAD
            cur_y = ATLAS_PAD
            row_h = 0

        x, y = cur_x, cur_y
        cur_x += pw + ATLAS_PAD
        row_h = max(row_h, ph)

        gblend = should_apply_ground_blend(key, ground_blend_keys)
        with Image.open(path) as im:
            rgba = im.convert("RGBA")
            alpha = np.asarray(rgba.getchannel("A"), dtype=np.uint8)
            cols, rows, bits = pack_1bit_hitmask(alpha)
            if not args.dry_run:
                while len(layer_images) <= layer:
                    layer_images.append(Image.new("RGBA", (ATLAS_SIZE, ATLAS_SIZE), (0, 0, 0, 0)))
                blended = apply_ground_blend_rgba(rgba, key, plinth_keys) if gblend else rgba
                if not gblend:
                    arr = np.asarray(blended, dtype=np.uint8).copy()
                    arr[arr[:, :, 3] == 0, :3] = 0
                    blended = Image.fromarray(arr, mode="RGBA")
                placed = (
                    blended
                    if (pw == orig_w and ph == orig_h)
                    else blended.resize((pw, ph), Image.Resampling.LANCZOS)
                )
                layer_images[layer].paste(placed, (x, y))

        entries.append(
            {
                "id": sid,
                "key": key,
                "layer": layer,
                "x": x,
                "y": y,
                "w": pw,
                "h": ph,
                "origW": orig_w,
                "origH": orig_h,
                "groundBlended": gblend,
                "hitmaskByteOffset": running_offset,
                "hitmaskCols": cols,
                "hitmaskRows": rows,
            }
        )
        hitmask_records.append((sid, cols, rows, orig_w, orig_h, bits))
        running_offset += 12 + len(bits)

    total_layers = layer + 1 if entries else 0
    hitmask_bin = encode_hitmasks_bin(hitmask_records)

    manifest: dict = {
        "version": 1,
        "atlasSize": ATLAS_SIZE,
        "layers": total_layers,
        "pad": ATLAS_PAD,
        "pages": [],
        "pageRects": [],
        "entries": entries,
    }

    if args.dry_run:
        print(
            f"✓ [bake-atlases --dry-run] Packed {len(entries)} world WebP sprites into "
            f"{total_layers} TEXTURE_2D_ARRAY layers ({ATLAS_SIZE}x{ATLAS_SIZE}), "
            f"hitmasks.bin = {len(hitmask_bin) / 1024:.1f} KB"
        )
        return

    out_dir.mkdir(parents=True, exist_ok=True)
    # Remove any stale world_atlas_*.webp files from previous bakes
    for old_sheet in out_dir.glob("world_atlas_*.webp"):
        old_sheet.unlink()

    strip_h = max(64, min(ATLAS_SIZE, int(args.strip_height)))
    max_bytes = max(0, int(args.max_webp_kb) * 1024)

    pages: list[str] = []
    page_rects: list[dict[str, int]] = []
    page_sizes: list[int] = []
    page_qualities: list[int] = []
    bundle_hasher = hashlib.sha256()

    for l_idx, layer_img in enumerate(layer_images):
        for sy in range(0, ATLAS_SIZE, strip_h):
            sh = min(strip_h, ATLAS_SIZE - sy)
            crop = layer_img.crop((0, sy, ATLAS_SIZE, sy + sh))
            if crop.getbbox() is None:
                continue
            page_idx = len(pages)
            filename = f"world_atlas_{page_idx}.webp"
            webp_bytes, used_q = encode_webp_within_budget(crop, max_bytes)
            (out_dir / filename).write_bytes(webp_bytes)
            bundle_hasher.update(filename.encode("utf-8"))
            bundle_hasher.update(webp_bytes)
            pages.append(f"atlases/{filename}")
            page_rects.append({"layer": l_idx, "x": 0, "y": sy, "w": ATLAS_SIZE, "h": sh})
            page_sizes.append(len(webp_bytes))
            page_qualities.append(used_q)

    manifest["pages"] = pages
    manifest["pageRects"] = page_rects

    if args.ktx2 and layer_images:
        ktx2_variants = try_transcode_ktx2(layer_images, out_dir)
        if ktx2_variants:
            manifest["ktx2MipLevels"] = int(math.log2(ATLAS_SIZE)) + 1
            manifest["ktx2Layers"] = ktx2_variants

    bundle_hasher.update(hitmask_bin)
    bundle_hasher.update(
        json.dumps({"pageRects": page_rects, "entries": entries}, separators=(",", ":")).encode("utf-8")
    )
    manifest["buildHash"] = bundle_hasher.hexdigest()[:12]

    (out_dir / "atlas-manifest.json").write_text(
        json.dumps(manifest, separators=(",", ":")), encoding="utf-8"
    )
    (out_dir / "hitmasks.bin").write_bytes(hitmask_bin)

    total_kb = sum(page_sizes) / 1024.0
    max_kb = (max(page_sizes) / 1024.0) if page_sizes else 0.0
    avg_q = (sum(page_qualities) / len(page_qualities)) if page_qualities else 0.0
    print(
        f"✓ [bake-atlases] Packed {len(entries)} world sprites into {total_layers}x{ATLAS_SIZE}x{ATLAS_SIZE} GPU layers "
        f"({len(pages)} WebP sheets, total {total_kb:.1f} KB, max {max_kb:.1f} KB/sheet, avg q={avg_q:.1f}, buildHash={manifest['buildHash']}) + "
        f"hitmasks.bin ({len(hitmask_bin) / 1024:.1f} KB) -> {out_dir}"
    )


if __name__ == "__main__":
    main()
