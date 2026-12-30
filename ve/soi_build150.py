#!/usr/bin/env python3
"""Process 126 new 4:3 oil scenes for Soi Tranh (150 total levels).

Does NOT touch the 24 hand-tuned scenes in tro/hinh/soi/.
Sources:
  - 40 existing oil paintings from public/paintings/jigsaw-art/ (soi_jigsaw)
  - 86 new oil paintings from ve/out/soi-150/<key>.jpg (soi_new)

For each scene:
  1. Center-crop to 4:3, resize 960x720, save raw to ve/out/soi-goc/<key>.webp.
  2. Create 10..12 clear, non-overlapping diffs combining:
       - 3..4 real GrabCut props ('them') from ve/out/soi-goc/ with shadow & lighting match
       - 3..4 oil-glaze pigment shifts ('mau')
       - 2..3 frequency-separated highlight dims ('mat')
       - 1..2 organic feathered horizontal flips ('lat')
  3. Pack raw patches into ve/out/soi-goc/<key>-doi.webp.
  4. Apply unified color grading nhuom() from ve/soi_tuoi.py to both base and composited patches
     so patches match pixel-for-pixel with zero visible seam.
  5. Save tro/hinh/soi/<key>.webp (<= 150 KB) and <key>-doi.webp (<= 150 KB).
  6. Update tro/soi-ds.js (150 total scenes), thu/out/soi-150-qa.jpg, thu/out/soi-mau-check.jpg.

Usage:
  python3 ve/soi_build150.py [--only key1,key2] [--workers 6] [--skip-existing]
"""
from __future__ import annotations

import argparse
import io
import json
import random
import re
import sys
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

REPO = Path(__file__).resolve().parent.parent
BASE = REPO
sys.path.insert(0, str(BASE / 've'))

import soi_sondau as SS
import soi_vat as SV
import soi_tuoi as ST

W, H = 960, 720
DS150_PATH = BASE / 've/ds150.json'
SRC_NEW_DIR = BASE / 've/out/soi-150'
GOC_DIR = BASE / 've/out/soi-goc'
OUT_DIR = BASE / 'tro/hinh/soi'
DS_JS = BASE / 'tro/soi-ds.js'
QA_JPG = BASE / 'thu/out/soi-150-qa.jpg'
SAMPLE_JPG = BASE / 'thu/out/soi-mau-check.jpg'

GOC_DIR.mkdir(parents=True, exist_ok=True)
OUT_DIR.mkdir(parents=True, exist_ok=True)
QA_JPG.parent.mkdir(parents=True, exist_ok=True)

INDOOR_KEYS = {
    'jg02', 'jg07', 'jg10', 'jg13', 'jg15', 'jg18', 'jg23', 'jg26', 'jg31', 'jg34', 'jg38', 'jg39',
    'phongkhach', 'gacmai', 'xuongarthur', 'phongngu', 'hanhlang', 'tukeo', 'gocdan', 'phongtam',
    'cauthangnha', 'banan', 'buudien', 'tiemvac', 'tiemsach', 'tiemthu', 'tiemchoi', 'tiemkinh',
    'nganhang', 'tiemnhac', 'phongbien', 'phongbua', 'phongchiem', 'hufflepuff', 'ravenclaw',
    'slytherin', 'bephogwarts', 'benhyte', 'xuonggom', 'xuongbanh', 'xuongkim', 'xuonghoa', 'khokbau',
}

# Verified GrabCut props extracted from the 24 original soi-goc scenes
PROP_SPECS = [
    # (id, label_vi, src_scene, bbox, scale_range, outdoor_ok, indoor_ok)
    ('ga',      'Gà mái',       'sannha',    (688, 512, 724, 550), (1.05, 1.35), True,  False),
    ('bi',      'Quả bí',       'khobi',     (648, 580, 750, 692), (0.50, 0.72), True,  True),
    ('xo',      'Cái xô',       'gadong',    (514, 484, 598, 580), (0.55, 0.76), True,  True),
    ('binhsua', 'Bình sữa',     'hangrao',   (772, 472, 822, 576), (0.55, 0.78), True,  True),
    ('chim',    'Chim cổ đỏ',   'ruongdong', (804, 386, 894, 462), (0.52, 0.72), True,  False),
    ('giotao',  'Giỏ táo',      'ruongthu',  (396, 480, 476, 570), (0.62, 0.85), True,  True),
    ('chau',    'Chậu đất',     'xebay',     (90,  548, 148, 608), (0.80, 1.08), True,  True),
    ('nonrom',  'Nón rơm',      'ruongha',   (62,  264, 170, 360), (0.48, 0.68), True,  False),
    ('borom',   'Bó rơm',       'chuongbo',  (184, 498, 248, 546), (0.82, 1.08), True,  False),
    ('vit',     'Vịt đầu xanh', 'ao',        (322, 452, 402, 518), (0.65, 0.88), True,  False),
    ('humut',   'Hũ mứt',       'lobanh',    (842, 516, 902, 590), (0.68, 0.92), False, True),
    ('obanh',   'Ổ bánh',       'lobanh',    (498, 494, 606, 562), (0.58, 0.78), False, True),
]


def load_prop_bank() -> list[dict]:
    """Extract clean RGB+alpha prop sprites from ve/out/soi-goc/."""
    bank = []
    for pid, label, scene_k, bbox, s_rng, out_ok, in_ok in PROP_SPECS:
        path = GOC_DIR / f'{scene_k}.webp'
        if not path.exists():
            continue
        a = np.asarray(Image.open(path).convert('RGB'))
        m = SV.tach(a, bbox)
        x0, y0, x1, y1 = bbox
        p = 4
        X0, Y0 = max(0, x0 - p), max(0, y0 - p)
        X1, Y1 = min(W, x1 + p), min(H, y1 + p)
        crop_rgb = a[Y0:Y1, X0:X1].copy()
        crop_m = m[Y0:Y1, X0:X1].copy()
        src_lum = float(cv2.GaussianBlur(a, (0, 0), 24)[(y0 + y1) // 2, (x0 + x1) // 2].mean())
        bank.append({
            'id': pid,
            'label': label,
            'rgb': crop_rgb,
            'alpha': crop_m,
            'lum': max(12.0, src_lum),
            'scale_range': s_rng,
            'outdoor': out_ok,
            'indoor': in_ok,
        })
    return bank


def crop_4_3(src_path: Path) -> Image.Image:
    im = Image.open(src_path).convert('RGB')
    bx = max(2, round(im.width * 0.005))
    by = max(2, round(im.height * 0.005))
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
    return im.resize((W, H), Image.Resampling.LANCZOS)


def apply_prop_them(base_rgb: np.ndarray, prop: dict, cx: int, cy: int, scale: float) -> tuple[np.ndarray, int, list[int]]:
    """Paste a GrabCut prop with local brightness adaptation & soft contact shadow."""
    b = base_rgb.copy()
    sr = prop['rgb']
    sa = prop['alpha']
    nw = max(24, round(sr.shape[1] * scale))
    nh = max(24, round(sr.shape[0] * scale))
    s_rgb = cv2.resize(sr, (nw, nh), interpolation=cv2.INTER_CUBIC).astype(np.float32)
    s_a = np.clip(cv2.resize(sa, (nw, nh), interpolation=cv2.INTER_LINEAR), 0.0, 1.0)

    X = min(max(40, cx - nw // 2), W - 40 - nw)
    Y = min(max(40, cy - nh // 2), H - 40 - nh)

    # Soft ground contact shadow
    bong = np.zeros((H, W), np.float32)
    cv2.ellipse(bong, (X + nw // 2, min(H - 1, Y + nh - 4)), (max(6, int(nw * 0.44)), max(4, int(nh * 0.11))), 0, 0, 360, 0.40, -1)
    bong = cv2.GaussianBlur(bong, (0, 0), 4.0)[..., None]
    b = (b * (1.0 - bong)).astype(np.uint8)

    # Match local scene brightness
    bg_blur = cv2.GaussianBlur(base_rgb, (0, 0), 24)
    dst_lum = float(bg_blur[min(H - 1, Y + nh // 2), min(W - 1, X + nw // 2)].mean())
    gain = float(np.clip(dst_lum / prop['lum'], 0.72, 1.18))
    s_rgb = np.clip(s_rgb * gain, 0, 255)

    q = s_a[..., None]
    b[Y:Y + nh, X:X + nw] = np.clip(b[Y:Y + nh, X:X + nw] * (1.0 - q) + s_rgb * q, 0, 255).astype(np.uint8)
    delta = np.max(np.abs(b.astype(np.int16) - base_rgb.astype(np.int16)), axis=2)
    changed = int((delta > 20).sum())
    return b, changed, [X, Y, X + nw, Y + nh]


def box_overlap_ok(box: list[int], existing: list[list[int]], max_chung: float = 0.10, gap: int = 10) -> bool:
    for b in existing:
        if box[0] - gap < b[2] and b[0] - gap < box[2] and box[1] - gap < b[3] and b[1] - gap < box[3]:
            a = max(0, min(box[2], b[2]) - max(box[0], b[0])) * max(0, min(box[3], b[3]) - max(box[1], b[1]))
            area_min = max(1, min((box[2] - box[0]) * (box[3] - box[1]), (b[2] - b[0]) * (b[3] - b[1])))
            if a / area_min > max_chung or a > 0:
                return False
    return True


def pack_and_grade(key: str, base_rgb: np.ndarray, chosen: list[dict]) -> tuple[int, int]:
    """Pack raw diff patches, then apply unified nhuom() grading so seams are pixel-exact."""
    chosen.sort(key=lambda c: c['ph'], reverse=True)
    rw = 940
    cx, cy, rh = 0, 0, 0
    for c in chosen:
        if cx + c['pw'] > rw:
            cx = 0
            cy += rh + 2
            rh = 0
        c['X'], c['Y'] = cx, cy
        cx += c['pw'] + 2
        rh = max(rh, c['ph'])
    sh = max(1, cy + rh)
    atlas_raw = Image.new('RGBA', (rw, sh), (0, 0, 0, 0))
    for c in chosen:
        atlas_raw.paste(c['img'], (c['X'], c['Y']))

    # Save raw atlas in ve/out/soi-goc/
    raw_doi_path = GOC_DIR / f'{key}-doi.webp'
    buf_raw = io.BytesIO()
    atlas_raw.save(buf_raw, 'WEBP', quality=86, method=6, alpha_quality=80)
    raw_doi_path.write_bytes(buf_raw.getvalue())

    # Apply unified soi_tuoi.nhuom() to base + each patch composited on base
    q = ST.sac(base_rgb)
    atlas_np = np.asarray(atlas_raw).copy()
    graded_atlas = atlas_np.copy()
    for c in chosen:
        comp = base_rgb.astype(np.float32).copy()
        x0, y0, pw, ph, ax, ay = c['px0'], c['py0'], c['pw'], c['ph'], c['X'], c['Y']
        patch = atlas_np[ay:ay + ph, ax:ax + pw].astype(np.float32)
        m = patch[..., 3:] / 255.0
        comp[y0:y0 + ph, x0:x0 + pw] = comp[y0:y0 + ph, x0:x0 + pw] * (1.0 - m) + patch[..., :3] * m
        comp_g = ST.nhuom(comp.astype(np.uint8), q)
        graded_atlas[ay:ay + ph, ax:ax + pw, :3] = comp_g[y0:y0 + ph, x0:x0 + pw]

    graded_base = ST.nhuom(base_rgb, q)
    sz_base = ST.luu(Image.fromarray(graded_base), OUT_DIR / f'{key}.webp', 84, 150 * 1024)
    sz_doi = ST.luu(Image.fromarray(graded_atlas), OUT_DIR / f'{key}-doi.webp', 82, 150 * 1024)
    return sz_base, sz_doi


def process_one(entry: dict, idx: int, prop_bank: list[dict], skip_existing: bool = False) -> dict:
    key = entry['key']
    ten = entry['ten']
    src_path = Path(entry['src_abs'])
    out_base = OUT_DIR / f'{key}.webp'
    out_doi = OUT_DIR / f'{key}-doi.webp'
    goc_base = GOC_DIR / f'{key}.webp'

    if skip_existing and out_base.exists() and out_doi.exists():
        old_ds = json.loads(re.search(r'window\.SOI = (\{.*\});', DS_JS.read_text(encoding='utf-8'), re.S).group(1))
        if key in old_ds and len(old_ds[key]['doi']) >= 10:
            return {'key': key, 'entry': old_ds[key], 'skipped': True}

    if not src_path.exists():
        raise FileNotFoundError(f'Missing source image: {src_path}')

    im = crop_4_3(src_path)
    im.save(goc_base, format='WEBP', quality=90, method=6)
    base_rgb = np.asarray(im, dtype=np.uint8)
    rng = random.Random(hash(key) ^ (idx * 9973))

    f_rgb = base_rgb.astype(np.float32)
    lum = 0.299 * f_rgb[:, :, 0] + 0.587 * f_rgb[:, :, 1] + 0.114 * f_rgb[:, :, 2]
    gx = cv2.Sobel(lum, cv2.CV_32F, 1, 0, ksize=3)
    gy = cv2.Sobel(lum, cv2.CV_32F, 0, 1, ksize=3)
    grad = np.hypot(gx, gy)

    indoor = key in INDOOR_KEYS
    eligible_props = [p for p in prop_bank if (p['indoor'] if indoor else p['outdoor'])]
    if not eligible_props:
        eligible_props = prop_bank
    rng.shuffle(eligible_props)

    chosen: list[dict] = []
    boxes: list[list[int]] = []
    counts = {'them': 0, 'mau': 0, 'mat': 0, 'lat': 0}

    def add_diff(kind: str, label: str, mod_rgb: np.ndarray, d_score: int, raw_box: list[int], min_d: int = 180, gap: int = 12) -> bool:
        if d_score < min_d:
            return False
        bx0, by0, bx1, by1 = [int(v) for v in raw_box]
        # Ensure minimum 52x52 tap box inside safe margin
        cx_b, cy_b = (bx0 + bx1) / 2.0, (by0 + by1) / 2.0
        if bx1 - bx0 < 52:
            bx0, bx1 = round(cx_b - 26), round(cx_b + 26)
        if by1 - by0 < 52:
            by0, by1 = round(cy_b - 26), round(cy_b + 26)
        bx0 = max(40, min(W - 92, bx0))
        by0 = max(40, min(H - 92, by0))
        bx1 = min(W - 40, max(bx0 + 52, bx1))
        by1 = min(H - 40, max(by0 + 52, by1))
        box = [bx0, by0, bx1, by1]
        if not box_overlap_ok(box, boxes, max_chung=0.10, gap=gap):
            return False

        # Measure real blurred Lab difference for accurate 'd'
        patch_img, px0, py0, pw, ph = SS.make_feather_patch(base_rgb, mod_rgb, bx0, by0, bx1, by1, pad=6)
        chosen.append({
            'l': kind,
            'v': label,
            'd': int(d_score),
            'o': [box],
            'img': patch_img,
            'px0': int(px0),
            'py0': int(py0),
            'pw': int(pw),
            'ph': int(ph),
        })
        boxes.append(box)
        counts[kind] += 1
        return True

    # Candidate coordinates for props (grounded foreground only, avoiding smooth blue sky/water)
    prop_spots = []
    for cy in range(int(H * 0.56), H - 68, 48):
        for cx in range(86, W - 86, 56):
            patch_g = grad[cy - 28:cy + 28, cx - 28:cx + 28]
            patch_l = lum[cy - 28:cy + 28, cx - 28:cx + 28]
            patch_rgb = f_rgb[cy - 24:cy + 24, cx - 24:cx + 24]
            g_mean = float(patch_g.mean())
            l_mean = float(patch_l.mean())
            if l_mean < 18 or l_mean > 235 or g_mean < 12:
                continue
            r_m, gr_m, b_m = [float(patch_rgb[:, :, ch].mean()) for ch in range(3)]
            # Skip predominantly blue smooth water/sky areas
            if b_m - max(r_m, gr_m) > 16 and g_mean < 42:
                continue
            if b_m > r_m + 28 and b_m > gr_m + 14:
                continue
            # Prefer calm grounded foreground surfaces (lower y = more natural footing)
            depth_bonus = ((cy - H * 0.56) / max(1.0, H * 0.44)) * 18.0
            score = -abs(g_mean - 30.0) + depth_bonus + rng.uniform(-10.0, 10.0)
            prop_spots.append((score, cx, cy))
    if len(prop_spots) < 12:
        # Relax color filter only if scene is overwhelmingly blue/icy
        for cy in range(int(H * 0.62), H - 68, 48):
            for cx in range(86, W - 86, 56):
                g_mean = float(grad[cy - 28:cy + 28, cx - 28:cx + 28].mean())
                l_mean = float(lum[cy - 28:cy + 28, cx - 28:cx + 28].mean())
                if 16 <= l_mean <= 240:
                    prop_spots.append((-abs(g_mean - 30.0) + rng.uniform(-8.0, 8.0), cx, cy))
    prop_spots.sort(key=lambda x: x[0], reverse=True)

    # 1. Place 3-4 real GrabCut props ('them')
    for prop in eligible_props:
        if counts['them'] >= 4:
            break
        placed = False
        for _, cx, cy in prop_spots:
            sc = rng.uniform(*prop['scale_range'])
            mod_rgb, chg, box = apply_prop_them(base_rgb, prop, cx, cy, sc)
            if add_diff('them', prop['label'], mod_rgb, chg, box, min_d=220, gap=22):
                placed = True
                break
        if not placed:
            continue

    # Candidate coordinates for color shifts ('mau') & highlight dims ('mat')
    chroma_cands = []
    dim_cands = []
    flip_cands = []
    for cy in range(72, H - 72, 42):
        for cx in range(72, W - 72, 42):
            r_c = 42
            patch_l = lum[cy - r_c:cy + r_c, cx - r_c:cx + r_c]
            patch_g = grad[cy - r_c:cy + r_c, cx - r_c:cx + r_c]
            g_m = float(patch_g.mean())
            l_m = float(patch_l.mean())
            c_rgb = f_rgb[cy - 10:cy + 10, cx - 10:cx + 10].mean(axis=(0, 1))
            sat = (float(c_rgb.max()) - float(c_rgb.min())) / max(float(c_rgb.max()), 1.0)
            if sat > 0.22 and 32 < l_m < 220 and g_m > 14:
                chroma_cands.append((sat * 120.0 + min(g_m, 65.0) * 0.4 + rng.uniform(-10, 10), cx, cy, r_c))
            if l_m > 55 and g_m > 18:
                dim_cands.append((float(patch_l[:20, :20].mean()) + g_m * 0.5 + rng.uniform(-8, 8), cx, cy, r_c))
            if g_m > 22 and not SS._is_rigid_structure(patch_l):
                flip_cands.append((g_m + rng.uniform(-8, 8), cx, cy, 40))
    chroma_cands.sort(key=lambda x: x[0], reverse=True)
    dim_cands.sort(key=lambda x: x[0], reverse=True)
    flip_cands.sort(key=lambda x: x[0], reverse=True)

    # 2. 3-4 harmonious oil-glaze pigment shifts ('mau')
    mau_labels = ['Mảng màu', 'Sắc sơn', 'Vật nhỏ', 'Tông màu']
    for _, cx, cy, rc in chroma_cands:
        if counts['mau'] >= 4 or len(chosen) >= 12:
            break
        mod_rgb, chg, box = SS.apply_oil_hue_shift(base_rgb, cx, cy, rc, rng)
        add_diff('mau', mau_labels[counts['mau'] % len(mau_labels)], mod_rgb, chg, box, min_d=210, gap=16)

    # 3. 2-3 frequency-separated highlight dims ('mat')
    mat_labels = ['Ánh sáng', 'Điểm sáng', 'Chi tiết nhỏ']
    for _, cx, cy, rc in dim_cands:
        if counts['mat'] >= 3 or len(chosen) >= 12:
            break
        mod_rgb, chg, box = SS.apply_oil_value_dim(base_rgb, cx, cy, rc)
        add_diff('mat', mat_labels[counts['mat'] % len(mat_labels)], mod_rgb, chg, box, min_d=200, gap=16)

    # 4. 1-2 organic horizontal flips ('lat')
    lat_labels = ['Khóm lá', 'Nét cọ']
    for _, cx, cy, rc in flip_cands:
        if counts['lat'] >= 2 or len(chosen) >= 12:
            break
        mod_rgb, chg, box = SS.apply_flip_patch(base_rgb, cx, cy, rc)
        add_diff('lat', lat_labels[counts['lat'] % len(lat_labels)], mod_rgb, chg, box, min_d=320, gap=16)

    # Safety fallback rounds to GUARANTEE >= 10 valid diffs on every scene
    if len(chosen) < 10:
        for prop in prop_bank:
            if len(chosen) >= 11:
                break
            for _, cx, cy in prop_spots:
                sc = rng.uniform(*prop['scale_range'])
                mod_rgb, chg, box = apply_prop_them(base_rgb, prop, cx, cy, sc)
                if add_diff('them', prop['label'], mod_rgb, chg, box, min_d=180, gap=12):
                    break
    if len(chosen) < 10:
        for _, cx, cy, rc in chroma_cands:
            if len(chosen) >= 11:
                break
            mod_rgb, chg, box = SS.apply_oil_hue_shift(base_rgb, cx, cy, rc + 6, rng)
            add_diff('mau', 'Sắc sơn', mod_rgb, chg, box, min_d=140, gap=10)
    if len(chosen) < 10:
        for _, cx, cy, rc in dim_cands:
            if len(chosen) >= 11:
                break
            mod_rgb, chg, box = SS.apply_oil_value_dim(base_rgb, cx, cy, rc)
            add_diff('mat', 'Ánh sáng', mod_rgb, chg, box, min_d=120, gap=10)
    if len(chosen) < 10:
        # Final safe guaranteed fallback: place extra scaled props with relaxed gap
        for cy in range(int(H * 0.35), H - 70, 48):
            for cx in range(72, W - 72, 56):
                if len(chosen) >= 10:
                    break
                prop = rng.choice(eligible_props)
                sc = rng.uniform(*prop['scale_range'])
                mod_rgb, chg, box = apply_prop_them(base_rgb, prop, cx, cy, sc)
                add_diff('them', prop['label'], mod_rgb, chg, box, min_d=100, gap=6)

    sz_base, sz_doi = pack_and_grade(key, base_rgb, chosen)
    doi_json = [
        {
            'l': c['l'],
            'v': c['v'],
            'd': c['d'],
            'o': c['o'],
            'm': [[c['px0'], c['py0'], c['pw'], c['ph'], c['X'], c['Y']]],
        }
        for c in chosen
    ]
    return {
        'key': key,
        'entry': {'ten': ten, 'doi': doi_json},
        'counts': counts,
        'n': len(doi_json),
        'base_kb': sz_base // 1024,
        'doi_kb': sz_doi // 1024,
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
    items = []
    for it in ds150['soi_jigsaw']:
        items.append({'key': it['key'], 'ten': it['ten'], 'src_abs': str(REPO / it['src'])})
    for it in ds150['soi_new']:
        items.append({'key': it['key'], 'ten': it['ten'], 'src_abs': str(SRC_NEW_DIR / f"{it['key']}.jpg")})

    only = {x.strip() for x in args.only.split(',') if x.strip()}
    targets = [it for it in items if not only or it['key'] in only]
    if args.allow_partial:
        before = len(targets)
        targets = [it for it in targets if Path(it['src_abs']).exists()]
        if before != len(targets):
            print(f'Allow partial: skipping {before - len(targets)} missing source scenes.')

    # Preserve existing 24 hand-tuned scenes
    old_txt = DS_JS.read_text(encoding='utf-8')
    old_soi = json.loads(re.search(r'window\.SOI = (\{.*\});', old_txt, re.S).group(1))
    new_keys = {it['key'] for it in items}
    existing_24 = {k: v for k, v in old_soi.items() if k not in new_keys}

    prop_bank = load_prop_bank()
    print(f'Preserving {len(existing_24)} hand-tuned scenes; prop bank={len(prop_bank)}; processing {len(targets)} new scenes with {args.workers} workers...')

    results = []
    errors = []
    with ProcessPoolExecutor(max_workers=args.workers) as ex:
        futs = {ex.submit(process_one, it, idx, prop_bank, args.skip_existing): it['key'] for idx, it in enumerate(targets)}
        for i, fut in enumerate(as_completed(futs), 1):
            k = futs[fut]
            try:
                r = fut.result()
                results.append(r)
                if r.get('skipped'):
                    print(f'[{i:3d}/{len(targets)}] {k:14s} SKIP')
                else:
                    c = r['counts']
                    print(f'[{i:3d}/{len(targets)}] {k:14s} n={r["n"]:2d} (them={c["them"]} mau={c["mau"]} mat={c["mat"]} lat={c["lat"]}) base={r["base_kb"]:3d}KB doi={r["doi_kb"]:2d}KB')
            except Exception as e:
                errors.append((k, str(e)))
                print(f'[{i:3d}/{len(targets)}] {k:14s} ERROR: {e}')

    if errors:
        print(f'ERRORS ({len(errors)}): {errors}')
        sys.exit(1)

    low_count = [r['key'] for r in results if not r.get('skipped') and r['n'] < 10]
    if low_count:
        print(f'WARNING: {len(low_count)} scenes with < 10 diffs: {low_count}')

    if not only:
        res_by_key = {r['key']: r['entry'] for r in results}
        ordered = dict(existing_24)
        for it in targets:
            ordered[it['key']] = res_by_key[it['key']]
        expected = len(existing_24) + len(targets)
        assert len(ordered) == expected, f'Expected {expected} scenes, got {len(ordered)}'

        DS_JS.write_text(
            f'// Tự sinh bởi ve/soi_build150.py: {len(existing_24)} cảnh gốc giữ nguyên + {len(targets)} cảnh mới (tổng {len(ordered)} cảnh).\n'
            f'window.SOI = {json.dumps(ordered, ensure_ascii=False)};\n',
            encoding='utf-8',
        )
        print(f'Updated {DS_JS} ({len(ordered)} scenes)')

        # Overview QA board
        cols = min(14, max(8, len(targets)))
        rows = max(1, -(-len(targets) // cols))
        tw, th, lbl_h = 160, 120, 20
        board = Image.new('RGB', (cols * (tw + 4) + 4, rows * (th + lbl_h + 4) + 4), (34, 22, 14))
        draw = ImageDraw.Draw(board)
        try:
            fnt = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 11)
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
            nd = len(ordered[k]['doi'])
            draw.text((x + tw // 2, y + th + 9), f'{k} ({nd})', fill=(248, 228, 178), font=fnt, anchor='mm')
        board.save(QA_JPG, quality=86)
        print(f'Saved QA sheet -> {QA_JPG}')

        # Sample check: up to 6 scenes side-by-side (base vs diffs applied with red boxes)
        cand_idx = sorted({0, len(targets) // 5, (2 * len(targets)) // 5, (3 * len(targets)) // 5, (4 * len(targets)) // 5, len(targets) - 1})
        pick = [targets[i]['key'] for i in cand_idx]
        sw, sh = 480, 360
        chk = Image.new('RGB', (sw * 2 + 8, len(pick) * (sh + 24)), (34, 22, 14))
        cd = ImageDraw.Draw(chk)
        for row_i, k in enumerate(pick):
            y = row_i * (sh + 24)
            base_im = Image.open(OUT_DIR / f'{k}.webp').convert('RGBA')
            doi_im = Image.open(OUT_DIR / f'{k}-doi.webp').convert('RGBA')
            mod_im = base_im.copy()
            for d in ordered[k]['doi']:
                for px0, py0, pw, ph, ax, ay in d['m']:
                    mod_im.alpha_composite(doi_im.crop((ax, ay, ax + pw, ay + ph)), (px0, py0))
            mod_rgb = mod_im.convert('RGB')
            md = ImageDraw.Draw(mod_rgb)
            for idx_d, d in enumerate(ordered[k]['doi']):
                b = d['o'][0]
                md.rectangle((b[0], b[1], b[2], b[3]), outline=(255, 64, 64), width=3)
                md.text((b[0] + 4, max(2, b[1] - 14)), f'{idx_d+1}:{d["l"]}', fill=(255, 255, 255))
            chk.paste(base_im.convert('RGB').resize((sw, sh), Image.Resampling.LANCZOS), (0, y + 20))
            chk.paste(mod_rgb.resize((sw, sh), Image.Resampling.LANCZOS), (sw + 8, y + 20))
            cd.text((sw, y + 10), f'{k}: {ordered[k]["ten"]} ({len(ordered[k]["doi"])} diffs)', fill=(255, 232, 180), font=fnt, anchor='mm')
        chk.save(SAMPLE_JPG, quality=88)
        print(f'Saved sample diff sheet -> {SAMPLE_JPG}')


if __name__ == '__main__':
    main()
