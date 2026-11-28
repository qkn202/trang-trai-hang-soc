#!/usr/bin/env python3
"""
tools/process-painted-art.py
Precision spill-free chroma-keying & 9-slice / 4x4 atlas mastering for our hand-painted
art plates into `public/paintings/` (strictly RGBA WebP, zero color-spill halo).
"""

from __future__ import annotations

from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
UI_FRAME_SRC = Path("/Users/khang/.gemini/antigravity/brain/c1389887-9caf-4079-8c8d-e7aa0a8d635f/cozy_oak_brass_ui_frame_1795876478216.jpg")
FX_SHEET_SRC = Path("/Users/khang/.gemini/antigravity/brain/c1389887-9caf-4079-8c8d-e7aa0a8d635f/vfx_particles_4x4_sheet_1795876481891.jpg")

UI_FRAME_OUT = ROOT / "public" / "paintings" / "ui" / "dialog_oak_frame_9s.webp"
FX_SHEET_OUT = ROOT / "public" / "paintings" / "fx_particle_atlas.webp"


def process_ui_frame() -> None:
    with Image.open(UI_FRAME_SRC) as im:
        rgb = np.asarray(im.convert("RGB"), dtype=np.float32)

    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    # Pure green chroma outside rounded wood corners: G much larger than max(R, B)
    green_excess = g - np.maximum(r, b)
    is_bg_seed = (green_excess > 65.0) & (g > 150.0)

    # Flood-fill strictly from the 4 outer edges so nothing inside the frame can ever be punched
    H, W = is_bg_seed.shape
    outer_bg = np.zeros((H, W), dtype=bool)
    q = deque()
    for x in range(W):
        if is_bg_seed[0, x]:
            outer_bg[0, x] = True
            q.append((0, x))
        if is_bg_seed[H - 1, x]:
            outer_bg[H - 1, x] = True
            q.append((H - 1, x))
    for y in range(H):
        if is_bg_seed[y, 0] and not outer_bg[y, 0]:
            outer_bg[y, 0] = True
            q.append((y, 0))
        if is_bg_seed[y, W - 1] and not outer_bg[y, W - 1]:
            outer_bg[y, W - 1] = True
            q.append((y, W - 1))

    # Allow flood-fill into soft anti-aliased green fringe (green_excess > 18)
    traversable = green_excess > 18.0
    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < H and 0 <= nx < W and not outer_bg[ny, nx] and traversable[ny, nx]:
                outer_bg[ny, nx] = True
                q.append((ny, nx))

    # Smooth alpha transition on the outer dark-wood border & aggressive green despill
    alpha = np.where(outer_bg, 0.0, 255.0).astype(np.float32)
    # Dilate outer_bg by 3px to catch JPEG green compression halo on dark oak outline
    dil_bg = np.asarray(
        Image.fromarray((outer_bg.astype(np.uint8) * 255), mode="L").filter(ImageFilter.MaxFilter(7))
    ) > 127
    fringe = dil_bg & (~outer_bg)
    # Remove any green spill on fringe pixels (clamp G <= max(R, B) * 0.92)
    rgb_clean = rgb.copy()
    max_rb = np.maximum(r, b)
    rgb_clean[fringe, 1] = np.minimum(rgb_clean[fringe, 1], max_rb[fringe] * 0.90)
    # Partially feather pixels still strongly green in the 1px transition
    fringe_green = np.clip((green_excess - 8.0) / 38.0, 0.0, 1.0)
    alpha[fringe] = (1.0 - fringe_green[fringe]) * 255.0

    # Tighten crop to opaque bounding box (keeps symmetric margin crisp!)
    ys, xs = np.where(alpha > 24)
    y0, y1 = int(ys.min()), int(ys.max()) + 1
    x0, x1 = int(xs.min()), int(xs.max()) + 1
    rgba = np.dstack([np.clip(rgb_clean, 0, 255), np.clip(alpha, 0, 255)]).astype(np.uint8)
    cropped = Image.fromarray(rgba[y0:y1, x0:x1], mode="RGBA")
    # Resize to crisp 256x256 9-slice master (corner clasps fit strictly inside 64px slice!)
    out_im = cropped.resize((256, 256), Image.Resampling.LANCZOS)
    UI_FRAME_OUT.parent.mkdir(parents=True, exist_ok=True)
    out_im.save(UI_FRAME_OUT, format="WEBP", quality=90, method=6)
    print(f"✓ Processed 9-slice UI frame -> {UI_FRAME_OUT} ({UI_FRAME_OUT.stat().st_size / 1024:.1f} KB)")


def process_fx_sheet() -> None:
    with Image.open(FX_SHEET_SRC) as im:
        rgb = np.asarray(im.convert("RGB"), dtype=np.float32)

    H, W = rgb.shape[:2]
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]

    # Magenta key distance: pure magenta is (255, 0, 255) -> high min(R, B), low G
    magenta_score = np.minimum(r, b) - g
    # Soft glow cells (cell 7: row 1 col 3, cell 12: row 3 col 0, cell 14: row 3 col 2) benefit from smoother feathering
    # General spill-free alpha matte:
    # Full transparent when magenta_score >= 165; full opaque when magenta_score <= 22
    alpha = np.clip((150.0 - magenta_score) / 128.0, 0.0, 1.0)

    # For hard-edged botanical / snow / smoke sprites, tighten semi-transparent background dust
    alpha = np.where(magenta_score > 145.0, 0.0, alpha)

    # Un-matte magenta background contribution from semi-transparent edges (eliminates pink/purple halo!)
    # Observed pixel C = a * F + (1 - a) * M  =>  F = (C - (1 - a) * M) / max(a, 0.08)
    safe_a = np.maximum(alpha, 0.08)
    inv_a = 1.0 - alpha
    fr = np.clip((r - inv_a * 255.0) / safe_a, 0.0, 255.0)
    fg = np.clip(g / safe_a, 0.0, 255.0)
    fb = np.clip((b - inv_a * 255.0) / safe_a, 0.0, 255.0)

    # Extra magenta despill on faint translucent halo pixels (alpha < 0.72)
    halo = (alpha > 0.0) & (alpha < 0.78)
    despill_cap = np.maximum(fg, 0.5 * (fr + fg))
    # Prevent blue snowflakes/water droplets from losing genuine cyan/blue: only despill when BOTH R and B exceed G!
    is_purple_spill = halo & (fr > fg + 10.0) & (fb > fg + 10.0)
    excess = np.minimum(fr - fg, fb - fg)
    fr = np.where(is_purple_spill, np.clip(fr - excess * 0.75, 0, 255), fr)
    fb = np.where(is_purple_spill, np.clip(fb - excess * 0.75, 0, 255), fb)

    # Clean out tiny stray magenta JPEG specks (< 0.06 alpha)
    alpha = np.where(alpha < 0.06, 0.0, alpha)

    rgba = np.dstack([fr, fg, fb, alpha * 255.0]).astype(np.uint8)
    full_im = Image.fromarray(rgba, mode="RGBA")

    # Re-center each of the 16 cells cleanly inside its exact 128x128 quadrant of a 512x512 atlas!
    cell_src_w = W // 4
    cell_src_h = H // 4
    out_cell = 128
    atlas = Image.new("RGBA", (out_cell * 4, out_cell * 4), (0, 0, 0, 0))
    for row in range(4):
        for col in range(4):
            cell_idx = row * 4 + col
            crop = full_im.crop((
                col * cell_src_w,
                row * cell_src_h,
                (col + 1) * cell_src_w,
                (row + 1) * cell_src_h,
            ))
            # Soft warm gold rim cleanup on luminous glow cells (7 = golden star, 14 = hearth ember)
            if cell_idx in (7, 14):
                c_arr = np.asarray(crop, dtype=np.float32)
                ca = c_arr[:, :, 3] / 255.0
                # Suppress magenta->pink/green rim tint in outer glow zone by shifting towards warm gold-amber
                outer = (ca > 0.01) & (ca < 0.86)
                warm_r = np.maximum(c_arr[:, :, 0], 245.0)
                warm_g = np.clip(c_arr[:, :, 1] * 0.5 + (215.0 if cell_idx == 7 else 148.0) * 0.5, 0, 255)
                warm_b = np.minimum(c_arr[:, :, 2], 120.0 if cell_idx == 7 else 48.0)
                c_arr[outer, 0] = warm_r[outer]
                c_arr[outer, 1] = warm_g[outer]
                c_arr[outer, 2] = warm_b[outer]
                crop = Image.fromarray(np.clip(c_arr, 0, 255).astype(np.uint8), mode="RGBA")
            # Trim sprite tight inside its cell, scale to fit 112x112 centered inside 128x128 (8px safe bleed margin!)
            bbox = crop.getbbox()
            if not bbox:
                continue
            tight = crop.crop(bbox)
            tw, th = tight.size
            max_fit = 112
            scale = min(max_fit / max(1, tw), max_fit / max(1, th))
            nw = max(4, round(tw * scale))
            nh = max(4, round(th * scale))
            resized = tight.resize((nw, nh), Image.Resampling.LANCZOS)
            ox = col * out_cell + (out_cell - nw) // 2
            oy = row * out_cell + (out_cell - nh) // 2
            atlas.paste(resized, (ox, oy))

    atlas.save(FX_SHEET_OUT, format="WEBP", quality=90, method=6)
    print(f"✓ Processed 4x4 painterly FX atlas -> {FX_SHEET_OUT} ({FX_SHEET_OUT.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    process_ui_frame()
    process_fx_sheet()
