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
