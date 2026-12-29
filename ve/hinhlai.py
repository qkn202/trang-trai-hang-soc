# Đổi hình cây lai của bản gốc (public/paintings/pvz/fusion_*.webp) sang cỡ và tông màu của Vườn Thủ vẽ tay: cắt viền trống, làm nâu nét viền đen, bớt gắt màu. Không sửa tệp gốc.
# Hình gốc không còn trên nhánh main, lấy lại từ lịch sử: git show "02380da:public/paintings/pvz/fusion_<tên>.webp".
# python3 ve/hinhlai.py
import os, numpy as np
from PIL import Image
GOC = os.path.join(os.path.dirname(__file__), '../../../../public/paintings/pvz'); RA = os.path.join(os.path.dirname(__file__), '../tro/hinh/lai'); CAO = 230
DS = dict(xtnang='sunshooter', xtlua='pyro_pea', xtbang='frost_pea', xtphao='cherry_pea', socnhiet='thermal_nova', baylua='inferno_nut', baynang='solar_nut', bayrung='quake_nut', bayno='cherry_nut', tuongda='obsidian_wall', duocnang='solar_torch', duoclam='frost_torch', gaibang='frost_spike', gailua='fire_spike', gaida='obsidian_spike', bilua='inferno_pumpkin', bibang='frost_pumpkin', binang='solar_pumpkin', bigai='thorn_pumpkin', lienlua='gatling_pyro', lienbang='gatling_frost', phuong='solar_phoenix', tan='doom_phoenix')
os.makedirs(RA, exist_ok=True)
for ma, ten in DS.items():
    im = Image.open(f'{GOC}/fusion_{ten}.webp').convert('RGBA'); a = np.asarray(im)[..., 3]; ys, xs = np.where(a > 24); im = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    k = CAO / im.height; im = im.resize((max(1, round(im.width * k)), CAO), Image.LANCZOS); d = np.asarray(im).astype(np.float32); rgb, al = d[..., :3] / 255, d[..., 3:]
    sang = (rgb @ np.array([0.3, 0.59, 0.11], np.float32))[..., None]
    rgb = sang + (rgb - sang) * 0.88                                    # bớt gắt
    toi = np.clip(1 - sang / 0.3, 0, 1); rgb = rgb * (1 - toi * 0.55) + np.array([0.30, 0.18, 0.09], np.float32) * toi * 0.55  # nét đen thành nâu
    rgb = np.clip(rgb * 0.97 + np.array([0.030, 0.020, 0.004], np.float32), 0, 1)  # ấm lên một chút
    Image.fromarray(np.concatenate([rgb * 255, al], -1).round().astype(np.uint8), 'RGBA').save(f'{RA}/{ma}.webp', quality=82, method=6)
print(len(DS), 'hình,', sum(os.path.getsize(f'{RA}/{m}.webp') for m in DS) // 1024, 'KB')
