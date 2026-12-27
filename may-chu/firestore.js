// Mẫu gắn vào Firestore. db là Firestore của Admin SDK; mỗi người một tài liệu, đọc hết rồi mới ghi, đúng luật giao dịch của Firestore.
export const khoFirestore = (db, bang = 'hangSocTrai') => ({
  giaoDich: (ds, f) => db.runTransaction(async (tx) => {
    const u = [...new Set(ds)], ref = u.map((x) => db.collection(bang).doc(x)), S = u.length ? await tx.getAll(...ref) : [], M = new Map(u.map((x, i) => [x, S[i].data() ?? {}])), truoc = new Map([...M].map(([x, h]) => [x, JSON.stringify(h)]));
    const r = await f(M); if (!r?.error || r.code === 'LIMIT') u.forEach((x, i) => { if (JSON.stringify(M.get(x)) !== truoc.get(x)) tx.set(ref[i], JSON.parse(JSON.stringify(M.get(x)))); }); return r;
  }),
});
