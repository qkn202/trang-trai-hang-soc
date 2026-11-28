#!/usr/bin/env python3
"""
tools/build-workshop-and-beast-spine.py — Artist & Tech-Artist Multi-Part Spine 2D Bundle Builder.

Generates two complete Spine 4.1/4.2 bundles under `public/paintings/spine/`:
  1. `workshops.skel.json` + `workshops.atlas` + `workshops_atlas.webp`
     Articulated kinetic attachments for 6 core workshops (`molly_apple_bakery`,
     `burrow_cider_apiary`, `burrow_self_knitting_loom`, `burrow_windmill_canon`,
     `burrow_broomsticks_canon`, `burrow_reed_pond_mill`) with `idle`, `working`, `ready` clips.
  2. `beasts.skel.json` + `beasts.atlas` + `beasts_atlas.webp`
     Multi-part separated `body` + `head` + `accent` Spine rigs for 6 core creatures
     (`hen`, `sheep`, `cow`, `puffskein`, `niffler`, `phoenix`) built READ-ONLY from
     `public/sprites/beast_*.webp` using harmonic diffusion overpaint (zero vertical smearing!).
"""

from __future__ import annotations

import json
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SPRITES_DIR = ROOT / "public" / "sprites"
FX_ATLAS_PATH = ROOT / "public" / "paintings" / "fx_particle_atlas.webp"
OUT_DIR = ROOT / "public" / "paintings" / "spine"


def _crop_fx_cell(fx: Image.Image, idx: int, out_size: int) -> Image.Image:
    col = idx & 3
    row = idx >> 2
    cell = fx.crop((col * 128, row * 128, (col + 1) * 128, (row + 1) * 128))
    return cell.resize((out_size, out_size), Image.Resampling.LANCZOS)


def _draw_honeybee(size: int = 64) -> Image.Image:
    s = size * 2
    im = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    # Soft sunlit translucent wings with warm highlight
    d.ellipse([36, 16, 78, 60], fill=(224, 246, 255, 200), outline=(126, 188, 224, 230), width=4)
    d.ellipse([44, 22, 68, 44], fill=(255, 255, 255, 165))
    d.ellipse([58, 20, 98, 64], fill=(238, 250, 255, 210), outline=(136, 198, 234, 230), width=4)
    d.ellipse([66, 26, 88, 48], fill=(255, 255, 255, 175))
    # Plump golden honeybee body with warm shadow & specular belly
    d.ellipse([26, 48, 106, 98], fill=(214, 146, 22, 255), outline=(66, 38, 18, 255), width=6)
    d.ellipse([32, 52, 100, 88], fill=(250, 198, 44, 255))
    d.ellipse([38, 56, 90, 72], fill=(255, 234, 128, 210))
    # Cocoa velvet stripes
    d.rounded_rectangle([54, 51, 66, 95], radius=4, fill=(68, 38, 18, 245))
    d.rounded_rectangle([76, 52, 88, 94], radius=4, fill=(68, 38, 18, 245))
    # Glossy eye + rosy cheek
    d.ellipse([36, 62, 48, 74], fill=(42, 22, 10, 255))
    d.ellipse([38, 64, 43, 69], fill=(255, 255, 255, 255))
    d.ellipse([44, 75, 52, 81], fill=(242, 122, 92, 160))
    return im.resize((size, size), Image.Resampling.LANCZOS)


def _draw_knitting_needle(size: int = 72, mirrored: bool = False) -> Image.Image:
    s = size * 2
    im = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    # Warm polished birchwood knitting needle with deep cocoa outline & cream specular ridge
    d.line([(24, 120), (116, 28)], fill=(66, 36, 18, 255), width=16)
    d.line([(26, 118), (114, 30)], fill=(198, 134, 58, 255), width=9)
    d.line([(28, 115), (112, 31)], fill=(246, 204, 132, 220), width=3)
    # Hammered brass spherical pommel with warm glow
    d.ellipse([98, 12, 132, 46], fill=(198, 138, 34, 255), outline=(74, 42, 18, 255), width=5)
    d.ellipse([103, 16, 126, 39], fill=(246, 196, 66, 255))
    d.ellipse([107, 19, 118, 30], fill=(255, 248, 210, 235))
    out = im.resize((size, size), Image.Resampling.LANCZOS)
    return out.transpose(Image.Transpose.FLIP_LEFT_RIGHT) if mirrored else out


def _draw_scarf_banner(size: int = 72, crimson: bool = True) -> Image.Image:
    s = size * 2
    im = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    base = (158, 30, 36, 252) if crimson else (218, 168, 72, 248)
    hi = (204, 52, 56, 255) if crimson else (246, 210, 118, 255)
    trim = (244, 194, 58, 255) if crimson else (164, 104, 36, 255)
    trim_hi = (255, 232, 136, 240) if crimson else (204, 146, 66, 230)
    pts = [(32, 20), (108, 20), (116, 110), (72, 128), (28, 110)]
    d.polygon(pts, fill=base, outline=(68, 38, 18, 255))
    d.line(pts + [pts[0]], fill=(68, 38, 18, 255), width=6)
    d.polygon([(38, 26), (96, 26), (102, 104), (72, 118), (36, 104)], fill=hi)
    d.rectangle([34, 82, 110, 98], fill=trim)
    d.rectangle([38, 84, 98, 90], fill=trim_hi)
    d.rectangle([34, 44, 110, 58], fill=trim)
    d.rectangle([38, 46, 98, 51], fill=trim_hi)
    return im.resize((size, size), Image.Resampling.LANCZOS)


def _draw_foam_cluster(size: int = 72, golden: bool = False) -> Image.Image:
    s = size * 2
    im = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    shadow = (232, 186, 102, 235) if golden else (138, 202, 240, 230)
    mid = (255, 240, 192, 245) if golden else (222, 246, 255, 240)
    hi = (255, 252, 236, 250) if golden else (255, 255, 255, 245)
    bubbles = ((52, 76, 28), (84, 68, 32), (68, 48, 24), (100, 88, 20), (40, 92, 18))
    for cx, cy, r in bubbles:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=shadow)
    for cx, cy, r in bubbles:
        rr = int(r * 0.86)
        d.ellipse([cx - rr - 2, cy - rr - 3, cx + rr - 2, cy + rr - 3], fill=mid)
    for cx, cy, r in bubbles:
        rr = int(r * 0.45)
        d.ellipse([cx - rr - 5, cy - rr - 7, cx + rr - 5, cy + rr - 7], fill=hi)
    return im.filter(ImageFilter.GaussianBlur(radius=1.0)).resize((size, size), Image.Resampling.LANCZOS)


def _pack_atlas(parts: list[tuple[str, Image.Image]], atlas_name: str, out_dir: Path, max_w: int = 512) -> tuple[dict, str]:
    pad = 4
    parts_sorted = sorted(parts, key=lambda x: (-x[1].height, -x[1].width, x[0]))
    cur_x, cur_y, row_h = pad, pad, 0
    placed: list[tuple[str, int, int, int, int, Image.Image]] = []
    for name, im in parts_sorted:
        w, h = im.size
        if cur_x + w + pad > max_w:
            cur_x = pad
            cur_y += row_h + pad
            row_h = 0
        placed.append((name, cur_x, cur_y, w, h, im))
        cur_x += w + pad
        row_h = max(row_h, h)
    total_h = max(64, cur_y + row_h + pad)
    atlas_im = Image.new("RGBA", (max_w, total_h), (0, 0, 0, 0))

    lines = [
        atlas_name,
        f"size: {max_w}, {total_h}",
        "format: RGBA8888",
        "filter: Linear, Linear",
        "repeat: none",
    ]
    meta = {}
    for name, x, y, w, h, im in placed:
        atlas_im.paste(im, (x, y))
        lines.extend([
            name,
            "  rotate: false",
            f"  xy: {x}, {y}",
            f"  size: {w}, {h}",
            f"  orig: {w}, {h}",
            "  offset: 0, 0",
            "  index: -1",
        ])
        meta[name] = (w, h)

    atlas_im.save(out_dir / atlas_name, format="WEBP", quality=90, method=6)
    return meta, "\n".join(lines) + "\n"


def build_workshops_bundle() -> None:
    fx = Image.open(FX_ATLAS_PATH).convert("RGBA")
    parts: list[tuple[str, Image.Image]] = [
        ("fx/hearth_flame", _crop_fx_cell(fx, 14, 72)),
        ("fx/aroma_smoke", _crop_fx_cell(fx, 1, 72)),
        ("fx/golden_sparkle", _crop_fx_cell(fx, 7, 64)),
        ("fx/emerald_star", _crop_fx_cell(fx, 12, 64)),
        ("fx/water_drop", _crop_fx_cell(fx, 11, 64)),
        ("fx/honeybee", _draw_honeybee(64)),
        ("fx/needle_l", _draw_knitting_needle(72, False)),
        ("fx/needle_r", _draw_knitting_needle(72, True)),
        ("fx/scarf_w", _draw_scarf_banner(72, True)),
        ("fx/windmill_pennant", _draw_scarf_banner(64, False)),
        ("fx/beer_foam", _draw_foam_cluster(72, True)),
        ("fx/water_foam", _draw_foam_cluster(72, False)),
    ]

    meta, atlas_txt = _pack_atlas(parts, "workshops_atlas.webp", OUT_DIR, max_w=512)
    (OUT_DIR / "workshops.atlas").write_text(atlas_txt, encoding="utf-8")

    # Shared 4-bone articulated workshop kinetic rig:
    # root -> part_primary (hearth fire / main bee / needle_l / foam)
    #      -> part_secondary (aroma steam / bee 2 / needle_r / splash)
    #      -> part_ready_glint (ready sparkle beacon)
    bones = [
        {"name": "root", "x": 0, "y": 0, "rotation": 0},
        {"name": "part_primary", "parent": "root", "x": 0, "y": 82, "rotation": 0},
        {"name": "part_secondary", "parent": "root", "x": 28, "y": 116, "rotation": 0},
        {"name": "part_ready_glint", "parent": "root", "x": 0, "y": 144, "rotation": 0},
    ]
    slots = [
        {"name": "part_primary", "bone": "part_primary", "attachment": "part_primary"},
        {"name": "part_secondary", "bone": "part_secondary", "attachment": "part_secondary"},
        {"name": "part_ready_glint", "bone": "part_ready_glint", "attachment": "part_ready_glint"},
    ]

    def _mk_skin(name: str, p1: tuple[str, float, float, float, float], p2: tuple[str, float, float, float, float], p3: tuple[str, float, float, float, float]) -> dict:
        r1, x1, y1, s1, e1 = p1
        r2, x2, y2, s2, e2 = p2
        r3, x3, y3, s3, e3 = p3
        w1, h1 = meta[r1]
        w2, h2 = meta[r2]
        w3, h3 = meta[r3]
        return {
            "name": name,
            "attachments": {
                "part_primary": {"part_primary": {"name": r1, "x": x1, "y": y1, "width": round(w1 * s1), "height": round(h1 * s1), "emissive": e1}},
                "part_secondary": {"part_secondary": {"name": r2, "x": x2, "y": y2, "width": round(w2 * s2), "height": round(h2 * s2), "emissive": e2}},
                "part_ready_glint": {"part_ready_glint": {"name": r3, "x": x3, "y": y3, "width": round(w3 * s3), "height": round(h3 * s3), "emissive": e3}},
            },
        }

    skins = [
        _mk_skin("molly_apple_bakery", ("fx/hearth_flame", 44, 6, 0.72, 0.95), ("fx/aroma_smoke", 26, 26, 0.80, 0.10), ("fx/golden_sparkle", 0, 12, 0.72, 0.95)),
        _mk_skin("burrow_cider_apiary", ("fx/honeybee", -26, 18, 0.62, 0.15), ("fx/honeybee", 24, 6, 0.52, 0.15), ("fx/golden_sparkle", 0, 14, 0.72, 0.92)),
        _mk_skin("burrow_self_knitting_loom", ("fx/needle_l", -14, 10, 0.68, 0.25), ("fx/needle_r", 14, 10, 0.68, 0.25), ("fx/scarf_w", 0, -24, 0.68, 0.20)),
        _mk_skin("burrow_windmill_canon", ("fx/windmill_pennant", -22, 46, 0.62, 0.0), ("fx/aroma_smoke", 8, 52, 0.64, 0.05), ("fx/golden_sparkle", 0, 26, 0.75, 0.92)),
        _mk_skin("burrow_broomsticks_canon", ("fx/beer_foam", -12, 8, 0.70, 0.20), ("fx/aroma_smoke", 18, 36, 0.72, 0.15), ("fx/golden_sparkle", 0, 18, 0.74, 0.95)),
        _mk_skin("burrow_reed_pond_mill", ("fx/water_foam", -14, -36, 0.78, 0.08), ("fx/water_drop", 14, -18, 0.60, 0.18), ("fx/emerald_star", 0, 12, 0.70, 0.92)),
    ]

    animations = {
        # `idle`: calm gentle shimmer/drift
        "idle": {
            "bones": {
                "part_primary": {"scale": [{"time": 0.0, "x": 0.85, "y": 0.85}, {"time": 1.2, "x": 0.95, "y": 0.92}, {"time": 2.4, "x": 0.85, "y": 0.85}]},
                "part_secondary": {"translate": [{"time": 0.0, "x": 0, "y": 0}, {"time": 1.2, "x": 6, "y": 8}, {"time": 2.4, "x": 0, "y": 0}]},
                "part_ready_glint": {"scale": [{"time": 0.0, "x": 0.0, "y": 0.0}, {"time": 2.4, "x": 0.0, "y": 0.0}]},
            }
        },
        # `walk` maps cleanly to `working` active kinetic loop (flickering fire, figure-8 orbiting bees, clacking knitting needles!)
        "walk": {
            "bones": {
                "part_primary": {
                    "translate": [{"time": 0.0, "x": -6, "y": 0}, {"time": 0.35, "x": 8, "y": 10}, {"time": 0.7, "x": -6, "y": 0}],
                    "rotate": [{"time": 0.0, "value": -12}, {"time": 0.35, "value": 14}, {"time": 0.7, "value": -12}],
                    "scale": [{"time": 0.0, "x": 0.94, "y": 1.08}, {"time": 0.35, "x": 1.12, "y": 0.92}, {"time": 0.7, "x": 0.94, "y": 1.08}],
                },
                "part_secondary": {
                    "translate": [{"time": 0.0, "x": 8, "y": -4}, {"time": 0.35, "x": -10, "y": 14}, {"time": 0.7, "x": 8, "y": -4}],
                    "rotate": [{"time": 0.0, "value": 14}, {"time": 0.35, "value": -16}, {"time": 0.7, "value": 14}],
                },
                "part_ready_glint": {"scale": [{"time": 0.0, "x": 0.0, "y": 0.0}, {"time": 0.7, "x": 0.0, "y": 0.0}]},
            }
        },
        # `greet` maps cleanly to `ready` harvest-ready radiant beacon!
        "greet": {
            "bones": {
                "part_ready_glint": {
                    "translate": [{"time": 0.0, "x": 0, "y": 0}, {"time": 0.5, "x": 0, "y": 12}, {"time": 1.0, "x": 0, "y": 0}],
                    "rotate": [{"time": 0.0, "value": -18}, {"time": 0.5, "value": 18}, {"time": 1.0, "value": -18}],
                    "scale": [{"time": 0.0, "x": 0.75, "y": 0.75}, {"time": 0.5, "x": 1.25, "y": 1.25}, {"time": 1.0, "x": 0.75, "y": 0.75}],
                }
            }
        },
    }

    skel = {
        "skeleton": {"spine": "4.2.0", "width": 220, "height": 220},
        "bones": bones,
        "slots": slots,
        "skins": skins,
        "skinSizes": {s["name"]: [220, 220] for s in skins},
        "animations": animations,
    }
    (OUT_DIR / "workshops.skel.json").write_text(json.dumps(skel, separators=(",", ":")), encoding="utf-8")
    print(f"✓ Built Spine 4.2 workshops bundle ({len(skins)} workshops) -> {OUT_DIR / 'workshops_atlas.webp'}")


def _harmonic_overpaint_body(
    rgba: np.ndarray,
    head_mask: np.ndarray,
    hy: float,
    hr_y: float,
    fill_full_silhouette: bool = False,
) -> np.ndarray:
    """Fills occluded neck/shoulder under separated head with smooth harmonic diffusion (zero hole/smearing!)."""
    out = rgba.copy()
    nh = rgba.shape[0]
    solid = rgba[:, :, 3] > 20
    hole = solid & head_mask
    keep = solid & (~head_mask)
    if not np.any(hole) or not np.any(keep):
        return out
    work = out[:, :, :3].astype(np.float32)
    seam_band = (np.asarray(Image.fromarray((hole.astype(np.uint8) * 255), mode="L").filter(ImageFilter.MaxFilter(11))) > 127) & keep
    seed_src = work[seam_band] if np.any(seam_band) else work[keep]
    med = np.median(seed_src, axis=0)
    work[~keep] = med
    orig = rgba[:, :, :3].astype(np.float32)
    for r, iters in ((5.0, 10), (2.4, 8), (1.1, 6)):
        for _ in range(iters):
            bl = np.stack([
                np.asarray(Image.fromarray(np.clip(work[:, :, c], 0, 255).astype(np.uint8), mode="L").filter(ImageFilter.GaussianBlur(radius=r)), dtype=np.float32)
                for c in range(3)
            ], axis=2)
            work[hole] = bl[hole]
            work[keep] = orig[keep]
    if fill_full_silhouette:
        out[hole, :3] = np.clip(work[hole], 0, 255).astype(np.uint8)
        return out
    # Keep a clean rounded neck/shoulder tuck below the head's mid-crown so ZERO white gap shows during head nod,
    # while trimming protruding ears/crest/comb above the neckline so there is never a double-ear ghost!
    yy = np.arange(nh, dtype=np.float32)[:, None]
    neck_cut_y = (hy + hr_y * 0.08) * nh
    collar = hole & (yy >= neck_cut_y)
    # Feather top 4px of neck cut softly
    top_fade = np.clip((yy - neck_cut_y) / 5.0, 0.0, 1.0)
    out[collar, :3] = np.clip(work[collar], 0, 255).astype(np.uint8)
    new_alpha = np.where(
        keep,
        out[:, :, 3],
        np.where(collar, np.clip(out[:, :, 3].astype(np.float32) * top_fade, 0, 255).astype(np.uint8), 0),
    )
    out[:, :, 3] = new_alpha
    return out


def build_beasts_bundle() -> None:
    # 6 signature farm & magical beasts separated into clean articulated body + head with harmonic overpaint!
    # Spec: (sprite_key, (hx, hy, hr_x, hr_y), fill_full_silhouette)
    beast_specs = {
        "hen": ("beast_hen", (0.58, 0.27, 0.25, 0.27), False),
        "sheep": ("beast_sheep", (0.73, 0.34, 0.25, 0.27), False),
        "cow": ("beast_cow", (0.74, 0.31, 0.27, 0.29), False),
        "puffskein": ("beast_puffskein", (0.68, 0.56, 0.25, 0.22), True),
        "niffler": ("beast_niffler", (0.49, 0.20, 0.25, 0.18), False),
        "phoenix": ("beast_phoenix", (0.38, 0.26, 0.17, 0.19), False),
    }

    parts: list[tuple[str, Image.Image]] = []
    skins = []
    skin_sizes: dict[str, list[int]] = {}
    skin_bones: dict[str, dict[str, list[float]]] = {}

    for bid, (sprite_key, (hx, hy, hr_x, hr_y), fill_full) in beast_specs.items():
        sp_path = SPRITES_DIR / f"{sprite_key}.webp"
        if not sp_path.exists():
            continue
        with Image.open(sp_path) as im:
            src = im.convert("RGBA")
            # Normalize to crisp 160px height
            scale = 160.0 / max(1, src.height)
            nw, nh = max(32, round(src.width * scale)), 160
            resized = src.resize((nw, nh), Image.Resampling.LANCZOS)
            arr = np.asarray(resized, dtype=np.uint8)

        yy, xx = np.mgrid[0:nh, 0:nw].astype(np.float32)
        dist = np.sqrt(((xx / nw - hx) / hr_x) ** 2 + ((yy / nh - hy) / hr_y) ** 2)
        h_mask = dist <= 1.0
        # Soft 2px feather on head cutout seam so neck blends organically with body collar
        head_feather = np.clip((1.03 - dist) / 0.12, 0.0, 1.0)
        head_arr = arr.copy()
        head_arr[:, :, 3] = np.clip(head_arr[:, :, 3].astype(np.float32) * head_feather, 0, 255).astype(np.uint8)
        body_arr = _harmonic_overpaint_body(arr, h_mask, hy, hr_y, fill_full_silhouette=fill_full)

        body_im = Image.fromarray(body_arr, mode="RGBA")
        head_im = Image.fromarray(head_arr, mode="RGBA")
        b_box = body_im.getbbox()
        h_box = head_im.getbbox()
        if not b_box or not h_box:
            continue
        body_crop = body_im.crop(b_box)
        head_crop = head_im.crop(h_box)
        parts.append((f"{bid}/body", body_crop))
        parts.append((f"{bid}/head", head_crop))

        # Spine coordinates: origin at bottom-center (nw/2, nh), +Y UP
        bcx = (b_box[0] + b_box[2]) * 0.5 - nw * 0.5
        bcy = nh - (b_box[1] + b_box[3]) * 0.5
        h_piv_x = hx * nw - nw * 0.5
        h_piv_y = nh - (hy + hr_y * 0.45) * nh
        hcx = (h_box[0] + h_box[2]) * 0.5 - nw * 0.5 - h_piv_x
        hcy = nh - (h_box[1] + h_box[3]) * 0.5 - h_piv_y

        skin_sizes[bid] = [nw, nh]
        skin_bones[bid] = {
            "body": [0.0, 0.0, 0.0],
            "head": [round(h_piv_x, 1), round(h_piv_y, 1), 0.0],
        }
        skins.append({
            "name": bid,
            "attachments": {
                "body": {"body": {"name": f"{bid}/body", "x": round(bcx, 1), "y": round(bcy, 1), "width": body_crop.width, "height": body_crop.height, "emissive": 0.0}},
                "head": {"head": {"name": f"{bid}/head", "x": round(hcx, 1), "y": round(hcy, 1), "width": head_crop.width, "height": head_crop.height, "emissive": 0.25 if bid == "phoenix" else 0.0}},
            },
        })

    _, atlas_txt = _pack_atlas(parts, "beasts_atlas.webp", OUT_DIR, max_w=1024)
    (OUT_DIR / "beasts.atlas").write_text(atlas_txt, encoding="utf-8")

    skel = {
        "skeleton": {"spine": "4.2.0", "width": 160, "height": 160},
        "bones": [
            {"name": "root", "x": 0, "y": 0, "rotation": 0},
            {"name": "body", "parent": "root", "x": 0, "y": 0, "rotation": 0},
            {"name": "head", "parent": "body", "x": 14, "y": 86, "rotation": 0},
        ],
        "slots": [
            {"name": "body", "bone": "body", "attachment": "body"},
            {"name": "head", "bone": "head", "attachment": "head"},
        ],
        "skins": skins,
        "skinBones": skin_bones,
        "skinSizes": skin_sizes,
        "animations": {
            "idle": {
                "bones": {
                    "body": {"scale": [{"time": 0.0, "x": 1.0, "y": 1.0}, {"time": 1.1, "x": 1.03, "y": 0.97}, {"time": 2.2, "x": 1.0, "y": 1.0}]},
                    "head": {"rotate": [{"time": 0.0, "value": 0}, {"time": 0.7, "value": -12}, {"time": 1.4, "value": 5}, {"time": 2.2, "value": 0}]},
                }
            },
            "walk": {
                "bones": {
                    "body": {
                        "translate": [{"time": 0.0, "x": 0, "y": 0}, {"time": 0.25, "x": 0, "y": 6}, {"time": 0.5, "x": 0, "y": 0}],
                        "rotate": [{"time": 0.0, "value": -3}, {"time": 0.25, "value": 4}, {"time": 0.5, "value": -3}],
                    },
                    "head": {"rotate": [{"time": 0.0, "value": 6}, {"time": 0.25, "value": -8}, {"time": 0.5, "value": 6}]},
                }
            },
            "greet": {
                "bones": {
                    "body": {"translate": [{"time": 0.0, "x": 0, "y": 0}, {"time": 0.3, "x": 0, "y": 14}, {"time": 0.6, "x": 0, "y": 0}]},
                    "head": {"rotate": [{"time": 0.0, "value": 0}, {"time": 0.3, "value": 16}, {"time": 0.6, "value": 0}]},
                }
            },
        },
    }
    (OUT_DIR / "beasts.skel.json").write_text(json.dumps(skel, separators=(",", ":")), encoding="utf-8")
    print(f"✓ Built Spine 4.2 beasts bundle ({len(skins)} creatures) -> {OUT_DIR / 'beasts_atlas.webp'}")


if __name__ == "__main__":
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    build_workshops_bundle()
    build_beasts_bundle()
