/*
SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
*/
const test = require('node:test'), assert = require('node:assert');
const { i18n, e2At, indexAt, belt, isIdentity } = require('../js/core.js');
test('i18n: ES, EN y FR tienen las mismas claves', () => {
  const k = Object.keys(i18n.es).sort();
  assert.deepStrictEqual(Object.keys(i18n.en).sort(), k); assert.deepStrictEqual(Object.keys(i18n.fr).sort(), k);
});
test('el eje menor es unitario y tangente a la esfera', () => {
  for (const p of [[0.3, 0.5, 0.8], [-0.7, 0.1, -0.4], [0.2, -0.9, 0.3]]) {
    const r = Math.hypot(...p), e = e2At(...p);
    assert.ok(Math.abs(Math.hypot(...e) - 1) < 1e-9); assert.ok(Math.abs(e[0]*p[0] + e[1]*p[1] + e[2]*p[2]) / r < 1e-9);
  }
});
test('cuatro defectos de índice 1/2 que suman 2 (bola peluda)', () => {
  const idx = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0]].map(p => indexAt(p));
  idx.forEach(v => assert.ok(Math.abs(v - 0.5) < 1e-3, 'índice ' + v));
  assert.ok(Math.abs(idx.reduce((a, b) => a + b) - 2) < 4e-3);
});
test('cinturón: la matriz vuelve en 2π, el cuaternión solo en 4π', () => {
  const a = belt(2 * Math.PI), b = belt(4 * Math.PI);
  assert.ok(isIdentity(a.R)); assert.ok(Math.abs(a.q[0] + 1) < 1e-9);
  assert.ok(isIdentity(b.R)); assert.ok(Math.abs(b.q[0] - 1) < 1e-9);
  assert.ok(!isIdentity(belt(Math.PI).R));
});

test('Gauss en red: erizo = carga +1 en un cubo, anti-erizo = −1, y carga dentro = flujo por el borde', () => {
  const { cubeCharges, boundaryFlux, hedgehog } = require('../js/core.js'), L = 9;
  for (const sg of [1, -1]) for (const c of [[4.37, 4.13, 4.13], [1.37, 6.13, 3.13], [-2.63, 4.13, 4.13]]) {
    const n = hedgehog(L, c, sg), Q = cubeCharges(n, L, false), inside = c[0] > 0 && c[0] < L - 1;
    Q.forEach(q => assert.ok(Math.abs(q - Math.round(q)) < 1e-9));
    const tot = Q.reduce((a, b) => a + b, 0);
    assert.ok(Math.abs(tot - (inside ? sg : 0)) < 1e-9);
    assert.ok(Math.abs(boundaryFlux(n, L) - tot) < 1e-9);
    assert.strictEqual(Q.filter(q => Math.round(q) !== 0).length, inside ? 1 : 0);
  }
});
test('contraste con el código de Duda: mismas cargas por cubo en un campo aleatorio periódico (L=4)', () => {
  const { cubeCharges } = require('../js/core.js'), f = require('./fixtures/duda_charges_L4.json');
  const Q = cubeCharges(f.n, f.L, true);
  assert.strictEqual(Q.length, f.Q.length);
  Q.forEach((q, i) => { assert.ok(Math.abs(q - f.Q[i]) < 1e-9, 'cubo ' + i); assert.ok(Math.abs(q - Math.round(q)) < 1e-9); });
  assert.ok(f.Q.some(q => q !== 0)); assert.ok(Math.abs(Q.reduce((a, b) => a + b, 0)) < 1e-9);
});

test('Q8: ij=k, ji=−k, i²=j²=k²=ijk=−1, centro {1,−1}, conmutador −1', () => {
  const { qmul, qconj, Q8, q8Index } = require('../js/core.js'), P = (a, b) => q8Index(qmul(Q8[a], Q8[b]));
  assert.strictEqual(P(2, 4), 6); assert.strictEqual(P(4, 2), 7);
  for (const e of [2, 4, 6]) assert.strictEqual(P(e, e), 1);
  assert.strictEqual(q8Index(qmul(qmul(Q8[2], Q8[4]), Q8[6])), 1);
  const centro = Q8.map((_, a) => a).filter(a => Q8.every((_, b) => P(a, b) === P(b, a)));
  assert.deepStrictEqual(centro, [0, 1]);
  assert.strictEqual(q8Index(qmul(qmul(Q8[2], Q8[4]), qconj(qmul(Q8[4], Q8[2])))), 1);
  for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) assert.ok(P(a, b) >= 0);
});
test('Q8 → SO(3): ±q dan la misma matriz, 8 elementos → 4 rotaciones de π, y es homomorfismo', () => {
  const { qmul, quatToMatrix, Q8 } = require('../js/core.js'), M = Q8.map(quatToMatrix);
  const mm = (A, B) => A.map(r => [0, 1, 2].map(j => r[0]*B[0][j] + r[1]*B[1][j] + r[2]*B[2][j]));
  assert.strictEqual(new Set(M.map(m => JSON.stringify(m.map(r => r.map(v => Math.round(v)))))).size, 4);
  for (let k = 0; k < 4; k++) M[2*k].forEach((r, i) => r.forEach((v, j) => assert.ok(Math.abs(v - M[2*k+1][i][j]) < 1e-9)));
  for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) {
    const L = quatToMatrix(qmul(Q8[a], Q8[b])), R = mm(M[a], M[b]);
    L.forEach((r, i) => r.forEach((v, j) => assert.ok(Math.abs(v - R[i][j]) < 1e-9)));
  }
});
test('contraste con el código de Duda: tabla de multiplicación de Q8 idéntica', () => {
  const { qmul, Q8, q8Index } = require('../js/core.js'), f = require('./fixtures/duda_q8_table.json');
  assert.deepStrictEqual(f.elems, Q8);
  for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) assert.strictEqual(q8Index(qmul(Q8[a], Q8[b])), f.table[a][b]);
});

test('Libro de fallos: 6 entradas con página, estado válido y textos en los tres idiomas', () => {
  const { i18n, ENTRIES, filterEntries } = require('../js/core.js');
  assert.strictEqual(ENTRIES.length, 6);
  for (const [k, st, pg] of ENTRIES) {
    assert.ok('FOI'.includes(st)); assert.ok(/^\d+(, \d+)*$/.test(pg));
    for (const l of ['es', 'en', 'fr']) { assert.ok(i18n[l][k + 't'].length > 3); assert.ok(i18n[l][k + 'x'].length > 20); }
  }
  assert.deepStrictEqual(['F', 'O', 'I'].map(f => filterEntries(f).length), [3, 2, 1]); assert.strictEqual(filterEntries('all').length, 6);
});

test('HTML estático: cada texto de TMAP coincide con i18n.es y la descripción meta (SEO)', () => {
  const { TMAP, i18n } = require('../js/core.js'), h = require('node:fs').readFileSync(__dirname + '/../index.html', 'utf8');
  const dec = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  for (const [id, key] of Object.entries(TMAP)) {
    const m = new RegExp('<[a-z0-9]+[^>]*\\bid="' + id + '"[^>]*>([^<]*)</').exec(h);
    assert.ok(m, 'falta ' + id); assert.strictEqual(dec(m[1]), i18n.es[key], id);
  }
  assert.ok(h.includes('<meta name="description" content="' + i18n.es.sub + '">'));
});
test('Glosario: 6 términos con título y definición en los tres idiomas', () => {
  const { i18n } = require('../js/core.js');
  for (const l of ['es', 'en', 'fr']) for (let n = 1; n <= 6; n++) { assert.ok(i18n[l]['g' + n + 't'].length > 2); assert.ok(i18n[l]['g' + n + 'x'].length > 30); }
});
