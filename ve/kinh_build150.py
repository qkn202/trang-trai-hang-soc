#!/usr/bin/env python3
"""Process 120 new 3:4 oil paintings for Kính Màu (150 total levels).

Does NOT touch the 30 existing paintings in tro/hinh/kinh/.
Reads ve/out/kinh-150/<key>.jpg for each entry in ve/ds150.json['kinh_new'],
segments cleanly into 45..155 finger-tappable regions, applies 4x contour smoothing
(handling tiny regions safely by merging instead of aborting), saves <key>.webp,
<key>-mo.webp (<= 150 KB), and <key>.js, then updates tro/kinh-ds.js (150 items)
and thu/out/kinh-150-qa.jpg.

Usage:
  python3 ve/kinh_build150.py [--only key1,key2] [--workers 6] [--skip-existing]
"""
from __future__ import annotations

import argparse
import base64
import json
import re
import sys
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

BASE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE / 've'))

from kinh_sondau import (
    W, H, w, h,
    rgb_to_lab,
    kmeans_weighted,
    merge_small_regions,
    save_webp_under_cap,
)
from kinh_muot import Z, chia, lien, goi as rle_encode_muot

DS150_PATH = BASE / 've/ds150.json'
SRC_DIR = BASE / 've/out/kinh-150'
OUT_DIR = BASE / 'tro/hinh/kinh'
DS_JS = BASE / 'tro/kinh-ds.js'
QA_JPG = BASE / 'thu/out/kinh-150-qa.jpg'
PINNED_FIRST_5 = ['buom', 'xebay', 'choi', 'huongduong', 'bingo']

OUT_DIR.mkdir(parents=True, exist_ok=True)
QA_JPG.parent.mkdir(parents=True, exist_ok=True)


def segment_adaptive(rgb_full: np.ndarray, is_complex: bool) -> tuple[np.ndarray, int]:
    """Segment oil painting into 45..155 connected regions (strictly <= 255 for Uint8Array RLE)."""
    rgb_s = cv2.resize(rgb_full, (w, h), interpolation=cv2.INTER_AREA)
    bgr_s = cv2.cvtColor(rgb_s, cv2.COLOR_RGB2BGR)
    smooth_bgr = cv2.pyrMeanShiftFiltering(bgr_s, sp=7, sr=16)
    smooth_lab = cv2.cvtColor(smooth_bgr, cv2.COLOR_BGR2LAB).astype(np.float32)

    target_k = 13 if is_complex else 10
    target_min_area = 210 if is_complex else 285
    target_min_rad = 4.4 if is_complex else 5.2
    goal_n = 112 if is_complex else 72

    flat_w = smooth_lab.reshape(-1, 3).copy()
    flat_w[:, 0] *= 0.85
    sample = flat_w[::6]
    criteria = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 25, 0.4)

    best_lbl = None
    best_n = 0
    for attempt_k in (target_k, max(7, target_k - 2), min(16, target_k + 2)):
        cv2.setRNGSeed(42)
        _, _, centers = cv2.kmeans(sample, attempt_k, None, criteria, 3, cv2.KMEANS_PP_CENTERS)
        dists = ((flat_w[:, None, :] - centers[None, :, :]) ** 2).sum(axis=2)
        qmap = dists.argmin(axis=1).reshape(h, w).astype(np.int32)

        comp_lbl = np.zeros((h, w), dtype=np.int32)
        next_id = 0
        for c_id in range(attempt_k):
            mask = (qmap == c_id).astype(np.uint8)
            if not mask.any():
                continue
            nc, cc = cv2.connectedComponents(mask, connectivity=4)
            for j in range(1, nc):
                comp_lbl[cc == j] = next_id
                next_id += 1

        merged = merge_small_regions(comp_lbl, rgb_s, min_area=36, min_radius=2.2)
        merged = merge_small_regions(merged, rgb_s, min_area=target_min_area, min_radius=target_min_rad)
        n_reg = len(np.unique(merged))
        if best_lbl is None or abs(n_reg - goal_n) < abs(best_n - goal_n):
            best_lbl, best_n = merged, n_reg
        if 48 <= n_reg <= 145:
            break

    # Safety clamp so N lands in 45..155 and NEVER exceeds 255
    extra_area = target_min_area
    extra_rad = target_min_rad
    for _ in range(6):
        if best_n <= 155:
            break
        extra_area += 140
        extra_rad += 0.8
        best_lbl = merge_small_regions(best_lbl, rgb_s, min_area=extra_area, min_radius=extra_rad)
        best_n = len(np.unique(best_lbl))

    if best_n > 200:
        best_lbl = merge_small_regions(best_lbl, rgb_s, min_area=1200, min_radius=8.0)
        best_n = len(np.unique(best_lbl))

    return best_lbl, best_n


def smooth_safe(lbl_s: np.ndarray, rgb_s: np.ndarray) -> tuple[np.ndarray, np.ndarray, int]:
    """Run 4x contour smoothing from kinh_muot.py, merging any shrinking specks instead of failing."""
    cur = lbl_s.copy()
    for attempt in range(4):
        N = int(cur.max()) + 1
        M = cur
        for sig in (2.6, 2.2):
            M = lien(chia(M, N, 1, sig), N)
        F = lien(chia(M, N, Z, 1.6), N)
        nho = F[Z // 2::Z, Z // 2::Z]
        tiny = [i for i in range(N) if (nho == i).sum() < 40]
        if not tiny:
            return nho, F, N
        # Merge tiny regions into closest-color neighbor and retry
        lab_img = cv2.cvtColor(np.uint8(np.clip(rgb_s, 0, 255)), cv2.COLOR_RGB2LAB).astype(np.float32)
        areas = np.bincount(cur.ravel(), minlength=N)
        mean_lab = np.zeros((N, 3), dtype=np.float32)
        for ch in range(3):
            mean_lab[:, ch] = np.bincount(cur.ravel(), weights=lab_img[:, :, ch].ravel(), minlength=N) / np.maximum(areas, 1)
        for i in tiny:
            mask = (cur == i).astype(np.uint8)
            if not mask.any():
                continue
            dil = cv2.dilate(mask, np.ones((3, 3), np.uint8)) > 0
            nbrs = [int(x) for x in np.unique(cur[dil & (cur != i)]) if int(x) not in tiny]
            if not nbrs:
                nbrs = [int(x) for x in np.unique(cur[dil & (cur != i)])]
            if nbrs:
                best = min(nbrs, key=lambda j: float(np.sum((mean_lab[i] - mean_lab[j]) ** 2)))
                cur[cur == i] = best
        # Dense relabel
        uniq = np.unique(cur)
        lut = np.zeros(int(cur.max()) + 1, dtype=np.int32)
        for idx, u in enumerate(uniq):
            lut[u] = idx
        cur = lut[cur]

    # Final safety fallback: accept merged map without tiny check
    N = int(cur.max()) + 1
    F = cv2.resize(cur.astype(np.float32), (w * Z, h * Z), interpolation=cv2.INTER_NEAREST).astype(np.int32)
    return cur, F, N


def process_one(item: dict, skip_existing: bool = False) -> dict:
    key = item['key']
    ten = item['ten']
    is_complex = bool(item.get('complex', False))
    src = SRC_DIR / f'{key}.jpg'
    out_webp = OUT_DIR / f'{key}.webp'
    out_mo = OUT_DIR / f'{key}-mo.webp'
    out_js = OUT_DIR / f'{key}.js'

    if skip_existing and out_webp.exists() and out_mo.exists() and out_js.exists():
        raw = json.loads(re.search(r'\] = (.*);', out_js.read_text(encoding='utf-8'), re.S).group(1))
        return {'key': key, 'ten': ten, 'n': len(raw['tim']), 'skipped': True}

    if not src.exists():
        raise FileNotFoundError(f'Missing source painting: {src}')

    im = Image.open(src).convert('RGB')
    bx = max(4, round(im.width * 0.008))
    by = max(4, round(im.height * 0.008))
    im = im.crop((bx, by, im.width - bx, im.height - by))

    target_r = W / H
    cur_r = im.width / im.height
    if cur_r > target_r:
        nw = round(im.height * target_r)
        x0 = (im.width - nw) // 2
        im = im.crop((x0, 0, x0 + nw, im.height))
    elif cur_r < target_r:
        nh = round(im.width / target_r)
        y0 = (im.height - nh) // 2
        im = im.crop((0, y0, im.width, y0 + nh))
    im = im.resize((W, H), Image.Resampling.LANCZOS)
    rgb_full = np.asarray(im, dtype=np.uint8)
    rgb_s = cv2.resize(rgb_full, (w, h), interpolation=cv2.INTER_AREA)

    lbl_s, _ = segment_adaptive(rgb_full, is_complex)
    nho, F, N = smooth_safe(lbl_s, rgb_s)

    # Ensure strictly <= 255
    if N > 255:
        lbl_s = merge_small_regions(nho, rgb_s, min_area=1500, min_radius=8.5)
        nho, F, N = smooth_safe(lbl_s, rgb_s)

    lbl_full = F[::Z // 2, ::Z // 2]  # 600x800 exact from 1200x1600 smoothed map

    # Compute tim, median oil color, area
    tim = []
    mau = np.zeros((N, 3), dtype=np.float32)
    dt_area = np.zeros(N, dtype=np.float32)
    for i in range(N):
        mask_f = (lbl_full == i).astype(np.uint8)
        if not mask_f.any():
            tim.append([W // 2, H // 2, 1.0])
            mau[i] = np.array([128.0, 128.0, 128.0], dtype=np.float32)
            dt_area[i] = 1.0
            continue
        d = cv2.distanceTransform(np.pad(mask_f, 1), cv2.DIST_L2, 5)[1:-1, 1:-1]
        y_m, x_m = np.unravel_index(np.argmax(d), d.shape)
        rad = float(d[y_m, x_m])
        tim.append([int(x_m), int(y_m), round(rad, 1)])
        interior = (lbl_full == i) & (d > 1.5)
        pix = rgb_full[interior] if interior.any() else rgb_full[lbl_full == i]
        mau[i] = np.median(pix, axis=0)
        dt_area[i] = float(mask_f.sum())

    # Build easy (5..8 colors) and hard (8..14 colors) palettes
    L_mau = rgb_to_lab(mau)
    L_mau[:, 0] *= 0.78
    palettes = []
    for K_pal in (max(5, min(8, round(N / 8))), max(8, min(14, round(N / 5.5)))):
        t = kmeans_weighted(L_mau, dt_area, K_pal)
        uniq_t = sorted(np.unique(t).tolist())
        centers_rgb = [np.average(mau[t == q], axis=0, weights=dt_area[t == q]) for q in uniq_t]
        order = sorted(
            range(len(uniq_t)),
            key=lambda q: tuple(cv2.cvtColor(np.uint8([[centers_rgb[q]]]), cv2.COLOR_RGB2HSV)[0, 0]),
        )
        remap = {uniq_t[q]: idx for idx, q in enumerate(order)}
        hexes = ['#%02x%02x%02x' % tuple(int(np.clip(v, 0, 255)) for v in centers_rgb[q]) for q in order]
        so = [remap[int(v)] for v in t]
        palettes.append({'mau': hexes, 'so': so})

    # Primed raw-linen canvas with anti-aliased warm-umber contours (same as kinh_muot.py)
    a_f = rgb_full.astype(np.float32)
    yy, xx = np.mgrid[0:H, 0:W]
    van = (np.sin(xx * 1.45) + np.sin(yy * 1.45)) * 1.5
    g_l = cv2.GaussianBlur(a_f @ np.array([0.299, 0.587, 0.114], np.float32), (0, 0), 1.8)
    sang = 0.88 + 0.11 * ((g_l - 128.0) / 128.0)
    nen = np.stack([c * sang + van for c in (242.0, 233.0, 213.0)], axis=2)

    e = np.zeros(F.shape, np.uint8)
    e[1:] |= F[1:] != F[:-1]
    e[:, 1:] |= F[:, 1:] != F[:, :-1]
    e = cv2.dilate(e, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))).astype(np.float32)
    al = np.clip(cv2.resize(e, (W, H), interpolation=cv2.INTER_AREA) * 1.12, 0.0, 0.9)[..., None]
    mo_rgb = np.clip(nen * (1.0 - al) + np.array([106.0, 82.0, 62.0]) * al, 0, 255).astype(np.uint8)

    sz_main = save_webp_under_cap(im, out_webp, start_q=84, cap_bytes=150 * 1024)
    sz_mo = save_webp_under_cap(Image.fromarray(mo_rgb), out_mo, start_q=72, cap_bytes=150 * 1024)

    js_payload = {
        'tim': tim,
        'de': palettes[0],
        'kho': palettes[1],
        'ban': rle_encode_muot(nho),
    }
    out_js.write_text(
        f'(window.KINH ??= {{}})[{json.dumps(key)}] = {json.dumps(js_payload, separators=(",", ":"))};\n',
        encoding='utf-8',
    )

    return {
        'key': key,
        'ten': ten,
        'n': N,
        'de': len(palettes[0]['mau']),
        'kho': len(palettes[1]['mau']),
        'webp_kb': sz_main // 1024,
        'mo_kb': sz_mo // 1024,
        'js_kb': out_js.stat().st_size // 1024,
        'skipped': False,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--only', default='')
    ap.add_argument('--workers', type=int, default=6)
    ap.add_argument('--skip-existing', action='store_true')
    ap.add_argument('--allow-partial', action='store_true')
    args = ap.parse_args()

    ds150 = json.loads(DS150_PATH.read_text(encoding='utf-8'))
    kinh_new = ds150['kinh_new']
    only = {x.strip() for x in args.only.split(',') if x.strip()}
    targets = [it for it in kinh_new if not only or it['key'] in only]
    if args.allow_partial:
        before = len(targets)
        targets = [it for it in targets if (SRC_DIR / f"{it['key']}.jpg").exists()]
        if before != len(targets):
            print(f'Allow partial: skipping {before - len(targets)} missing source paintings.')

    # Preserve existing 30 entries from tro/kinh-ds.js
    old_txt = DS_JS.read_text(encoding='utf-8')
    old_ds = json.loads(re.search(r'window\.KINH_DS = (\[.*\]);', old_txt, re.S).group(1))
    new_keys = {it['key'] for it in kinh_new}
    existing_30 = [row for row in old_ds if row[0] not in new_keys]
    print(f'Preserving {len(existing_30)} existing paintings; processing {len(targets)} new paintings with {args.workers} workers...')

    results = []
    errors = []
    with ProcessPoolExecutor(max_workers=args.workers) as ex:
        futs = {ex.submit(process_one, it, args.skip_existing): it['key'] for it in targets}
        for i, fut in enumerate(as_completed(futs), 1):
            k = futs[fut]
            try:
                r = fut.result()
                results.append(r)
                if r.get('skipped'):
                    print(f'[{i:3d}/{len(targets)}] {k:14s} SKIP (N={r["n"]})')
                else:
                    print(f'[{i:3d}/{len(targets)}] {k:14s} N={r["n"]:3d} de={r["de"]} kho={r["kho"]:2d} webp={r["webp_kb"]:3d}KB mo={r["mo_kb"]:2d}KB js={r["js_kb"]:2d}KB')
            except Exception as e:
                errors.append((k, str(e)))
                print(f'[{i:3d}/{len(targets)}] {k:14s} ERROR: {e}')

    if errors:
        print(f'ERRORS ({len(errors)}): {errors}')
        sys.exit(1)

    if not only:
        by_key = {row[0]: row for row in existing_30}
        for r in results:
            by_key[r['key']] = [r['key'], r['ten'], r['n']]
        expected = len(existing_30) + len(targets)
        assert len(by_key) == expected, f'Expected {expected} paintings, got {len(by_key)}'

        pinned = [by_key[k] for k in PINNED_FIRST_5 if k in by_key]
        pinned_set = {row[0] for row in pinned}
        rest = [row for k, row in by_key.items() if k not in pinned_set]
        rest.sort(key=lambda row: (row[2], row[0]))
        final_ds = pinned + rest

        DS_JS.write_text(
            f'// Tự sinh bởi ve/kinh_build150.py: [tệp, tên, số mảnh], 5 màn đầu cố định, {len(final_ds) - len(pinned)} màn còn lại xếp tăng dần theo số mảnh.\n'
            f'window.KINH_DS = {json.dumps(final_ds, ensure_ascii=False)};\n',
            encoding='utf-8',
        )
        print(f'Updated {DS_JS} ({len(final_ds)} paintings)')

        # Render overview QA sheet of processed new paintings
        cols = 12
        rows = max(1, -(-len(targets) // cols))
        tw, th, lbl_h = 150, 200, 22
        board = Image.new('RGB', (cols * (tw + 4) + 4, rows * (th + lbl_h + 4) + 4), (34, 22, 14))
        draw = ImageDraw.Draw(board)
        try:
            fnt = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 12)
        except Exception:
            fnt = ImageFont.load_default()
        for idx, it in enumerate(targets):
            k = it['key']
            r_row = idx // cols
            c_col = idx % cols
            x = 4 + c_col * (tw + 4)
            y = 4 + r_row * (th + lbl_h + 4)
            im = Image.open(OUT_DIR / f'{k}.webp').convert('RGB').resize((tw, th), Image.Resampling.LANCZOS)
            board.paste(im, (x, y))
            n_reg = by_key[k][2]
            draw.text((x + tw // 2, y + th + 10), f'{idx+1}:{k} ({n_reg})', fill=(248, 228, 178), font=fnt, anchor='mm')
        board.save(QA_JPG, quality=88)
        print(f'Saved QA sheet -> {QA_JPG}')


if __name__ == '__main__':
    main()
