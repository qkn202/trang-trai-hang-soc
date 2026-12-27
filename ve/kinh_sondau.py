#!/usr/bin/env python3
"""Process 30 authentic oil paintings for Kính Màu (tro/kinh-mau.html).

Segments each 3:4 oil painting into clean, finger-tappable paint-by-number regions
using edge-preserving mean-shift + Lab k-means + neighbor merging (no stained-glass
black lead lines!). Outputs primed raw-linen canvas (<k>-mo.webp), pristine oil
painting (<k>.webp <= 150 KB), region map (<k>.js), tro/kinh-ds.js, and QA sheet
thu/out/kinh.jpg.
"""
from __future__ import annotations

import base64
import glob
import json
import os
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ART_DIR = Path(__file__).resolve().parent / 'out'
BASE = Path(__file__).resolve().parents[1]
OUT_DIR = BASE / 'tro/hinh/kinh'
DS_JS = BASE / 'tro/kinh-ds.js'
QA_JPG = BASE / 'thu/out/kinh.jpg'
OUT_DIR.mkdir(parents=True, exist_ok=True)
QA_JPG.parent.mkdir(parents=True, exist_ok=True)

W, H = 600, 800
w, h = 300, 400

TEN = {
    'huongduong': 'Hoa hướng dương',
    'bingo': 'Quả bí đầu mùa',
    'nhansam': 'Nhân sâm cáu kỉnh',
    'cutuyet': 'Cú tuyết đưa thư',
    'amtra': 'Ấm trà của mẹ',
    'gatrong': 'Gà gọi mặt trời',
    'snitch': 'Trái Snitch',
    'meo': 'Mèo và cuộn len',
    'buom': 'Bướm oải hương',
    'nam': 'Nấm đêm',
    'hangsoc': 'Hang Sóc',
    'xebay': 'Xe bay của bố',
    'phuonghoang': 'Phượng hoàng',
    'huoutrang': 'Hươu bạc',
    'tauhoa': 'Tàu tốc hành',
    'laudai': 'Lâu đài hoàng hôn',
    'vac': 'Vạc độc dược',
    'choi': 'Chổi qua trăng',
    'ong': 'Tổ ong',
    'lomi': 'Lò bánh',
    'sutu': 'Sư tử Gryffindor',
    'lung': 'Lửng Hufflepuff',
    'daibang': 'Đại bàng Ravenclaw',
    'ran': 'Rắn Slytherin',
    'rong': 'Rồng giữ trứng',
    'kylan': 'Kỳ lân',
    'dongho': 'Đồng hồ chín kim',
    'muc': 'Mực khổng lồ',
    'noel': 'Giáng sinh ở nhà',
    'matran': 'Ván cờ phù thủy',
}

# Desired palette richness per scene (higher = more detailed composition)
COMPLEX = {
    'phuonghoang', 'huoutrang', 'tauhoa', 'sutu', 'lung', 'daibang',
    'ran', 'rong', 'kylan', 'dongho', 'muc', 'noel', 'matran', 'lomi',
}


def find_source(key: str) -> Path | None:
    matches = sorted(glob.glob(str(ART_DIR / f'oil_kinh_{key}_*.jpg')))
    if not matches:
        matches = sorted(glob.glob(str(ART_DIR / f'oil_kinh_{key}.jpg')))
    return Path(matches[-1]) if matches else None


def rgb_to_lab(rgb: np.ndarray) -> np.ndarray:
    return cv2.cvtColor(np.uint8(np.clip(rgb, 0, 255)).reshape(-1, 1, 3), cv2.COLOR_RGB2LAB).reshape(-1, 3).astype(np.float32)


def kmeans_weighted(L: np.ndarray, weights: np.ndarray, K: int) -> np.ndarray:
    K = min(K, len(L))
    if K <= 1:
        return np.zeros(len(L), dtype=np.int32)
    centers = [L[int(np.argmax(weights))]]
    while len(centers) < K:
        dists = np.min([((L - c) ** 2).sum(axis=1) for c in centers], axis=0)
        centers.append(L[int(np.argmax(dists * np.sqrt(weights)))])
    C = np.array(centers, dtype=np.float32)
    labels = np.zeros(len(L), dtype=np.int32)
    for _ in range(36):
        labels = ((L[:, None, :] - C[None, :, :]) ** 2).sum(axis=2).argmin(axis=1).astype(np.int32)
        new_C = np.array([
            np.average(L[labels == k], axis=0, weights=weights[labels == k]) if np.any(labels == k) else C[k]
            for k in range(K)
        ], dtype=np.float32)
        if np.max(np.abs(new_C - C)) < 0.15:
            break
        C = new_C
    return labels


def merge_small_regions(lbl: np.ndarray, rgb_small: np.ndarray, min_area: int, min_radius: float) -> np.ndarray:
    """Iteratively merge tiny or overly thin regions into their closest-color adjacent neighbor."""
    H_s, W_s = lbl.shape
    lab_img = cv2.cvtColor(np.uint8(np.clip(rgb_small, 0, 255)), cv2.COLOR_RGB2LAB).astype(np.float32)

    for _pass in range(8):
        uniq = np.unique(lbl)
        if len(uniq) <= 45:
            break
        # Relabel densely 0..M-1
        lut = np.zeros(int(uniq.max()) + 1, dtype=np.int32)
        for idx, u in enumerate(uniq):
            lut[u] = idx
        lbl = lut[lbl]
        M = len(uniq)

        areas = np.bincount(lbl.ravel(), minlength=M)
        # Compute mean Lab color per region
        mean_lab = np.zeros((M, 3), dtype=np.float32)
        flat_lbl = lbl.ravel()
        flat_lab = lab_img.reshape(-1, 3)
        for ch in range(3):
            sums = np.bincount(flat_lbl, weights=flat_lab[:, ch], minlength=M)
            mean_lab[:, ch] = sums / np.maximum(areas, 1)

        # Find small/thin candidates
        to_merge = []
        for i in range(M):
            if areas[i] < min_area:
                to_merge.append(i)
            elif areas[i] < min_area * 2.4:
                mask_i = (lbl == i).astype(np.uint8)
                dt = cv2.distanceTransform(np.pad(mask_i, 1), cv2.DIST_L2, 3)
                if float(dt.max()) < min_radius:
                    to_merge.append(i)

        if not to_merge:
            break

        # Build adjacency map from pixel transitions
        adj: list[set[int]] = [set() for _ in range(M)]
        # Horizontal edges
        lh, rh = lbl[:, :-1], lbl[:, 1:]
        diff_h = lh != rh
        for a, b in zip(lh[diff_h].tolist(), rh[diff_h].tolist()):
            adj[a].add(b)
            adj[b].add(a)
        # Vertical edges
        tv, bv = lbl[:-1, :], lbl[1:, :]
        diff_v = tv != bv
        for a, b in zip(tv[diff_v].tolist(), bv[diff_v].tolist()):
            adj[a].add(b)
            adj[b].add(a)

        parent = list(range(M))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        # Merge smallest first
        to_merge.sort(key=lambda i: int(areas[i]))
        merged_any = False
        for i in to_merge:
            ri = find(i)
            if areas[ri] >= min_area and i not in to_merge:
                continue
            nbrs = [find(j) for j in adj[i] if find(j) != ri]
            if not nbrs:
                continue
            best_j = min(nbrs, key=lambda rj: float(np.sum((mean_lab[ri] - mean_lab[rj]) ** 2)))
            parent[ri] = best_j
            areas[best_j] += areas[ri]
            merged_any = True

        if not merged_any:
            break

        # Flatten parent mapping
        map_arr = np.array([find(i) for i in range(M)], dtype=np.int32)
        lbl = map_arr[lbl]

    # Ensure strictly connected components after merges & final dense relabel
    uniq = np.unique(lbl)
    lut = np.zeros(int(uniq.max()) + 1, dtype=np.int32)
    for idx, u in enumerate(uniq):
        lut[u] = idx
    return lut[lbl]


def segment_oil_painting(rgb_full: np.ndarray, key: str) -> tuple[np.ndarray, int]:
    rgb_s = cv2.resize(rgb_full, (w, h), interpolation=cv2.INTER_AREA)
    bgr_s = cv2.cvtColor(rgb_s, cv2.COLOR_RGB2BGR)
    # Preserve painterly shapes while smoothing fine linen canvas noise
    smooth_bgr = cv2.pyrMeanShiftFiltering(bgr_s, sp=7, sr=16)
    smooth_lab = cv2.cvtColor(smooth_bgr, cv2.COLOR_BGR2LAB).astype(np.float32)

    # Quantize pixels into base oil color clusters (adaptive K so region count lands in 48..145)
    target_k = 13 if key in COMPLEX else 10
    target_min_area = 210 if key in COMPLEX else 285
    target_min_rad = 4.4 if key in COMPLEX else 5.2

    flat = smooth_lab.reshape(-1, 3)
    # Slightly reduce luminance weight so sunlit/shaded strokes of the same object stay coherent
    flat_w = flat.copy()
    flat_w[:, 0] *= 0.85

    best_lbl = None
    best_n = 0
    for attempt_k in (target_k, max(7, target_k - 2), min(16, target_k + 2)):
        # Subsample for fast deterministic k-means
        sample = flat_w[::6]
        criteria = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 25, 0.4)
        cv2.setRNGSeed(42)
        _, _, centers = cv2.kmeans(sample, attempt_k, None, criteria, 3, cv2.KMEANS_PP_CENTERS)
        dists = ((flat_w[:, None, :] - centers[None, :, :]) ** 2).sum(axis=2)
        qmap = dists.argmin(axis=1).reshape(h, w).astype(np.int32)

        # Split into 4-connected components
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

        # First quick absorb tiny specks (< 36 px) into dominant neighbor
        merged = merge_small_regions(comp_lbl, rgb_s, min_area=36, min_radius=2.2)
        merged = merge_small_regions(merged, rgb_s, min_area=target_min_area, min_radius=target_min_rad)
        n_reg = len(np.unique(merged))
        if best_lbl is None or abs(n_reg - (110 if key in COMPLEX else 72)) < abs(best_n - (110 if key in COMPLEX else 72)):
            best_lbl, best_n = merged, n_reg
        if 48 <= n_reg <= 145:
            break

    # Safety clamp if still > 148: do one gentle extra merge pass
    if best_n > 148:
        best_lbl = merge_small_regions(best_lbl, rgb_s, min_area=target_min_area + 130, min_radius=target_min_rad + 0.8)
        best_n = len(np.unique(best_lbl))
    elif best_n < 40:
        # Rare fallback: slightly smaller min_area
        best_lbl = merge_small_regions(comp_lbl, rgb_s, min_area=140, min_radius=3.5)
        best_n = len(np.unique(best_lbl))

    return best_lbl, best_n


def save_webp_under_cap(img: Image.Image, path: Path, start_q: int = 84, cap_bytes: int = 150 * 1024) -> int:
    for q in (start_q, start_q - 6, start_q - 12, start_q - 18, 56, 48):
        img.save(path, format='WEBP', quality=q, method=6)
        sz = path.stat().st_size
        if sz <= cap_bytes:
            return sz
    return path.stat().st_size


def process_one(key: str):
    src = find_source(key)
    if src is None:
        return None
    im = Image.open(src).convert('RGB')
    # Crop subtle 0.8% border safety margin
    bx = max(4, round(im.width * 0.008))
    by = max(4, round(im.height * 0.008))
    im = im.crop((bx, by, im.width - bx, im.height - by))

    # Smart center crop to exact 3:4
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

    # Segment into clean paint-by-number regions
    lbl_s, N = segment_oil_painting(rgb_full, key)
    lbl_full = cv2.resize(lbl_s.astype(np.float32), (W, H), interpolation=cv2.INTER_NEAREST).astype(np.int32)

    # Compute Pole of Inaccessibility (tim), median oil color (mau), and area (dt) per region
    tim = []
    mau = np.zeros((N, 3), dtype=np.float32)
    dt_area = np.zeros(N, dtype=np.float32)
    for i in range(N):
        mask_f = (lbl_full == i).astype(np.uint8)
        d = cv2.distanceTransform(np.pad(mask_f, 1), cv2.DIST_L2, 5)[1:-1, 1:-1]
        y_m, x_m = np.unravel_index(np.argmax(d), d.shape)
        rad = float(d[y_m, x_m])
        tim.append([int(x_m), int(y_m), round(rad, 1)])
        interior = (lbl_full == i) & (d > 1.5)
        pix = rgb_full[interior] if interior.any() else rgb_full[lbl_full == i]
        mau[i] = np.median(pix, axis=0)
        dt_area[i] = float(mask_f.sum())

    # Easy & Hard palettes (exact schema expected by tro/kinh-mau.html)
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

    # Generate unpainted PRIMED RAW-LINEN CANVAS (<key>-mo.webp)
    # Subtle woven linen grain + faint monochrome sepia underpainting + crisp warm-umber contour lines
    yy, xx = np.mgrid[0:H, 0:W]
    weave = (np.sin(xx * 1.45) * 0.5 + np.sin(yy * 1.45) * 0.5) * 3.0
    gray = (0.299 * rgb_full[:, :, 0] + 0.587 * rgb_full[:, :, 1] + 0.114 * rgb_full[:, :, 2])
    gray_blur = cv2.GaussianBlur(gray.astype(np.float32), (0, 0), 1.8)
    # Cream-linen gesso base tinted softly by underlying tonal value
    base_val = 0.88 + 0.11 * ((gray_blur - 128.0) / 128.0)
    canvas_bg = np.stack([
        242.0 * base_val + weave,
        233.0 * base_val + weave,
        213.0 * base_val + weave,
    ], axis=2)

    # Crisp 1-2px warm-umber contour lines separating regions (pencil/charcoal underdrawing look)
    edge = (
        (lbl_full != np.roll(lbl_full, 1, axis=0)) |
        (lbl_full != np.roll(lbl_full, 1, axis=1))
    )
    edge[0, :] = False
    edge[-1, :] = False
    edge[:, 0] = False
    edge[:, -1] = False
    edge_soft = cv2.GaussianBlur(edge.astype(np.float32), (3, 3), 0.7)
    edge_alpha = np.clip(edge_soft * 1.65, 0.0, 0.88)[..., None]
    pencil_col = np.array([106.0, 82.0, 62.0], dtype=np.float32)
    mo_rgb = np.clip(canvas_bg * (1.0 - edge_alpha) + pencil_col * edge_alpha, 0, 255).astype(np.uint8)

    sz_main = save_webp_under_cap(im, OUT_DIR / f'{key}.webp', start_q=84)
    sz_mo = save_webp_under_cap(Image.fromarray(mo_rgb), OUT_DIR / f'{key}-mo.webp', start_q=72)

    # RLE encode 300x400 region map
    f = lbl_s.reshape(-1)
    cat = np.flatnonzero(np.diff(f)) + 1
    starts = np.concatenate([[0], cat])
    ends = np.concatenate([cat, [len(f)]])
    buf = bytearray()
    for a, b in zip(starts, ends):
        run = int(b - a)
        val = int(f[a])
        while run > 255:
            buf.extend((val, 255))
            run -= 255
        buf.extend((val, run))

    js_payload = {
        'tim': tim,
        'de': palettes[0],
        'kho': palettes[1],
        'ban': base64.b64encode(bytes(buf)).decode('ascii'),
    }
    js_path = OUT_DIR / f'{key}.js'
    js_path.write_text(
        f'(window.KINH ??= {{}})[{json.dumps(key)}] = {json.dumps(js_payload, separators=(",", ":"))};\n',
        encoding='utf-8',
    )

    # Preview map for QA sheet
    pal_rgb = np.array([[int(hx[i:i + 2], 16) for i in (1, 3, 5)] for hx in palettes[1]['mau']], dtype=np.uint8)
    seg_img = pal_rgb[np.array(palettes[1]['so'])[lbl_full]].copy()
    seg_img[edge] = (74, 54, 38)

    print(f'{key:12s}  N={N:3d}  de={len(palettes[0]["mau"])}  kho={len(palettes[1]["mau"]):2d}  webp={sz_main//1024:3d}KB  mo={sz_mo//1024:2d}KB  js={js_path.stat().st_size//1024:2d}KB')
    return key, N, im, Image.fromarray(seg_img)


def main():
    keys = sys.argv[1:] if len(sys.argv) > 1 else list(TEN.keys())
    results = []
    for k in keys:
        r = process_one(k)
        if r is not None:
            results.append(r)

    if len(results) == len(TEN):
        # Update tro/kinh-ds.js sorted by region count bucket
        meta = {k: n for k, n, _, _ in results}
        order = sorted(TEN.keys(), key=lambda k: (meta[k] > 60, meta[k] > 95, list(TEN.keys()).index(k)))
        ds_list = [[k, TEN[k], meta[k]] for k in order]
        DS_JS.write_text(
            '// Tự sinh bởi ve/kinh_sondau.py: [tệp, tên, số mảnh], xếp từ ít mảnh tới nhiều.\n'
            f'window.KINH_DS = {json.dumps(ds_list, ensure_ascii=False)};\n',
            encoding='utf-8',
        )
        print(f'Updated {DS_JS} ({len(ds_list)} paintings)')

    # Render QA contact sheet
    cols = 6
    rows = -(-len(results) // cols)
    sheet = Image.new('RGB', (cols * 420, rows * 280), (42, 26, 16))
    for i, (k, n, im, seg) in enumerate(results):
        cx = (i % cols) * 420
        cy = (i // cols) * 280
        sheet.paste(im.resize((206, 275), Image.Resampling.LANCZOS), (cx, cy))
        sheet.paste(seg.resize((206, 275), Image.Resampling.LANCZOS), (cx + 210, cy))
    sheet.save(QA_JPG, quality=88)
    print(f'Saved QA sheet -> {QA_JPG}')


if __name__ == '__main__':
    main()
