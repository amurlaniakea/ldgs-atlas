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
