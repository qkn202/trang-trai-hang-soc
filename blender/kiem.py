# Kiểm tra hướng mặt: khối kín phải có thể tích dương.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from khoi import ball, beam, lathe
for ten, (V, F) in (('beam', beam(1, .2, .1, .01, 3)), ('beam vuông', beam(1, .2, .1, 0)), ('ball', ball()), ('lathe', lathe([(.1, 0), (.2, .1), (.1, .2)]))):
    V = np.asarray(V, float); print('PB', ten, 'đúng' if sum(np.dot(V[f[0]], np.cross(V[f[i]], V[f[i + 1]])) for f in F for i in range(1, len(f) - 1)) > 0 else 'NGƯỢC')
