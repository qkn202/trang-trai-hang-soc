// Mẫu gắn vào Firestore. db là Firestore của Admin SDK; mỗi khoá (uid, `kho:`, `ma:`, `cua:`, `nhom:`) một tài liệu,
// đọc hết rồi mới ghi, đúng luật giao dịch của Firestore.
// doc() đọc ngoài giao dịch: danh sách bạn có thể tới bốn mươi trại, khoá cả bốn mươi thì chủ trại không lưu được.
export const khoFirestore = (db, bang = 'hangSocTrai') => ({
  doc: async (ds) => {
    const u = [...new Set(ds)],
      S = u.length ? await db.getAll(...u.map((x) => db.collection(bang).doc(x))) : [];
    return new Map(u.map((x, i) => [x, S[i].data() ?? {}]));
  },
  /** Ai có lời nhắc tới giờ (ô nhacKe, xem TT.guiNhac). Firestore tự có chỉ mục cho một ô đơn. */
  denHen: async (t, n = 300) =>
    (await db.collection(bang).where('nhacKe', '<=', t).limit(n).get()).docs.map((d) => d.id),
  giaoDich: (ds, f) =>
    db.runTransaction(async (tx) => {
      const u = [...new Set(ds)],
        ref = u.map((x) => db.collection(bang).doc(x)),
        S = u.length ? await tx.getAll(...ref) : [],
        M = new Map(u.map((x, i) => [x, S[i].data() ?? {}])),
        truoc = new Map([...M].map(([x, h]) => [x, JSON.stringify(h)]));
      const r = await f(M);
      if (!r?.error || r.code === 'LIMIT')
        u.forEach((x, i) => {
          if (JSON.stringify(M.get(x)) !== truoc.get(x)) tx.set(ref[i], JSON.parse(JSON.stringify(M.get(x))));
        });
      return r;
    }),
});
