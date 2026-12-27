# Thu gọn lưới đã nướng: gộp cạnh ở chỗ gần phẳng, giữ đường nối ảnh và nếp gấp. Dùng thư viện meshoptimizer có sẵn trong Blender.
import ctypes, os
import numpy as np
_TIM = ['/Applications/Blender.app/Contents/Resources/lib/libmeshoptimizer.dylib', os.environ.get('MESHOPT', '')]
_l = next((ctypes.CDLL(p) for p in _TIM if p and os.path.exists(p)), None)
_u, _f, _s = ctypes.POINTER(ctypes.c_uint32), ctypes.POINTER(ctypes.c_float), ctypes.c_size_t
if _l:
    _l.meshopt_simplifyWithAttributes.restype = _s
    _l.meshopt_simplifyWithAttributes.argtypes = [_u, _u, _s, _f, _s, _s, _f, _s, _f, _s, ctypes.c_char_p, _s, ctypes.c_float, ctypes.c_uint, _f]
    _l.meshopt_optimizeVertexCache.argtypes = [_u, _u, _s, _s]
_pu, _pf = (lambda a: a.ctypes.data_as(_u)), (lambda a: a.ctypes.data_as(_f))


def gon(P, N, U, I, sai, pn=0.012, pu=9.0, con=0.0, kieu=4 | 8):
    """P, N, U theo đỉnh, I chỉ số. sai: lệch tối đa tính theo đơn vị cảnh. pn, pu: một đơn vị lệch của pháp tuyến và của ảnh tính bằng bao nhiêu đơn vị cảnh. con: giữ lại ít nhất phần này."""
    if not _l or sai <= 0: return I
    p, a, i = np.ascontiguousarray(P, np.float32), np.ascontiguousarray(np.hstack([N, U]), np.float32), np.ascontiguousarray(I.ravel(), np.uint32); w = np.array([pn] * 3 + [pu] * 2, np.float32); ra, e = np.empty_like(i), ctypes.c_float()
    n = _l.meshopt_simplifyWithAttributes(_pu(ra), _pu(i), len(i), _pf(p), len(p), 12, _pf(a), 20, _pf(w), 5, None, int(len(i) * con) // 3 * 3, sai, kieu, ctypes.byref(e)); ra = ra[:n].copy()
    _l.meshopt_optimizeVertexCache(_pu(ra), _pu(ra.copy()), n, len(p)); return ra
