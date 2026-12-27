#!/usr/bin/env python3
"""Process 24 authentic oil paintings for Soi Tranh (tro/soi-tranh.html).

Reuses the 3 approved Hang Sóc oil samples (sannha, sanchieu, cau) + 21 new
oil_soi_<key>_*.jpg paintings. Produces:
  - tro/hinh/soi/<key>.webp      (pristine 960x720 oil masterpiece <= 150 KB)
  - tro/hinh/soi/<key>-doi.webp  (packed feathered diff patches <= 150 KB)
  - tro/soi-ds.js                (exact window.SOI schema)
  - thu/out/soi-<key>.jpg        (annotated verification sheet per scene)
  - <ARTIFACT_DIR>/soi_all_oil_qa.png (6x4 overview of all 24 scenes)
"""
from __future__ import annotations

import glob
import json
import math
import random
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ART_DIR = Path(__file__).resolve().parent / 'out'
BASE = Path(__file__).resolve().parents[1]
OUT_DIR = BASE / 'tro/hinh/soi'
DS_JS = BASE / 'tro/soi-ds.js'
QA_DIR = BASE / 'thu/out'
OUT_DIR.mkdir(parents=True, exist_ok=True)
QA_DIR.mkdir(parents=True, exist_ok=True)

W, H = 960, 720
SAFE_X0, SAFE_X1 = 52, W - 52
SAFE_Y0, SAFE_Y1 = 52, H - 52

SCENES = [
    ('sannha',    'Sân trước nhà'),
    ('ruongxuan', 'Ruộng đầu xuân'),
    ('chuongga',  'Chuồng gà'),
    ('lobanh',    'Lò bánh'),
    ('chuongbo',  'Chuồng bò'),
    ('ao',        'Bên ao'),
    ('cau',       'Cây cầu gỗ'),
    ('xebay',     'Chỗ đậu xe bay'),
    ('ruongha',   'Ruộng giữa hè'),
    ('bantiec',   'Bàn tiệc'),
    ('ruongthu',  'Mùa gặt'),
    ('vuontao',   'Vườn táo'),
    ('sanchieu',  'Chiều thu'),
    ('khobi',     'Bí mùa thu'),
    ('aothu',     'Ao mùa thu'),
    ('ruongdong', 'Ruộng mùa đông'),
    ('nhadong',   'Hang Sóc mùa đông'),
    ('gadong',    'Sáng mùa đông'),
    ('tiecdem',   'Tiệc đêm'),
    ('ruongdem',  'Ruộng đêm trăng'),
    ('caudong',   'Cầu qua suối lạnh'),
    ('xechieu',   'Xe bay chiều muộn'),
    ('loxuan',    'Góc bếp ngoài trời'),
    ('hangrao',   'Cổng trại'),
]

SPECIAL_SRC = {
    'sannha': 'oil_sample_1_impasto_*.jpg',
    'sanchieu': 'oil_sample_2_dutch_*.jpg',
    'cau': 'oil_sample_3_english_*.jpg',
}


def find_source(key: str) -> Path | None:
    pat = SPECIAL_SRC.get(key, f'oil_soi_{key}_*.jpg')
    matches = sorted(glob.glob(str(ART_DIR / pat)))
    if not matches and key not in SPECIAL_SRC:
        matches = sorted(glob.glob(str(ART_DIR / f'oil_soi_{key}.jpg')))
    return Path(matches[-1]) if matches else None


def save_webp_under_cap(img: Image.Image, path: Path, start_q: int = 84, cap_bytes: int = 148_000) -> int:
    for q in (start_q, start_q - 5, start_q - 10, start_q - 16, start_q - 22, 54, 48, 42):
        img.save(path, format='WEBP', quality=q, method=6)
        if path.stat().st_size <= cap_bytes:
            return path.stat().st_size
    return path.stat().st_size


def box_gap_ok(box: list[int], existing: list[list[int]], gap: int = 20) -> bool:
    for b in existing:
        if box[0] - gap < b[2] and b[0] - gap < box[2] and box[1] - gap < b[3] and b[1] - gap < box[3]:
            return False
    return True


def make_feather_patch(base_rgb: np.ndarray, mod_rgb: np.ndarray, x0: int, y0: int, x1: int, y1: int, pad: int = 8):
    px0 = max(0, x0 - pad)
    py0 = max(0, y0 - pad)
    px1 = min(W, x1 + pad)
    py1 = min(H, y1 + pad)
    pw, ph = px1 - px0, py1 - py0
    crop = mod_rgb[py0:py1, px0:px1].copy()
    alpha = np.full((ph, pw), 255, dtype=np.uint8)
    for yy in range(ph):
        edge_y = min(yy + 1, ph - yy)
        for xx in range(pw):
            edge_x = min(xx + 1, pw - xx)
            alpha[yy, xx] = min(255, min(edge_x, edge_y) * 34)
    rgba = np.dstack([crop, alpha])
    return Image.fromarray(rgba, mode='RGBA'), px0, py0, pw, ph


def _ellipse_mask(h: int, w: int, cx: float, cy: float, rx: float, ry: float, feather: float = 0.35) -> np.ndarray:
    yy, xx = np.mgrid[0:h, 0:w]
    d = np.sqrt(((xx - cx) / max(1.0, rx)) ** 2 + ((yy - cy) / max(1.0, ry)) ** 2)
    return np.clip((1.0 - d) / max(0.08, feather), 0.0, 1.0).astype(np.float32)


def _is_rigid_structure(gray_patch: np.ndarray) -> bool:
    """Reject patches with >=2 straight structural lines (any angle) or clear circular wheel rims."""
    u8 = gray_patch.astype(np.uint8)
    edges = cv2.Canny(u8, 65, 165)
    lines = cv2.HoughLinesP(edges, 1, np.pi / 180.0, threshold=34, minLineLength=32, maxLineGap=4)
    if lines is not None and len(lines.reshape(-1, 4)) >= 2:
        return True
    circles = cv2.HoughCircles(
        cv2.GaussianBlur(u8, (5, 5), 1.0),
        cv2.HOUGH_GRADIENT,
        dp=1.2,
        minDist=24,
        param1=120,
        param2=26,
        minRadius=14,
        maxRadius=40,
    )
    if circles is not None:
        return True
    gx = np.abs(cv2.Sobel(gray_patch, cv2.CV_32F, 1, 0, ksize=3))
    gy = np.abs(cv2.Sobel(gray_patch, cv2.CV_32F, 0, 1, ksize=3))
    strong = (gx + gy) > 105.0
    if float(strong.mean()) > 0.22:
        vert_frac = float((gx > gy * 2.8)[strong].mean()) if strong.any() else 0.0
        horz_frac = float((gy > gx * 2.8)[strong].mean()) if strong.any() else 0.0
        if vert_frac > 0.56 or horz_frac > 0.56:
            return True
    return False


def apply_oil_hue_shift(base_rgb: np.ndarray, cx: int, cy: int, r_px: int, rng: random.Random) -> tuple[np.ndarray, int, list[int]]:
    """Harmonious gallery oil-glaze pigment swap (muted earthy/mineral tones, NEVER neon)."""
    mod = base_rgb.copy()
    x0, y0 = max(0, cx - r_px), max(0, cy - r_px)
    x1, y1 = min(W, cx + r_px + 1), min(H, cy + r_px + 1)
    roi = base_rgb[y0:y1, x0:x1].astype(np.float32)
    roi_lab = cv2.cvtColor(np.uint8(roi), cv2.COLOR_RGB2LAB).astype(np.float32)
    yy, xx = np.mgrid[y0:y1, x0:x1]
    nr = np.hypot(xx - cx, yy - cy) / float(r_px)

    core_mask = nr < 0.30
    if not core_mask.any():
        return mod, 0, [x0, y0, x1, y1]
    c_lab = roi_lab[core_mask].mean(axis=0)
    # Soft border containment: reject patches where core pigment floods across the whole circle border
    edge_ring = (nr >= 0.85) & (nr <= 1.0)
    if edge_ring.any():
        dl_e = (roi_lab[edge_ring][:, 0] - c_lab[0]) * 0.45
        da_e = (roi_lab[edge_ring][:, 1] - c_lab[1]) * 1.15
        db_e = (roi_lab[edge_ring][:, 2] - c_lab[2]) * 1.15
        spill_frac = float((dl_e * dl_e + da_e * da_e + db_e * db_e < 26.0 * 26.0).mean())
        if spill_frac > 0.56:
            return mod, 0, [x0, y0, x1, y1]

    # Signed a*/b* offsets around neutral 128 in OpenCV Lab
    ca, cb = float(c_lab[1] - 128.0), float(c_lab[2] - 128.0)
    # Restrained museum mineral pigment destinations — distinct yet genuinely painterly
    if ca > 5.0 or cb > 11.0:
        # Warm ochre/orange/terracotta/red → Delft slate-blue OR antique sage-olive OR dusty plum-umber
        target_a, target_b = rng.choice([(-9.0, -18.0), (-12.0, 11.0), (15.0, -9.0)])
    elif ca < -3.0:
        # Green/moss/foliage → golden autumn ochre OR warm russet-sienna
        target_a, target_b = rng.choice([(10.0, 22.0), (16.0, 14.0)])
    else:
        # Cool/slate/blue → warm muted terracotta OR antique ochre
        target_a, target_b = rng.choice([(15.0, 13.0), (7.0, 21.0)])

    dl = (roi_lab[:, :, 0] - c_lab[0]) * 0.46
    da = (roi_lab[:, :, 1] - c_lab[1]) * 1.15
    db = (roi_lab[:, :, 2] - c_lab[2]) * 1.15
    color_aff = np.exp(-(dl * dl + da * da + db * db) / (2.0 * 29.0 * 29.0))
    radial = np.where(nr < 1.0, np.power(np.clip(1.0 - nr * nr, 0.0, 1.0), 1.0), 0.0)
    chroma = np.hypot(roi_lab[:, :, 1] - 128.0, roi_lab[:, :, 2] - 128.0)
    chroma_gate = np.clip((chroma - 6.0) / 12.0, 0.0, 1.0)
    k = np.clip(radial * color_aff * chroma_gate * 1.22, 0.0, 0.92)

    shift_lab = roi_lab.copy()
    shift_lab[:, :, 1] = np.clip(128.0 + target_a + (roi_lab[:, :, 1] - c_lab[1]) * 0.50, 102.0, 158.0)
    shift_lab[:, :, 2] = np.clip(128.0 + target_b + (roi_lab[:, :, 2] - c_lab[2]) * 0.50, 100.0, 160.0)
    shift_lab[:, :, 0] = np.clip(roi_lab[:, :, 0] * 0.95, 10.0, 230.0)
    shifted_rgb = cv2.cvtColor(np.uint8(np.clip(shift_lab, 0, 255)), cv2.COLOR_LAB2RGB).astype(np.float32)

    out_roi = np.clip(roi * (1.0 - k[..., None]) + shifted_rgb * k[..., None], 0, 255).astype(np.uint8)
    delta = np.max(np.abs(out_roi.astype(np.int16) - roi.astype(np.int16)), axis=2)
    ys, xs = np.where(delta > 24)
    changed = int(len(xs))
    if changed == 0:
        return mod, 0, [x0, y0, x1, y1]
    bx0, bx1 = x0 + int(xs.min()), x0 + int(xs.max()) + 1
    by0, by1 = y0 + int(ys.min()), y0 + int(ys.max()) + 1
    mod[y0:y1, x0:x1] = out_roi
    return mod, changed, [bx0, by0, bx1, by1]


def apply_oil_value_dim(base_rgb: np.ndarray, cx: int, cy: int, r_px: int) -> tuple[np.ndarray, int, list[int]]:
    """Frequency-separated oil repaint: dims/cools a warm highlight or accent toward the surrounding ring tone while keeping 100% crisp brushwork (zero blur, zero torn edges)."""
    mod = base_rgb.copy()
    x0, y0 = max(0, cx - r_px), max(0, cy - r_px)
    x1, y1 = min(W, cx + r_px + 1), min(H, cy + r_px + 1)
    roi = base_rgb[y0:y1, x0:x1].astype(np.float32)
    yy, xx = np.mgrid[y0:y1, x0:x1]
    nr = np.hypot(xx - cx, yy - cy) / float(r_px)
    ring = (nr >= 0.72) & (nr <= 1.0)
    core = nr < 0.30
    if not ring.any() or not core.any():
        return mod, 0, [x0, y0, x1, y1]

    ring_rgb = roi[ring].mean(axis=0)
    lum = 0.299 * roi[:, :, 0] + 0.587 * roi[:, :, 1] + 0.114 * roi[:, :, 2]
    ring_l = float(lum[ring].mean())
    core_l = float(lum[core].mean())
    if core_l - ring_l < 20.0:
        return mod, 0, [x0, y0, x1, y1]

    low = cv2.GaussianBlur(roi, (0, 0), sigmaX=5.5)
    high = roi - low
    radial = np.where(nr < 1.0, np.power(np.clip(1.0 - nr * nr, 0.0, 1.0), 1.05), 0.0)
    lum_gate = np.clip((lum - (ring_l + 4.0)) / 36.0, 0.0, 1.0)
    k = np.clip(radial * lum_gate * 1.18, 0.0, 0.90)

    target_low = ring_rgb * 0.88 + low * 0.12
    new_low = low * (1.0 - k[..., None]) + target_low * k[..., None]
    out_roi = np.clip(new_low + high * (1.0 - k[..., None] * 0.18), 0, 255).astype(np.uint8)
    delta = np.max(np.abs(out_roi.astype(np.int16) - roi.astype(np.int16)), axis=2)
    ys, xs = np.where(delta > 22)
    changed = int(len(xs))
    if changed == 0:
        return mod, 0, [x0, y0, x1, y1]
    bx0, bx1 = x0 + int(xs.min()), x0 + int(xs.max()) + 1
    by0, by1 = y0 + int(ys.min()), y0 + int(ys.max()) + 1
    mod[y0:y1, x0:x1] = out_roi
    return mod, changed, [bx0, by0, bx1, by1]


def apply_flip_patch(base_rgb: np.ndarray, cx: int, cy: int, r_px: int) -> tuple[np.ndarray, int, list[int]]:
    """Organic-only feathered horizontal flip (rejects straight architectural lines)."""
    mod = base_rgb.copy()
    x0, y0 = max(0, cx - r_px), max(0, cy - r_px)
    x1, y1 = min(W, cx + r_px + 1), min(H, cy + r_px + 1)
    roi = base_rgb[y0:y1, x0:x1].astype(np.float32)
    flipped = roi[:, ::-1, :]
    feath = _ellipse_mask(y1 - y0, x1 - x0, cx - x0, cy - y0, r_px * 0.96, r_px * 0.96, feather=0.35)
    out_roi = np.clip(roi * (1.0 - feath[..., None]) + flipped * feath[..., None], 0, 255).astype(np.uint8)
    delta = np.max(np.abs(out_roi.astype(np.int16) - roi.astype(np.int16)), axis=2)
    changed = int((delta > 26).sum())
    mod[y0:y1, x0:x1] = out_roi
    return mod, changed, [x0, y0, x1, y1]


def process_scene(key: str, title_vi: str, seed_idx: int):
    src = find_source(key)
    if src is None:
        return None
    rng = random.Random(20261225 + seed_idx * 97)
    im = Image.open(src).convert('RGB')
    # Crop subtle 0.6% safety edge
    bx = max(4, round(im.width * 0.006))
    by = max(4, round(im.height * 0.006))
    im = im.crop((bx, by, im.width - bx, im.height - by))
    # Smart center crop to exact 4:3
    tr = W / H
    cr = im.width / im.height
    if cr > tr:
        nw = round(im.height * tr)
        x0 = (im.width - nw) // 2
        im = im.crop((x0, 0, x0 + nw, im.height))
    elif cr < tr:
        nh = round(im.width / tr)
        y0 = (im.height - nh) // 2
        im = im.crop((0, y0, im.width, y0 + nh))
    im = im.resize((W, H), Image.Resampling.LANCZOS)
    base_rgb = np.asarray(im, dtype=np.uint8)

    # Compute luminance, saturation, gradient
    f_rgb = base_rgb.astype(np.float32)
    lum = 0.299 * f_rgb[:, :, 0] + 0.587 * f_rgb[:, :, 1] + 0.114 * f_rgb[:, :, 2]
    mx = np.max(f_rgb, axis=2)
    mn = np.min(f_rgb, axis=2)
    sat = np.where(mx > 1.0, (mx - mn) / np.maximum(mx, 1.0), 0.0)
    gx = cv2.Sobel(lum, cv2.CV_32F, 1, 0, ksize=3)
    gy = cv2.Sobel(lum, cv2.CV_32F, 0, 1, ksize=3)
    grad = np.hypot(gx, gy)

    # Build grid candidates inside safe interior
    xs = list(range(88, W - 88, 44))
    ys = list(range(88, H - 88, 42))

    chroma_cands = []
    dim_cands = []
    flip_cands = []

    for cy in ys:
        for cx in xs:
            r_c = 44
            if cx - r_c < 8 or cy - r_c < 8 or cx + r_c > W - 8 or cy + r_c > H - 8:
                continue
            patch_l = lum[cy - r_c:cy + r_c, cx - r_c:cx + r_c]
            patch_s = sat[cy - r_c:cy + r_c, cx - r_c:cx + r_c]
            patch_g = grad[cy - r_c:cy + r_c, cx - r_c:cx + r_c]
            g_mean = float(patch_g.mean())
            l_mean = float(patch_l.mean())
            l_std = float(patch_l.std())

            # 1. Harmonious oil-glaze pigment shifts (compact colorful objects, not fire or open sky)
            c_rgb = f_rgb[cy - 9:cy + 9, cx - 9:cx + 9].mean(axis=(0, 1))
            c_mx, c_mn = float(c_rgb.max()), float(c_rgb.min())
            c_sat = (c_mx - c_mn) / max(c_mx, 1.0)
            c_l = float(0.299 * c_rgb[0] + 0.587 * c_rgb[1] + 0.114 * c_rgb[2])
            if c_sat > 0.15 and 40 <= c_l <= 210 and g_mean > 14 and cy > int(H * 0.22):
                cd = np.linalg.norm(f_rgb[cy - r_c:cy + r_c, cx - r_c:cx + r_c] - c_rgb[None, None, :], axis=2)
                frac = float((cd < 40).mean())
                if 0.08 <= frac <= 0.68:
                    chroma_cands.append((c_sat * 110.0 + (1.0 - abs(frac - 0.30)) * 28.0 + (10.0 if cy > H * 0.34 else 0.0), cx, cy, 48))

            # 2. Value/light repaint candidates (distinctly brighter highlight vs calm ring, no rigid rooflines)
            inner_l = float(lum[cy - 14:cy + 14, cx - 14:cx + 14].mean())
            yy, xx = np.mgrid[0:r_c * 2, 0:r_c * 2]
            dist = np.hypot(xx - r_c, yy - r_c)
            ring_mask = (dist >= 30) & (dist <= 44)
            ring_l = float(patch_l[ring_mask].mean())
            if inner_l - ring_l >= 20.0 and inner_l > 105 and cy > int(H * 0.24) and g_mean > 14.0 and ring_l < 195.0:
                if not _is_rigid_structure(patch_l):
                    dim_cands.append(((inner_l - ring_l) * 1.5 - float(patch_g[ring_mask].mean()) * 0.35, cx, cy, 42))

            # 3. Organic-only horizontal flip candidates (foliage/clouds/ripples — zero straight structural lines!)
            if g_mean > 22 and 40 <= l_mean <= 220 and l_std > 14:
                if not _is_rigid_structure(patch_l):
                    flip_cands.append((g_mean + l_std * 0.45, cx, cy, 38))

    chroma_cands.sort(key=lambda x: x[0], reverse=True)
    dim_cands.sort(key=lambda x: x[0], reverse=True)
    flip_cands.sort(key=lambda x: x[0], reverse=True)

    chosen = []  # dicts: { l, v, d, o, img, px0, py0, pw, ph }
    boxes = []

    def try_add(loai: str, vi: str, mod_rgb: np.ndarray, changed: int, box: list[int], min_d: int = 380):
        if changed < min_d:
            return False
        bx0, by0, bx1, by1 = box
        if bx0 < SAFE_X0 - 8 or by0 < SAFE_Y0 - 8 or bx1 > SAFE_X1 + 8 or by1 > SAFE_Y1 + 8:
            return False
        bw, bh = bx1 - bx0, by1 - by0
        if bw < 26 or bh < 26 or bw > 220 or bh > 220:
            return False
        if not box_gap_ok([bx0, by0, bx1, by1], boxes, gap=24):
            return False
        patch_img, px0, py0, pw, ph = make_feather_patch(base_rgb, mod_rgb, bx0, by0, bx1, by1, pad=8)
        chosen.append({
            'l': loai,
            'v': vi,
            'd': changed,
            'o': [[int(bx0), int(by0), int(bx1), int(by1)]],
            'img': patch_img,
            'px0': int(px0),
            'py0': int(py0),
            'pw': int(pw),
            'ph': int(ph),
        })
        boxes.append([bx0, by0, bx1, by1])
        return True

    # 1. Up to 4 harmonious oil-glaze pigment shifts (`mau`) — muted Lab pigments, contained inside circle
    names_mau = ['Mảng sơn', 'Vật màu', 'Chi tiết màu', 'Sắc dầu', 'Tông màu']
    cnt_mau = 0
    for _, cx, cy, rc in chroma_cands:
        if cnt_mau >= 4 or len(chosen) >= 12:
            break
        mod_rgb, chg, box = apply_oil_hue_shift(base_rgb, cx, cy, rc, rng)
        if try_add('mau', names_mau[cnt_mau % len(names_mau)], mod_rgb, chg, box, min_d=240):
            cnt_mau += 1

    # 2. Up to 4 frequency-separated highlight/value repaints (`mat`) — 100% crisp brushwork preserved
    names_mat = ['Ánh sáng', 'Điểm sáng', 'Mảng sáng', 'Chi tiết nhỏ']
    cnt_mat = 0
    for _, cx, cy, rc in dim_cands:
        if cnt_mat >= 4 or len(chosen) >= 12:
            break
        mod_rgb, chg, box = apply_oil_value_dim(base_rgb, cx, cy, rc)
        if try_add('mat', names_mat[cnt_mat % len(names_mat)], mod_rgb, chg, box, min_d=240):
            cnt_mat += 1

    # 3. Fill up to 12 with organic-only feathered horizontal flips (`lat`) — zero broken geometry!
    names_lat = ['Khóm cây', 'Nét cọ', 'Lá cây', 'Đám mây']
    cnt_lat = 0
    for _, cx, cy, rc in flip_cands:
        if len(chosen) >= 12:
            break
        mod_rgb, chg, box = apply_flip_patch(base_rgb, cx, cy, rc)
        if try_add('lat', names_lat[cnt_lat % len(names_lat)], mod_rgb, chg, box, min_d=380):
            cnt_lat += 1

    # 4. Safe fallback ONLY using remaining harmonious `mau` / `mat` / relaxed organic `lat` (NEVER floating sky clones!)
    if len(chosen) < 11:
        for _, cx, cy, rc in chroma_cands:
            if len(chosen) >= 12:
                break
            mod_rgb, chg, box = apply_oil_hue_shift(base_rgb, cx, cy, rc + 6, rng)
            if try_add('mau', 'Sắc dầu', mod_rgb, chg, box, min_d=180):
                cnt_mau += 1
    if len(chosen) < 11:
        for _, cx, cy, rc in flip_cands:
            if len(chosen) >= 12:
                break
            mod_rgb, chg, box = apply_flip_patch(base_rgb, cx, cy, rc)
            if try_add('lat', 'Nét cọ', mod_rgb, chg, box, min_d=240):
                cnt_lat += 1
    if len(chosen) < 11:
        # Pale/snowy fallback: subtle warm/cool glaze shifts on low-saturation natural patches (gap >= 16)
        soft_cands = []
        for cy in range(int(H * 0.28), H - 72, 46):
            for cx in range(84, W - 84, 46):
                r_c = 42
                patch_g = grad[cy - r_c:cy + r_c, cx - r_c:cx + r_c]
                patch_l = lum[cy - r_c:cy + r_c, cx - r_c:cx + r_c]
                if float(patch_g.mean()) > 16.0 and 38.0 <= float(patch_l.mean()) <= 228.0:
                    c_rgb = f_rgb[cy - 9:cy + 9, cx - 9:cx + 9].mean(axis=(0, 1))
                    c_sat = (float(c_rgb.max()) - float(c_rgb.min())) / max(float(c_rgb.max()), 1.0)
                    soft_cands.append((c_sat * 80.0 + float(patch_g.mean()) * 0.4, cx, cy, 44))
        soft_cands.sort(key=lambda x: x[0], reverse=True)
        for _, cx, cy, rc in soft_cands:
            if len(chosen) >= 12:
                break
            if not box_gap_ok([cx - rc, cy - rc, cx + rc, cy + rc], boxes, gap=14):
                continue
            mod_rgb, chg, box = apply_oil_hue_shift(base_rgb, cx, cy, rc, rng)
            if chg >= 140:
                bx0, by0, bx1, by1 = box
                if bx0 >= SAFE_X0 - 8 and by0 >= SAFE_Y0 - 8 and bx1 <= SAFE_X1 + 8 and by1 <= SAFE_Y1 + 8 and box_gap_ok(box, boxes, gap=14):
                    patch_img, px0, py0, pw, ph = make_feather_patch(base_rgb, mod_rgb, bx0, by0, bx1, by1, pad=8)
                    chosen.append({'l': 'mau', 'v': 'Sắc dầu', 'd': chg, 'o': [[int(bx0), int(by0), int(bx1), int(by1)]], 'img': patch_img, 'px0': int(px0), 'py0': int(py0), 'pw': int(pw), 'ph': int(ph)})
                    boxes.append(box)
                    cnt_mau += 1
    if len(chosen) < 11:
        # Final safe fallback: value-dim highlights on foreground/midground textured areas (no open sky)
        for cy in range(int(H * 0.28), H - 72, 46):
            if len(chosen) >= 12:
                break
            for cx in range(84, W - 84, 46):
                if len(chosen) >= 12:
                    break
                r_c = 42
                patch_l = lum[cy - r_c:cy + r_c, cx - r_c:cx + r_c]
                patch_g = grad[cy - r_c:cy + r_c, cx - r_c:cx + r_c]
                if float(patch_g.mean()) > 18.0 and not _is_rigid_structure(patch_l):
                    mod_rgb, chg, box = apply_oil_value_dim(base_rgb, cx, cy, r_c)
                    if try_add('mat', 'Ánh sáng', mod_rgb, chg, box, min_d=140):
                        cnt_mat += 1

    cnt_them_actual = 0

    # Pack feathered patches into sprite sheet (<key>-doi.webp, width <= 900)
    chosen.sort(key=lambda c: c['ph'], reverse=True)
    sheet_w = 900
    cur_x, cur_y, row_h = 0, 0, 0
    for c in chosen:
        if cur_x + c['pw'] > sheet_w:
            cur_x = 0
            cur_y += row_h + 2
            row_h = 0
        c['X'] = cur_x
        c['Y'] = cur_y
        cur_x += c['pw'] + 2
        row_h = max(row_h, c['ph'])
    sheet_h = max(1, cur_y + row_h)
    atlas = Image.new('RGBA', (sheet_w, sheet_h), (0, 0, 0, 0))
    for c in chosen:
        atlas.paste(c['img'], (c['X'], c['Y']))

    sz_base = save_webp_under_cap(im, OUT_DIR / f'{key}.webp', start_q=84)
    sz_doi = save_webp_under_cap(atlas, OUT_DIR / f'{key}-doi.webp', start_q=86)

    # Save annotated QA sheet (showing all diffs applied + red boxes)
    qa = im.copy()
    for c in chosen:
        qa.paste(c['img'], (c['px0'], c['py0']), c['img'])
    draw = ImageDraw.Draw(qa)
    for idx, c in enumerate(chosen):
        b = c['o'][0]
        draw.rectangle((b[0], b[1], b[2], b[3]), outline=(255, 64, 96), width=3)
        draw.text((b[0] + 2, max(2, b[1] - 14)), f'{idx + 1}:{c["l"]}', fill=(255, 255, 255))
    qa.save(QA_DIR / f'soi-{key}.jpg', quality=86)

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
    print(f'{key:10s}  diffs={len(doi_json):2d} (mau={cnt_mau} mat={cnt_mat} lat={cnt_lat} them={cnt_them_actual})  base={sz_base//1024:3d}KB  doi={sz_doi//1024:2d}KB')
    return key, {'ten': title_vi, 'doi': doi_json}, im


def main():
    only = set(sys.argv[1:]) if len(sys.argv) > 1 else None
    existing = {}
    if DS_JS.exists() and only is not None:
        raw = DS_JS.read_text(encoding='utf-8')
        raw = raw.split('window.SOI = ', 1)[1].rstrip().rstrip(';')
        existing = json.loads(raw)

    thumbs = []
    for idx, (k, title_vi) in enumerate(SCENES):
        if only is not None and k not in only:
            continue
        r = process_scene(k, title_vi, idx)
        if r is not None:
            existing[r[0]] = r[1]
            thumbs.append((k, title_vi, r[2]))

    ordered = {k: existing[k] for k, _ in SCENES if k in existing}
    DS_JS.write_text(
        '// Tự sinh bởi ve/soi_sondau.py: mỗi cảnh sơn dầu có các chỗ đổi {l loại, v vật, d độ rõ, o vùng chạm, m mảnh [x, y, rộng, cao, X, Y trong tờ -doi]}.\n'
        f'window.SOI = {json.dumps(ordered, ensure_ascii=False)};\n',
        encoding='utf-8',
    )
    print(f'Updated {DS_JS} ({len(ordered)} scenes)')

    # Build 6x4 overview board of all 24 scenes
    if len(thumbs) >= 1:
        cols = 6
        rows = -(-len(thumbs) // cols)
        tw, th = 320, 240
        pad, gap, lbl_h = 16, 12, 26
        bw = pad * 2 + cols * tw + (cols - 1) * gap
        bh = pad * 2 + rows * (th + lbl_h) + (rows - 1) * gap
        board = Image.new('RGB', (bw, bh), (34, 21, 13))
        draw = ImageDraw.Draw(board)
        try:
            fnt = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 15)
        except Exception:
            fnt = ImageFont.load_default()
        for i, (k, title_vi, im) in enumerate(thumbs):
            x = pad + (i % cols) * (tw + gap)
            y = pad + (i // cols) * (th + lbl_h + gap)
            board.paste(im.resize((tw, th), Image.Resampling.LANCZOS), (x, y))
            draw.text((x + tw // 2, y + th + 13), f'{title_vi} ({k})', fill=(248, 224, 168), font=fnt, anchor='mm')
        out_overview = ART_DIR / 'soi_all_oil_qa.png'
        board.save(out_overview, quality=92)
        print(f'Saved overview -> {out_overview}')


if __name__ == '__main__':
    main()
