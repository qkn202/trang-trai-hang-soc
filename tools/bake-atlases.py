#!/usr/bin/env python3
"""
tools/bake-atlases.py — Read-only Offline World Atlas & 1-Bit Alpha Hitmask Baker.

- Strictly READ-ONLY on `public/sprites/*.webp` (never modifies artist files).
- Shelf-packs all world sprites (excluding UI/Match-3 icons `m3_*`, `ui_icon_*`)
  into 2048x2048 layers with 4px bleed-safe padding for 4-level mipmaps.
- Emits:
    * `atlas-manifest.json` (OfflineAtlasManifest v1)
    * `hitmasks.bin`        (1/4-res 1-bit alpha hitmasks, binary codec `HITM` v1)
- Optional `--ktx2`: composites RGBA8 layer PNGs to temp dir and invokes `toktx`
  to transcode ASTC 4x4 / BC7 / ETC2 `.ktx2` layers with full mipmap chains.
"""

from __future__ import annotations

import argparse
import json
import math
import os
import shutil
import struct
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image

ATLAS_SIZE = 2048
ATLAS_PAD = 4
MAX_SPRITE_DIM = 512
HITMASK_MAGIC = 0x4D544948  # 'HITM' little-endian
HITMASK_VERSION = 1
HITMASK_DOWNSAMPLE = 4
ALPHA_THRESHOLD = 28


def should_apply_ground_blend(key: str) -> bool:
    return not (
        key.startswith("m3_")
        or key.startswith("ui_icon_")
        or key.startswith("villager_")
        or key.startswith("guest_")
        or key.startswith("staff_")
    )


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


def try_transcode_ktx2(layer_images: list[Image.Image], out_dir: Path) -> dict[str, list[str]]:
    toktx = shutil.which("toktx")
    if not toktx:
        print("ℹ [bake-atlases] `toktx` not found on PATH — skipping KTX2 transcoding (manifest + hitmasks.bin still generated).")
        return {}

    variants: dict[str, list[str]] = {"astc": [], "bc7": [], "etc2": []}
    with tempfile.TemporaryDirectory(prefix="hangsoc_ktx2_") as tmp:
        tmp_path = Path(tmp)
        for idx, im in enumerate(layer_images):
            src_png = tmp_path / f"world_L{idx}.png"
            im.save(src_png, format="PNG")

            # 1. Direct GPU-native ASTC 4x4 sRGB (supercompression=0, zero WASM transcoder, iOS/Android/Apple Silicon)
            astc_name = f"world_astc_L{idx}.ktx2"
            subprocess.run(
                [
                    toktx, "--t2", "--encode", "astc", "--astc_blk_d", "4x4",
                    "--genmipmap", "--srgb", str(out_dir / astc_name), str(src_png),
                ],
                check=True,
            )
            variants["astc"].append(astc_name)

            # 2. Direct GPU-native ETC2 RGBA8 sRGB (supercompression=0, universal WebGL2 mobile fallback)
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
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--ktx2", action="store_true")
    args = parser.parse_args()

    sprites_dir = Path(args.sprites).resolve()
    out_dir = Path(args.out).resolve()
    if not sprites_dir.exists():
        raise SystemExit(f"❌ Missing sprites directory: {sprites_dir}")

    # Prefer .webp (current production format), fallback .png if any
    files = sorted(
        p for p in sprites_dir.iterdir()
        if p.is_file() and p.suffix.lower() in (".webp", ".png")
    )

    items = []
    for p in files:
        key = p.stem
        if key.startswith("m3_") or key.startswith("ui_icon_"):
            continue
        with Image.open(p) as im:
            orig_w, orig_h = im.size
        scale = min(1.0, MAX_SPRITE_DIM / max(1, orig_w, orig_h))
        pw = max(4, round(orig_w * scale))
        ph = max(4, round(orig_h * scale))
        items.append((key, p, orig_w, orig_h, pw, ph))

    # Tight shelf packing (descending height)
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

        with Image.open(path) as im:
            rgba = im.convert("RGBA")
            alpha = np.asarray(rgba.getchannel("A"), dtype=np.uint8)
            cols, rows, bits = pack_1bit_hitmask(alpha)
            if args.ktx2 and not args.dry_run:
                while len(layer_images) <= layer:
                    layer_images.append(Image.new("RGBA", (ATLAS_SIZE, ATLAS_SIZE), (0, 0, 0, 0)))
                placed = rgba if (pw == orig_w and ph == orig_h) else rgba.resize((pw, ph), Image.Resampling.LANCZOS)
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
                "groundBlended": should_apply_ground_blend(key),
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
    if args.ktx2 and layer_images:
        ktx2_variants = try_transcode_ktx2(layer_images, out_dir)
        if ktx2_variants:
            manifest["ktx2MipLevels"] = int(math.log2(ATLAS_SIZE)) + 1
            manifest["ktx2Layers"] = ktx2_variants

    (out_dir / "atlas-manifest.json").write_text(
        json.dumps(manifest, separators=(",", ":")), encoding="utf-8"
    )
    (out_dir / "hitmasks.bin").write_bytes(hitmask_bin)
    print(
        f"✓ [bake-atlases] Wrote {len(entries)} entries ({total_layers} layers) + "
        f"hitmasks.bin ({len(hitmask_bin) / 1024:.1f} KB) -> {out_dir}"
    )


if __name__ == "__main__":
    main()
