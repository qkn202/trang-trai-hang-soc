#!/usr/bin/env python3
# Bốn tấm đứng ở rìa phố Hogsmeade: Lều Hét, quán Đầu Heo, nhà ga, đoàn tàu. Không vẽ mới: lấy hình của bản cũ trong public/sprites (chỉ đọc),
# đổi tuyết thành rêu, vá mái, gỡ cái đầu tàu dính trong hình nhà ga, nối thêm hai toa. Chạy: python3 ve/phothem.py
# Mỗi tệp ra gồm hai nửa xếp dọc. Nửa trên: hình màu, nền trong. Nửa dưới: R chỗ có đèn, G chỗ mùa đông có tuyết, B độ sáng của tuyết. Shader ở src/hogthem.js.
import os
import cv2
import numpy as np
from PIL import Image

DAY = os.path.dirname(os.path.abspath(__file__))
RA = os.path.join(DAY, '..', 'assets', 'phothem')
NGUON = os.environ.get('NGUON', os.path.dirname(os.path.abspath(__file__)) + '/../public/sprites')
LE = 16  # bề cao dải trống trên và dưới mỗi nửa
PHONG = 2  # hình gốc chỉ hơn ba trăm điểm, phóng đôi cho nét viền không răng cưa khi đứng cạnh nhà 3D
os.makedirs(RA, exist_ok=True)
hat = np.random.default_rng(7)


def nap(ten):
    a = np.asarray(Image.open(f'{NGUON}/{ten}.webp').convert('RGBA')).astype(np.float32) / 255
    a[..., 3] = np.clip((a[..., 3] - .25) / .6, 0, 1)  # mép hình cũ có hạt mờ li ti
    return a


def tuyet(a):
    """Chỗ trắng ngả xanh: tuyết, băng ru."""
    c = a[..., :3]
    v, m = c.max(-1), c.min(-1)
    s = (v - m) / np.maximum(v, 1e-3)
    return ((v > .60) & (c[..., 2] >= c[..., 0] - .02) & (s < .34) & (a[..., 3] > .3)).astype(np.float32)


def khung(co, *o):
    """Mặt nạ các khung chữ nhật [trái, trên, phải, dưới]."""
    m = np.zeros(co, np.float32)
    for x0, y0, x1, y1 in o:
        m[y0:y1, x0:x1] = 1
    return m


def dagiac(co, *P):
    m = np.zeros(co, np.uint8)
    for p in P:
        cv2.fillPoly(m, [np.array(p, np.int32)], 1)
    return m.astype(np.float32)


def nhieu(h, w, o):
    """Nhiễu mềm, mỗi mảng chừng o điểm."""
    n = hat.random((max(2, int(h / o) + 2), max(2, int(w / o) + 2))).astype(np.float32)
    return cv2.resize(n, (w, h), interpolation=cv2.INTER_CUBIC)


def phong(a, k=PHONG):
    """Phóng to mà nét viền vẫn gọn: phóng, vuốt mịn theo mép, rồi làm sắc lại."""
    h, w = a.shape[:2]
    p = a.copy()
    p[..., :3] *= p[..., 3:]
    p = cv2.resize(p, (w * k, h * k), interpolation=cv2.INTER_CUBIC)
    al = np.clip(p[..., 3], 0, 1)
    c = np.clip(p[..., :3] / np.maximum(al, .02)[..., None], 0, 1)
    c = cv2.bilateralFilter(c.astype(np.float32), 7, .10, 2.2)
    c = np.clip(c + (c - cv2.GaussianBlur(c, (0, 0), 1.7)) * .75, 0, 1)
    al = np.clip((al - .5) * 2.2 + .5, 0, 1)
    return np.dstack([c, al])


def reu(p, m, sang, dam=(.115, .165, .070), vua=(.330, .400, .165), nhat=(.560, .610, .285)):
    """Tuyết thành rêu: giữ khối sáng tối của lớp tuyết, chấm cọ thành từng búi. m: chỗ đổi. sang: độ sáng của tuyết cũ (0..1)."""
    h, w = m.shape
    bui = nhieu(h, w, 5) * .55 + nhieu(h, w, 11) * .45
    t = np.clip(sang * .74 + (bui - .5) * .85 + (nhieu(h, w, 40) - .5) * .30, 0, 1)[..., None]
    dam, vua, nhat = (np.array(q, np.float32) for q in (dam, vua, nhat))
    c = np.where(t < .5, dam + (vua - dam) * t * 2, vua + (nhat - vua) * (t - .5) * 2)
    mep = np.clip(cv2.GaussianBlur(m, (0, 0), 3.2), 0, 1)[..., None]  # rìa mảng rêu sẫm lại cho có bề dày
    c = c * (.62 + .38 * np.clip((mep - .45) * 2.4, 0, 1))
    k = m[..., None]
    p[..., :3] = p[..., :3] * (1 - k) + c * k


def ghi(ten, p, den, ty=None):
    """p: hình màu đã phóng. den: mặt nạ đèn. ty: [mặt nạ tuyết, độ sáng tuyết]."""
    h, w = p.shape[:2]
    a = p[..., 3:]
    ys, xs = np.where(a[..., 0] > .1)
    y0, y1, x0, x1 = max(0, ys.min() - 3), min(h, ys.max() + 4), max(0, xs.min() - 3), min(w, xs.max() + 4)
    duoi = np.dstack([den, *(ty or [np.zeros((h, w), np.float32)] * 2), np.ones((h, w), np.float32)])
    # màu loang ra ngoài mép để lúc thu nhỏ viền không ngả đen
    c = p[..., :3].copy()
    loang = cv2.GaussianBlur(c * a, (0, 0), 6) / np.maximum(cv2.GaussianBlur(a[..., 0], (0, 0), 6)[..., None], 1e-3)
    c = np.where(a > .5, c, loang)
    # chừa dải trống giữa hai nửa, kẻo lúc nhìn xa hình thu nhỏ lại thì hai nửa dây màu sang nhau
    le = lambda q: np.pad(q[y0:y1, x0:x1], ((LE, LE), (0, 0), (0, 0)), mode='edge')
    tren = le(np.dstack([c, a]))
    tren[:LE, :, 3] = tren[-LE:, :, 3] = 0
    xuong = le(duoi)
    xuong[:LE, :, :3] = xuong[-LE:, :, :3] = 0
    tam = np.concatenate([tren, xuong], 0)
    im = Image.fromarray((np.clip(tam, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA')
    f = f'{RA}/{ten}.webp'
    im.save(f, quality=84, alpha_quality=88, method=6, exact=True)
    print(ten, im.width, im.height // 2, f'{os.path.getsize(f) / 1024:.0f} KB')
    return im


def sangTuyet(a):
    return np.clip((a[..., :3].min(-1) - .52) / .46, 0, 1)


def to(m, k=PHONG, mem=1.1):
    """Phóng một mặt nạ, mép mềm một điểm."""
    q = cv2.resize(m.astype(np.float32), None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC)
    return np.clip(cv2.GaussianBlur(q, (0, 0), mem), 0, 1)


def leu():
    """Lều Hét: mái và đá phủ rêu dày, băng ru thành rêu ru. Đèn: các ô cửa hở, chỉ sáng khi bé rồng ở trong."""
    a = nap('yule_shrieking_shack_hill')
    co = a.shape[:2]
    m = cv2.dilate(tuyet(a), np.ones((2, 2), np.uint8))
    s = sangTuyet(a)
    toi = (a[..., :3].max(-1) < .26).astype(np.float32) * a[..., 3]  # khe tối sau ô cửa và kẽ ván
    den = toi * dagiac(co, [(108, 100), (128, 100), (128, 134), (108, 134)], [(219, 100), (238, 86), (240, 128), (219, 132)], [(94, 163), (142, 172), (142, 248), (94, 236)], [(197, 168), (243, 160), (243, 222), (197, 238)])
    p = phong(a)
    M = to(m)
    reu(p, M * (p[..., 3] > .02), to(s, mem=1.6))
    return ghi('leu', p, to(cv2.morphologyEx(den, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)), mem=5) * .8, [M, to(s, mem=1.6)])


def dauheo():
    """Quán Đầu Heo: mảng tuyết trên mái, lan can và bậc thềm thành rêu. Đèn: ô cửa sổ và cây đèn treo."""
    a = nap('yule_hogs_head_porch')
    co = a.shape[:2]
    m = tuyet(a)
    s = sangTuyet(a)
    # chỗ nhìn xuyên qua tay đỡ biển, trong hình cũ bị trắng đục
    ho = dagiac(co, [(24, 62), (70, 42), (78, 44), (79, 66), (81, 90), (74, 112), (62, 100), (30, 100)]) * (a[..., :3].min(-1) > .385) * (np.ptp(a[..., :3], axis=-1) < .25)
    a[..., 3] *= 1 - cv2.dilate(ho.astype(np.float32), np.ones((2, 2), np.uint8))
    nhat = (a[..., :3].min(-1) > .40) & (cv2.dilate(m, np.ones((7, 7), np.uint8)) > 0)  # viền xám quanh mảng tuyết
    m = np.maximum(cv2.dilate(m, np.ones((3, 3), np.uint8)), nhat.astype(np.float32)) * (1 - ho)
    am = ((a[..., 0] > a[..., 2] + .28) & (a[..., :3].max(-1) > .62)).astype(np.float32)
    den = am * khung(co, (112, 112, 152, 185), (168, 170, 205, 235))
    p = phong(a)
    M = to(m)
    reu(p, M * (p[..., 3] > .02), to(np.clip(s, .25, 1), mem=1.6), vua=(.285, .345, .150), nhat=(.470, .520, .240))
    return ghi('dauheo', p, to(den, mem=1.8), [M, to(s, mem=1.6)])


def ga():
    """Nhà ga: gỡ đầu tàu đang che bức tường đá, lấy đá ở phần tường còn thấy mà lấp vào. Đèn: ô cửa và hai cây đèn treo."""
    a = nap('hp_hogwarts_express_station')
    h, w = a.shape[:2]
    co = (h, w)
    # phần đầu tàu: mọi thứ bên trái bệ ga và dưới mái, trừ bức tường
    tau = dagiac(co, [(0, 136), (84, 136), (92, 143), (108, 136), (124, 135), (142, 146), (157, 165), (157, 244), (130, 258), (128, 274), (131, 290), (100, 326), (0, 326)])
    tuong = dagiac(co, [(82, 112), (100, 104), (158, 104), (158, 246), (130, 258), (83, 218)])
    goc = a.copy()
    sach = dagiac(co, [(84, 113), (110, 97), (145, 97), (170, 130), (170, 149), (163, 149), (150, 137), (124, 131), (108, 134), (92, 141), (84, 134)]) * (1 - khung(co, (111, 80, 145, 140), (80, 90, 101, 118)))
    out = a.copy()
    out[..., 3] *= 1 - tau * (1 - tuong)
    dich = [(0, k) for k in range(18, 150, 6)] + [(dx, dx // 2 + k) for dx in (24, -24, 30, -30, 42, -42, 54) for k in range(6, 150, 6)]
    ys, xs = np.where((tau * tuong) > 0)
    # lấp theo từng mảng lớn chứ không từng điểm, để viên đá còn nguyên hình
    for by in range(130, 262, 22):
        for bx in range(80, 162, 26):
            o = (ys >= by) & (ys < by + 22) & (xs >= bx) & (xs < bx + 26)
            if not o.any():
                continue
            Y, X = ys[o], xs[o]
            best = max(dich, key=lambda d: sach[np.clip(Y - d[1], 0, h - 1), np.clip(X - d[0], 0, w - 1)].mean() - .0008 * abs(d[1]) + hat.random() * .05)
            sy, sx = np.clip(Y - best[1], 0, h - 1), np.clip(X - best[0], 0, w - 1)
            ok = sach[sy, sx] > 0
            out[Y[ok], X[ok], :3] = goc[sy[ok], sx[ok], :3]
            out[Y[~ok], X[~ok], 3] = -1
    # vệt sẫm lạc vào tường (bóng tay đỡ biển, mép mái) thì vá theo đá chung quanh
    vet = cv2.dilate(((out[..., :3].max(-1) < .40) & (tuong > 0) & (cv2.erode(tuong, np.ones((9, 9), np.uint8)) > 0)).astype(np.uint8) * (1 - khung(co, (111, 80, 143, 138), (149, 138, 172, 300))).astype(np.uint8), np.ones((3, 3), np.uint8))
    con = np.maximum((out[..., 3] < 0).astype(np.uint8), vet)
    out[..., 3] = np.where(con > 0, 1, out[..., 3])
    out[..., :3] = cv2.inpaint((np.clip(out[..., :3], 0, 1) * 255).astype(np.uint8), con, 6, cv2.INPAINT_TELEA).astype(np.float32) / 255
    # chân tường khuất nắng, sẫm dần xuống đất
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    chan = np.clip(((y - (218 + (x - 83) * .53)) + 42) / 42, 0, 1) * tuong * tau
    out[..., :3] *= (1 - chan * .38)[..., None]
    am = ((goc[..., 0] > goc[..., 2] + .22) & (goc[..., :3].max(-1) > .74)).astype(np.float32)
    den = am * khung(co, (117, 90, 140, 130), (220, 68, 246, 100), (228, 180, 250, 218), (304, 148, 324, 178))
    p = phong(out)
    # viền nâu ở mép tường mới
    d = ImageDrawAA(p.shape[0], p.shape[1])
    d.net([(82, 134), (82, 217), (130, 243)], 1.5)
    p[..., :3] = p[..., :3] * (1 - d.m[..., None] * .8) + np.array([.25, .13, .10], np.float32) * d.m[..., None] * .8
    # mái và sàn đón tuyết mùa đông: mặt ngói và ván mái
    mai = dagiac(co, [(128, 60), (235, 6), (283, 84), (355, 110), (352, 122), (190, 190), (174, 140)], [(70, 108), (122, 60), (128, 66), (82, 114)]) * (1 - khung(co, (214, 62, 250, 104)))
    return ghi('ga', p, to(den, mem=1.8), [to(mai, mem=3) * p[..., 3], np.clip(.55 + cv2.GaussianBlur(p[..., :3].mean(-1), (0, 0), 2) * .7, 0, 1)])


class ImageDrawAA:
    """Vẽ nét mịn vào một mặt nạ, tọa độ theo hình gốc."""
    def __init__(self, h, w):
        self.m = np.zeros((h, w), np.float32)

    def net(self, P, day, k=PHONG):
        q = np.zeros((self.m.shape[0] * 2, self.m.shape[1] * 2), np.uint8)
        cv2.polylines(q, [np.array([(x * k * 2, y * k * 2) for x, y in P], np.int32)], False, 255, max(1, int(day * k * 2)), cv2.LINE_AA)
        self.m = np.maximum(self.m, cv2.resize(q, (self.m.shape[1], self.m.shape[0]), interpolation=cv2.INTER_AREA).astype(np.float32) / 255)
        return self


def tau():
    """Đoàn tàu: đầu máy đã quét tuyết, thêm hai toa vẽ bằng khối phẳng cùng nét viền. Khói do game thả."""
    a = nap('yule_hogwarts_snow_loco')
    h, w = a.shape[:2]
    co = (h, w)
    m = tuyet(a)
    c = a[..., :3].copy()
    goc = c
    # bỏ khói và đống tuyết dưới bánh. Giữ mọi thứ phía trên đường chân bánh xe.
    than = dagiac(co, [(20, 330), (20, 288), (42, 214), (40, 184), (50, 158), (62, 148), (66, 118), (72, 101), (114, 101), (120, 128), (130, 122), (128, 103), (195, 66), (240, 66), (276, 104), (276, 112), (262, 118), (258, 150), (280, 156), (280, 186), (264, 196), (266, 218), (246, 224), (242, 252), (222, 262), (206, 258), (200, 276), (180, 284), (160, 274), (158, 292), (142, 300), (130, 296), (122, 316), (104, 320), (102, 330)])
    banh = np.clip(c.max(-1) * 0 + ((c.max(-1) < .55) | (c[..., 0] > c[..., 2] + .16)), 0, 1).astype(np.float32)
    duoi = dagiac(co, [(100, 346), (100, 300), (130, 300), (160, 268), (200, 262), (206, 232), (246, 215), (297, 195), (297, 346)])
    a[..., 3] *= than * np.where(duoi > 0, cv2.morphologyEx(banh, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)), 1)
    # băng ru ngoài mép mái thì cắt, tuyết còn lại đổi thành màu của chỗ nó phủ
    a[..., 3] *= 1 - cv2.dilate(m * khung(co, (128, 112, 139, 128), (262, 112, 276, 144)), np.ones((3, 3), np.uint8)) * khung(co, (128, 113, 138, 128), (264, 113, 276, 144))
    a[..., 3] *= 1 - m * (1 - dagiac(co, [(24, 288), (42, 240), (106, 268), (106, 330), (30, 330)])) * khung(co, (0, 236, 46, 346))
    a[..., 3] *= 1 - khung(co, (0, 278, 24, 346), (0, 329, 297, 346))
    mai = (c.min(-1) > .30) * dagiac(co, [(134, 106), (136, 98), (160, 82), (200, 66), (245, 66), (272, 100), (268, 108), (208, 133), (196, 127), (168, 110)]) * (a[..., 3] > .1)
    mai = cv2.morphologyEx(mai.astype(np.float32), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    m2 = cv2.dilate(m * (1 - (mai > 0)), np.ones((3, 3), np.uint8)) * (a[..., 3] > .1)
    s = sangTuyet(a)
    bong = np.clip(s * .9, 0, 1)[..., None]
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    doc = np.clip(1.15 - np.abs((y - 66) - (205 - x) * .30) / 60, .2, 1)[..., None]  # sống mái sáng, hai sườn sẫm, cùng màu mái toa
    L = np.array([.120, .105, .120], np.float32) + (doc * .8 + bong * .2) * np.array([.185, .170, .185], np.float32)
    a[..., :3] = np.where((mai > 0)[..., None], L, a[..., :3])
    # màu nền từng vùng: ống khói và mũi tàu sẫm, thân và cản đỏ, chóp vàng
    vung = [(khung(co, (60, 98, 122, 200)), (.20, .18, .19)), (dagiac(co, [(118, 146), (120, 134), (134, 123), (146, 128), (152, 146)]), (.74, .45, .13)), (khung(co, (50, 200, 80, 222)), (.24, .21, .21)), (khung(co, (108, 142, 186, 190)), (.62, .10, .11)), (khung(co, (104, 208, 202, 264)), (.60, .09, .11)), (khung(co, (20, 244, 108, 330)), (.58, .09, .11)), (khung(co, (50, 146, 86, 166)), (.60, .09, .11)), (khung(co, (204, 130, 256, 170)), (.16, .10, .10)), (khung(co, (20, 280, 34, 300)), (.55, .08, .10))]
    for k, mau in vung:
        q = (m2 * k > 0)[..., None]
        a[..., :3] = np.where(q, np.array(mau, np.float32) * (.62 + .62 * bong), a[..., :3])
    # miệng ống khói: bỏ khói còn dính, chừa một lòng ống tối
    q = np.zeros(co, np.uint8)
    cv2.ellipse(q, (92, 105), (19, 6), 0, 0, 360, 1, -1)
    a[..., 3] *= 1 - khung(co, (60, 60, 126, 101))
    a[..., :3] = np.where((q > 0)[..., None], np.array([.07, .05, .055], np.float32), a[..., :3])
    # băng ru trước ô cửa sổ buồng lái: vá bằng màu bên cạnh
    ru = (cv2.dilate(tuyet(np.dstack([goc, a[..., 3]])), np.ones((5, 5), np.uint8)) * dagiac(co, [(205, 137), (232, 126), (232, 136), (226, 168), (205, 168)])).astype(np.uint8)
    a[..., :3] = cv2.inpaint((np.clip(a[..., :3], 0, 1) * 255).astype(np.uint8), ru, 4, cv2.INPAINT_TELEA).astype(np.float32) / 255
    trang = ((c.min(-1) > .72) & (khung(co, (147, 116, 160, 140), (232, 128, 250, 152)) > 0))[..., None]  # nền trắng thấy qua ô cửa
    a[..., :3] = np.where(trang, np.array([.98, .80, .42], np.float32), a[..., :3])
    den = ((a[..., 0] > .8) & (a[..., 1] > .62) & (a[..., 2] < .74)).astype(np.float32) * khung(co, (38, 178, 60, 206), (70, 196, 92, 214), (120, 164, 194, 218), (200, 176, 254, 206), (147, 116, 160, 140), (232, 128, 250, 152))
    k = PHONG
    P0 = phong(a)
    D0 = to(den, mem=1.8)
    them_r, them_t = 214, 74  # chỗ cho hai toa: nới sang phải và lên trên
    H, W = (h + them_t) * k, (w + them_r) * k
    ss = 2
    ve = np.zeros((H * ss, W * ss, 4), np.float32)
    dn = np.zeros((H * ss, W * ss), np.uint8)
    d = lambda L: np.array([((x) * k * ss, (y + them_t) * k * ss) for x, y in L], np.int32)

    def mang(L, mau, vien=2.0, vao=ve):
        q = np.zeros(vao.shape[:2], np.uint8)
        cv2.fillPoly(q, [d(L)], 1, cv2.LINE_8)
        vao[q > 0] = (*mau, 1)
        if vien:
            q[:] = 0
            cv2.polylines(q, [d(L)], True, 1, int(vien * k * ss * .62), cv2.LINE_8)
            vao[q > 0] = (.135, .06, .055, 1)

    ax = -.455  # trục đoàn tàu chạy lên bên phải
    ng = (-60, -29)  # bề ngang toa, lùi vào trong
    for x0, dai in ((392, 104), (274, 108)):  # toa xa vẽ trước
        y0 = 224 + (x0 - 200) * ax
        diem = lambda t, c: (x0 + t, y0 + t * ax - c)
        sau = lambda q: (q[0] + ng[0], q[1] + ng[1])
        for t in (20, dai - 22):  # bánh
            bx, by = diem(t, -9)
            for r1, r2, mau in ((13.5, 17.5, (.115, .085, .09)), (9.6, 13.2, (.30, .25, .25)), (7.6, 10.8, (.15, .11, .115)), (2.6, 3.6, (.55, .46, .36))):
                q = np.zeros(ve.shape[:2], np.uint8)
                cv2.ellipse(q, (int(bx * k * ss), int((by + them_t) * k * ss)), (int(r1 * k * ss), int(r2 * k * ss)), 0, 0, 360, 1, -1)
                ve[q > 0] = (*mau, 1)
        mang([diem(-3, -3), diem(dai + 3, -3), diem(dai + 3, 7), diem(-3, 7)], (.15, .11, .12))
        mang([diem(0, 4), sau(diem(0, 4)), sau(diem(0, 88)), diem(0, 88)], (.50, .075, .095))
        mang([diem(0, 4), diem(dai, 4), diem(dai, 88), diem(0, 88)], (.66, .10, .115))
        mang([diem(1.5, 5.5), diem(dai - 1.5, 5.5), diem(dai - 1.5, 17), diem(1.5, 17)], (.50, .07, .09), 0)
        mang([diem(2, 33), diem(dai - 2, 33), diem(dai - 2, 35.4), diem(2, 35.4)], (.84, .60, .24), 0)
        mang([diem(2, 80), diem(dai - 2, 80), diem(dai - 2, 82), diem(2, 82)], (.84, .60, .24), 0)
        for i in range(4):  # ô cửa sổ ấm đèn
            t = 9 + i * (dai - 14) / 4
            r = (dai - 14) / 4 - 7
            mang([diem(t - 1.6, 39.4), diem(t + r + 1.6, 39.4), diem(t + r + 1.6, 76), diem(t - 1.6, 76)], (.80, .56, .22), 1.2)
            o = [diem(t, 41), diem(t + r, 41), diem(t + r, 74.4), diem(t, 74.4)]
            mang(o, (.98, .80, .42), 1.1)
            mang([diem(t, 60), diem(t + r, 60), diem(t + r, 74.4), diem(t, 74.4)], (1., .89, .58), 1.1)
            cv2.fillPoly(dn, [d(o)], 255)
        # mái cong: ba dải sáng dần lên sống mái
        e0, e1 = diem(-7, 86), diem(dai + 7, 86)
        g = lambda q, u, cao: (q[0] + ng[0] * u, q[1] + ng[1] * u - cao)
        vom = [(0, 0), (.16, 9), (.36, 15), (.6, 15), (.85, 8), (1.06, 0)]
        for i, mau in enumerate([(.17, .155, .175), (.235, .215, .24), (.30, .275, .305), (.255, .235, .26), (.19, .175, .195)]):
            (u0, c0), (u1, c1) = vom[i], vom[i + 1]
            mang([g(e0, u0, c0), g(e1, u0, c0), g(e1, u1, c1), g(e0, u1, c1)], mau, 0)
        vien = [g(e0, u, c) for u, c in vom] + [g(e1, u, c) for u, c in vom[::-1]]
        q = np.zeros(ve.shape[:2], np.uint8)
        cv2.polylines(q, [d(vien)], True, 1, int(2.2 * k * ss * .62))
        ve[q > 0] = (.10, .05, .05, 1)
        mang([diem(-7, 82.5), diem(dai + 7, 82.5), diem(dai + 7, 86.5), diem(-7, 86.5)], (.15, .13, .145), 1.2)
    toa = cv2.resize(ve, (W, H), interpolation=cv2.INTER_AREA)
    toa[..., :3] /= np.maximum(toa[..., 3:], .02)
    toa[..., :3] = np.clip(toa[..., :3] * (1 + (nhieu(H, W, 14) - .5) * .14)[..., None], 0, 1)
    dn = cv2.resize(dn, (W, H), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    # đầu máy đè lên toa
    A = np.zeros((H, W, 4), np.float32)
    A[them_t * k:, :w * k] = P0
    al = A[..., 3:]
    p = np.dstack([A[..., :3] * al + toa[..., :3] * (1 - al), np.maximum(al, toa[..., 3:])])
    D = np.zeros((H, W), np.float32)
    D[them_t * k:, :w * k] = D0
    D = np.maximum(D, dn * (1 - al[..., 0]))
    ty = np.zeros((H, W), np.float32)
    ty[them_t * k:, :w * k] = to(mai, mem=2)
    return ghi('tau', p, D, [ty, np.full((H, W), .8, np.float32)])


if __name__ == '__main__':
    L = [f() for f in (leu, dauheo, ga, tau)]
    if os.environ.get('XEM'):  # ghép thử trên nền cỏ để soi bằng mắt
        W = Image.new('RGB', (max(L[0].width + L[1].width, L[2].width + L[3].width) + 40, max(L[0].height, L[1].height) // 2 + max(L[2].height, L[3].height) // 2 + 40), (124, 158, 84))
        x = y = 10
        for i, im in enumerate(L):
            t = im.crop((0, LE, im.width, im.height // 2 - LE))
            if i == 2:
                x, y = 10, max(L[0].height, L[1].height) // 2 + 20
            W.paste(t, (x, y), t)
            x += im.width + 20
        W.save(os.environ['XEM'])
