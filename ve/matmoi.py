"""Cắt lại mặt cho bong bóng của Luna, Ginny, Hermione: bản cắt chung cắt ngang mũi vì ba bạn này đầu to. python3 ve/matmoi.py"""
from pathlib import Path
from PIL import Image
A = Path(__file__).resolve().parent.parent / 'assets'; K = 560 / 250
for k, x, y, c in (('luna', 4, 0, 110), ('ginny', -3, 1, 102), ('hermione', 0, 1, 104)):
    m = Image.open(A / f'n-{k}.webp').convert('RGBA'); o = Image.new('RGBA', (round(c * K),) * 2); o.paste(m, (-round(x * K), -round(y * K))); o.resize((160, 160), Image.LANCZOS).save(A / f'mat-{k}.webp', quality=86, method=6)
