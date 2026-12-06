/*
SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
*/
(function () {
'use strict';
const { i18n, lineAngle, indexAt, belt, isIdentity } = LDGS, $ = id => document.getElementById(id);
const sel = $('langSelect');
function setLang(l) {
  const d = i18n[l]; document.documentElement.lang = l;
  const map = { t_title:'title', t_sub:'sub', t_warn:'warn', t_m1:'m1', t_m1d:'m1d', t_idx:'idx', t_sum:'sum', t_m2:'m2', t_m2d:'m2d', t_ang:'ang', t_quat:'quat', t_mat:'mat', t_stM1:'stM', t_stP1:'stP', t_stM2:'stM', t_src:'src' };
  for (const id in map) $(id).textContent = d[map[id]];
  draw2();
}
function draw1() {
  const c = $('c1'), g = c.getContext('2d'), W = c.width, H = c.height, s = 80; g.clearRect(0, 0, W, H);
  g.strokeStyle = '#22c55e'; g.lineWidth = 1.5;
  for (let X = -3; X <= 3.001; X += 0.25) for (let Y = -2; Y <= 2.001; Y += 0.25) {
    const a = lineAngle([X, Y]), px = W / 2 + X * s, py = H / 2 - Y * s, dx = 7 * Math.cos(a), dy = -7 * Math.sin(a);
    g.beginPath(); g.moveTo(px - dx, py - dy); g.lineTo(px + dx, py + dy); g.stroke();
  }
  g.fillStyle = '#ef4444'; for (const X of [-1, 0, 1]) { g.beginPath(); g.arc(W / 2 + X * s, H / 2, 5, 0, 7); g.fill(); }
  const ix = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0]].map(p => indexAt(p));
  $('o_idx').textContent = ix.map(v => v.toFixed(3)).join(', '); $('o_sum').textContent = ix.reduce((a, b) => a + b).toFixed(3);
}
function draw2() {
  const deg = +$('ang').value, t = deg * Math.PI / 180, { q, R } = belt(t), c = $('c2'), g = c.getContext('2d'), W = c.width, H = c.height;
  g.clearRect(0, 0, W, H); g.strokeStyle = '#334155'; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
  g.strokeStyle = '#22c55e'; g.beginPath();
  for (let d = 0; d <= 720; d += 4) { const x = d / 720 * W, y = H / 2 - Math.cos(d * Math.PI / 360) * (H / 2 - 12); d ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke(); g.fillStyle = '#ef4444'; g.beginPath(); g.arc(deg / 720 * W, H / 2 - q[0] * (H / 2 - 12), 6, 0, 7); g.fill();
  const l = i18n[sel.value]; $('o_ang').textContent = deg; $('o_q').textContent = q.map(v => v.toFixed(3)).join(', ');
  $('o_mat').textContent = isIdentity(R, 1e-6) ? l.yes : l.no;
}
sel.addEventListener('change', () => setLang(sel.value)); $('ang').addEventListener('input', draw2);
draw1(); setLang('es');
})();
