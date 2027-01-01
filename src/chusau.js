// Lời nói thường ngày, chuyện của các trò và hình pháo hoa: chữ và số liệu nặng gần 50 KB mà lúc vừa vào trại chưa ai cần. Trại hiện xong mới tải; bảng nào cần sớm hơn thì tự đợi taiChuSau(). Tải hỏng thì lần sau gọi lại được.
export const LOI = {},
  DOI_DAP = [],
  LOI_TRO = {},
  DIEM = {};
let cho = null;
export const taiChuSau = () =>
  (cho ??= Promise.all([import('./loinguoi.js'), import('./chuyentro.js'), import('./phaohinh.js')])
    .then(([n, t, p]) => {
      Object.assign(LOI, n.LOI);
      if (!DOI_DAP.length) DOI_DAP.push(...n.DOI_DAP);
      Object.assign(LOI_TRO, t.LOI);
      Object.assign(DIEM, p.DIEM);
    })
    .catch((e) => {
      cho = null;
      throw e;
    }));
