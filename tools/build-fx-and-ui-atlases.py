#!/usr/bin/env python3
"""
tools/build-fx-and-ui-atlases.py
Generates production painterly assets under `public/paintings/` (agent-owned per AGENTS.md):
  1. `public/paintings/fx_particle_atlas.webp` (512x512 RGBA, 4x4 = 16 GPU particle sprites)
  2. `public/paintings/ui/dialog_oak_frame_9s.webp` (192x192 RGBA 9-slice carved oak & brass modal frame)
  3. `public/paintings/ui/parchment_grain.webp` (256x256 seamless warm parchment tile)
"""

from __future__ import annotations

import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
PAINTINGS_DIR = ROOT / "public" / "paintings"
UI_DIR = PAINTINGS_DIR / "ui"


def _radial_puff(size: int, lobes: list[tuple[float, float, float, float]], base_col: tuple[int, int, int], hi_col: tuple[int, int, int]) -> Image.Image:
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32) / size
    alpha = np.zeros((size, size), dtype=np.float32)
    shade = np.zeros((size, size), dtype=np.float32)
    for cx, cy, r, w in lobes:
        d = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2) / max(0.01, r)
        a = np.clip(1.0 - d * d, 0.0, 1.0) ** 1.65 * w
        # Soft sunlit upper-left dome highlight
        h = np.clip(0.58 - (xx - cx) * 1.1 - (yy - cy) * 1.4, 0.0, 1.0)
        alpha = np.maximum(alpha, a)
        shade = np.maximum(shade, a * h)

    # Organic painter noise modulation
    n = (
        np.sin(xx * 25.0 + np.cos(yy * 19.0) * 1.5) * 0.5
        + np.cos(yy * 31.0 - xx * 17.0) * 0.5
    ) * 0.06
    alpha = np.clip(alpha + n * alpha, 0.0, 1.0)
    mix_t = np.clip(shade / np.maximum(alpha, 1e-4), 0.0, 1.0)

    rgba = np.zeros((size, size, 4), dtype=np.uint8)
    for c in range(3):
        col = base_col[c] * (1.0 - mix_t) + hi_col[c] * mix_t
        rgba[:, :, c] = np.clip(col, 0, 255).astype(np.uint8)
    rgba[:, :, 3] = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)
    return Image.fromarray(rgba, mode="RGBA").filter(ImageFilter.GaussianBlur(radius=1.1))


def _draw_snowflake(size: int, style: int) -> Image.Image:
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    cx = cy = size * 0.5
    r_main = size * (0.41 if style == 0 else 0.37)

    # Subtle directional shadow first (cool sky-blue depth, never harsh black)
    for offset, col, width_boost in (((2.2, 2.8), (112, 168, 224, 115), 2), ((0.0, 0.0), (248, 252, 255, 252), 0)):
        ox, oy = offset
        for i in range(6):
            ang = i * (math.pi / 3.0) + (0.26 if style == 1 else 0.0)
            dx, dy = math.cos(ang), math.sin(ang)
            px, py = -dy, dx
            ex, ey = cx + ox + dx * r_main, cy + oy + dy * r_main
            draw.line([(cx + ox, cy + oy), (ex, ey)], fill=col, width=4 + width_boost)
            # Side crystal barbs
            for frac, blen in ((0.44, 0.16), (0.72, 0.13)) if style == 0 else ((0.52, 0.19), (0.78, 0.10)):
                bx = cx + ox + dx * r_main * frac
                by = cy + oy + dy * r_main * frac
                for sgn in (-1.0, 1.0):
                    ba = ang + sgn * 0.62
                    draw.line(
                        [(bx, by), (bx + math.cos(ba) * size * blen, by + math.sin(ba) * size * blen)],
                        fill=col,
                        width=3 + (1 if width_boost else 0),
                    )
            # Tip diamond
            if style == 1:
                tx, ty = cx + ox + dx * (r_main * 0.96), cy + oy + dy * (r_main * 0.96)
                draw.ellipse([tx - 4, ty - 4, tx + 4, ty + 4], fill=col)
        # Center hexagon jewel
        hr = size * (0.09 if style == 0 else 0.12)
        pts = [
            (cx + ox + math.cos(k * math.pi / 3.0) * hr, cy + oy + math.sin(k * math.pi / 3.0) * hr)
            for k in range(6)
        ]
        draw.polygon(pts, fill=col)
    return im.filter(ImageFilter.GaussianBlur(radius=0.55))


def _draw_glow_star(size: int, core_rgb: tuple[int, int, int], halo_rgb: tuple[int, int, int], rays: bool) -> Image.Image:
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32) / size - 0.5
    r = np.sqrt(xx * xx + yy * yy) * 2.0
    halo = np.clip(1.0 - r, 0.0, 1.0) ** 2.6
    core = np.clip(1.0 - r * 2.4, 0.0, 1.0) ** 1.8
    spike = 0.0
    if rays:
        sx = np.exp(-np.abs(yy) * 26.0) * np.clip(1.0 - np.abs(xx) * 2.1, 0.0, 1.0)
        sy = np.exp(-np.abs(xx) * 26.0) * np.clip(1.0 - np.abs(yy) * 2.1, 0.0, 1.0)
        spike = np.clip((sx + sy) * 0.95, 0.0, 1.0)

    a = np.clip(halo * 0.78 + core * 0.95 + spike * 0.92, 0.0, 1.0)
    t_core = np.clip(core + spike * 0.75, 0.0, 1.0)
    rgba = np.zeros((size, size, 4), dtype=np.uint8)
    for c in range(3):
        val = halo_rgb[c] * (1.0 - t_core) + core_rgb[c] * t_core
        rgba[:, :, c] = np.clip(val, 0, 255).astype(np.uint8)
    rgba[:, :, 3] = np.clip(a * 255.0, 0, 255).astype(np.uint8)
    return Image.fromarray(rgba, mode="RGBA")


def _draw_petal_or_leaf(size: int, kind: str) -> Image.Image:
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    if kind == "petal":
        # Curved cherry/meadow blossom petal
        pts = [
            (size * 0.50, size * 0.14),
            (size * 0.72, size * 0.28),
            (size * 0.78, size * 0.54),
            (size * 0.62, size * 0.82),
            (size * 0.50, size * 0.88),
            (size * 0.34, size * 0.76),
            (size * 0.24, size * 0.48),
            (size * 0.34, size * 0.24),
        ]
        draw.polygon(pts, fill=(255, 214, 224, 245), outline=(232, 152, 174, 220))
        draw.ellipse([size * 0.36, size * 0.26, size * 0.64, size * 0.64], fill=(255, 236, 242, 185))
    elif kind == "leaf":
        # Warm autumn golden-russet leaf with midrib vein
        pts = [
            (size * 0.50, size * 0.10),
            (size * 0.76, size * 0.34),
            (size * 0.72, size * 0.68),
            (size * 0.50, size * 0.86),
            (size * 0.28, size * 0.68),
            (size * 0.24, size * 0.34),
        ]
        draw.polygon(pts, fill=(235, 146, 54, 248), outline=(146, 68, 22, 235))
        draw.line([(size * 0.50, size * 0.18), (size * 0.50, size * 0.92)], fill=(158, 76, 24, 220), width=4)
        draw.line([(size * 0.50, size * 0.42), (size * 0.66, size * 0.34)], fill=(176, 92, 30, 180), width=2)
        draw.line([(size * 0.50, size * 0.56), (size * 0.34, size * 0.48)], fill=(176, 92, 30, 180), width=2)
    elif kind == "wheat":
        # Harvest golden wheat grain
        draw.ellipse([size * 0.34, size * 0.18, size * 0.66, size * 0.82], fill=(246, 198, 72, 250), outline=(168, 114, 24, 235), width=3)
        draw.ellipse([size * 0.40, size * 0.24, size * 0.54, size * 0.58], fill=(255, 238, 168, 195))
    elif kind == "droplet":
        # Water splash teardrop with bright catchlight
        pts = [
            (size * 0.50, size * 0.12),
            (size * 0.72, size * 0.48),
            (size * 0.74, size * 0.66),
            (size * 0.64, size * 0.84),
            (size * 0.50, size * 0.89),
            (size * 0.36, size * 0.84),
            (size * 0.26, size * 0.66),
            (size * 0.28, size * 0.48),
        ]
        draw.polygon(pts, fill=(136, 214, 252, 220), outline=(72, 164, 228, 235))
        draw.ellipse([size * 0.36, size * 0.48, size * 0.49, size * 0.68], fill=(242, 252, 255, 225))
    elif kind == "footprint":
        # Subtle recessed boot-print pair (tinted cool blue on snow / warm earth in rain by shader)
        draw.ellipse([size * 0.22, size * 0.24, size * 0.46, size * 0.60], fill=(224, 234, 248, 210))
        draw.ellipse([size * 0.26, size * 0.62, size * 0.44, size * 0.78], fill=(214, 226, 244, 195))
        draw.ellipse([size * 0.54, size * 0.34, size * 0.78, size * 0.70], fill=(224, 234, 248, 210))
        draw.ellipse([size * 0.56, size * 0.72, size * 0.74, size * 0.86], fill=(214, 226, 244, 195))
        return im.filter(ImageFilter.GaussianBlur(radius=3.2))
    elif kind == "feather":
        pts = [
            (size * 0.76, size * 0.16),
            (size * 0.82, size * 0.36),
            (size * 0.60, size * 0.68),
            (size * 0.24, size * 0.84),
            (size * 0.30, size * 0.54),
            (size * 0.54, size * 0.24),
        ]
        draw.polygon(pts, fill=(252, 244, 228, 242), outline=(188, 166, 134, 210))
        draw.line([(size * 0.74, size * 0.20), (size * 0.20, size * 0.86)], fill=(176, 146, 108, 220), width=3)
    return im.filter(ImageFilter.GaussianBlur(radius=0.6))


def build_particle_atlas() -> None:
    cell = 128
    atlas = Image.new("RGBA", (cell * 4, cell * 4), (0, 0, 0, 0))

    # Row 0 (cells 0..3): 4 billowing warm bakery/hearth smoke puffs
    smoke_presets = [
        [(0.48, 0.52, 0.36, 0.92), (0.35, 0.46, 0.26, 0.82), (0.64, 0.48, 0.27, 0.85), (0.50, 0.35, 0.25, 0.88)],
        [(0.52, 0.50, 0.35, 0.90), (0.36, 0.56, 0.25, 0.82), (0.63, 0.39, 0.28, 0.86), (0.44, 0.36, 0.24, 0.84)],
        [(0.50, 0.52, 0.34, 0.92), (0.66, 0.55, 0.25, 0.80), (0.36, 0.40, 0.27, 0.85), (0.54, 0.34, 0.23, 0.86)],
        [(0.46, 0.48, 0.37, 0.90), (0.62, 0.54, 0.26, 0.84), (0.35, 0.55, 0.23, 0.80), (0.52, 0.37, 0.26, 0.86)],
    ]
    for idx, lobes in enumerate(smoke_presets):
        tile = _radial_puff(cell, lobes, (216, 206, 198), (255, 250, 244))
        atlas.paste(tile, (idx * cell, 0))

    # Row 1 (cells 4..7): Snow crystals (4,5), powder puff (6), firefly/magic mote (7)
    atlas.paste(_draw_snowflake(cell, 0), (0 * cell, 1 * cell))
    atlas.paste(_draw_snowflake(cell, 1), (1 * cell, 1 * cell))
    atlas.paste(_radial_puff(cell, [(0.50, 0.50, 0.36, 0.96), (0.44, 0.44, 0.22, 0.98)], (196, 224, 248), (255, 255, 255)), (2 * cell, 1 * cell))
    atlas.paste(_draw_glow_star(cell, (255, 255, 242), (255, 228, 140), rays=True), (3 * cell, 1 * cell))

    # Row 2 (cells 8..11): Spring petal (8), Autumn leaf (9), Wheat grain (10), Water droplet (11)
    atlas.paste(_draw_petal_or_leaf(cell, "petal"), (0 * cell, 2 * cell))
    atlas.paste(_draw_petal_or_leaf(cell, "leaf"), (1 * cell, 2 * cell))
    atlas.paste(_draw_petal_or_leaf(cell, "wheat"), (2 * cell, 2 * cell))
    atlas.paste(_draw_petal_or_leaf(cell, "droplet"), (3 * cell, 2 * cell))

    # Row 3 (cells 12..15): 4-point sparkle (12), Footprint (13), Hearth ember (14), Feather (15)
    atlas.paste(_draw_glow_star(cell, (255, 255, 255), (255, 218, 96), rays=True), (0 * cell, 3 * cell))
    atlas.paste(_draw_petal_or_leaf(cell, "footprint"), (1 * cell, 3 * cell))
    atlas.paste(_draw_glow_star(cell, (255, 246, 192), (255, 136, 42), rays=False), (2 * cell, 3 * cell))
    atlas.paste(_draw_petal_or_leaf(cell, "feather"), (3 * cell, 3 * cell))

    out = PAINTINGS_DIR / "fx_particle_atlas.webp"
    atlas.save(out, format="WEBP", quality=88, method=6)
    print(f"✓ Built {out} ({out.stat().st_size / 1024:.1f} KB)")


def build_ui_9slice_assets() -> None:
    UI_DIR.mkdir(parents=True, exist_ok=True)

    # 1. 192x192 Carved Warm Oak & Antique Brass 9-Slice Modal Frame (`border-image-slice: 44`)
    S = 192
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)

    # Outer soft oak silhouette with warm rounded corners
    draw.rounded_rectangle([4, 4, S - 5, S - 5], radius=28, fill=(92, 54, 27, 255))
    # Sunlit top-left oak bevel ring
    draw.rounded_rectangle([7, 7, S - 8, S - 8], radius=25, fill=(138, 86, 44, 255))
    # Subtle woodgrain horizontal striations inside the oak frame rim
    arr = np.asarray(im, dtype=np.float32)
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
    grain = (np.sin(yy * 0.55 + np.sin(xx * 0.08) * 2.2) * 0.5 + np.sin(yy * 1.35) * 0.3) * 11.0
    oak_mask = arr[:, :, 3] > 200
    for c, w in ((0, 1.0), (1, 0.72), (2, 0.42)):
        arr[oak_mask, c] = np.clip(arr[oak_mask, c] + grain[oak_mask] * w, 0, 255)
    im = Image.fromarray(arr.astype(np.uint8), mode="RGBA")
    draw = ImageDraw.Draw(im)

    # Inner recessed dark oak groove + antique brushed-brass trim inlay
    draw.rounded_rectangle([14, 14, S - 15, S - 15], radius=20, outline=(68, 38, 18, 255), width=3)
    draw.rounded_rectangle([17, 17, S - 18, S - 18], radius=18, outline=(218, 174, 86, 255), width=3)
    draw.rounded_rectangle([20, 20, S - 21, S - 21], radius=16, fill=(255, 249, 236, 255), outline=(244, 214, 140, 220), width=2)

    # 4 corner antique brass rivets (strictly inside the 44px non-stretched corners!)
    for cx, cy in ((17, 17), (S - 18, 17), (17, S - 18), (S - 18, S - 18)):
        draw.ellipse([cx - 6, cy - 6, cx + 6, cy + 6], fill=(116, 72, 24, 255))
        draw.ellipse([cx - 5, cy - 5, cx + 5, cy + 5], fill=(224, 178, 82, 255))
        draw.ellipse([cx - 3, cy - 3, cx + 1, cy + 1], fill=(255, 242, 192, 255))

    # Subtle inner top warm parchment highlight
    draw.rounded_rectangle([22, 22, S - 23, S - 23], radius=14, outline=(255, 253, 246, 180), width=2)

    frame_out = UI_DIR / "dialog_oak_frame_9s.webp"
    im.save(frame_out, format="WEBP", quality=90, method=6)
    print(f"✓ Built {frame_out} ({frame_out.stat().st_size / 1024:.1f} KB)")

    # 2. 256x256 Seamless Warm Storybook Parchment Grain Tile (very low contrast so WCAG AA text stays crisp)
    P = 256
    py, px = np.mgrid[0:P, 0:P].astype(np.float32) * (2.0 * math.pi / P)
    f1 = np.sin(px * 3.0 + np.cos(py * 2.0)) * 0.5 + np.cos(py * 4.0 - px * 2.0) * 0.5
    f2 = np.sin(px * 9.0 + py * 7.0) * 0.5 + np.cos(px * 11.0 - py * 13.0) * 0.5
    fiber = (f1 * 0.55 + f2 * 0.45) * 4.2
    parch = np.zeros((P, P, 3), dtype=np.uint8)
    parch[:, :, 0] = np.clip(253.0 + fiber, 242, 255).astype(np.uint8)
    parch[:, :, 1] = np.clip(247.0 + fiber * 0.92, 235, 253).astype(np.uint8)
    parch[:, :, 2] = np.clip(233.0 + fiber * 0.85, 219, 244).astype(np.uint8)
    parch_im = Image.fromarray(parch, mode="RGB").filter(ImageFilter.GaussianBlur(radius=0.6))
    parch_out = UI_DIR / "parchment_grain.webp"
    parch_im.save(parch_out, format="WEBP", quality=86, method=6)
    print(f"✓ Built {parch_out} ({parch_out.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    build_particle_atlas()
    build_ui_9slice_assets()
