// node thutunap.mjs : tìm chỗ tính ngay lúc nạp tệp mà cần thứ của một tệp nhập vòng với nó. Chỗ đó chạy được hay không
// tùy thứ tự nạp; bản gói xếp thứ tự khác bản chạy thẳng nên phải so theo đúng thứ tự trong bản gói.
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
const G = new URL('..', import.meta.url).pathname;
const g = await build({
  entryPoints: [path.join(G, 'src/main.js')],
  absWorkingDir: G,
  bundle: true,
  splitting: true,
  format: 'esm',
  write: false,
  outdir: path.join(G, 'goi/src'),
  metafile: true,
  logLevel: 'error',
  external: ['../assets/*', '../three/*', '../tro/*'],
});
/* thứ tự các tệp trong từng mảnh, lấy từ chú thích esbuild ghi trước mỗi tệp */
const CHO = new Map(),
  MANH = new Map();
for (const f of g.outputFiles) {
  const ten = path.basename(f.path);
  let n = 0;
  for (const m of f.text.matchAll(/^\/\/ (src\/[^\n]+\.(?:js|ts))$/gm)) CHO.set(m[1], [ten, n++]);
  MANH.set(
    ten,
    Object.values(g.metafile.outputs)
      .find((_, i) => path.basename(Object.keys(g.metafile.outputs)[i]) === ten)
      .imports.filter((q) => q.kind === 'import-statement')
      .map((q) => path.basename(q.path)),
  );
}
/* thứ tự nạp các mảnh: mảnh được nhập chạy trước */
const thuTu = new Map();
{
  const di = (t, qua) => {
    if (thuTu.has(t) || qua.has(t)) return;
    qua.add(t);
    for (const q of MANH.get(t) ?? []) di(q, qua);
    thuTu.set(t, thuTu.size);
  };
  di('main.js', new Set());
  for (const t of MANH.keys()) di(t, new Set());
}
const truoc = (a, b) => {
  const [p, i] = CHO.get(a) ?? [],
    [q, j] = CHO.get(b) ?? [];
  if (p === undefined || q === undefined) return true;
  return p === q ? i < j : thuTu.get(p) < thuTu.get(q);
};
const TEP = new Map();
const doc = (f) => {
  if (TEP.has(f)) return TEP.get(f);
  const s = ts.createSourceFile(f, readFileSync(path.join(G, f), 'utf8'), ts.ScriptTarget.Latest, true),
    o = { s, nhap: new Map(), ra: new Map(), het: [] };
  TEP.set(f, o);
  const toi = (q) => {
    const h = g.metafile.inputs[f]?.imports.find((e) => e.original === q);
    return h && !h.external ? h.path : null;
  };
  for (const n of s.statements) {
    if (ts.isImportDeclaration(n) && n.importClause && !n.importClause.isTypeOnly) {
      const d = toi(n.moduleSpecifier.text),
        b = n.importClause.namedBindings;
      if (!d) continue;
      if (n.importClause.name) o.nhap.set(n.importClause.name.text, [d, 'default']);
      if (b && ts.isNamespaceImport(b)) o.nhap.set(b.name.text, [d, '*']);
      else b?.elements.forEach((e) => o.nhap.set(e.name.text, [d, (e.propertyName ?? e.name).text]));
    } else if (ts.isExportDeclaration(n) && n.moduleSpecifier) {
      const d = toi(n.moduleSpecifier.text);
      if (!d) continue;
      if (!n.exportClause) o.het.push(d);
      else n.exportClause.elements?.forEach((e) => o.ra.set(e.name.text, [d, (e.propertyName ?? e.name).text]));
    } else if (ts.isFunctionDeclaration(n) && n.name) o.ra.set(n.name.text, 'ham');
    else if (ts.isVariableStatement(n))
      n.declarationList.declarations.forEach((e) => {
        const ten = (q) =>
          ts.isIdentifier(q) ? o.ra.set(q.text, 'bien') : q.elements.forEach((r) => r.name && ten(r.name));
        ten(e.name);
      });
    else if (ts.isClassDeclaration(n) && n.name) o.ra.set(n.name.text, 'bien');
    else if (ts.isExportDeclaration(n) && n.exportClause)
      n.exportClause.elements.forEach((e) => {
        const r = o.nhap.get((e.propertyName ?? e.name).text);
        if (r) o.ra.set(e.name.text, r);
      });
  }
  return o;
};
/** Tên này thật ra nằm ở tệp nào: [tệp, tên, loại]. */
const goc = (f, ten, sau = 0) => {
  if (sau > 9 || ten === '*') return [f, ten, 'bien'];
  const o = doc(f),
    r = o.ra.get(ten);
  if (Array.isArray(r)) return goc(r[0], r[1], sau + 1);
  if (r) return [f, ten, r];
  for (const d of o.het) {
    const q = goc(d, ten, sau + 1);
    if (q) return q;
  }
  return null;
};
/* các tên được tính ngay lúc nạp: bỏ qua thân hàm, trừ hàm gọi tại chỗ và hàm truyền cho map, filter... */
const loi = [];
let dem = 0;
/** Những thứ hàm này đọc tới khi chạy, đi sâu qua các hàm cùng tệp lẫn tệp khác. */
const daDi = new Set();
const di = (f, n, duong) => {
  const o = doc(f);
  const xem = (q) => {
    if (ts.isImportDeclaration(q) || ts.isExportDeclaration(q)) return;
    if (
      ts.isFunctionDeclaration(q) ||
      ts.isMethodDeclaration(q) ||
      ts.isGetAccessor(q) ||
      ts.isSetAccessor(q) ||
      ts.isConstructorDeclaration(q)
    )
      return;
    if (ts.isPropertyDeclaration(q) && !q.modifiers?.some((m) => m.kind === ts.SyntaxKind.StaticKeyword)) return;
    if (ts.isArrowFunction(q) || ts.isFunctionExpression(q)) {
      const c = q.parent,
        goi =
          ts.isCallExpression(c) &&
          /\.(map|flatMap|filter|forEach|reduce|some|every|find|sort|from|fromEntries)$|^Array\.from$/.test(
            c.expression.getText(),
          );
      if (!goi && !(ts.isParenthesizedExpression(c) && ts.isCallExpression(c.parent) && c.parent.expression === c))
        return;
    }
    if (ts.isIdentifier(q)) {
      const c = q.parent;
      if ((ts.isPropertyAccessExpression(c) && c.name === q) || (ts.isPropertyAssignment(c) && c.name === q)) return;
      const v = o.nhap.get(q.text);
      if (v) {
        const r = goc(v[0], v[1]);
        if (r) dung(f, q, r, duong);
      } else if (
        ts.isCallExpression(c) &&
        c.expression === q &&
        o.ra.get(q.text) &&
        !daDi.has(`${duong[0]} ${f} ${q.text}`)
      ) {
        daDi.add(`${duong[0]} ${f} ${q.text}`);
        than(f, q.text, [...duong, q.text]);
      }
      return;
    }
    ts.forEachChild(q, xem);
  };
  xem(n);
};
const than = (f, ten, duong) => {
  for (const n of doc(f).s.statements) {
    if (ts.isFunctionDeclaration(n) && n.name?.text === ten && n.body) ts.forEachChild(n.body, (q) => di(f, q, duong));
    if (ts.isVariableStatement(n))
      for (const d of n.declarationList.declarations)
        if (
          ts.isIdentifier(d.name) &&
          d.name.text === ten &&
          d.initializer &&
          (ts.isArrowFunction(d.initializer) || ts.isFunctionExpression(d.initializer))
        )
          di(f, d.initializer.body, duong);
  }
};
const dung = (f, q, [d, ten, loai], duong) => {
  const dau = duong[0].split(':')[0];
  dem++;
  if (loai === 'bien' && d !== dau && !truoc(d, dau))
    loi.push(`${duong.join(' > ')} đọc ${ten} của ${d}, nhưng bản gói nạp ${d} sau`);
  const c = q.parent;
  if (ts.isCallExpression(c) && c.expression === q && !daDi.has(`${duong[0]} ${d} ${ten}`)) {
    daDi.add(`${duong[0]} ${d} ${ten}`);
    than(d, ten, [...duong, ten]);
  }
};
for (const f of Object.keys(g.metafile.inputs)) {
  if (!/^src\/.*\.(js|ts)$/.test(f) || !CHO.has(f)) continue;
  for (const n of doc(f).s.statements)
    di(f, n, [`${f}:${doc(f).s.getLineAndCharacterOfPosition(n.getStart()).line + 1}`]);
}
const L = [...new Set(loi)];
L.forEach((l) => console.log('SAI', l));
console.log(L.length ? `thứ tự nạp: ${L.length} chỗ sai` : `thứ tự nạp: đạt, ${CHO.size} tệp, ${dem} chỗ đọc lúc nạp`);
process.exit(L.length ? 1 : 0);
