# Lấy hình nhân vật có sẵn trong public/sprites (chỉ đọc), phóng gấp đôi cho mịn rồi lưu vào assets/.
import os
import numpy as np
from PIL import Image, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); S, O = os.path.join(D, '..', '..', '..', '..', 'public', 'sprites'), os.path.join(D, '..', 'assets')
mo = lambda n: Image.open(os.path.join(S, n + '.webp')).convert('RGBA')


def luu(im, ten, k=2, q=86):
    a = np.asarray(im).astype(np.float32); a[..., :3] *= a[..., 3:] / 255  # nhân trước độ trong để mép không bị viền trắng
    L = [Image.fromarray(a[..., i]).resize((im.width * k, im.height * k), Image.LANCZOS) for i in range(4)]; b = np.stack([np.asarray(x) for x in L], -1)
    al = np.clip(b[..., 3:], 0, 255); rgb = np.clip(b[..., :3] * 255 / np.maximum(al, 1), 0, 255); al = np.clip((al - 128) * 1.35 + 128, 0, 255)
    r = Image.fromarray(np.concatenate([rgb, al], -1).astype(np.uint8)); s = r.convert('RGB').filter(ImageFilter.UnsharpMask(2.2, 70, 2)); s.putalpha(r.getchannel('A'))
    p = os.path.join(O, ten + '.webp'); s.save(p, quality=q, method=6); print(ten, s.size, os.path.getsize(p) // 1024, 'KB')


for ten, nguon in (('ginny', 'villager_ginny_idle'), ('harry', 'villager_harry_idle'), ('hermione', 'villager_hermione_idle'), ('luna', 'villager_luna_idle'), ('hagrid', 'villager_hagrid_idle')): luu(mo(nguon), ten)
